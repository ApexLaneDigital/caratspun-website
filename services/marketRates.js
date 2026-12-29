import { doc, onSnapshot } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';

export const EMPTY_MARKET_RATES = {
  gold: { status: 'unavailable' },
  silver: { status: 'unavailable' },
  diamond: { status: 'unavailable' },
};

/** @typedef {{ gold?: Record<string, unknown>, silver?: Record<string, unknown>, diamond?: Record<string, unknown> }} MarketRates */

/** Subscribe to the single public market snapshot. Returns the Firestore unsubscribe function. */
/**
 * @param {(value: MarketRates) => void} onValue
 * @param {(error: Error) => void} [onError]
 * @returns {() => void}
 */
export function subscribeToMarketRates(onValue, onError) {
  if (!isFirebaseConfigured()) {
    onError?.(new Error('Market rates are not configured.'));
    return () => {};
  }
  return onSnapshot(
    doc(db, 'market_rates', 'current'),
    (snapshot) => onValue(snapshot.exists() ? /** @type {MarketRates} */ (snapshot.data()) : EMPTY_MARKET_RATES),
    (error) => onError?.(error),
  );
}
