import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import { isFirebaseConfigured } from '../lib/firebase/client';
import {
  createMockUser,
  getDemoUser,
  setDemoUser,
  clearDemoUserStorage,
  signInDemo,
  signIn,
  signUp,
  logOut,
  getUserDoc,
  createUserDoc,
  DEMO_USER_STORAGE_KEY,
  AUTH_STATE_CHANGED_EVENT,
} from '../lib/firebase/auth';

describe('Caratspun Auth System & Fallbacks', () => {
  const originalEnv = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY = originalEnv;
    localStorage.clear();
  });

  describe('isFirebaseConfigured', () => {
    it('returns false for dummy, placeholder, or short keys', () => {
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'replace-with-your-web-api-key';
      expect(isFirebaseConfigured()).toBe(false);

      process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'your-api-key';
      expect(isFirebaseConfigured()).toBe(false);

      process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'dummy';
      expect(isFirebaseConfigured()).toBe(false);

      process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'placeholder_key';
      expect(isFirebaseConfigured()).toBe(false);

      process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'short';
      expect(isFirebaseConfigured()).toBe(false);

      process.env.NEXT_PUBLIC_FIREBASE_API_KEY = '';
      expect(isFirebaseConfigured()).toBe(false);

      delete process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      expect(isFirebaseConfigured()).toBe(true);
    });

    it('returns true for a plausible valid API key', () => {
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'AIzaSyA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5';
      expect(isFirebaseConfigured()).toBe(true);
    });
  });

  describe('Demo User Creation & Hydration', () => {
    it('creates mock user with roles and idToken methods', async () => {
      const admin = createMockUser('admin@caratspun.com', 'Admin User', 'admin');
      expect(admin.role).toBe('admin');
      expect(admin.email).toBe('admin@caratspun.com');
      expect(admin.displayName).toBe('Admin User');
      expect(typeof admin.getIdToken).toBe('function');
      expect(await admin.getIdToken()).toBe('mock-id-token');

      const tokenResult = await admin.getIdTokenResult();
      expect(tokenResult.claims.role).toBe('admin');
    });

    it('persists and fully rehydrates demo user across reloads', async () => {
      await signInDemo('storemanager@caratspun.com', 'Manager One', 'store_manager');

      // Verify stored in localStorage
      const raw = localStorage.getItem(DEMO_USER_STORAGE_KEY);
      expect(raw).toBeTruthy();
      const parsed = JSON.parse(raw!);
      expect(parsed.email).toBe('storemanager@caratspun.com');
      expect(parsed.role).toBe('store_manager');

      // Rehydrate as if page refreshed
      const rehydrated = getDemoUser();
      expect(rehydrated).not.toBeNull();
      expect(rehydrated?.email).toBe('storemanager@caratspun.com');
      expect((rehydrated as any)?.role).toBe('store_manager');
      expect(typeof rehydrated?.getIdToken).toBe('function');
      expect(await rehydrated?.getIdToken()).toBe('mock-id-token');
    });

    it('clears demo session on logOut', async () => {
      await signInDemo('client@caratspun.com', 'Client User', 'customer');
      expect(getDemoUser()).not.toBeNull();

      await logOut();
      expect(getDemoUser()).toBeNull();
      expect(localStorage.getItem(DEMO_USER_STORAGE_KEY)).toBeNull();
    });

    it('clearDemoUserStorage removes local storage without dispatching null event', async () => {
      let eventFired = false;
      const handler = () => {
        eventFired = true;
      };
      window.addEventListener(AUTH_STATE_CHANGED_EVENT, handler);

      await signInDemo('silent@caratspun.com', 'Silent User');
      expect(getDemoUser()).not.toBeNull();

      eventFired = false;
      clearDemoUserStorage();
      expect(localStorage.getItem(DEMO_USER_STORAGE_KEY)).toBeNull();
      expect(eventFired).toBe(false);

      window.removeEventListener(AUTH_STATE_CHANGED_EVENT, handler);
    });
  });

  describe('Unconfigured & Fallback Sign-In and Sign-Up Flows', () => {
    beforeEach(() => {
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'replace-with-your-web-api-key';
    });

    it('signIn gracefully returns demo session when unconfigured', async () => {
      const cred = await signIn('customer@example.com', 'password123');
      expect(cred.user).toBeDefined();
      expect(cred.user.email).toBe('customer@example.com');
      expect(getDemoUser()?.email).toBe('customer@example.com');
    });

    it('signUp gracefully creates demo session and updates profile when unconfigured', async () => {
      const cred = await signUp('newuser@example.com', 'password123', 'Aurelia Crown');
      expect(cred.user).toBeDefined();
      expect(cred.user.email).toBe('newuser@example.com');
      expect(cred.user.displayName).toBe('Aurelia Crown');
      expect(getDemoUser()?.email).toBe('newuser@example.com');
    });
  });

  describe('User Document Queries in Demo Mode', () => {
    it('returns matching GCUser profile for demo user when Firebase is unconfigured', async () => {
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'replace-with-your-web-api-key';
      const user = await signInDemo('vip@caratspun.com', 'VIP Customer', 'customer');

      const doc = await getUserDoc(user.uid);
      expect(doc).not.toBeNull();
      expect(doc?.email).toBe('vip@caratspun.com');
      expect(doc?.displayName).toBe('VIP Customer');
      expect(doc?.role).toBe('customer');
    });

    it('gracefully completes createUserDoc when unconfigured without throwing', async () => {
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY = 'replace-with-your-web-api-key';
      const user = createMockUser('test@caratspun.com', 'Test User', 'customer');

      await expect(createUserDoc(user, 'customer')).resolves.not.toThrow();
    });
  });

  describe('Redirect Loop Protection Logic', () => {
    const sanitizeRedirect = (param: string | null, defaultTarget: string = '/account'): string => {
      if (!param) return defaultTarget;
      const firstPart = param.split('?')[0] ?? '';
      const clean = firstPart.replace(/\/+$/, '');
      if (clean === '/login' || clean === '/register' || clean === '/forgot-password') {
        return defaultTarget;
      }
      return param;
    };

    it('intercepts /login, /register, and /forgot-password redirects to prevent loops', () => {
      expect(sanitizeRedirect('/login', '/account')).toBe('/account');
      expect(sanitizeRedirect('/login?redirect=/account', '/account')).toBe('/account');
      expect(sanitizeRedirect('/register', '/account')).toBe('/account');
      expect(sanitizeRedirect('/register?foo=bar', '/account')).toBe('/account');
      expect(sanitizeRedirect('/forgot-password', '/account')).toBe('/account');
    });

    it('preserves valid storefront routes such as /account, /orders, /checkout, and /admin', () => {
      expect(sanitizeRedirect('/account', '/account')).toBe('/account');
      expect(sanitizeRedirect('/account/orders', '/account')).toBe('/account/orders');
      expect(sanitizeRedirect('/checkout', '/account')).toBe('/checkout');
      expect(sanitizeRedirect('/admin', '/account')).toBe('/admin');
    });
  });
});
