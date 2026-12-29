import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { spawnSync } from 'node:child_process';

const TIMEOUT_MS = 10_000;
const CBUAE_RATES_URL = 'https://centralbank.ae/umbraco/Surface/Exchange/GetExchangeRateData';

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function getDb() {
  if (!getApps().length) {
    const account = JSON.parse(requiredEnv('FIREBASE_SERVICE_ACCOUNT_JSON'));
    initializeApp({ credential: cert(account), projectId: requiredEnv('FIREBASE_PROJECT_ID') });
  }
  return getFirestore(getApps()[0], process.env.FIRESTORE_DATABASE_ID || 'default');
}

function dubaiDateAndHour(value) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dubai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(value)).map(({ type, value: part }) => [type, part]));
  return { date: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) };
}

async function shouldSkipDiamondRequest(db) {
  const now = new Date();
  const nowInDubai = dubaiDateAndHour(now);
  if (process.env.GITHUB_EVENT_NAME === 'schedule' && nowInDubai.hour < 11) {
    console.log('Diamond source window starts at 11:00 GST; skipping this midnight schedule tick.');
    return true;
  }

  const current = await db.doc('market_rates/current').get();
  const diamond = current.data()?.diamond;
  const lastChecked = Date.parse(diamond?.checkedAt || '');
  if (diamond?.status === 'available' && Number.isFinite(lastChecked) && dubaiDateAndHour(lastChecked).date === nowInDubai.date) {
    console.log('CaratAtlas already provided a valid benchmark today; skipping the duplicate hourly fetch.');
    return true;
  }
  return false;
}

function fetchCbuAeUsdAed() {
  const curl = spawnSync(process.platform === 'win32' ? 'curl.exe' : 'curl', [
    '--fail', '--silent', '--show-error', '--location', '--max-time', String(TIMEOUT_MS / 1000),
    '--user-agent', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36',
    '--header', 'Accept: text/html,*/*',
    '--header', 'Referer: https://centralbank.ae/en/forex-eibor/exchange-rates/',
    CBUAE_RATES_URL,
  ], { encoding: 'utf8', timeout: TIMEOUT_MS + 1000, maxBuffer: 2 * 1024 * 1024 });
  if (curl.error || curl.status !== 0) throw new Error('CBUAE exchange-rate request failed');
  const html = curl.stdout;
  const usdTab = html.match(/id="pills-usd-tab"[\s\S]{0,1200}?<b>\s*([\d.,]+)\s*<\/b>/i);
  const updatedMatch = html.match(/Last updated:\s*([A-Za-z]+)\s+(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})\s*(AM|PM)/i);
  if (!usdTab || !updatedMatch) throw new Error('CBUAE response format was not recognized');
  const rate = Number(usdTab[1].replace(/,/g, ''));
  const month = new Date(`${updatedMatch[3]} 1, 2000`).getMonth();
  const hour12 = Number(updatedMatch[5]);
  const hour = (hour12 % 12) + (updatedMatch[8].toUpperCase() === 'PM' ? 12 : 0) - 4;
  const updatedAt = new Date(Date.UTC(Number(updatedMatch[4]), month, Number(updatedMatch[2]), hour, Number(updatedMatch[6]), Number(updatedMatch[7])));
  const age = Date.now() - updatedAt.getTime();
  if (!Number.isFinite(rate) || rate <= 0 || rate > 10) throw new Error('CBUAE returned an invalid USD/AED rate');
  if (!Number.isFinite(updatedAt.getTime()) || age < -5 * 60 * 1000 || age > 5 * 24 * 60 * 60 * 1000) throw new Error('CBUAE rate timestamp is outside the accepted range');
  return { rate, updatedAt: updatedAt.toISOString(), date: updatedAt.toISOString().slice(0, 10) };
}

async function update() {
  const db = getDb();
  const doc = db.doc('market_rates/current');
  try {
    if (await shouldSkipDiamondRequest(db)) return;
    const params = new URLSearchParams({ carat: '1', colour: 'G', clarity: 'VS2', shape: 'round', currency: 'USD' });
    const response = await fetch(`https://caratatlas.com/api/v1/price?${params}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`CaratAtlas returned HTTP ${response.status}`);
    const body = await response.json();
    const usdPerCarat = Number(body.per_carat);
    const sourceTime = new Date(body.updated);
    if (!Number.isFinite(usdPerCarat) || usdPerCarat <= 0) throw new Error('CaratAtlas returned an invalid per-carat benchmark');
    if (!Number.isFinite(sourceTime.getTime()) || sourceTime.getTime() > Date.now() + 5 * 60 * 1000 || Date.now() - sourceTime.getTime() > 7 * 24 * 60 * 60 * 1000) {
      throw new Error('CaratAtlas benchmark timestamp is outside the accepted range');
    }

    const fx = fetchCbuAeUsdAed();
    const pricePerCarat = usdPerCarat * fx.rate;
    if (!Number.isFinite(pricePerCarat) || pricePerCarat <= 0) throw new Error('Converted diamond benchmark is invalid');

    const updatedAt = sourceTime.toISOString();
    const source = `CaratAtlas (https://caratatlas.com/api) · CC BY 4.0 · benchmark dated ${updatedAt.slice(0, 10)}; CBUAE USD/AED rate dated ${fx.date}`;
    await db.runTransaction(async (transaction) => {
      transaction.set(doc, {
        diamond: {
          pricePerCarat,
          currency: 'AED',
          source,
          status: 'available',
          updatedAt,
          checkedAt: new Date().toISOString(),
          benchmark: { carat: 1, colour: 'G', clarity: 'VS2', shape: 'round', currency: 'USD', usdPerCarat, fxDate: fx.date, aedPerUsd: fx.rate },
          lastError: FieldValue.delete(),
        },
      }, { merge: true });
      transaction.set(db.doc(`market_rates/current/history/diamond_${updatedAt.replace(/[-:.TZ]/g, '')}`), {
        metal: 'diamond', pricePerCarat, currency: 'AED', source, updatedAt,
        benchmark: { carat: 1, colour: 'G', clarity: 'VS2', shape: 'round', usdPerCarat, fxDate: fx.date, aedPerUsd: fx.rate },
        recordedAt: FieldValue.serverTimestamp(),
      });
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown provider error';
    await doc.set({ diamond: { status: 'error', lastError: message.slice(0, 180), checkedAt: new Date().toISOString() } }, { merge: true });
    console.error(`CaratAtlas update failed: ${message}`);
    process.exitCode = 1;
  }
}

update().catch((error) => {
  console.error(`Diamond rate update could not start: ${error instanceof Error ? error.message : 'Unknown error'}`);
  process.exitCode = 1;
});
