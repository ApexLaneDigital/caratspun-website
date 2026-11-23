'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { useWishlist } from '@/components/providers/WishlistProvider';
import { getUserOrders } from '@/lib/orders/queries';
import { getUserAddresses } from '@/lib/firebase/addresses';
import { formatPrice } from '@/lib/utils';
import type { Order } from '@/types/order';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Package, Heart, MapPin, Truck, CheckCircle, Clock } from 'lucide-react';

function OrderMiniBadge({ status }: { status: Order['status'] }) {
  switch (status) {
    case 'delivered':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle size={10} /> Delivered
        </span>
      );
    case 'shipped':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-blue-50 text-blue-700 border border-blue-200">
          <Truck size={10} /> Shipped
        </span>
      );
    case 'processing':
    case 'confirmed':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
          <Clock size={10} /> {status === 'confirmed' ? 'Confirmed' : 'Crafting'}
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-stone-100 text-stone-700">
          {status}
        </span>
      );
  }
}

export default function AccountOverviewPage() {
  const { user, loading: authLoading } = useAuth();
  const { wishlistIds } = useWishlist();
  const [orders, setOrders] = useState<Order[]>([]);
  const [addressCount, setAddressCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Client';

  useEffect(() => {
    let isCancelled = false;

    async function loadData() {
      if (!user) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const [userOrders, userAddrs] = await Promise.all([
          getUserOrders(user.uid, user.email || undefined),
          getUserAddresses(user.uid),
        ]);
        if (!isCancelled) {
          setOrders(userOrders);
          setAddressCount(userAddrs.length);
        }
      } catch (err) {
        console.warn('[account] Failed to load user overview data:', err);
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    if (!authLoading) {
      void loadData();
    }

    return () => {
      isCancelled = true;
    };
  }, [user, authLoading]);

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-10">
        <h2 className="text-3xl font-light text-[var(--gc-text)] mb-3" style={{ fontFamily: 'var(--font-display)' }}>
          Welcome back, {displayName}
        </h2>
        <p className="text-[var(--gc-text-muted)] text-sm">
          Manage your orders, track deliveries, and discover personalised recommendations.
        </p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
        <Link 
          href="/account/orders"
          className="p-6 border border-[var(--gc-border)] bg-[var(--gc-surface)] hover:border-[var(--gc-gold)] transition-colors group"
        >
          <div className="w-10 h-10 rounded-full bg-[var(--gc-surface-muted)] flex items-center justify-center mb-4 group-hover:bg-[#B8975A]/15 transition-colors">
            <Package size={18} className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors" strokeWidth={1.5} />
          </div>
          <h3 className="text-sm font-[500] text-[var(--gc-text)] mb-1">Recent Orders</h3>
          <p className="text-xs text-[var(--gc-text-muted)]">
            {loading ? 'Checking orders...' : orders.length > 0 ? `${orders.length} orders placed` : 'Track your latest purchases'}
          </p>
        </Link>
        
        <Link 
          href="/account/wishlist"
          className="p-6 border border-[var(--gc-border)] bg-[var(--gc-surface)] hover:border-[var(--gc-gold)] transition-colors group"
        >
          <div className="w-10 h-10 rounded-full bg-[var(--gc-surface-muted)] flex items-center justify-center mb-4 group-hover:bg-[#B8975A]/15 transition-colors">
            <Heart size={18} className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors" strokeWidth={1.5} />
          </div>
          <h3 className="text-sm font-[500] text-[var(--gc-text)] mb-1">Your Wishlist</h3>
          <p className="text-xs text-[var(--gc-text-muted)]">
            {wishlistIds.length > 0 ? `${wishlistIds.length} saved pieces` : 'Saved pieces for later'}
          </p>
        </Link>

        <Link 
          href="/account/addresses"
          className="p-6 border border-[var(--gc-border)] bg-[var(--gc-surface)] hover:border-[var(--gc-gold)] transition-colors group"
        >
          <div className="w-10 h-10 rounded-full bg-[var(--gc-surface-muted)] flex items-center justify-center mb-4 group-hover:bg-[#B8975A]/15 transition-colors">
            <MapPin size={18} className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors" strokeWidth={1.5} />
          </div>
          <h3 className="text-sm font-[500] text-[var(--gc-text)] mb-1">Addresses</h3>
          <p className="text-xs text-[var(--gc-text-muted)]">
            {loading ? 'Checking addresses...' : addressCount > 0 ? `${addressCount} saved addresses` : 'Manage delivery details'}
          </p>
        </Link>
      </div>

      {/* Recent Orders Preview */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6 border-b border-[var(--gc-border)] pb-4">
          <h3 className="text-lg font-[500] tracking-wide text-[var(--gc-text)]">
            Recent Orders
          </h3>
          <Link href="/account/orders" className="text-xs text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] uppercase tracking-[0.08em] font-[500] flex items-center gap-1">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        
        {/* Loading state */}
        {(authLoading || loading) && (
          <div className="p-6 border border-[var(--gc-border)] bg-[var(--gc-surface)] rounded-sm animate-pulse space-y-3">
            <div className="h-4 bg-stone-200 w-40 rounded"></div>
            <div className="h-4 bg-stone-200 w-28 rounded"></div>
          </div>
        )}

        {/* Real Orders preview */}
        {!loading && orders.length > 0 && (
          <div className="space-y-4">
            {orders.slice(0, 2).map((order) => {
              const dateStr = order.createdAt
                ? new Date(order.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })
                : 'Recent';

              return (
                <div
                  key={order.id}
                  className="p-5 border border-[var(--gc-border)] bg-[var(--gc-surface)] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:border-[var(--gc-gold)]"
                >
                  <div className="flex items-center gap-4">
                    {order.items[0]?.productImage && (
                      <div className="w-14 h-14 bg-[var(--gc-surface-muted)] border border-[var(--gc-border)] relative rounded-xs overflow-hidden shrink-0">
                        <Image
                          src={order.items[0].productImage}
                          alt={order.items[0].productName}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono font-medium text-xs text-[var(--gc-gold)]">
                          #{order.orderNumber}
                        </span>
                        <OrderMiniBadge status={order.status} />
                      </div>
                      <p className="text-xs text-[var(--gc-text-muted)]">
                        {order.items.length} item{order.items.length > 1 ? 's' : ''} · Placed {dateStr}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    <span className="text-sm font-medium text-[var(--gc-text)]">
                      {formatPrice(order.total)}
                    </span>
                    <Link
                      href="/account/orders"
                      className="text-xs text-[var(--gc-gold)] hover:underline inline-flex items-center gap-1 font-medium"
                    >
                      Track Order <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty state when no orders placed */}
        {!loading && orders.length === 0 && (
          <div className="py-10 text-center border border-dashed border-[var(--gc-border)] bg-[var(--gc-surface-muted)] rounded-sm">
            <Package size={24} className="mx-auto text-[var(--gc-text-muted)] mb-3" strokeWidth={1} />
            <p className="text-sm text-[var(--gc-text)] font-[500] mb-1">No recent orders</p>
            <p className="text-xs text-[var(--gc-text-muted)] mb-4">You haven't placed any orders yet.</p>
            <Link href="/shop" className="btn-secondary text-xs py-2 px-6">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
