// GoldenCraft - Firebase Auth Helper Functions
// Client-side auth utilities. All functions return typed results.
// Errors are caught and re-thrown with contextual messages.

'use client';

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  updateProfile,
  type User,
  type UserCredential,
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "./client";
import type { GCUser, UserRole } from "@/types";

// ─── Constants ────────────────────────────────────────────────────────────────

const USERS_COLLECTION = "users";
const googleProvider = new GoogleAuthProvider();

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }
  if (typeof error === "object" && error && "code" in error) {
    return `${fallback} (${String((error as { code?: string }).code)})`;
  }
  return fallback;
}

// ─── Sign In ─────────────────────────────────────────────────────────────────

/**
 * Signs the user in with an email address and password.
 * Throws a descriptive error if sign-in fails.
 */
export async function signIn(
  email: string,
  password: string
): Promise<UserCredential> {
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return credential;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to sign in with email and password."));
  }
}

// ─── Sign Up ─────────────────────────────────────────────────────────────────

/**
 * Creates a new Firebase Auth account with email and password, then writes
 * the initial user document to Firestore under /users/{uid}.
 */
export async function signUp(
  email: string,
  password: string,
  displayName: string
): Promise<UserCredential> {
  try {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    await updateProfile(credential.user, { displayName });
    await createUserDoc(credential.user, "customer", displayName);
    return credential;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to create a new account."));
  }
}

// ─── Google Sign-In ───────────────────────────────────────────────────────────

/**
 * Opens a Google sign-in popup. If the user is signing in for the first time,
 * a Firestore user document is created automatically.
 */
export async function signInWithGoogle(): Promise<UserCredential> {
  try {
    const credential = await signInWithPopup(auth, googleProvider);
    const user = credential.user;

    // Only create the doc if this is the first sign-in.
    const existing = await getUserDoc(user.uid);
    if (!existing) {
      await createUserDoc(user, "customer");
    }

    return credential;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to sign in with Google."));
  }
}

// ─── Sign Out ────────────────────────────────────────────────────────────────

/**
 * Signs the currently authenticated user out of Firebase Auth.
 */
export async function logOut(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to sign out."));
  }
}

// ─── Password Reset ───────────────────────────────────────────────────────────

/**
 * Sends a password-reset email to the provided address.
 */
export async function resetPassword(email: string): Promise<void> {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to send password reset email."));
  }
}

// ─── Firestore User Document ──────────────────────────────────────────────────

/**
 * Retrieves the GCUser document for the given uid from Firestore.
 * Returns  if no document exists.
 */
export async function getUserDoc(uid: string): Promise<GCUser | null> {
  try {
    const ref = doc(db, USERS_COLLECTION, uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    return snap.data() as GCUser;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to load the user document."));
  }
}

/**
 * Creates a new GCUser document in Firestore for the given Firebase Auth user.
 * Idempotent — calling this on an existing document merges safely via setDoc.
 *
 * @param user        - The Firebase Auth User object.
 * @param role        - The initial role to assign (default: "customer").
 * @param displayName - Override display name (useful on email sign-up).
 */
export async function createUserDoc(
  user: User,
  role: UserRole = "customer",
  displayName?: string
): Promise<void> {
  try {
    const now = new Date().toISOString();
    const userData: GCUser = {
      uid: user.uid,
      email: user.email ?? "",
      displayName: displayName ?? user.displayName ?? undefined,
      photoURL: user.photoURL ?? undefined,
      phone: user.phoneNumber ?? undefined,
      role,
      addresses: [],
      wishlistIds: [],
      recentlyViewed: [],
      createdAt: now,
      updatedAt: now,
    };

    const ref = doc(db, USERS_COLLECTION, user.uid);
    // merge: true ensures we do not overwrite existing fields on re-entry.
    await setDoc(ref, { ...userData, updatedAt: serverTimestamp() }, { merge: true });
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to create or update the user document."));
  }
}

// ─── Re-exports ───────────────────────────────────────────────────────────────

export { onAuthStateChanged, auth };
