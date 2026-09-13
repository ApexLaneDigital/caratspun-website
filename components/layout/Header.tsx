'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  User,
  MapPin,
  ShoppingBag,
  MessageCircle,
  Menu,
  X,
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
  const [scrolled, setScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mega menu on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMegaMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleNavEnter = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMegaMenu(key);
  };

  const handleNavLeave = () => {
    closeTimer.current = setTimeout(() => setActiveMegaMenu(null), 200);
  };

  const handleMegaMenuEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const handleMegaMenuLeave = () => {
    closeTimer.current = setTimeout(() => setActiveMegaMenu(null), 200);
  };

  return (
    <>
      {/* Spacer for fixed header + announcement bar */}
      <div style={{ height: 'var(--header-offset, 108px)' }} aria-hidden="true" />

      <header
        ref={headerRef}
        className={`gc-header ${scrolled ? 'gc-header-scrolled' : ''}`}
        style={{ top: 'var(--announcement-height, 36px)' }}
      >
        <div className="gc-container">
          <nav
            className="flex items-center justify-between py-5"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex-shrink-0 group"
              aria-label="GoldenCraft — Home"
            >
              <div className="flex flex-col">
                <span
                  className="text-[1.35rem] font-light tracking-[0.22em] uppercase leading-none transition-colors duration-300"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'var(--gc-text)',
                    letterSpacing: '0.22em',
                  }}
                >
                  Golden
                </span>
                <span
                  className="text-[0.5rem] tracking-[0.38em] uppercase leading-tight mt-[2px]"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--gc-gold)',
                    letterSpacing: '0.38em',
                  }}
                >
                  Craft
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <ul
              className="hidden lg:flex items-center gap-8"
              role="menubar"
            >
              {navItems.map((item) => (
                <li
                  key={item.label}
                  role="none"
                  onMouseEnter={item.hasMegaMenu && item.key ? () => handleNavEnter(item.key!) : undefined}
                  onMouseLeave={item.hasMegaMenu ? handleNavLeave : undefined}
                >
                  <Link
                    href={item.href}
                    role="menuitem"
                    aria-expanded={item.hasMegaMenu ? activeMegaMenu === item.key : undefined}
                    aria-haspopup={item.hasMegaMenu ? 'true' : undefined}
                    className={`flex items-center gap-1 py-2 text-[0.6875rem] font-[450] tracking-[0.14em] uppercase transition-colors duration-300 gc-gold-underline ${
                      activeMegaMenu === item.key
                        ? 'text-[var(--gc-gold)]'
                        : 'text-[var(--gc-text)] hover:text-[var(--gc-gold)]'
                    }`}
                  >
                    {item.label}
                    {item.hasMegaMenu && (
                      <ChevronDown
                        size={10}
                        className={`transition-transform duration-300 ${
                          activeMegaMenu === item.key ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Right-side utilities */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <Link
                href="/search"
                className="p-2.5 rounded-sm hover:bg-[var(--gc-surface-muted)] transition-colors duration-200 group"
                aria-label="Search jewellery"
              >
                <Search
                  size={18}
                  strokeWidth={1.5}
                  className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors duration-200"
                />
              </Link>

              {/* Wishlist */}
              <Link
                href="/account/wishlist"
                className="p-2.5 rounded-sm hover:bg-[var(--gc-surface-muted)] transition-colors duration-200 group"
                aria-label="Wishlist"
              >
                <Heart
                  size={18}
                  strokeWidth={1.5}
                  className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors duration-200"
                />
              </Link>

              {/* Account */}
              <Link
                href="/account"
                className="p-2.5 rounded-sm hover:bg-[var(--gc-surface-muted)] transition-colors duration-200 group hidden sm:flex"
                aria-label="My account"
              >
                <User
                  size={18}
                  strokeWidth={1.5}
                  className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors duration-200"
                />
              </Link>

              {/* Store Locator */}
              <Link
                href="/stores"
                className="p-2.5 rounded-sm hover:bg-[var(--gc-surface-muted)] transition-colors duration-200 group hidden md:flex"
                aria-label="Find a store"
              >
                <MapPin
                  size={18}
                  strokeWidth={1.5}
                  className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors duration-200"
                />
              </Link>

              {/* AI Concierge */}
              <button
                className="p-2.5 rounded-sm hover:bg-[var(--gc-surface-muted)] transition-colors duration-200 group hidden md:flex"
                aria-label="GC Concierge — AI assistant"
                title="GC Concierge"
              >
                <MessageCircle
                  size={18}
                  strokeWidth={1.5}
                  className="text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors duration-200"
                />
              </button>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative flex items-center gap-2 ml-1 px-4 py-2.5 bg-[var(--gc-text)] text-[var(--gc-background)] hover:bg-[var(--gc-gold)] transition-colors duration-300 rounded-sm"
                aria-label="Shopping bag"
              >
                <ShoppingBag size={15} strokeWidth={1.5} />
                <span className="text-[0.6rem] font-[500] tracking-[0.1em] uppercase hidden sm:block">
                  Bag
                </span>
                {/* Cart count badge */}
                <span
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[var(--gc-gold)] text-white text-[0.5rem] font-[600] rounded-full flex items-center justify-center leading-none"
                  aria-label={`${itemCount} items in cart`}
                >
                  {itemCount}
                </span>
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2.5 ml-1 rounded-sm hover:bg-[var(--gc-surface-muted)] transition-colors"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <Menu size={20} strokeWidth={1.5} />
              </button>
            </div>
          </nav>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {activeMegaMenu && (
            <MegaMenu
              activeKey={activeMegaMenu}
              onMouseEnter={handleMegaMenuEnter}
              onMouseLeave={handleMegaMenuLeave}
            />
          )}
        </AnimatePresence>
      </header>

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
          --header-height: 72px;
          --header-offset: calc(var(--announcement-height) + var(--header-height));
        }
      `}</style>
    </>
  );
}
