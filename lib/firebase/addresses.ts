// Carat Spun — Firestore Address Management
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './client';
import type { Address } from '@/types/user';

const LOCAL_ADDRESSES_PREFIX = 'gc_user_addresses_';
const DEFAULT_NETWORK_TIMEOUT_MS = 10000;

function deepSanitize<T>(data: T): T {
  if (data === null || data === undefined) return data;
  return JSON.parse(JSON.stringify(data));
}

function withTimeout<T>(promise: Promise<T>, ms: number = DEFAULT_NETWORK_TIMEOUT_MS): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Firestore request timed out')), ms)
    ),
  ]);
}

/**
 * Retrieves saved delivery/billing addresses for a specific user from Firestore.
 */
export async function getUserAddresses(userId: string): Promise<Address[]> {
  if (!userId || userId === 'guest') {
    return getLocalAddresses('guest');
  }

  if (isFirebaseConfigured()) {
    try {
      const userDocRef = doc(db, 'users', userId);
      const snap = await withTimeout(getDoc(userDocRef));
      if (snap.exists()) {
        const data = snap.data();
        const addresses = (data.addresses as Address[]) || [];
        if (addresses.length > 0) {
          setLocalAddresses(userId, addresses);
          return addresses;
        }
      }
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code !== 'not-found') {
        console.warn('[addresses] Error querying Firestore addresses:', err);
      }
    }
  }

  return getLocalAddresses(userId);
}

/**
 * Adds or updates an address for a specific user in Firestore.
 */
export async function saveUserAddress(
  userId: string,
  addressInput: Omit<Address, 'id'> & { id?: string }
): Promise<Address[]> {
  const addressId =
    addressInput.id ||
    'addr_' +
    Math.random().toString(36).substring(2, 9);

  const currentAddresses = await getUserAddresses(userId);

  let updatedList: Address[];
  const existingIndex = currentAddresses.findIndex((a) => a.id === addressId);

  const formattedAddress: Address = {
    ...addressInput,
    id: addressId,
    country: addressInput.country || 'India',
    isDefault: Boolean(addressInput.isDefault),
  };

  if (formattedAddress.isDefault) {
    // If setting as default, clear default from other addresses
    currentAddresses.forEach((a) => {
      a.isDefault = false;
    });
  }

  if (existingIndex >= 0) {
    updatedList = [...currentAddresses];
    updatedList[existingIndex] = formattedAddress;
  } else {
    // If this is the only address, make it default
    if (currentAddresses.length === 0) {
      formattedAddress.isDefault = true;
    }
    updatedList = [...currentAddresses, formattedAddress];
  }

  // Update local storage
  setLocalAddresses(userId, updatedList);

  // Update Firestore if user is not guest and Firebase is configured
  if (isFirebaseConfigured() && userId && userId !== 'guest') {
    try {
      const userDocRef = doc(db, 'users', userId);
      const cleanList = deepSanitize(updatedList);
      await withTimeout(
        setDoc(
          userDocRef,
          {
            addresses: cleanList,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        )
      );
    } catch (err) {
      console.warn('[addresses] Error saving address to Firestore:', err);
    }
  }

  return updatedList;
}

/**
 * Deletes a saved address by ID from Firestore.
 */
export async function deleteUserAddress(
  userId: string,
  addressId: string
): Promise<Address[]> {
  const currentAddresses = await getUserAddresses(userId);
  const updatedList = currentAddresses.filter((a) => a.id !== addressId);

  // If deleted address was default and other addresses exist, set first as default
  if (updatedList.length > 0 && !updatedList.some((a) => a.isDefault)) {
    if (updatedList[0]) {
      updatedList[0].isDefault = true;
    }
  }

  setLocalAddresses(userId, updatedList);

  if (isFirebaseConfigured() && userId && userId !== 'guest') {
    try {
      const userDocRef = doc(db, 'users', userId);
      const cleanList = deepSanitize(updatedList);
      await withTimeout(
        setDoc(
          userDocRef,
          {
            addresses: cleanList,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        )
      );
    } catch (err) {
      console.warn('[addresses] Error deleting address from Firestore:', err);
    }
  }

  return updatedList;
}

/**
 * Sets an existing address as default in Firestore.
 */
export async function setDefaultUserAddress(
  userId: string,
  addressId: string
): Promise<Address[]> {
  const currentAddresses = await getUserAddresses(userId);
  const updatedList = currentAddresses.map((a) => ({
    ...a,
    isDefault: a.id === addressId,
  }));

  setLocalAddresses(userId, updatedList);

  if (isFirebaseConfigured() && userId && userId !== 'guest') {
    try {
      const userDocRef = doc(db, 'users', userId);
      const cleanList = deepSanitize(updatedList);
      await withTimeout(
        setDoc(
          userDocRef,
          {
            addresses: cleanList,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        )
      );
    } catch (err) {
      console.warn('[addresses] Error updating default address in Firestore:', err);
    }
  }

  return updatedList;
}

function getLocalAddresses(userId: string): Address[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(`${LOCAL_ADDRESSES_PREFIX}${userId}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setLocalAddresses(userId: string, addresses: Address[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(
      `${LOCAL_ADDRESSES_PREFIX}${userId}`,
      JSON.stringify(addresses)
    );
  } catch {
    // ignore
  }
}
