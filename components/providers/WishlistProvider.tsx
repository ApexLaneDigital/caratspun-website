'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthProvider';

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

  // In a real app, this would fetch from Firestore based on the user's ID
  useEffect(() => {
    const loadWishlist = () => {
      setLoading(true);
      if (user) {
        // Mock fetch from db
        const saved = localStorage.getItem(`gc_wishlist_${user.uid}`);
        if (saved) setWishlistIds(JSON.parse(saved));
      } else {
        // Guest fallback (optional)
        const saved = localStorage.getItem('gc_wishlist_guest');
        if (saved) setWishlistIds(JSON.parse(saved));
      }
      setLoading(false);
    };
    
    loadWishlist();
  }, [user]);

  const saveToStorage = (newIds: string[]) => {
    setWishlistIds(newIds);
    if (user) {
      localStorage.setItem(`gc_wishlist_${user.uid}`, JSON.stringify(newIds));
      // In a real app, also sync to Firestore:
      // updateDoc(doc(db, 'users', user.uid), { wishlistIds: newIds });
    } else {
      localStorage.setItem('gc_wishlist_guest', JSON.stringify(newIds));
    }
  };

  const addToWishlist = (productId: string) => {
    if (!wishlistIds.includes(productId)) {
      saveToStorage([...wishlistIds, productId]);
    }
  };

  const removeFromWishlist = (productId: string) => {
    saveToStorage(wishlistIds.filter(id => id !== productId));
  };

  const isInWishlist = (productId: string) => {
    return wishlistIds.includes(productId);
  };

  return (
    <WishlistContext.Provider value={{ wishlistIds, addToWishlist, removeFromWishlist, isInWishlist, loading }}>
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
