// Carat Spun — Firestore Order Management & Queries
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { Order, OrderItem, ShippingAddress } from '@/types/order';

export interface CreateOrderInput {
  userId?: string;
  userEmail: string;
  userPhone: string;
  items: OrderItem[];
  subtotal: number;
  discount?: number;
  shippingCharge?: number;
  tax?: number;
  total: number;
  couponCode?: string;
  couponDiscount?: number;
  shippingAddress: ShippingAddress;
  paymentMethod?: string;
  paymentId?: string;
  giftPackaging?: boolean;
  giftMessage?: string;
  notes?: string;
}

const ORDERS_COLLECTION = 'orders';
const LOCAL_ORDERS_PREFIX = 'gc_user_orders_';
const LOCAL_ALL_ORDERS = 'gc_all_orders';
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
 * Creates and persists a new order to Firestore (/orders collection).
 * Also writes to local storage to ensure instant offline & demo liveness.
 */
export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const orderId =
    'ord_' +
    Math.random().toString(36).substring(2, 9) +
    Date.now().toString(36);
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  const orderNumber = `GC-${new Date().getFullYear()}-${randomNum}`;
  const now = new Date().toISOString();
  const deliveryDate = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString(
    'en-IN',
    { day: 'numeric', month: 'short', year: 'numeric' }
  );

  const normalizedEmail = (input.userEmail || '').trim().toLowerCase();
  const normalizedPhone = (input.userPhone || '').trim();

  const newOrder: Order & { customerEmail?: string; customerPhone?: string } = {
    id: orderId,
    orderNumber,
    userId: input.userId || 'guest',
    userEmail: normalizedEmail,
    customerEmail: normalizedEmail,
    userPhone: normalizedPhone,
    customerPhone: normalizedPhone,
    items: input.items,
    subtotal: input.subtotal,
    discount: input.discount ?? 0,
    shippingCharge: input.shippingCharge ?? 0,
    tax: input.tax ?? 0,
    total: input.total,
    couponCode: input.couponCode || '',
    couponDiscount: input.couponDiscount ?? 0,
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: input.paymentMethod || 'Razorpay / Prepaid Card',
    paymentId: input.paymentId || `pay_${Math.random().toString(36).substring(2, 10)}`,
    shippingAddress: input.shippingAddress,
    giftPackaging: Boolean(input.giftPackaging),
    giftMessage: input.giftMessage || '',
    estimatedDelivery: deliveryDate,
    trackingNumber: `GC-EXP-${Math.floor(10000000 + Math.random() * 90000000)}`,
    notes: input.notes || '',
    createdAt: now,
    updatedAt: now,
  };

  // Deep-sanitize to eliminate any undefined values in nested objects/arrays
  const cleanOrder = deepSanitize(newOrder);

  // 1. Write to Firestore /orders collection if configured
  if (isFirebaseConfigured()) {
    try {
      const orderDocRef = doc(db, ORDERS_COLLECTION, orderId);
      await withTimeout(setDoc(orderDocRef, cleanOrder));
    } catch (err) {
      console.warn('[orders] Firestore order write deferred or failed:', err);
    }
  }

  // 2. Persist to local backup storage (ensures immediate synchronization)
  if (typeof window !== 'undefined') {
    try {
      const userKey = `${LOCAL_ORDERS_PREFIX}${newOrder.userId}`;
      const existingUserOrders: Order[] = JSON.parse(
        localStorage.getItem(userKey) || '[]'
      );
      localStorage.setItem(userKey, JSON.stringify([cleanOrder, ...existingUserOrders]));

      const allOrders: Order[] = JSON.parse(
        localStorage.getItem(LOCAL_ALL_ORDERS) || '[]'
      );
      localStorage.setItem(LOCAL_ALL_ORDERS, JSON.stringify([cleanOrder, ...allOrders]));
    } catch {
      // Local storage unavailable or quota reached
    }
  }

  // 3. Save shipping address to user's saved addresses in background if signed in
  if (isFirebaseConfigured() && input.userId && input.userId !== 'guest') {
    const targetUserId = input.userId;
    void (async () => {
      try {
        const userRef = doc(db, 'users', targetUserId);
        const userSnap = await withTimeout(getDoc(userRef));
        if (userSnap.exists()) {
          const userData = userSnap.data();
          const existingAddresses = (userData.addresses as ShippingAddress[]) || [];
          const isDuplicate = existingAddresses.some(
            (a) =>
              a.line1?.toLowerCase().trim() === input.shippingAddress.line1?.toLowerCase().trim() &&
              a.pincode === input.shippingAddress.pincode
          );
          if (!isDuplicate) {
            const updatedAddresses = deepSanitize([...existingAddresses, input.shippingAddress]);
            await withTimeout(
              setDoc(
                userRef,
                {
                  addresses: updatedAddresses,
                  updatedAt: now,
                },
                { merge: true }
              )
            );
          }
        }
      } catch (addrErr) {
        console.warn('[orders] Could not sync address to user profile:', addrErr);
      }
    })();
  }

  return cleanOrder as Order;
}

/**
 * Retrieves orders for a specific user.
 * Queries Firestore /orders collection by userId and customerEmail,
 * merging with local cache to guarantee consistent data recovery.
 */
export async function getUserOrders(
  userId: string,
  userEmail?: string
): Promise<Order[]> {
  const ordersMap = new Map<string, Order>();
  const normalizedEmail = userEmail?.trim().toLowerCase();

  // 1. Fetch from Firestore by userId and customerEmail if configured
  if (isFirebaseConfigured()) {
    if (userId && userId !== 'guest') {
      try {
        const ordersCol = collection(db, ORDERS_COLLECTION);
        const qUser = query(ordersCol, where('userId', '==', userId));
        const snap = await withTimeout(getDocs(qUser));
        snap.forEach((d) => {
          const data = d.data() as Order;
          ordersMap.set(data.id || d.id, { ...data, id: data.id || d.id });
        });
      } catch (err) {
        const code = (err as { code?: string })?.code;
        if (code !== 'not-found') {
          console.warn('[orders] Error querying Firestore orders by userId:', err);
        }
      }
    }

    if (normalizedEmail) {
      try {
        const ordersCol = collection(db, ORDERS_COLLECTION);
        const qEmail = query(ordersCol, where('userEmail', '==', normalizedEmail));
        const snapEmail = await withTimeout(getDocs(qEmail));
        snapEmail.forEach((d) => {
          const data = d.data() as Order;
          ordersMap.set(data.id || d.id, { ...data, id: data.id || d.id });
        });
      } catch (err) {
        const code = (err as { code?: string })?.code;
        if (code !== 'not-found') {
          console.warn('[orders] Error querying Firestore orders by userEmail:', err);
        }
      }

      try {
        const ordersCol = collection(db, ORDERS_COLLECTION);
        const qCustomer = query(ordersCol, where('customerEmail', '==', normalizedEmail));
        const snapCustomer = await withTimeout(getDocs(qCustomer));
        snapCustomer.forEach((d) => {
          const data = d.data() as Order;
          ordersMap.set(data.id || d.id, { ...data, id: data.id || d.id });
        });
      } catch {
        // Safe fallback if customerEmail field does not have composite index
      }
    }
  }

  // 3. Fallback / Merge with local storage backup
  if (typeof window !== 'undefined') {
    try {
      if (userId && userId !== 'guest') {
        const userKey = `${LOCAL_ORDERS_PREFIX}${userId}`;
        const localUserOrders: Order[] = JSON.parse(
          localStorage.getItem(userKey) || '[]'
        );
        localUserOrders.forEach((o) => {
          if (!ordersMap.has(o.id)) {
            ordersMap.set(o.id, o);
          }
        });
      }

      // Merge local guest orders if email matches
      const guestKey = `${LOCAL_ORDERS_PREFIX}guest`;
      const localGuestOrders: Order[] = JSON.parse(
        localStorage.getItem(guestKey) || '[]'
      );
      localGuestOrders.forEach((o) => {
        const matchesEmail = normalizedEmail && (
          o.userEmail?.toLowerCase() === normalizedEmail ||
          (o as any).customerEmail?.toLowerCase() === normalizedEmail
        );
        if (matchesEmail && !ordersMap.has(o.id)) {
          ordersMap.set(o.id, o);
        }
      });

      // Merge global orders backup
      const allOrders: Order[] = JSON.parse(
        localStorage.getItem(LOCAL_ALL_ORDERS) || '[]'
      );
      allOrders.forEach((o) => {
        const matchesEmail = normalizedEmail && (
          o.userEmail?.toLowerCase() === normalizedEmail ||
          (o as any).customerEmail?.toLowerCase() === normalizedEmail
        );
        const matchesUserId = userId && userId !== 'guest' && o.userId === userId;
        if ((matchesEmail || matchesUserId) && !ordersMap.has(o.id)) {
          ordersMap.set(o.id, o);
        }
      });
    } catch {
      // Storage unavailable
    }
  }

  // Sort descending by createdAt (latest first)
  const orders = Array.from(ordersMap.values());
  orders.sort((a, b) => {
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return timeB - timeA;
  });

  return orders;
}

/**
 * Fetches an individual order by document ID or human-readable order number.
 */
export async function getOrderById(orderIdOrNumber: string): Promise<Order | null> {
  const queryTerm = (orderIdOrNumber || '').trim();
  if (!queryTerm) return null;

  // 1. Direct document lookup by doc ID if configured
  if (isFirebaseConfigured()) {
    try {
      const orderDocRef = doc(db, ORDERS_COLLECTION, queryTerm);
      const snap = await withTimeout(getDoc(orderDocRef));
      if (snap.exists()) {
        return { id: snap.id, ...snap.data() } as Order;
      }
    } catch (err) {
      console.warn('[orders] Error fetching order by ID from Firestore:', err);
    }

    // 2. Query by orderNumber if direct ID did not match
    try {
      const ordersCol = collection(db, ORDERS_COLLECTION);
      const qNum = query(ordersCol, where('orderNumber', '==', queryTerm.toUpperCase()));
      const snapNum = await withTimeout(getDocs(qNum));
      if (!snapNum.empty && snapNum.docs[0]) {
        const d = snapNum.docs[0];
        return { id: d.id, ...d.data() } as Order;
      }
    } catch (err) {
      console.warn('[orders] Error querying order by orderNumber:', err);
    }
  }

  // 3. Fallback to localStorage
  if (typeof window !== 'undefined') {
    try {
      const allOrders: Order[] = JSON.parse(
        localStorage.getItem(LOCAL_ALL_ORDERS) || '[]'
      );
      const found = allOrders.find(
        (o) =>
          o.id === queryTerm ||
          o.orderNumber?.toUpperCase() === queryTerm.toUpperCase()
      );
      if (found) return found;
    } catch {
      // ignore
    }
  }

  return null;
}

/**
 * Retrieves all orders for the administrative portal.
 */
export async function getAllOrders(): Promise<Order[]> {
  const ordersMap = new Map<string, Order>();

  if (isFirebaseConfigured()) {
    try {
      const ordersCol = collection(db, ORDERS_COLLECTION);
      const snap = await withTimeout(getDocs(ordersCol));
      snap.forEach((d) => {
        const data = d.data() as Order;
        ordersMap.set(data.id || d.id, { ...data, id: data.id || d.id });
      });
    } catch (err) {
      console.warn('[orders] Error querying all Firestore orders:', err);
    }
  }

  if (typeof window !== 'undefined') {
    try {
      const allOrders: Order[] = JSON.parse(
        localStorage.getItem(LOCAL_ALL_ORDERS) || '[]'
      );
      allOrders.forEach((o) => {
        if (!ordersMap.has(o.id)) {
          ordersMap.set(o.id, o);
        }
      });
    } catch {
      // ignore
    }
  }

  const orders = Array.from(ordersMap.values());
  orders.sort((a, b) => {
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return timeB - timeA;
  });

  return orders;
}
