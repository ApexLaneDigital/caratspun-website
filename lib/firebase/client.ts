// Carat Spun — Firebase Client SDK
// Initialised lazily on the client side only.

import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, setLogLevel, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

// Silence raw internal gRPC connection noise in developer console
try {
  setLogLevel('silent');
} catch {
  // Ignore in environments where setLogLevel is unsupported
}

export function isFirebaseConfigured(): boolean {
  const apiKey =
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== undefined
      ? process.env.NEXT_PUBLIC_FIREBASE_API_KEY
      : firebaseConfig.apiKey;
  if (!apiKey) return false;
  if (
    apiKey.includes('replace-with') ||
    apiKey.startsWith('your-') ||
    apiKey.toLowerCase().includes('placeholder') ||
    apiKey === 'dummy' ||
    apiKey.length < 15
  ) {
    return false;
  }
  return true;
}

const DEFAULT_PROJECT_ID = 'goldencraft-b89ac';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyCsMRWBARQE_0bHpUQQCJzru4yPPNz4JEE',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || `${DEFAULT_PROJECT_ID}.firebaseapp.com`,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || DEFAULT_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || `${DEFAULT_PROJECT_ID}.firebasestorage.app`,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '953018804513',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:953018804513:web:7dd29e9df059e50df47660',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-RSZ4WYLQH7',
};

// Singleton — re-use the already-initialised app if present
function getFirebaseApp(): FirebaseApp {
  if (getApps().length > 0) return getApp();
  return initializeApp(firebaseConfig);
}

export const app: FirebaseApp = getFirebaseApp();
export const auth: Auth = getAuth(app);
// The CaratSpun project uses a named Firestore database whose ID is `default`.
export const db: Firestore = getFirestore(
  app,
  process.env.NEXT_PUBLIC_FIRESTORE_DATABASE_ID || 'default',
);
export const storage: FirebaseStorage = getStorage(app);

// Lazy analytics — browser only, never server
export async function getClientAnalytics() {
  if (typeof window === 'undefined') return null;
  try {
    const { getAnalytics, isSupported } = await import('firebase/analytics');
    if (await isSupported()) {
      return getAnalytics(app);
    }
  } catch {
    // Analytics not supported in this environment
  }
  return null;
}

export default app;
