'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface MegaMenuProps {
  activeKey: string;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const menuContent: Record<string, React.ReactNode> = {
  jewellery: (
    <div className="grid grid-cols-5 gap-0 divide-x divide-[var(--gc-border)]">
      {/* Shop By Type */}
      <div className="px-8 py-10">
        <p className="gc-eyebrow mb-6">Shop</p>
        <ul className="space-y-3">
          {['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Bangles', 'Chains', 'Pendants', 'Anklets'].map((item) => (
            <li key={item}>
              <Link
                href={`/shop?type=${item.toLowerCase()}`}
                className="text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors duration-200 gc-gold-underline"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
        <hr className="my-5 border-[var(--gc-border)]" />
        <ul className="space-y-3">
          {['Men', 'Women', 'Unisex'].map((item) => (
            <li key={item}>
              <Link
                href={`/shop?gender=${item.toLowerCase()}`}
                className="text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors duration-200 gc-gold-underline"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* By Material */}
      <div className="px-8 py-10">
        <p className="gc-eyebrow mb-6">By Material</p>
        <ul className="space-y-3">
          {[
            { label: 'Gold', href: '/shop?material=gold' },
            { label: 'Diamond', href: '/shop?material=diamond' },
            { label: 'Emerald', href: '/shop?gemstone=emerald' },
            { label: 'Ruby', href: '/shop?gemstone=ruby' },
            { label: 'Sapphire', href: '/shop?gemstone=sapphire' },
            { label: 'Pearl', href: '/shop?gemstone=pearl' },
            { label: 'Other Gemstones', href: '/shop?material=gemstone' },
            { label: 'Silver', href: '/shop?material=silver' },
          ].map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors duration-200 gc-gold-underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* By Style */}
      <div className="px-8 py-10">
        <p className="gc-eyebrow mb-6">By Style</p>
        <ul className="space-y-3">
          {['Minimal', 'Classic', 'Statement', 'Bridal', 'Contemporary', 'Heritage', 'Everyday'].map((item) => (
            <li key={item}>
              <Link
                href={`/shop?style=${item.toLowerCase()}`}
                className="text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors duration-200 gc-gold-underline"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
        <hr className="my-5 border-[var(--gc-border)]" />
        <p className="gc-eyebrow mb-4">By Price</p>
        <ul className="space-y-3">
          {[
            { label: 'Under ₹25,000', href: '/shop?priceMax=25000' },
            { label: '₹25,000–₹50,000', href: '/shop?priceMin=25000&priceMax=50000' },
            { label: '₹50,000–₹1,00,000', href: '/shop?priceMin=50000&priceMax=100000' },
            { label: '₹1,00,000+', href: '/shop?priceMin=100000' },
          ].map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors duration-200 gc-gold-underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Occasions */}
      <div className="px-8 py-10">
        <p className="gc-eyebrow mb-6">Occasions</p>
        <ul className="space-y-3">
          {['Wedding', 'Engagement', 'Birthday', 'Anniversary', 'Festival', 'Baby Celebration', 'Graduation', 'Everyday', 'Just Because'].map((item) => (
            <li key={item}>
              <Link
                href={`/shop?occasion=${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors duration-200 gc-gold-underline"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Featured / Editorial */}
      <div className="px-8 py-10 bg-[var(--gc-surface-muted)]">
        <p className="gc-eyebrow mb-6">Featured</p>
        <div className="space-y-6">
          <Link href="/collections/signature" className="group block">
            <div className="aspect-[4/3] bg-[var(--gc-border)] rounded-sm overflow-hidden mb-3">
              <div className="w-full h-full bg-gradient-to-br from-[var(--gc-surface-muted)] to-[var(--gc-border)] flex items-center justify-center">
                <span className="text-[var(--gc-text-subtle)] text-xs tracking-widest uppercase">Signature</span>
              </div>
            </div>
            <p className="text-sm font-medium text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors">
              GoldenCraft Signature
            </p>
            <p className="text-xs text-[var(--gc-text-muted)] mt-1">Explore the collection →</p>
          </Link>
          <Link
            href="/new"
            className="flex items-center gap-2 text-xs font-[500] tracking-[0.12em] uppercase text-[var(--gc-gold)] hover:gap-3 transition-all"
          >
            New Arrivals <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </div>
  ),

  collections: (
    <div className="grid grid-cols-4 gap-0">
      <div className="col-span-3 grid grid-cols-3 divide-x divide-[var(--gc-border)]">
        {[
          { name: 'GoldenCraft Signature', slug: 'signature', desc: 'Modern forms, timeless gold.' },
          { name: 'Heritage', slug: 'heritage', desc: 'Inspired by classical Indian craft.' },
          { name: 'Modern Minimal', slug: 'modern-minimal', desc: 'Less material, more meaning.' },
          { name: 'The Bridal Edit', slug: 'bridal', desc: 'For the most important day.' },
          { name: 'Everyday Gold', slug: 'everyday', desc: 'Gold for daily life.' },
          { name: 'Diamond Icons', slug: 'diamond-icons', desc: 'Diamonds worth knowing by name.' },
          { name: "Men's Atelier", slug: 'mens', desc: 'Jewellery crafted for men.' },
          { name: 'Gemstone Stories', slug: 'gemstones', desc: 'Colour, character, rarity.' },
          { name: 'Limited Edition', slug: 'limited', desc: 'Rare pieces. Created once.' },
        ].slice(0, 6).map((col) => (
          <div key={col.slug} className="px-8 py-10">
            <Link href={`/collections/${col.slug}`} className="group block">
              <div className="aspect-video bg-[var(--gc-surface-muted)] rounded-sm overflow-hidden mb-4 gc-image-overlay">
                <div className="w-full h-full bg-gradient-to-br from-[var(--gc-surface-muted)] to-[var(--gc-border)]" />
              </div>
              <p className="text-sm font-medium text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors">
                {col.name}
              </p>
              <p className="text-xs text-[var(--gc-text-muted)] mt-1">{col.desc}</p>
            </Link>
          </div>
        ))}
      </div>
      <div className="px-8 py-10 bg-[var(--gc-black)] flex flex-col justify-between">
        <div>
          <p className="gc-eyebrow mb-4" style={{ color: 'var(--gc-gold)' }}>New Season</p>
          <h3 className="text-2xl font-light text-white" style={{ fontFamily: 'var(--font-display)' }}>
            The Signature<br />Collection 2026
          </h3>
          <p className="text-sm text-gray-400 mt-3 leading-relaxed">
            Modern forms sculpted from 18K gold. A new chapter in GoldenCraft craftsmanship.
          </p>
        </div>
        <Link
          href="/collections/signature"
          className="inline-flex items-center gap-2 text-xs font-[500] tracking-[0.14em] uppercase text-white hover:text-[var(--gc-gold)] transition-colors mt-8"
        >
          Explore Collection <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  ),

  gifting: (
    <div className="grid grid-cols-4 gap-0 divide-x divide-[var(--gc-border)]">
      <div className="px-8 py-10">
        <p className="gc-eyebrow mb-6">For Them</p>
        <ul className="space-y-3">
          {['Mother', 'Father', 'Wife', 'Husband', 'Sister', 'Brother', 'Partner', 'Friend', 'Colleague', 'Yourself'].map((r) => (
            <li key={r}>
              <Link href={`/gifting/recipient?for=${r.toLowerCase()}`} className="text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors gc-gold-underline">
                For {r}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="px-8 py-10">
        <p className="gc-eyebrow mb-6">By Occasion</p>
        <ul className="space-y-3">
          {['Birthday', 'Anniversary', 'Wedding', 'Engagement', 'Festival', "Mother's Day", "Father's Day", 'Graduation', 'Baby Celebration', 'Milestone'].map((occ) => (
            <li key={occ}>
              <Link href={`/gifting/occasion?for=${occ.toLowerCase().replace(/[' ]/g, '-')}`} className="text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors gc-gold-underline">
                {occ}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="px-8 py-10">
        <p className="gc-eyebrow mb-6">Gift Services</p>
        <ul className="space-y-4">
          {[
            { label: 'Find a Gift', href: '/gifting/find-a-gift', desc: 'Personalised recommendations' },
            { label: 'Gold Coins', href: '/gifting/gold-coins', desc: 'Pure gold gifts' },
            { label: 'Gift Cards', href: '/gifting/gift-cards', desc: 'Let them choose' },
            { label: 'Gift Packaging', href: '/gifting#packaging', desc: 'Complimentary luxury wrap' },
          ].map((item) => (
            <li key={item.label}>
              <Link href={item.href} className="group block">
                <p className="text-sm font-medium text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors">
                  {item.label}
                </p>
                <p className="text-xs text-[var(--gc-text-muted)] mt-0.5">{item.desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="px-8 py-10 bg-[var(--gc-surface-muted)]">
        <div
          className="w-full aspect-[3/4] rounded-sm overflow-hidden mb-6 flex items-end p-6"
          style={{ background: 'linear-gradient(to top, rgba(22,22,22,0.8), transparent), var(--gc-border)' }}
        >
          <div>
            <p className="text-white text-lg font-light" style={{ fontFamily: 'var(--font-display)' }}>
              The Perfect Gift
            </p>
            <Link href="/gifting/find-a-gift" className="gc-eyebrow text-[var(--gc-gold)] mt-2 inline-block hover:underline">
              Find theirs →
            </Link>
          </div>
        </div>
      </div>
    </div>
  ),
};

export function MegaMenu({ activeKey, onMouseEnter, onMouseLeave }: MegaMenuProps) {
  const content = menuContent[activeKey];

  if (!content) return null;

  return (
    <motion.div
      className="mega-menu"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="dialog"
      aria-label={`${activeKey} menu`}
    >
      <div className="max-w-[1440px] mx-auto">
        {content}
      </div>
    </motion.div>
  );
}
