// Caratspun - Firebase Auth Helper Functions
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
import { auth, db, isFirebaseConfigured } from "./client";
import type { GCUser, UserRole } from "@/types";

// ─── Constants & Fallback Support ─────────────────────────────────────────────

const USERS_COLLECTION = "users";
const googleProvider = new GoogleAuthProvider();

export const DEMO_USER_STORAGE_KEY = "gc_demo_auth_user";
export const AUTH_STATE_CHANGED_EVENT = "gc_auth_state_changed";

export interface MockUser extends User {
  role?: UserRole;
}

export function createMockUser(
  email: string,
  displayName?: string,
  role: UserRole = "customer",
  uidOverride?: string
): MockUser {
  const uid = uidOverride || "demo_" + Math.random().toString(36).substring(2, 9);
  const resolvedDisplayName = displayName || email.split("@")[0];
  const mockUser: MockUser = {
    uid,
    email,
    displayName: resolvedDisplayName,
    photoURL: null,
    phoneNumber: null,
    emailVerified: true,
    isAnonymous: false,
    role,
    metadata: {
      creationTime: new Date().toUTCString(),
      lastSignInTime: new Date().toUTCString(),
    },
    providerData: [],
    refreshToken: "mock-refresh-token",
    tenantId: null,
    delete: async () => {},
    getIdToken: async () => "mock-id-token",
    getIdTokenResult: async () => ({
      token: "mock-id-token",
      claims: { role },
      authTime: new Date().toISOString(),
      issuedAtTime: new Date().toISOString(),
      expirationTime: new Date(Date.now() + 3600000).toISOString(),
      signInProvider: "custom",
      signInSecondFactor: null,
    }),
    reload: async () => {},
    toJSON: () => ({ uid, email, displayName: resolvedDisplayName, role }),
    providerId: "caratspun-auth",
  } as unknown as MockUser;
  return mockUser;
}

export function getDemoUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(DEMO_USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.email) return null;
    return createMockUser(parsed.email, parsed.displayName, parsed.role || "customer", parsed.uid);
  } catch {
    return null;
  }
}

export function clearDemoUserStorage(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(DEMO_USER_STORAGE_KEY);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function setDemoUser(user: User | null): void {
  if (typeof window === "undefined") return;
  if (!user) {
    clearDemoUserStorage();
  } else {
    const role: UserRole =
      (user as MockUser).role ||
      (user.email?.toLowerCase().includes("admin") ? "admin" : "customer");
    const dataToSave = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      role,
    };
    try {
      localStorage.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(dataToSave));
    } catch {
      // Ignore storage errors
    }
  }
  window.dispatchEvent(new CustomEvent(AUTH_STATE_CHANGED_EVENT, { detail: user }));
}

export async function signInDemo(
  email: string = "customer@caratspun.com",
  displayName: string = "Caratspun Client",
  role: UserRole = "customer"
): Promise<User> {
  const user = createMockUser(email, displayName, role);
  setDemoUser(user);
  return user;
}

function getErrorMessage(error: unknown, fallback: string): string {
  const code =
    typeof error === "object" && error && "code" in error
      ? String((error as { code?: string }).code)
      : "";
  const rawMessage = error instanceof Error ? error.message : "";

  if (
    code === "auth/api-key-not-valid" ||
    code === "auth/invalid-api-key" ||
    rawMessage.includes("api-key-not-valid") ||
    rawMessage.includes("invalid-api-key")
  ) {
    return "Firebase API key is invalid or not configured. Please set a valid NEXT_PUBLIC_FIREBASE_API_KEY in .env.local to enable live authentication.";
  }
  if (
    code === "auth/user-not-found" ||
    code === "auth/wrong-password" ||
    code === "auth/invalid-credential"
  ) {
    return "Invalid email or password.";
  }
  if (code === "auth/email-already-in-use") {
    return "An account with this email already exists.";
  }
  if (code === "auth/weak-password") {
    return "Password is too weak. Please use at least 8 characters.";
  }
  if (code === "auth/invalid-email") {
    return "Please enter a valid email address.";
  }
  if (code === "auth/user-disabled") {
    return "This account has been disabled. Please contact support.";
  }
  if (code === "auth/too-many-requests") {
    return "Too many failed sign-in attempts. Access temporarily locked. Please try again later.";
  }
  if (code === "auth/operation-not-allowed") {
    return "Email/Password sign-in is not enabled for this project. Please enable it in Firebase Console under Authentication > Sign-in method.";
  }
  if (code === "auth/network-request-failed") {
    return "Network connection to Firebase authentication servers failed. Please check your internet connection or network settings.";
  }
  if (code === "auth/popup-closed-by-user") {
    return "Google sign-in was closed before completion.";
  }
  if (code === "auth/unauthorized-domain") {
    return "Domain not authorized in Firebase console. Please add localhost to Authorized Domains in Firebase Authentication.";
  }
  if (rawMessage) {
    return rawMessage;
  }
  if (code) {
    return `${fallback} (${code})`;
  }
  return fallback;
}

// ─── Sign In ─────────────────────────────────────────────────────────────────

/**
 * Signs the user in with an email address and password.
 * Gracefully falls back to demo session if Firebase API key is unconfigured.
 */
export async function signIn(
  email: string,
  password: string
): Promise<UserCredential> {
  if (!isFirebaseConfigured()) {
    const demo = await signInDemo(email, email.split("@")[0]);
    return {
      user: demo,
      providerId: "demo",
      operationType: "signIn",
    } as unknown as UserCredential;
  }
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    clearDemoUserStorage();

    // Ensure Firestore profile exists in background without blocking return
    void (async () => {
      try {
        const existing = await getUserDoc(credential.user.uid);
        if (!existing) {
          await createUserDoc(credential.user, "customer");
        }
      } catch {
        // Safe background catch
      }
    })();

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(AUTH_STATE_CHANGED_EVENT, { detail: credential.user }));
    }
    return credential;
  } catch (error) {
    const code = (error as { code?: string })?.code;
    const msg = error instanceof Error ? error.message : "";
    if (
      code === "auth/api-key-not-valid" ||
      code === "auth/invalid-api-key" ||
      msg.includes("api-key-not-valid")
    ) {
      console.warn("[auth] Live Firebase API key is invalid. Falling back to demo session.");
      const demo = await signInDemo(email, email.split("@")[0]);
      return {
        user: demo,
        providerId: "demo",
        operationType: "signIn",
      } as unknown as UserCredential;
    }
    throw new Error(getErrorMessage(error, "Failed to sign in with email and password."));
  }
}

// ─── Sign Up ─────────────────────────────────────────────────────────────────

/**
 * Creates a new Firebase Auth account with email and password, then writes
 * the initial user document to Firestore under /users/{uid}.
 * Falls back to demo account if Firebase API key is unconfigured.
 */
export async function signUp(
  email: string,
  password: string,
  displayName: string
): Promise<UserCredential> {
  if (!isFirebaseConfigured()) {
    const demo = await signInDemo(email, displayName);
    return {
      user: demo,
      providerId: "demo",
      operationType: "signIn",
    } as unknown as UserCredential;
  }
  try {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    try {
      await updateProfile(credential.user, { displayName });
    } catch (profileErr) {
      console.warn("[auth] Failed to update displayName:", profileErr);
    }

    // Safely write initial Firestore user document in background so
    // slow or offline Firestore never blocks successful user registration.
    createUserDoc(credential.user, "customer", displayName).catch((docErr) => {
      console.warn("[auth] Initial user document creation deferred or timed out:", docErr);
    });

    clearDemoUserStorage();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(AUTH_STATE_CHANGED_EVENT, { detail: credential.user }));
    }
    return credential;
  } catch (error) {
    const code = (error as { code?: string })?.code;
    const msg = error instanceof Error ? error.message : "";
    if (
      code === "auth/api-key-not-valid" ||
      code === "auth/invalid-api-key" ||
      msg.includes("api-key-not-valid")
    ) {
      console.warn("[auth] Live Firebase API key is invalid. Falling back to demo session.");
      const demo = await signInDemo(email, displayName);
      return {
        user: demo,
        providerId: "demo",
        operationType: "signIn",
      } as unknown as UserCredential;
    }
    throw new Error(getErrorMessage(error, "Failed to create a new account."));
  }
}

// ─── Google Sign-In ───────────────────────────────────────────────────────────

/**
 * Opens a Google sign-in popup. If the user is signing in for the first time,
 * a Firestore user document is created automatically.
 * Falls back to demo session if Firebase API key is unconfigured.
 */
export async function signInWithGoogle(): Promise<UserCredential> {
  if (!isFirebaseConfigured()) {
    const demo = await signInDemo("google.demo@caratspun.com", "Google Demo Client");
    return {
      user: demo,
      providerId: "google.com",
      operationType: "signIn",
    } as unknown as UserCredential;
  }
  try {
    const credential = await signInWithPopup(auth, googleProvider);
    const user = credential.user;

    // Check and create doc in background so user navigation is never delayed
    void (async () => {
      try {
        const existing = await getUserDoc(user.uid);
        if (!existing) {
          await createUserDoc(user, "customer");
        }
      } catch (e) {
        console.warn("[auth] Google sign-in user document setup deferred:", e);
      }
    })();

    clearDemoUserStorage();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(AUTH_STATE_CHANGED_EVENT, { detail: credential.user }));
    }
    return credential;
  } catch (error) {
    const code = (error as { code?: string })?.code;
    const msg = error instanceof Error ? error.message : "";
    if (
      code === "auth/api-key-not-valid" ||
      code === "auth/invalid-api-key" ||
      msg.includes("api-key-not-valid")
    ) {
      console.warn("[auth] Live Firebase API key is invalid. Falling back to demo session.");
      const demo = await signInDemo("google.demo@caratspun.com", "Google Demo Client");
      return {
        user: demo,
        providerId: "google.com",
        operationType: "signIn",
      } as unknown as UserCredential;
    }
    throw new Error(getErrorMessage(error, "Failed to sign in with Google."));
  }
}

// ─── Sign Out ────────────────────────────────────────────────────────────────

/**
 * Signs the currently authenticated user out of Firebase Auth and clears demo session.
 */
export async function logOut(): Promise<void> {
  clearDemoUserStorage();
  try {
    if (isFirebaseConfigured()) {
      await signOut(auth);
    }
  } catch (error) {
    console.warn("[auth] Sign out warning:", error);
  } finally {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(AUTH_STATE_CHANGED_EVENT, { detail: null }));
    }
  }
}

// ─── Password Reset ───────────────────────────────────────────────────────────

/**
 * Sends a password-reset email to the provided address.
 */
export async function resetPassword(email: string): Promise<void> {
  if (!isFirebaseConfigured()) {
    return;
  }
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw new Error(getErrorMessage(error, "Failed to send password reset email."));
  }
}

// ─── Firestore User Document ──────────────────────────────────────────────────

/**
 * Retrieves the GCUser document for the given uid from Firestore.
 * Returns null if no document exists or on timeout.
 */
export async function getUserDoc(uid: string): Promise<GCUser | null> {
  if (!isFirebaseConfigured()) {
    const demo = getDemoUser();
    if (demo && demo.uid === uid) {
      return {
        uid: demo.uid,
        email: demo.email || "",
        displayName: demo.displayName || "",
        role: ((demo as MockUser).role as UserRole) || "customer",
        addresses: [],
        wishlistIds: [],
        recentlyViewed: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
    return null;
  }
  try {
    const ref = doc(db, USERS_COLLECTION, uid);
    const snap = await Promise.race([
      getDoc(ref),
      new Promise<null>((_, reject) => setTimeout(() => reject(new Error("Timeout")), 3000)),
    ]);
    if (snap && snap.exists()) {
      return snap.data() as GCUser;
    }
    return null;
  } catch (error) {
    console.warn("[auth] Failed or timed out loading user document:", error);
    return null;
  }
}

/**
 * Creates a new GCUser document in Firestore for the given Firebase Auth user.
 * Idempotent — calling this on an existing document merges safely via setDoc.
 * Sanitizes input to prevent undefined field values from triggering Firestore errors.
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
  if (!isFirebaseConfigured()) {
    return;
  }
  try {
    const ref = doc(db, USERS_COLLECTION, user.uid);
    let isExisting = false;
    try {
      const snap = await Promise.race([
        getDoc(ref),
        new Promise<null>((_, reject) => setTimeout(() => reject(new Error("Timeout")), 2000)),
      ]);
      isExisting = Boolean(snap && snap.exists());
    } catch {
      // If reading fails or times out, proceed to safe merge
    }

    const now = new Date().toISOString();
    const payload: Record<string, unknown> = {
      uid: user.uid,
      email: user.email || "",
      updatedAt: serverTimestamp(),
    };

    if (!isExisting) {
      payload.role = role;
      payload.createdAt = now;
      payload.addresses = [];
      payload.wishlistIds = [];
      payload.recentlyViewed = [];
    }

    const resolvedDisplayName = displayName || user.displayName;
    if (resolvedDisplayName) {
      payload.displayName = resolvedDisplayName;
    }
    if (user.photoURL) {
      payload.photoURL = user.photoURL;
    }
    if (user.phoneNumber) {
      payload.phone = user.phoneNumber;
    }

    // Strip any undefined values to prevent Firestore unsupported field value errors
    const sanitizedPayload = Object.fromEntries(
      Object.entries(payload).filter(([_, val]) => val !== undefined)
    );

    await Promise.race([
      setDoc(ref, sanitizedPayload, { merge: true }),
      new Promise<void>((_, reject) => setTimeout(() => reject(new Error("Timeout")), 2500)),
    ]);
  } catch (error) {
    console.warn("[auth] Warning creating/updating user document:", error);
    // Graceful resolution ensures user auth creation is never blocked
  }
}

// ─── Re-exports ───────────────────────────────────────────────────────────────

export { onAuthStateChanged, auth };
