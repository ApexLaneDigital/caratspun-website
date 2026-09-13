'use client';

import { useWishlist } from '@/components/providers/WishlistProvider';
import { Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function WishlistPage() {
  const { wishlistIds } = useWishlist();

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-10 border-b border-[var(--gc-border)] pb-6 flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-light text-[var(--gc-text)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Your Wishlist
          </h2>
          <p className="text-[var(--gc-text-muted)] text-sm">
            {wishlistIds.length} {wishlistIds.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>
      </div>

      {wishlistIds.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-center border border-dashed border-[var(--gc-border)] bg-[var(--gc-surface-muted)] rounded-sm">
          <Heart size={32} strokeWidth={1} className="text-[var(--gc-text-muted)] mb-4" />
          <h3 className="text-xl font-light text-[var(--gc-text)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>Your wishlist is empty</h3>
          <p className="text-sm text-[var(--gc-text-muted)] max-w-[300px] mx-auto mb-8">
            Save pieces you love to your wishlist to easily find them later or share with a hint.
          </p>
          <Link href="/shop" className="btn-primary">
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 gap-y-10">
          {/* Mock display. In real app, we would fetch product details by wishlistIds */}
          <div className="col-span-full py-10 text-center border border-dashed border-[var(--gc-border)] bg-[var(--gc-surface-muted)] rounded-sm">
            <p className="text-sm text-[var(--gc-text-muted)]">
              Product details would be fetched and displayed here for IDs: {wishlistIds.join(', ')}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
