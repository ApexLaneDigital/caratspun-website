import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';

const TIMEOUT_MS = 10_000;
const MAX_QUOTE_AGE_MS = 72 * 60 * 60 * 1000;

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function getDb() {
  if (!getApps().length) {
    const account = JSON.parse(requiredEnv('FIREBASE_SERVICE_ACCOUNT_JSON'));
    const projectId = requiredEnv('FIREBASE_PROJECT_ID');
    initializeApp({
      credential: cert(account),
      projectId,
    });
  }
  return getFirestore(getApps()[0], process.env.FIRESTORE_DATABASE_ID || 'default');
}

async function fetchMetal(metal) {
  const path = metal === 'XAU' ? `${metal}/AED/24` : `${metal}/AED`;
  const response = await fetch(`https://goldapi.dev/api/v1/price/${path}`, {
    headers: { 'X-API-Key': requiredEnv('GOLD_API_KEY'), Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    let providerError = '';
    try {
      const body = await response.json();
      if (typeof body.error === 'string' && /^[a-z0-9_-]{1,64}$/i.test(body.error)) {
        providerError = ` (${body.error})`;
      }
    } catch {
      // Keep the HTTP status as the safe fallback when the response is not JSON.
    }
    throw new Error(`goldApi.dev returned HTTP ${response.status}${providerError}`);
  }
  const body = await response.json();
  const timestamp = Date.parse(body.updatedAt);
  const pricePerOunce = Number(body.price);
  const pricePerGram = Number(body.gram);
  if (body.symbol !== metal || body.currency !== 'AED') throw new Error('goldApi.dev returned an unexpected metal or currency');
  if (body.unit !== 'oz') throw new Error('goldApi.dev returned an unexpected price unit');
  if (metal === 'XAU' && body.karat !== 24) throw new Error('goldApi.dev returned a non-24K gold gram price');
  if (!Number.isFinite(pricePerOunce) || pricePerOunce <= 0) throw new Error('goldApi.dev returned an invalid ounce price');
  if (!Number.isFinite(pricePerGram) || pricePerGram <= 0) throw new Error('goldApi.dev returned an invalid gram price');
  if (!Number.isFinite(timestamp) || timestamp <= 0) throw new Error('goldApi.dev returned an invalid timestamp');
  const updatedAt = new Date(timestamp);
  const age = Date.now() - updatedAt.getTime();
  if (age < -5 * 60 * 1000 || age > MAX_QUOTE_AGE_MS) throw new Error('GoldAPI quote timestamp is outside the accepted range');
  return { pricePerGram, updatedAt: updatedAt.toISOString() };
}

async function recordSuccess(db, metal, quote) {
  const current = db.doc('market_rates/current');
  const historyId = `${metal}_${quote.updatedAt.replace(/[-:.TZ]/g, '')}`;
  const history = db.doc(`market_rates/current/history/${historyId}`);
  const label = metal === 'gold' ? 'goldApi.dev XAU/AED · 24K spot' : 'goldApi.dev XAG/AED · spot';
  await db.runTransaction(async (transaction) => {
    transaction.set(current, {
      [metal]: {
        pricePerGram: quote.pricePerGram,
        currency: 'AED',
        purity: metal === 'gold' ? '24K spot' : 'spot',
        source: label,
        updatedAt: quote.updatedAt,
        status: 'available',
        lastError: FieldValue.delete(),
        checkedAt: new Date().toISOString(),
      },
    }, { merge: true });
    transaction.set(history, {
      metal,
      pricePerGram: quote.pricePerGram,
      currency: 'AED',
      source: label,
      updatedAt: quote.updatedAt,
      recordedAt: FieldValue.serverTimestamp(),
    });
  });
}

async function recordFailure(db, metal, error) {
  const message = error instanceof Error ? error.message : 'Unknown provider error';
  await db.doc('market_rates/current').set({
    [metal]: { status: 'error', lastError: message.slice(0, 180), checkedAt: new Date().toISOString() },
  }, { merge: true });
  console.error(`${metal} update failed: ${message}`);
}

async function main() {
  requiredEnv('GOLD_API_KEY');
  const db = getDb();
  const results = await Promise.allSettled([
    fetchMetal('XAU').then((quote) => recordSuccess(db, 'gold', quote)),
    fetchMetal('XAG').then((quote) => recordSuccess(db, 'silver', quote)),
  ]);
  let failures = 0;
  for (const [index, result] of results.entries()) {
    if (result.status === 'rejected') {
      failures += 1;
      await recordFailure(db, index === 0 ? 'gold' : 'silver', result.reason);
    }
  }
  if (failures > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(`Metal rate update could not start: ${error instanceof Error ? error.message : 'Unknown error'}`);
  process.exitCode = 1;
});
