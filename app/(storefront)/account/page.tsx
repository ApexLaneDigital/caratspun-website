'use client';

import { useAuth } from '@/components/providers/AuthProvider';
import Link from 'next/link';
import { ArrowRight, Package, Heart, MapPin } from 'lucide-react';

export default function AccountOverviewPage() {
  const { user } = useAuth();
  
  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Guest';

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
          <div className="w-10 h-10 rounded-full bg-[var(--gc-surface-muted)] flex items-center justify-center mb-4 group-hover:bg-[#C8A24A]/10 transition-colors">
            <Package size={18} className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors" strokeWidth={1.5} />
          </div>
          <h3 className="text-sm font-[500] text-[var(--gc-text)] mb-1">Recent Orders</h3>
          <p className="text-xs text-[var(--gc-text-muted)]">Track your latest purchases</p>
        </Link>
        
        <Link 
          href="/account/wishlist"
          className="p-6 border border-[var(--gc-border)] bg-[var(--gc-surface)] hover:border-[var(--gc-gold)] transition-colors group"
        >
          <div className="w-10 h-10 rounded-full bg-[var(--gc-surface-muted)] flex items-center justify-center mb-4 group-hover:bg-[#C8A24A]/10 transition-colors">
            <Heart size={18} className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors" strokeWidth={1.5} />
          </div>
          <h3 className="text-sm font-[500] text-[var(--gc-text)] mb-1">Your Wishlist</h3>
          <p className="text-xs text-[var(--gc-text-muted)]">Saved pieces for later</p>
        </Link>

        <Link 
          href="/account/addresses"
          className="p-6 border border-[var(--gc-border)] bg-[var(--gc-surface)] hover:border-[var(--gc-gold)] transition-colors group"
        >
          <div className="w-10 h-10 rounded-full bg-[var(--gc-surface-muted)] flex items-center justify-center mb-4 group-hover:bg-[#C8A24A]/10 transition-colors">
            <MapPin size={18} className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors" strokeWidth={1.5} />
          </div>
          <h3 className="text-sm font-[500] text-[var(--gc-text)] mb-1">Addresses</h3>
          <p className="text-xs text-[var(--gc-text-muted)]">Manage delivery details</p>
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
        
        {/* Empty state for demo */}
        <div className="py-10 text-center border border-dashed border-[var(--gc-border)] bg-[var(--gc-surface-muted)] rounded-sm">
          <Package size={24} className="mx-auto text-[var(--gc-text-muted)] mb-3" strokeWidth={1} />
          <p className="text-sm text-[var(--gc-text)] font-[500] mb-1">No recent orders</p>
          <p className="text-xs text-[var(--gc-text-muted)] mb-4">You haven't placed any orders yet.</p>
          <Link href="/shop" className="btn-secondary text-xs py-2 px-6">
            Start Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
