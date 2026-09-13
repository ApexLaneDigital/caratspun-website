'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, RefreshCw, Package, Star, MapPin } from 'lucide-react';

const offers = [
  {
    id: 'exchange',
    eyebrow: 'Old Gold Exchange',
    title: 'Bring your old gold closer to something you love.',
    description:
      'Exchange your existing gold jewellery at fair market value. Transparent evaluation. No hidden deductions.',
    cta: 'Discover Exchange',
    href: '/exchange',
    icon: RefreshCw,
    accent: true,
  },
  {
    id: 'packaging',
    eyebrow: 'Complimentary',
    title: 'Luxury gift packaging on every order.',
    description:
      'Every GoldenCraft jewellery arrives in our signature packaging — crafted to make the moment feel complete.',
    cta: 'Learn More',
    href: '/gifting#packaging',
    icon: Package,
    accent: false,
  },
  {
    id: 'firstpurchase',
    eyebrow: 'New Member',
    title: 'A welcome benefit on your first purchase.',
    description:
      'New to GoldenCraft? Enjoy exclusive member pricing and complimentary consultation on your first order.',
    cta: 'Create Account',
    href: '/account',
    icon: Star,
    accent: false,
  },
  {
    id: 'store',
    eyebrow: 'In-Store Experience',
    title: 'See it. Touch it. Make it yours.',
    description:
      'Visit any GoldenCraft store for a private jewellery consultation. Book your appointment online.',
    cta: 'Book Appointment',
    href: '/appointments',
    icon: MapPin,
    accent: false,
  },
];

export function OffersSection() {
  return (
    <section className="gc-section" aria-labelledby="offers-heading">
      <div className="gc-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <p className="gc-eyebrow mb-3">Benefits</p>
            <h2
              id="offers-heading"
              className="gc-section-title"
              style={{ fontSize: 'clamp(1.75rem,3.5vw,3rem)' }}
            >
              More Than Jewellery
            </h2>
          </div>
          <p className="text-sm text-[var(--gc-text-muted)] max-w-[300px]">
            From exchange to gifting — GoldenCraft is with you before, during, and after every purchase.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer, i) => {
            const Icon = offer.icon;
            return (
              <motion.article
                key={offer.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`gc-card p-8 flex flex-col ${
                  offer.accent
                    ? 'bg-[var(--gc-black)] text-white'
                    : 'bg-[var(--gc-surface)]'
                }`}
              >
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center mb-6"
                  style={{
                    background: offer.accent
                      ? 'rgba(200, 162, 74, 0.15)'
                      : 'var(--gc-surface-muted)',
                  }}
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    style={{ color: 'var(--gc-gold)' }}
                  />
                </div>

                {/* Content */}
                <p
                  className="gc-eyebrow mb-3"
                  style={{ color: offer.accent ? 'var(--gc-gold)' : 'var(--gc-gold)' }}
                >
                  {offer.eyebrow}
                </p>
                <h3
                  className={`text-lg font-light leading-snug mb-3 ${
                    offer.accent ? 'text-white' : 'text-[var(--gc-text)]'
                  }`}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {offer.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed flex-1 mb-6 ${
                    offer.accent ? 'text-white/60' : 'text-[var(--gc-text-muted)]'
                  }`}
                >
                  {offer.description}
                </p>

                {/* CTA */}
                <Link
                  href={offer.href}
                  className={`flex items-center gap-2 text-xs font-[500] tracking-[0.12em] uppercase group ${
                    offer.accent ? 'text-[var(--gc-gold)]' : 'text-[var(--gc-text)]'
                  } hover:text-[var(--gc-gold)] transition-colors`}
                >
                  {offer.cta}
                  <ArrowRight
                    size={12}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
