'use client';

import Link from 'next/link';
import { useState } from 'react';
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
    title: 'About Caratspun',
    links: [
      { label: 'Our Story', href: '/collections' },
      { label: 'Craftsmanship', href: '/guides/gold' },
      { label: 'Manufacturing', href: '/guides' },
      { label: 'Collections', href: '/collections' },
      { label: 'Events', href: '/events' },
    ],
  },
  care: {
    title: 'Customer Care',
    links: [
      { label: 'Contact Us', href: '/stores' },
      { label: 'FAQs', href: '/exchange' },
      { label: 'Shipping Policy', href: '/terms' },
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
      { label: 'Gemstone Guide', href: '/guides/gemstone' },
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
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      className="border-t border-[var(--gc-border)]"
      style={{ backgroundColor: '#0A111A', color: '#FFFFFF' }}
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
              <span className="gc-badge gc-badge-amber mb-3 text-[0.5625rem]">
                Stay Connected
              </span>
              <h3
                className="text-2xl font-light text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Stories, collections and private previews.
              </h3>
            </div>
            <form
              className="flex w-full min-w-0 flex-col gap-2 sm:flex-row md:w-auto md:min-w-[340px]"
              onSubmit={handleSubscribe}
              aria-label="Newsletter subscription"
            >
              <label htmlFor="footer-email" className="sr-only">
                Your email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="min-w-0 flex-1 px-4 py-3 text-sm bg-white/5 border border-white/10 text-white placeholder-white/40 outline-none focus:border-[#B8975A] transition-colors rounded-sm"
                required
              />
              <button
                type="submit"
                className="btn-garnet min-h-11 py-3 px-6 text-[0.6875rem]"
              >
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </form>
            {subscribed && <p className="text-xs text-[#B8975A]" role="status">Thank you — you’re on the list.</p>}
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
                Caratspun
              </span>
            </Link>

            {/* Legal */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
              <span>© {new Date().getFullYear()} Caratspun. All rights reserved.</span>
              <Link href="/privacy-policy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white/60 transition-colors">Terms of Use</Link>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4" aria-label="Follow us on social media">
              <Link
                href="https://instagram.com/caratspun"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Caratspun on Instagram"
                className="p-2 hover:text-[var(--gc-gold)] transition-colors"
                style={{ color: 'rgba(255,255,255,0.5)' }}
              >
                <Instagram size={18} strokeWidth={1.5} />
              </Link>
              <Link
                href="https://facebook.com/caratspun"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Caratspun on Facebook"
                className="p-2 hover:text-[var(--gc-gold)] transition-colors"
                style={{ color: 'rgba(255,255,255,0.5)' }}
              >
                <Facebook size={18} strokeWidth={1.5} />
              </Link>
              <Link
                href="https://youtube.com/caratspun"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Caratspun on YouTube"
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
