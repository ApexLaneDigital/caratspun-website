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

      {/* Drawer with Frosted Glassmorphism */}
      <motion.div
        className="fixed inset-y-0 right-0 z-[400] w-full max-w-[340px] bg-white/92 backdrop-blur-xl border-l border-t-2 border-t-[#0D47A1] border-l-[#90CAF9]/40 flex flex-col overflow-y-auto overscroll-contain shadow-2xl"
        style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 250 }}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--gc-border)] bg-white/50 backdrop-blur-md">
          <Link href="/" onClick={onClose}>
            <span
              className="text-lg font-light tracking-[0.22em] uppercase text-[#0D47A1]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Caratspun
            </span>
          </Link>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#E3F2FD] text-[#0D47A1] rounded-sm transition-colors"
            aria-label="Close menu"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Quick links */}
        <div className="flex items-center gap-4 px-6 py-4 border-b border-[var(--gc-border)] bg-[#E3F2FD]/40">
          <Link href="/search" onClick={onClose} className="flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--gc-text-muted)] hover:text-[#2196F3] transition-colors">
            <Search size={16} strokeWidth={1.5} /> Search
          </Link>
          <Link href="/account/wishlist" onClick={onClose} className="flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--gc-text-muted)] hover:text-[#2196F3] transition-colors">
            <Heart size={16} strokeWidth={1.5} /> Wishlist
          </Link>
          <Link href="/account" onClick={onClose} className="flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--gc-text-muted)] hover:text-[#2196F3] transition-colors">
            <User size={16} strokeWidth={1.5} /> Account
          </Link>
        </div>

        {/* Main nav categories */}
        <nav className="flex-1 px-6 py-6"         aria-label="Site navigation">
          <div className="mb-5">
            <span className="gc-badge gc-badge-garnet text-[0.5625rem]">Categories</span>
          </div>
          <ul className="space-y-1">
            {mobileCategories.map((cat) => (
              <li key={cat.label}>
                <Link
                  href={cat.href}
                  onClick={onClose}
                  className="flex items-center justify-between py-3 text-sm text-[var(--gc-text)] border-b border-[var(--gc-border)] hover:text-[#2196F3] hover:pl-1 transition-all"
                >
                  {cat.label}
                  <ChevronRight size={14} className="text-[#2196F3]" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3">
            <p className="gc-eyebrow mb-5 text-[#2196F3]">More</p>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="block text-sm text-[var(--gc-text-muted)] hover:text-[#2196F3] transition-colors py-2"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/guides/craftsmanship"
              onClick={onClose}
              className="block py-2 text-sm text-[var(--gc-text-muted)] transition-colors hover:text-[#2196F3]"
            >
              From Rough to Radiance
            </Link>
          </div>
        </nav>

        {/* Footer actions */}
        <div className="px-6 py-6 border-t border-[var(--gc-border)] space-y-3 bg-[#E3F2FD]/30">
          <Link
            href="/stores"
            onClick={onClose}
            className="flex items-center gap-3 text-sm text-[var(--gc-text-muted)] hover:text-[#2196F3] transition-colors"
          >
            <MapPin size={16} strokeWidth={1.5} className="text-[#2196F3]" />
            Find a Store
          </Link>
          <Link
            href="/appointments"
            onClick={onClose}
            className="flex items-center gap-3 text-sm text-[var(--gc-text-muted)] hover:text-[#2196F3] transition-colors"
          >
            <MessageCircle size={16} strokeWidth={1.5} className="text-[#2196F3]" />
            Book Appointment
          </Link>
          <Link
            href="/cart"
            onClick={onClose}
            className="btn-primary w-full text-center mt-4 flex items-center justify-center gap-2"
          >
            <ShoppingBag size={16} strokeWidth={1.5} />
            View Bag
          </Link>
        </div>
      </motion.div>
    </>
  );
}
