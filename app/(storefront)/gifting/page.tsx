// Caratspun — /gifting page (Server Component)

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Package, Coins, CreditCard, Gift, Sparkles, Truck } from 'lucide-react';
import { RecipientSection } from '@/components/home/RecipientSection';
import { GiftFinderTeaser } from '@/components/home/GiftFinderTeaser';

export const metadata: Metadata = {
  title: 'Gifting | Caratspun',
  description:
    'Discover the art of gifting with Caratspun. Shop by recipient, find a gift in minutes with the Gift Finder, and explore luxury gift packaging, gold coins and gift cards.',
  alternates: {
    canonical: 'https://caratspun.com/gifting',
  },
  openGraph: {
    title: 'The Art of Gifting | Caratspun',
    description:
      'Every piece a memory. Caratspun luxury jewellery gifting — personalised, beautifully packaged and delivered with care.',
    url: 'https://caratspun.com/gifting',
  },
};

// ─────────────────────────────────────────────
// Gift Services data
// ─────────────────────────────────────────────

const giftServices = [
  {
    icon: Package,
    title: 'Gift Packaging',
    description:
      'Every Caratspun piece ships in a signature ivory gift box with gold-foil branding, a satin ribbon and tissue paper. Upgrade to our velvet presentation case for an unforgettable unboxing.',
    cta: 'Learn More',
    href: '/gifting/packaging',
  },
  {
    icon: Coins,
    title: 'Gold Coins',
    description:
      '24K pure gold coins — a gift that holds its value. Available in 1g, 2g, 4g, 5g, 8g and 10g denominations, each coin comes hallmark-certified and sealed in a tamper-evident assay card.',
    cta: 'Shop Gold Coins',
    href: '/shop?category=gold-coins',
  },
  {
    icon: CreditCard,
    title: 'Gift Cards',
    description:
      'Give the gift of choice. Caratspun gift cards are available digitally (instant delivery) and as physical cards. Any value from ₹1,000 to ₹5,00,000. Never expires.',
    cta: 'Buy a Gift Card',
    href: '/gifting/gift-card',
  },
];

// ─────────────────────────────────────────────
// How It Works steps
// ─────────────────────────────────────────────

const howItWorks = [
  {
    step: '01',
    icon: Sparkles,
    title: 'Choose',
    description:
      'Browse by recipient, occasion or budget — or let the Gift Finder do the work.',
  },
  {
    step: '02',
    icon: Gift,
    title: 'Personalise',
    description:
      'Add an engraving, a custom message card, or select a specific size and metal colour.',
  },
  {
    step: '03',
    icon: Package,
    title: 'Package',
    description:
      'We gift-wrap every order in our signature luxury packaging at no extra cost.',
  },
  {
    step: '04',
    icon: Truck,
    title: 'Deliver',
    description:
      'Insured, tracked delivery to your door — or collect in-store for same-day gifting.',
  },
];

export default function GiftingPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative pt-[130px] pb-24 text-center overflow-hidden"
        style={{ backgroundColor: '#F7F0E8' }}
        aria-labelledby="gifting-heading"
      >
        {/* Decorative gold radial glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-20 pointer-events-none"
          style={{ backgroundColor: 'var(--gc-gold)' }}
          aria-hidden="true"
        />

        <div className="gc-container relative z-10">
          <span className="gc-badge gc-badge-garnet mb-5 text-[0.6875rem] font-semibold tracking-[0.16em] inline-block shadow-xs">
            Bespoke Gifting Atelier
          </span>
          <h1
            id="gifting-heading"
            className="gc-hero-title text-balance gc-garnet-gradient-text"
          >
            The Art of Gifting
          </h1>
          <p
            className="mt-6 text-[1.125rem] leading-[1.75] max-w-[480px] mx-auto text-gc-ruby font-light"
          >
            Every piece a memory.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Link href="/gifting/find-a-gift" className="btn-garnet shadow-garnet">
              Start the Gift Finder
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/shop" className="btn-secondary">
              Browse All Jewellery
            </Link>
          </div>
        </div>
      </section>

      {/* ── Section 1: Shop by Recipient ── */}
      <RecipientSection />

      {/* ── Section 2: Gift Finder Teaser ── */}
      <GiftFinderTeaser />

      {/* ── Section 3: Gift Services ── */}
      <section
        className="gc-section"
        style={{ backgroundColor: 'var(--gc-background)' }}
        aria-labelledby="gift-services-heading"
      >
        <div className="gc-container">
          {/* Header */}
          <div className="text-center mb-14">
            <p className="gc-eyebrow mb-3 text-gc-ruby font-semibold">Services</p>
            <h2
              id="gift-services-heading"
              className="gc-section-title gc-garnet-gradient-text"
            >
              Gift Services
            </h2>
            <p
              className="mt-4 text-[0.9375rem] leading-[1.7] max-w-[460px] mx-auto"
              style={{ color: 'var(--gc-text-muted)' }}
            >
              Everything you need to make gifting effortless and unforgettable.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {giftServices.map((service, idx) => {
              const Icon = service.icon;
              const iconStyles = [
                { bg: 'rgba(92,11,12,0.1)', color: '#0D47A1' },
                { bg: 'rgba(196,133,77,0.15)', color: '#B8975A' },
                { bg: 'rgba(113,61,25,0.12)', color: '#B8975A' },
              ][idx % 3]!;
              return (
                <div
                  key={service.title}
                  className="gc-callout-ivory p-8 flex flex-col border rounded-sm transition-all duration-300 hover:border-gc-garnet hover:shadow-garnet"
                >
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-sm flex items-center justify-center mb-6"
                    style={{
                      backgroundColor: iconStyles.bg,
                      color: iconStyles.color,
                    }}
                  >
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <h3
                    className="text-[1.125rem] font-[400] leading-[1.3] tracking-[-0.01em] mb-3"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--gc-text)' }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="text-[0.875rem] leading-[1.7] flex-1"
                    style={{ color: 'var(--gc-text-muted)' }}
                  >
                    {service.description}
                  </p>

                  <Link
                    href={service.href}
                    className="mt-6 inline-flex items-center gap-2 text-[0.75rem] font-[600] tracking-[0.12em] uppercase transition-colors text-gc-garnet hover:text-gc-ruby"
                  >
                    {service.cta}
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Section 4: How It Works ── */}
      <section
        className="gc-section"
        style={{ backgroundColor: 'var(--gc-surface-muted)' }}
        aria-labelledby="how-it-works-heading"
      >
        <div className="gc-container">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="gc-eyebrow mb-3 text-gc-ruby font-semibold">The Process</p>
            <h2 id="how-it-works-heading" className="gc-section-title gc-garnet-gradient-text">
              How It Works
            </h2>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="flex flex-col items-start">
                  {/* Step number */}
                  <div className="flex items-center gap-3 mb-5">
                    <span
                      className="text-[2.5rem] leading-none font-[300] tracking-[-0.04em] text-transparent bg-clip-text bg-gradient-to-r from-gc-garnet to-gc-amber"
                      style={{
                        fontFamily: 'var(--font-display)',
                      }}
                      aria-hidden="true"
                    >
                      {item.step}
                    </span>
                    <div
                      className="h-[1px] w-6"
                      style={{ backgroundColor: 'var(--gc-border)' }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Icon */}
                  <div
                    className="mb-4"
                    style={{ color: 'var(--gc-gold)' }}
                    aria-hidden="true"
                  >
                    <Icon size={20} strokeWidth={1.5} />
                  </div>

                  <h3
                    className="text-[1.125rem] font-[400] tracking-[-0.01em] mb-2"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--gc-text)' }}
                  >
                    {item.title}
                  </h3>

                  <p
                    className="text-[0.875rem] leading-[1.7]"
                    style={{ color: 'var(--gc-text-muted)' }}
                  >
                    {item.description}
                  </p>

                  {/* Connector arrow (not on last) */}
                  {i < howItWorks.length - 1 && (
                    <ArrowRight
                      size={16}
                      className="mt-6 hidden lg:block"
                      style={{ color: 'var(--gc-border)' }}
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
