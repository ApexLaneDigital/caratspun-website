'use client';
import { getAnalytics, logEvent, isSupported } from 'firebase/analytics';
import { app } from './client';

let analyticsInstance: ReturnType<typeof getAnalytics> | null = null;

export async function getFirebaseAnalytics() {
  if (typeof window === 'undefined') return null;
  try {
    const supported = await isSupported();
    if (!supported) return null;
    if (!analyticsInstance) {
      analyticsInstance = getAnalytics(app);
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

export async function trackEvent(eventName: string, params?: Record<string, unknown>) {
  try {
    const analytics = await getFirebaseAnalytics();
    if (!analytics) return;
    logEvent(analytics, eventName, params);
  } catch {
    // Fail silently if analytics fails or is blocked
  }
}
