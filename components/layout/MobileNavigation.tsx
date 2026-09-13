'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { X, ChevronRight, Search, Heart, User, MapPin, ShoppingBag, MessageCircle } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
  key?: string;
}

interface MobileNavigationProps {
  onClose: () => void;
  navItems: NavItem[];
}

const mobileCategories = [
  { label: 'Gold Jewellery', href: '/shop?material=gold' },
  { label: 'Diamond Jewellery', href: '/shop?material=diamond' },
  { label: 'Gemstone Jewellery', href: '/shop?material=gemstone' },
  { label: 'Rings', href: '/shop?type=rings' },
  { label: 'Earrings', href: '/shop?type=earrings' },
  { label: 'Necklaces', href: '/shop?type=necklaces' },
  { label: 'Bracelets', href: '/shop?type=bracelets' },
  { label: "Men's Jewellery", href: '/shop?gender=men' },
  { label: 'Gifting', href: '/gifting' },
  { label: 'New Arrivals', href: '/new' },
];

export function MobileNavigation({ onClose, navItems }: MobileNavigationProps) {
  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-[350] bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <motion.div
        className="fixed top-0 right-0 bottom-0 z-[400] w-full max-w-[340px] bg-[var(--gc-surface)] flex flex-col overflow-y-auto"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 250 }}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--gc-border)]">
          <Link href="/" onClick={onClose}>
            <span
              className="text-lg font-light tracking-[0.22em] uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              GoldenCraft
            </span>
          </Link>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[var(--gc-surface-muted)] rounded-sm transition-colors"
            aria-label="Close menu"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Quick links */}
        <div className="flex items-center gap-4 px-6 py-4 border-b border-[var(--gc-border)]">
          <Link href="/search" onClick={onClose} className="flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--gc-text-muted)]">
            <Search size={16} strokeWidth={1.5} /> Search
          </Link>
          <Link href="/account/wishlist" onClick={onClose} className="flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--gc-text-muted)]">
            <Heart size={16} strokeWidth={1.5} /> Wishlist
          </Link>
          <Link href="/account" onClick={onClose} className="flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--gc-text-muted)]">
            <User size={16} strokeWidth={1.5} /> Account
          </Link>
        </div>

        {/* Main nav categories */}
        <nav className="flex-1 px-6 py-6" aria-label="Mobile navigation">
          <p className="gc-eyebrow mb-5">Shop</p>
          <ul className="space-y-1">
            {mobileCategories.map((cat) => (
              <li key={cat.label}>
                <Link
                  href={cat.href}
                  onClick={onClose}
                  className="flex items-center justify-between py-3 text-sm text-[var(--gc-text)] border-b border-[var(--gc-border)] hover:text-[var(--gc-gold)] transition-colors"
                >
                  {cat.label}
                  <ChevronRight size={14} className="text-[var(--gc-text-muted)]" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3">
            <p className="gc-eyebrow mb-5">More</p>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="block text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors py-2"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Footer actions */}
        <div className="px-6 py-6 border-t border-[var(--gc-border)] space-y-3">
          <Link
            href="/stores"
            onClick={onClose}
            className="flex items-center gap-3 text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors"
          >
            <MapPin size={16} strokeWidth={1.5} />
            Find a Store
          </Link>
          <Link
            href="/appointments"
            onClick={onClose}
            className="flex items-center gap-3 text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors"
          >
            <MessageCircle size={16} strokeWidth={1.5} />
            Book Appointment
          </Link>
          <Link
            href="/cart"
            onClick={onClose}
            className="btn-primary w-full text-center mt-4"
          >
            <ShoppingBag size={16} strokeWidth={1.5} />
            View Bag
          </Link>
        </div>
      </motion.div>
    </>
  );
}
