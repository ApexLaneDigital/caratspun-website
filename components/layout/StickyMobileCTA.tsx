'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';

export function StickyMobileCTA() {
  const [show, setShow] = useState(false);
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!show) return null;

  return (
    <aside
      role="region"
      aria-label="Quick mobile navigation"
      className="fixed bottom-0 left-0 right-0 sm:hidden z-50 bg-[#0D47A1]/92 backdrop-blur-xl border-t border-[#90CAF9]/40 px-4 py-2.5 shadow-2xl transition-all duration-300 motion-reduce:transition-none"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.625rem)' }}
    >
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <Link
          href="/shop"
          className="flex-1 text-center py-2.5 px-4 bg-[#2196F3] hover:bg-[#1E88E5] active:scale-[0.99] text-white font-semibold text-xs tracking-wider uppercase rounded-md transition-colors shadow-sm"
        >
          Shop Now
        </Link>
        <button
          type="button"
          onClick={openCart}
          aria-label={`View cart with ${totalItems} items`}
          className="relative flex items-center justify-center p-2.5 bg-[#0D47A1] hover:bg-[#2196F3] text-white border border-[#90CAF9]/50 rounded-md transition-colors"
        >
          <ShoppingBag className="w-5 h-5 text-[#90CAF9]" />
          {totalItems > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[1.25rem] h-5 px-1 bg-[#2196F3] text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-white">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
