'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthProvider';
import { db } from '@/lib/firebase/client';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface WishlistContextType {
  wishlistIds: string[];
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  loading: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Sync wishlist from local storage and Firestore
  useEffect(() => {
    let isCancelled = false;

    async function loadWishlist() {
      setLoading(true);
      let initialIds: string[] = [];

      if (user) {
        const saved = localStorage.getItem(`gc_wishlist_${user.uid}`);
        if (saved) {
          try {
            initialIds = JSON.parse(saved);
          } catch {
            initialIds = [];
          }
        }
        setWishlistIds(initialIds);

        // Fetch user wishlist from Firestore
        try {
          const userDocRef = doc(db, 'users', user.uid);
          const snap = await getDoc(userDocRef);
          if (snap.exists() && !isCancelled) {
            const data = snap.data();
            const remoteIds: string[] = Array.isArray(data.wishlistIds) ? data.wishlistIds : [];
            const merged = Array.from(new Set([...initialIds, ...remoteIds]));
            setWishlistIds(merged);
            localStorage.setItem(`gc_wishlist_${user.uid}`, JSON.stringify(merged));

            // Sync back merged set to Firestore if local items were newly merged
            if (merged.length !== remoteIds.length) {
              await setDoc(
                userDocRef,
                { wishlistIds: merged, updatedAt: new Date().toISOString() },
                { merge: true }
              );
            }
          }
        } catch (err) {
          console.warn('[wishlist] Firestore load warning:', err);
        }
      } else {
        const saved = localStorage.getItem('gc_wishlist_guest');
        if (saved) {
          try {
            initialIds = JSON.parse(saved);
          } catch {
            initialIds = [];
          }
        }
        if (!isCancelled) {
          setWishlistIds(initialIds);
        }
      }

      if (!isCancelled) {
        setLoading(false);
      }
    }

    void loadWishlist();

    return () => {
      isCancelled = true;
    };
  }, [user]);

  const saveToStorage = (newIds: string[]) => {
    setWishlistIds(newIds);
    if (user) {
      try {
        localStorage.setItem(`gc_wishlist_${user.uid}`, JSON.stringify(newIds));
      } catch {
        // storage quota
      }
      // Sync to Firestore
      try {
        const userDocRef = doc(db, 'users', user.uid);
        void setDoc(
          userDocRef,
          { wishlistIds: newIds, updatedAt: new Date().toISOString() },
          { merge: true }
        ).catch((err) => {
          console.warn('[wishlist] Firestore save warning:', err);
        });
      } catch (err) {
        console.warn('[wishlist] Firestore sync error:', err);
      }
    } else {
      try {
        localStorage.setItem('gc_wishlist_guest', JSON.stringify(newIds));
      } catch {
        // storage quota
      }
    }
  };

  const addToWishlist = (productId: string) => {
    if (!wishlistIds.includes(productId)) {
      saveToStorage([...wishlistIds, productId]);
    }
  };

  const removeFromWishlist = (productId: string) => {
    saveToStorage(wishlistIds.filter((id) => id !== productId));
  };

  const isInWishlist = (productId: string) => {
    return wishlistIds.includes(productId);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlistIds, addToWishlist, removeFromWishlist, isInWishlist, loading }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
