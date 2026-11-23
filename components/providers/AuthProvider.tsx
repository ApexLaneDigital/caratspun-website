'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { auth, isFirebaseConfigured } from '@/lib/firebase/client';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { getDemoUser, clearDemoUserStorage, AUTH_STATE_CHANGED_EVENT } from '@/lib/firebase/auth';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isConfigured: boolean;
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  isConfigured: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isConfigured, setIsConfigured] = useState(false);

  useEffect(() => {
    const configured = isFirebaseConfigured();
    setIsConfigured(configured);

    // Initial check: if Firebase user is already cached or demo session exists
    if (auth.currentUser) {
      setUser(auth.currentUser);
      setLoading(false);
    } else {
      const initialDemoUser = getDemoUser();
      if (initialDemoUser) {
        setUser(initialDemoUser);
        setLoading(false);
      }
    }

    // Listen for custom auth events (fallback/demo login, live login sync & logout)
    const handleCustomAuth = (event: Event) => {
      const customEvent = event as CustomEvent<User | null>;
      setUser(customEvent.detail ?? null);
      setLoading(false);
    };
    window.addEventListener(AUTH_STATE_CHANGED_EVENT, handleCustomAuth);

    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        if (firebaseUser) {
          setUser(firebaseUser);
          clearDemoUserStorage();
        } else {
          const currentDemo = getDemoUser();
          setUser(currentDemo);
        }
        setLoading(false);
      },
      (error) => {
        console.warn('[auth] onAuthStateChanged error:', error);
        const currentDemo = getDemoUser();
        setUser(currentDemo);
        setLoading(false);
      }
    );

    // Liveness guarantee: ensure loading state never hangs indefinitely
    const safetyTimeout = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => {
      clearTimeout(safetyTimeout);
      window.removeEventListener(AUTH_STATE_CHANGED_EVENT, handleCustomAuth);
      unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isConfigured }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
