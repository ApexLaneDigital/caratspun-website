'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import {
  Search,
  Heart,
  User,
  MapPin,
  ShoppingBag,
  Menu,
  ChevronDown,
} from 'lucide-react';
import { MegaMenu } from './MegaMenu';
import { MobileNavigation } from './MobileNavigation';
import { useCart } from '@/components/providers/CartProvider';

const navItems = [
  { label: 'Collections', href: '/collections', hasMegaMenu: true, key: 'collections' },
  { label: 'Jewellery', href: '/shop', hasMegaMenu: true, key: 'jewellery' },
  { label: 'Diamonds', href: '/guides/diamond', hasMegaMenu: false },
  { label: 'Gemstones', href: '/shop?material=gemstone', hasMegaMenu: false },
  { label: 'Gifting', href: '/gifting', hasMegaMenu: true, key: 'gifting' },
  { label: 'New & Events', href: '/new', hasMegaMenu: false },
  { label: 'Guides', href: '/guides', hasMegaMenu: false },
];

export function Header() {
  const { itemCount } = useCart();
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveMegaMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const openMegaMenu = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMegaMenu(key);
  };

  const closeMegaMenuSoon = () => {
    closeTimer.current = setTimeout(() => setActiveMegaMenu(null), 180);
  };

  return (
    <>
      {/* Spacer for the fixed header and announcement bar */}
      {/* The announcement bar is already in normal flow; reserve only the
          fixed header's height so pages do not receive a duplicate gap. */}
      <div style={{ height: isHome ? 0 : 'var(--header-height, 66px)' }} aria-hidden="true" />

      <header
        ref={headerRef}
        className={`gc-header ${isHome ? 'gc-header-home' : 'gc-header-unified'} ${scrolled ? 'gc-header-scrolled' : ''}`}
        style={{ top: isHome ? 0 : 'var(--announcement-height, 36px)' }}
      >
        <div className="gc-container">
          <nav
            className="flex items-center justify-between py-5 gc-home-header-nav"
            aria-label="Main navigation"
          >
            <button
              onClick={() => setMobileOpen(true)}
              className="gc-home-menu-button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={24} strokeWidth={1.25} />
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="flex-shrink-0 group gc-header-brand-link"
              aria-label="Caratspun — Home"
            >
              <div className="flex flex-row items-center">
                <span
                  className="gc-header-logo text-[1.35rem] font-light tracking-[0.22em] uppercase leading-none transition-colors duration-300"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#F5F1E8',
                    letterSpacing: '0.22em',
                  }}
                >
                  Caratspun
                </span>
              </div>
            </Link>

            {/* Right-side utilities */}
            <ul className="hidden lg:flex items-center gap-7" role="menubar">
                {navItems.map((item) => (
                  <li
                    key={item.label}
                    role="none"
                    onMouseEnter={item.hasMegaMenu && item.key ? () => openMegaMenu(item.key!) : undefined}
                    onMouseLeave={item.hasMegaMenu ? closeMegaMenuSoon : undefined}
                  >
                    <Link
                      href={item.href}
                      role="menuitem"
                      aria-haspopup={item.hasMegaMenu ? 'true' : undefined}
                      aria-expanded={item.hasMegaMenu ? activeMegaMenu === item.key : undefined}
                      className="gc-nav-link flex items-center gap-1 py-2 text-[0.6875rem] font-[500] tracking-[0.14em] uppercase transition-colors duration-200"
                    >
                      {item.label}
                      {item.hasMegaMenu && (
                        <ChevronDown
                          size={10}
                          className={`transition-transform duration-200 ${activeMegaMenu === item.key ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                ))}
            </ul>

            <div className="flex items-center gap-1">
              {/* Search */}
              <Link
                href="/search"
                className="gc-home-search p-2.5 rounded-sm hover:bg-[var(--gc-surface-muted)] transition-colors duration-200 group"
                aria-label="Search jewellery"
              >
                <Search
                  size={18}
                  strokeWidth={1.5}
                  className="gc-header-icon transition-colors duration-200 text-[#F5F1E8] group-hover:text-[#FFFDF5]"
                />
              </Link>

              {/* Wishlist */}
              <Link
                href="/account/wishlist"
                className={`hidden lg:flex p-2.5 rounded-sm hover:bg-white/10 transition-colors duration-200 group ${isHome ? '!hidden' : ''}`}
                aria-label="Wishlist"
              >
                <Heart
                  size={18}
                  strokeWidth={1.5}
                  className="gc-header-icon transition-colors duration-200 text-[#F5F1E8] group-hover:text-[#FFFDF5]"
                />
              </Link>

              {/* Account */}
              <Link
                href="/account"
                className={`hidden xl:flex p-2.5 rounded-sm hover:bg-white/10 transition-colors duration-200 group ${isHome ? '!hidden' : ''}`}
                aria-label="My account"
              >
                <User
                  size={18}
                  strokeWidth={1.5}
                  className="gc-header-icon transition-colors duration-200 text-[#F5F1E8] group-hover:text-[#FFFDF5]"
                />
              </Link>

              {/* Store Locator */}
              <Link
                href="/stores"
                className={`hidden md:inline-flex gc-header-store-link items-center gap-1.5 rounded-sm border px-2.5 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
                  isHome
                    ? 'border-[#B8975A] text-[#FFFDF5] hover:bg-white/10'
                    : 'border-[#B8975A] text-[#FFFDF5] hover:bg-white/10'
                }`}
              >
                <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>Visit Us</span>
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className={`relative flex items-center gap-2 ml-1 px-3 py-2 bg-[#0D47A1] text-[#FFFFFF] hover:bg-[#2196F3] border border-[#0D47A1] hover:border-[#90CAF9] transition-all duration-300 rounded-md shadow-sm ${isHome ? '!hidden' : ''}`}
                aria-label="Shopping bag"
              >
                <ShoppingBag size={15} strokeWidth={1.5} className="text-[#90CAF9]" />
                <span className="text-[0.65rem] font-[600] tracking-[0.1em] uppercase hidden sm:block text-[#FFFFFF]">
                  Bag
                </span>
                {/* Cart count badge */}
                <span
                  className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 bg-[#2196F3] text-white text-[0.55rem] font-[700] rounded-full flex items-center justify-center leading-none shadow-xs border border-white"
                  aria-label={`${itemCount} items in cart`}
                >
                  {itemCount}
                </span>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {activeMegaMenu && (
          <MegaMenu
            activeKey={activeMegaMenu}
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
            }}
            onMouseLeave={closeMegaMenuSoon}
          />
        )}
      </AnimatePresence>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileNavigation onClose={() => setMobileOpen(false)} navItems={navItems} />
        )}
      </AnimatePresence>

      {/* CSS variable for header offset */}
      <style jsx global>{`
        :root {
          --announcement-height: 36px;
          --header-height: 66px;
          --header-offset: calc(var(--announcement-height) + var(--header-height));
        }
      `}</style>
    </>
  );
}
