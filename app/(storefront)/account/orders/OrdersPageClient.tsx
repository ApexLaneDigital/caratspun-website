'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShoppingBag,
  ArrowRight,
  Package,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
  ExternalLink,
  Search,
} from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { getUserOrders, getOrderById } from '@/lib/orders/queries';
import { formatPrice } from '@/lib/utils';
import type { Order } from '@/types/order';

function StatusBadge({ status }: { status: Order['status'] }) {
  switch (status) {
    case 'delivered':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle size={12} /> Delivered
        </span>
      );
    case 'shipped':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
          <Truck size={12} /> Shipped
        </span>
      );
    case 'processing':
    case 'confirmed':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
          <Clock size={12} /> {status === 'confirmed' ? 'Confirmed' : 'In Crafting'}
        </span>
      );
    case 'cancelled':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
          Cancelled
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-stone-100 text-stone-700">
          {status}
        </span>
      );
  }
}

export default function AccountOrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [lookupTerm, setLookupTerm] = useState('');
  const [lookupResult, setLookupResult] = useState<Order | null>(null);
  const [lookupError, setLookupError] = useState('');
  const [lookupSearching, setLookupSearching] = useState(false);

  useEffect(() => {
    async function loadOrders() {
      setLoading(true);
      try {
        if (user) {
          const fetchedOrders = await getUserOrders(user.uid, user.email || undefined);
          setOrders(fetchedOrders);
        } else {
          // Check for guest orders placed in this browser
          const fetchedOrders = await getUserOrders('guest');
          setOrders(fetchedOrders);
        }
      } catch (err) {
        const code = (err as { code?: string })?.code;
        if (code !== 'not-found') {
          console.warn('[account/orders] Failed to fetch orders:', err);
        }
      } finally {
        setLoading(false);
      }
    }

    if (!authLoading) {
      void loadOrders();
    }
  }, [user, authLoading]);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const term = lookupTerm.trim();
    if (!term) return;

    setLookupSearching(true);
    setLookupError('');
    setLookupResult(null);

    try {
      // 1. Try getOrderById (supports doc id or orderNumber)
      const found = await getOrderById(term);
      if (found) {
        setLookupResult(found);
      } else if (term.includes('@')) {
        // Try looking up by email
        const emailOrders = await getUserOrders('', term);
        if (emailOrders.length > 0 && emailOrders[0]) {
          setLookupResult(emailOrders[0]);
        } else {
          setLookupError(`No orders found matching email "${term}".`);
        }
      } else {
        setLookupError(`No order found with number or ID "${term}". Please verify and try again.`);
      }
    } catch {
      setLookupError('Unable to look up order at this time. Please try again.');
    } finally {
      setLookupSearching(false);
    }
  };

  const displayOrders = lookupResult
    ? [lookupResult, ...orders.filter((o) => o.id !== lookupResult.id)]
    : orders;

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8 border-b border-[var(--gc-border)] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-light text-[var(--gc-text)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Order History
          </h2>
          <p className="text-[var(--gc-text-muted)] text-sm">
            Track and review your fine jewelry acquisitions and bespoke commissions.
          </p>
        </div>

        {/* Order Lookup Form */}
        <form onSubmit={handleLookup} className="flex items-center gap-2 max-w-md w-full md:w-auto">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--gc-text-muted)]" />
            <input
              type="text"
              placeholder="Search by Order # or Email..."
              value={lookupTerm}
              onChange={(e) => setLookupTerm(e.target.value)}
              className="gc-input pl-9 pr-3 py-2 text-xs w-full"
            />
          </div>
          <button
            type="submit"
            disabled={lookupSearching}
            className="btn-secondary text-xs px-3 py-2 whitespace-nowrap"
          >
            {lookupSearching ? 'Searching...' : 'Find Order'}
          </button>
        </form>
      </div>

      {lookupError && (
        <div className="mb-6 p-4 rounded-sm bg-red-50 text-red-700 text-xs border border-red-200">
          {lookupError}
        </div>
      )}

      {/* Guest unauthenticated info banner */}
      {!authLoading && !user && orders.length === 0 && !lookupResult && (
        <div className="py-12 px-6 text-center border border-dashed border-[var(--gc-border)] bg-[var(--gc-surface-muted)] rounded-sm mb-8">
          <Package size={36} strokeWidth={1} className="text-[var(--gc-text-muted)] mb-4 mx-auto" />
          <h3 className="text-xl font-light text-[var(--gc-text)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Sign In to View All Your Orders
          </h3>
          <p className="text-sm text-[var(--gc-text-muted)] max-w-[420px] mx-auto mb-6">
            Log in to access your complete purchase certificates and tracked milestones, or use the search above to find any guest order.
          </p>
          <Link href="/login?redirect=/account/orders" className="btn-primary inline-flex items-center gap-2">
            Sign In
            <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Loading Skeleton */}
      {(authLoading || loading) && (
        <div className="space-y-6">
          {[1, 2].map((i) => (
            <div key={i} className="border border-[var(--gc-border)] bg-[var(--gc-surface)] p-6 rounded-sm animate-pulse space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-[var(--gc-border)]">
                <div className="h-4 bg-stone-200 w-32 rounded"></div>
                <div className="h-4 bg-stone-200 w-24 rounded"></div>
              </div>
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-stone-200 rounded"></div>
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-stone-200 w-48 rounded"></div>
                  <div className="h-3 bg-stone-200 w-32 rounded"></div>
                  <div className="h-4 bg-stone-200 w-20 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && displayOrders.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center text-center border border-dashed border-[var(--gc-border)] bg-[var(--gc-surface-muted)] rounded-sm">
          <ShoppingBag size={36} strokeWidth={1} className="text-[var(--gc-text-muted)] mb-4" />
          <h3 className="text-xl font-light text-[var(--gc-text)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            No orders found
          </h3>
          <p className="text-sm text-[var(--gc-text-muted)] max-w-[360px] mx-auto mb-8">
            You haven't placed any orders yet. Discover our handcrafted jewelry collection and elevate your moments.
          </p>
          <Link href="/shop" className="btn-primary inline-flex items-center gap-2">
            Explore Fine Jewelry
            <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Orders List */}
      {!loading && displayOrders.length > 0 && (
        <div className="space-y-6">
          {displayOrders.map((order) => {
            const dateStr = order.createdAt
              ? new Date(order.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })
              : 'Recent Order';

            return (
              <div
                key={order.id}
                className="border border-[var(--gc-border)] bg-[var(--gc-surface)] rounded-sm overflow-hidden transition-all hover:shadow-sm"
              >
                {/* Order Top Bar */}
                <div className="p-4 sm:p-5 bg-[var(--gc-surface-muted)] border-b border-[var(--gc-border)] flex flex-wrap items-center justify-between gap-4 text-sm">
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[var(--gc-text-muted)] block">Order Placed</span>
                      <span className="font-medium text-[var(--gc-text)]">{dateStr}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[var(--gc-text-muted)] block">Order Number</span>
                      <span className="font-mono font-medium text-[var(--gc-gold)]">#{order.orderNumber}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[var(--gc-text-muted)] block">Total</span>
                      <span className="font-medium text-[var(--gc-text)]">{formatPrice(order.total)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <StatusBadge status={order.status} />
                  </div>
                </div>

                {/* Items List */}
                <div className="p-5 divide-y divide-[var(--gc-border)]">
                  {order.items.map((item, idx) => (
                    <div key={`${order.id}-${idx}`} className="py-4 first:pt-0 last:pb-0 flex gap-4 items-center">
                      <div className="w-20 h-20 bg-[var(--gc-surface-muted)] border border-[var(--gc-border)] relative rounded-sm shrink-0 overflow-hidden">
                        <Image
                          src={item.productImage || '/images/hero-ring.jpg'}
                          alt={item.productName}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-[var(--gc-text)] mb-1 truncate">
                          {item.productName}
                        </h4>
                        <p className="text-xs text-[var(--gc-text-muted)] mb-2">
                          {item.material?.primaryMetal ? `${item.material.primaryMetal.toUpperCase()} ` : ''}
                          {item.size ? `· Size ${item.size}` : ''} · Qty: {item.quantity}
                        </p>
                        <p className="text-sm font-medium text-[var(--gc-gold)]">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>

                      <div>
                        <Link
                          href="/shop"
                          className="text-xs text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors inline-flex items-center gap-1"
                        >
                          View Collection <ExternalLink size={12} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Footer & Shipping info */}
                <div className="px-5 py-4 bg-[var(--gc-surface-muted)]/50 border-t border-[var(--gc-border)] flex flex-wrap justify-between items-center gap-3 text-xs text-[var(--gc-text-muted)]">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-[var(--gc-gold)] shrink-0" />
                    <span>
                      Ship to: <strong>{order.shippingAddress?.firstName} {order.shippingAddress?.lastName}</strong> ({order.shippingAddress?.city}, {order.shippingAddress?.pincode})
                    </span>
                  </div>
                  {order.trackingNumber && (
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[var(--gc-text)]">Tracking: {order.trackingNumber}</span>
                      <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px]">Insured White-Glove</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
