'use client';
import { initializeAnalytics, logEvent, isSupported, type Analytics } from 'firebase/analytics';
import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';

export const ANALYTICS_CONSENT_KEY = 'gc_cookie_consent';
export const ANALYTICS_CONSENT_EVENT = 'gc-analytics-consent-changed';

let analyticsInstance: Analytics | null = null;

const analyticsConfig = {
  apiKey: process.env.NEXT_PUBLIC_ANALYTICS_FIREBASE_API_KEY || 'AIzaSyBolF9gW6jbHrIZLhu6-yNr2efanEtZzZg',
  authDomain: process.env.NEXT_PUBLIC_ANALYTICS_FIREBASE_AUTH_DOMAIN || 'caratspun-web.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_ANALYTICS_FIREBASE_PROJECT_ID || 'caratspun-web',
  storageBucket: process.env.NEXT_PUBLIC_ANALYTICS_FIREBASE_STORAGE_BUCKET || 'caratspun-web.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_ANALYTICS_FIREBASE_MESSAGING_SENDER_ID || '783801452448',
  appId: process.env.NEXT_PUBLIC_ANALYTICS_FIREBASE_APP_ID || '1:783801452448:web:6c4303626b85e466b486c5',
  measurementId: process.env.NEXT_PUBLIC_ANALYTICS_FIREBASE_MEASUREMENT_ID || 'G-HS7KEXPKRX',
};

function getAnalyticsApp(): FirebaseApp {
  const existingApp = getApps().find((firebaseApp) => firebaseApp.name === 'caratspun-analytics');
  return existingApp || initializeApp(analyticsConfig, 'caratspun-analytics');
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    return window.localStorage.getItem(ANALYTICS_CONSENT_KEY) === 'accepted';
  } catch {
    return false;
  }
}

export async function getFirebaseAnalytics() {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return null;
  try {
    const supported = await isSupported();
    if (!supported) return null;
    if (!analyticsInstance) {
      // Firebase Analytics otherwise sends its own initial page_view. We send
      // page_view explicitly so Next.js client-side navigations are tracked too.
      analyticsInstance = initializeAnalytics(getAnalyticsApp(), {
        config: { send_page_view: false },
      });
    }
    return analyticsInstance;
  } catch {
    return null;
  }
}

export async function trackPageView(path: string) {
  try {
    const analytics = await getFirebaseAnalytics();
    if (!analytics) return;
    logEvent(analytics, 'page_view', { page_path: path });
  } catch {
    // Fail silently if analytics fails or is blocked
  }
}

export function notifyAnalyticsConsentChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(ANALYTICS_CONSENT_EVENT));
  }
}

export async function trackEvent(eventName: string, params?: Record<string, unknown>) {
  try {
    const analytics = await getFirebaseAnalytics();
    if (!analytics) return;
    logEvent(analytics, eventName, params);
  } catch {
    // Fail silently if analytics fails or is blocked
  }
}
