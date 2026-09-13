'use client';

import Link from 'next/link';
import { Instagram, Facebook, Youtube } from 'lucide-react';

const footerLinks = {
  shop: {
    title: 'Shop',
    links: [
      { label: 'Gold Jewellery', href: '/shop?material=gold' },
      { label: 'Diamond Jewellery', href: '/shop?material=diamond' },
      { label: 'Gemstone Jewellery', href: '/shop?material=gemstone' },
      { label: 'Rings', href: '/shop?type=rings' },
      { label: 'Earrings', href: '/shop?type=earrings' },
      { label: 'Necklaces', href: '/shop?type=necklaces' },
      { label: 'Bracelets', href: '/shop?type=bracelets' },
      { label: "Men's Jewellery", href: '/shop?gender=men' },
    ],
  },
  about: {
    title: 'About GoldenCraft',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'Craftsmanship', href: '/craftsmanship' },
      { label: 'Manufacturing', href: '/about#manufacturing' },
      { label: 'Collections', href: '/collections' },
      { label: 'Events', href: '/events' },
    ],
  },
  care: {
    title: 'Customer Care',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'FAQs', href: '/faq' },
      { label: 'Shipping Policy', href: '/faq#shipping' },
      { label: 'Returns & Exchange', href: '/exchange' },
      { label: 'Care Guide', href: '/guides#care' },
      { label: 'Size Guide', href: '/guides#sizing' },
    ],
  },
  guides: {
    title: 'Buying Guides',
    links: [
      { label: 'Diamond Guide', href: '/guides/diamond' },
      { label: 'Gold Guide', href: '/guides/gold' },
      { label: 'Gemstone Guide', href: '/guides/gemstones' },
      { label: 'Silver Guide', href: '/guides/silver' },
    ],
  },
  stores: {
    title: 'Stores',
    links: [
      { label: 'Find a Store', href: '/stores' },
      { label: 'Book Appointment', href: '/appointments' },
      { label: 'Store Services', href: '/stores#services' },
    ],
  },
};

export function Footer() {
  return (
    <footer
      className="border-t border-[var(--gc-border)]"
      style={{ backgroundColor: 'var(--gc-black)', color: 'var(--gc-background)' }}
      role="contentinfo"
    >
      {/* Newsletter strip */}
      <div
        className="border-b"
        style={{ borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="gc-container py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="gc-eyebrow mb-2" style={{ color: 'var(--gc-gold)' }}>
                Stay Connected
              </p>
              <h3
                className="text-2xl font-light text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Stories, collections and private previews.
              </h3>
            </div>
            <form
              className="flex gap-0 w-full md:w-auto min-w-[340px]"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Newsletter subscription"
            >
              <label htmlFor="footer-email" className="sr-only">
                Your email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 text-sm bg-white/5 border border-white/10 text-white placeholder-white/40 outline-none focus:border-[var(--gc-gold)] transition-colors"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 text-[0.6875rem] font-[500] tracking-[0.14em] uppercase bg-[var(--gc-gold)] text-white hover:bg-[var(--gc-gold-dark)] transition-colors whitespace-nowrap"
                style={{ '--gc-gold-dark': '#A8832A' } as React.CSSProperties}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer links */}
      <div className="gc-container py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8">
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4
                className="text-[0.625rem] font-[500] tracking-[0.2em] uppercase mb-6"
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-200 gc-gold-underline"
                      style={{ color: 'rgba(255,255,255,0.65)' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="gc-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-baseline gap-2">
              <span
                className="text-base font-light tracking-[0.22em] uppercase text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                GoldenCraft
              </span>
            </Link>

            {/* Legal */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
              <span>© {new Date().getFullYear()} GoldenCraft. All rights reserved.</span>
              <Link href="/privacy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white/60 transition-colors">Terms of Use</Link>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4" aria-label="Follow us on social media">
              <Link
                href="https://instagram.com/goldencraft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow GoldenCraft on Instagram"
                className="p-2 hover:text-[var(--gc-gold)] transition-colors"
                style={{ color: 'rgba(255,255,255,0.5)' }}
              >
                <Instagram size={18} strokeWidth={1.5} />
              </Link>
              <Link
                href="https://facebook.com/goldencraft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow GoldenCraft on Facebook"
                className="p-2 hover:text-[var(--gc-gold)] transition-colors"
                style={{ color: 'rgba(255,255,255,0.5)' }}
              >
                <Facebook size={18} strokeWidth={1.5} />
              </Link>
              <Link
                href="https://youtube.com/goldencraft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GoldenCraft on YouTube"
                className="p-2 hover:text-[var(--gc-gold)] transition-colors"
                style={{ color: 'rgba(255,255,255,0.5)' }}
              >
                <Youtube size={18} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
