import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from './firebaseConfig.js';

const USERS_COLLECTION = 'users';

export async function registerUser(email, password, profile = {}) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const displayName = profile.displayName || userCredential.user.displayName || '';

  if (displayName) {
    await updateProfile(userCredential.user, { displayName });
  }

  await writeUserProfile(userCredential.user.uid, {
    uid: userCredential.user.uid,
    email: userCredential.user.email || email,
    displayName,
    photoURL: userCredential.user.photoURL || '',
    phone: userCredential.user.phoneNumber || '',
    role: 'customer',
    ...profile,
  });

  return userCredential;
}

export async function loginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function logoutUser() {
  return signOut(auth);
}

export async function readUserProfile(userId) {
  const ref = doc(db, USERS_COLLECTION, userId);
  const snapshot = await getDoc(ref);
  return snapshot.exists() ? snapshot.data() : null;
}

export async function writeUserProfile(userId, profile) {
  const ref = doc(db, USERS_COLLECTION, userId);
  const payload = {
    ...profile,
    updatedAt: serverTimestamp(),
  };

  if (!profile.createdAt) {
    payload.createdAt = serverTimestamp();
  }

  await setDoc(ref, payload, { merge: true });
  return payload;
}

export { auth, db };
