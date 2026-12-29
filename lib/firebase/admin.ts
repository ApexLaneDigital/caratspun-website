// Carat Spun - Firebase Admin SDK Initialisation
// SERVER-ONLY. This file must never be imported in client components.

import "server-only";
import {
  initializeApp,
  getApps,
  cert,
  type App,
  type ServiceAccount,
} from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getStorage, type Storage } from "firebase-admin/storage";

// ─── Service Account ──────────────────────────────────────────────────────────

function buildServiceAccount(): ServiceAccount {
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error(
      "[firebase/admin] FIREBASE_PRIVATE_KEY environment variable is not set."
    );
  }
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  if (!projectId) {
    throw new Error(
      "[firebase/admin] NEXT_PUBLIC_FIREBASE_PROJECT_ID environment variable is not set."
    );
  }
  if (!clientEmail) {
    throw new Error(
      "[firebase/admin] FIREBASE_CLIENT_EMAIL environment variable is not set."
    );
  }
  return {
    projectId,
    clientEmail,
    // Replace escaped newlines written by some secret managers.
    privateKey: privateKey.replace(/\\n/g, '\n'),
  };
}

// ─── Singleton Admin App ──────────────────────────────────────────────────────

function getAdminApp(): App {
  if (getApps().length > 0) {
    return getApps()[0]!;
  }
  return initializeApp({
    credential: cert(buildServiceAccount()),
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  });
}

// ─── Exported Admin Services ─────────────────────────────────────────────────

export const adminApp: App = getAdminApp();
export const adminDb: Firestore = getFirestore(
  adminApp,
  process.env.FIRESTORE_DATABASE_ID || "default",
);
export const adminAuth: Auth = getAuth(adminApp);
export const adminStorage: Storage = getStorage(adminApp);
