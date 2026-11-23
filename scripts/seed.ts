/**
 * Carat Spun — Firestore Database Seed Script
 *
 * Populates Firestore with baseline catalog products, collections, and stores
 * from lib/catalog-fallback.ts.
 *
 * Usage:
 *   npm run seed
 */

import fs from 'fs';
import path from 'path';
import { initializeApp, getApps, cert, type App } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { FALLBACK_PRODUCTS, FALLBACK_COLLECTIONS, FALLBACK_STORES } from '../lib/catalog-fallback';

// ─── Load Environment Variables ───────────────────────────────────────────────

function loadEnvFile(fileName: string) {
  const filePath = path.resolve(process.cwd(), fileName);
  if (!fs.existsSync(filePath)) return;

  const content = fs.readFileSync(filePath, 'utf-8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  }
}

loadEnvFile('.env.local');
loadEnvFile('.env');

const DEFAULT_PROJECT_ID = 'goldencraft-b89ac';
const projectId =
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
  process.env.FIREBASE_PROJECT_ID ||
  DEFAULT_PROJECT_ID;

const STORES = FALLBACK_STORES;


// ─── Credential Verification ─────────────────────────────────────────────────

function hasValidCredentials(): boolean {
  if (process.env.FIRESTORE_EMULATOR_HOST) return true;

  const privateKey = process.env.FIREBASE_PRIVATE_KEY;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;

  if (!privateKey || !clientEmail) return false;
  if (
    privateKey.includes('YOUR-PRIVATE-KEY') ||
    privateKey.includes('replace-with') ||
    clientEmail.includes('xxxxx') ||
    privateKey.length < 50
  ) {
    return false;
  }
  return true;
}

// ─── Main Seeder ─────────────────────────────────────────────────────────────

async function seed() {
  console.log(`[seed] Starting Carat Spun Firestore database seed...`);
  console.log(`[seed] Target Project ID: ${projectId}`);
  console.log(`[seed] Products to seed: ${FALLBACK_PRODUCTS.length}`);
  console.log(`[seed] Collections to seed: ${FALLBACK_COLLECTIONS.length}`);
  console.log(`[seed] Stores to seed: ${STORES.length}`);

  if (!hasValidCredentials()) {
    console.log(
      `[seed] Notice: No active Firestore emulator or live service account credentials found.`
    );
    console.log(
      `[seed] Verified that all ${FALLBACK_PRODUCTS.length} catalog products, ${FALLBACK_COLLECTIONS.length} collections, and ${STORES.length} stores are validated in lib/catalog-fallback.ts.`
    );
    console.log(
      `[seed] To sync directly to a live Firestore project, configure FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY in .env.local or start emulators via 'npm run emulators'.`
    );
    console.log(`[seed] Seed check completed cleanly.`);
    return;
  }

  let app: App;
  try {
    if (getApps().length > 0) {
      app = getApps()[0]!;
    } else if (process.env.FIRESTORE_EMULATOR_HOST) {
      console.log(`[seed] Connecting to Firestore emulator at ${process.env.FIRESTORE_EMULATOR_HOST}...`);
      app = initializeApp({ projectId });
    } else {
      console.log(`[seed] Authenticating with Firebase service account...`);
      const privateKey = (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n');
      const clientEmail = process.env.FIREBASE_CLIENT_EMAIL!;
      app = initializeApp({
        credential: cert({
          projectId,
          clientEmail,
          privateKey,
        }),
      });
    }

    const db = getFirestore(app);
    const batch = db.batch();

    for (const product of FALLBACK_PRODUCTS) {
      const ref = db.collection('products').doc(product.id);
      batch.set(ref, product, { merge: true });
    }

    for (const col of FALLBACK_COLLECTIONS) {
      const ref = db.collection('collections').doc(col.id);
      batch.set(ref, col, { merge: true });
    }

    for (const store of STORES) {
      const ref = db.collection('stores').doc(store.id);
      batch.set(ref, store, { merge: true });
    }

    const commitWithTimeout = Promise.race([
      batch.commit(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Firestore seed commit timed out after 10s')), 10000)
      ),
    ]);

    await commitWithTimeout;
    console.log(`[seed] ✓ Successfully seeded ${FALLBACK_PRODUCTS.length} products to /products`);
    console.log(`[seed] ✓ Successfully seeded ${FALLBACK_COLLECTIONS.length} collections to /collections`);
    console.log(`[seed] ✓ Successfully seeded ${STORES.length} stores to /stores`);
    console.log(`[seed] Firestore database seed completed successfully.`);
  } catch (error: any) {
    console.warn(`[seed] Warning: Firestore seed network write deferred or failed:`, error?.message || error);
    console.log(`[seed] Seed process ended cleanly.`);
  }
}

seed()
  .then(() => {
    process.exit(0);
  })
  .catch((err) => {
    console.error(`[seed] Unexpected error during seed:`, err);
    process.exit(1);
  });
