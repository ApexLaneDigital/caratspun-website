import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';

const OUNCE_IN_GRAMS = 31.1034768;
const MONTHLY_FREE_REQUEST_LIMIT = 150;
const MIN_FETCH_INTERVAL_MS = 9 * 60 * 60 * 1000 + 36 * 60 * 1000;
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

async function reserveMonthlyRequests(db, count) {
  const month = new Date().toISOString().slice(0, 7);
  const ref = db.doc(`market_rates/_usage_${month}`);
  return db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(ref);
    const used = snapshot.exists ? Number(snapshot.data()?.requests || 0) : 0;
    const lastReservedAt = snapshot.exists ? Number(snapshot.data()?.lastReservedAt || 0) : 0;
    if (!Number.isInteger(used) || used < 0) return { allowed: false, reason: 'invalid-ledger' };
    if (used + count > MONTHLY_FREE_REQUEST_LIMIT) return { allowed: false, reason: 'monthly-limit' };
    if (lastReservedAt && Date.now() - lastReservedAt < MIN_FETCH_INTERVAL_MS) return { allowed: false, reason: 'cooldown' };
    transaction.set(ref, { requests: used + count, month, lastReservedAt: Date.now(), updatedAt: FieldValue.serverTimestamp() });
    return { allowed: true, reason: 'reserved' };
  });
}

async function fetchMetal(metal) {
  const response = await fetch(`https://www.goldapi.io/api/${metal}/AED`, {
    headers: { 'x-access-token': requiredEnv('GOLD_API_KEY'), Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`GoldAPI returned HTTP ${response.status}`);
  const body = await response.json();
  const timestamp = Number(body.timestamp);
  const pricePerOunce = Number(body.price);
  if (body.metal !== metal || body.currency !== 'AED') throw new Error('GoldAPI returned an unexpected metal or currency');
  if (body.unit !== 'troy_ounce') throw new Error('GoldAPI returned an unexpected price unit');
  if (!Number.isFinite(pricePerOunce) || pricePerOunce <= 0) throw new Error('GoldAPI returned an invalid price');
  if (!Number.isInteger(timestamp) || timestamp <= 0) throw new Error('GoldAPI returned an invalid timestamp');
  const updatedAt = new Date(timestamp * 1000);
  const age = Date.now() - updatedAt.getTime();
  if (age < -5 * 60 * 1000 || age > MAX_QUOTE_AGE_MS) throw new Error('GoldAPI quote timestamp is outside the accepted range');
  return { pricePerGram: pricePerOunce / OUNCE_IN_GRAMS, updatedAt: updatedAt.toISOString() };
}

async function recordSuccess(db, metal, quote) {
  const current = db.doc('market_rates/current');
  const historyId = `${metal}_${quote.updatedAt.replace(/[-:.TZ]/g, '')}`;
  const history = db.doc(`market_rates/current/history/${historyId}`);
  const label = metal === 'gold' ? 'GoldAPI.io XAU/AED' : 'GoldAPI.io XAG/AED';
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
  const reservation = await reserveMonthlyRequests(db, 2);
  if (!reservation.allowed && reservation.reason === 'cooldown') {
    console.log('GoldAPI free-tier request interval has not elapsed; preserving current rates.');
    return;
  }
  if (!reservation.allowed) {
    const message = `GoldAPI free allowance reached (${MONTHLY_FREE_REQUEST_LIMIT} requests/month); prices were preserved.`;
    await Promise.all(['gold', 'silver'].map((metal) => recordFailure(db, metal, new Error(message))));
    console.warn(message);
    return;
  }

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
