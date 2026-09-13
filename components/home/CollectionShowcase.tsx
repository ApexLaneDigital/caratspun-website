'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const collections = [
  {
    slug: 'signature',
    name: 'Signature',
    tagline: 'Modern forms. Timeless gold.',
    theme: 'dark' as const,
    bg: '#1B1B1A',
    accent: '#C8A24A',
  },
  {
    slug: 'heritage',
    name: 'Heritage',
    tagline: 'Classical Indian craft, reborn.',
    theme: 'light' as const,
    bg: '#F0EDE5',
    accent: '#A8832A',
  },
  {
    slug: 'bridal',
    name: 'The Bridal Edit',
    tagline: 'For the most important day.',
    theme: 'dark' as const,
    bg: '#2C1F1F',
    accent: '#E1C46A',
  },
  {
    slug: 'everyday',
    name: 'Everyday Gold',
    tagline: 'Gold for daily life.',
    theme: 'light' as const,
    bg: '#ECEAE4',
    accent: '#C8A24A',
  },
  {
    slug: 'diamond-icons',
    name: 'Diamond Icons',
    tagline: 'Diamonds worth knowing by name.',
    theme: 'dark' as const,
    bg: '#111111',
    accent: '#D6B45C',
  },
  {
    slug: 'mens',
    name: "Men's Atelier",
    tagline: 'Jewellery crafted for men.',
    theme: 'dark' as const,
    bg: '#1E2028',
    accent: '#C8A24A',
  },
];

export function CollectionShowcase() {
  return (
    <section className="gc-section" aria-labelledby="collections-heading">
      <div className="gc-container">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="gc-eyebrow mb-3">Curated</p>
            <h2 id="collections-heading" className="gc-section-title">
              Shop by Collection
            </h2>
          </div>
          <Link
            href="/collections"
            className="hidden md:flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors"
          >
            All Collections <ArrowRight size={14} />
          </Link>
        </div>

        {/* Collections grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {collections.map((col, i) => (
            <motion.div
              key={col.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.08, duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={i === 0 || i === 4 ? 'col-span-2 md:col-span-1' : ''}
            >
              <Link href={`/collections/${col.slug}`} className="group block">
                {/* Collection card */}
                <div
                  className="relative overflow-hidden rounded-sm"
                  style={{
                    backgroundColor: col.bg,
                    aspectRatio: i === 0 || i === 4 ? '3/2' : '3/4',
                  }}
                >
                  {/* Decorative monogram */}
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span
                      className="text-8xl font-light opacity-[0.08] select-none"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: col.accent,
                      }}
                    >
                      {col.name[0]}
                    </span>
                  </div>

                  {/* Gold accent line */}
                  <div
                    className="absolute top-5 left-5 right-5 h-[1px] opacity-30"
                    style={{ backgroundColor: col.accent }}
                    aria-hidden="true"
                  />
                  <div
                    className="absolute bottom-5 left-5 right-5 h-[1px] opacity-30"
                    style={{ backgroundColor: col.accent }}
                    aria-hidden="true"
                  />

                  {/* Hover reveal */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(135deg, ${col.accent}22, transparent)` }}
                    aria-hidden="true"
                  />

                  {/* Content overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-5">
                    <p
                      className="text-[0.6rem] tracking-[0.2em] uppercase mb-2 opacity-70"
                      style={{ color: col.accent }}
                    >
                      Collection
                    </p>
                    <h3
                      className="text-sm md:text-base font-light leading-tight"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: col.theme === 'dark' ? '#fff' : '#161616',
                      }}
                    >
                      {col.name}
                    </h3>
                    <p
                      className="text-xs mt-1 leading-snug opacity-0 group-hover:opacity-70 transition-opacity duration-300 max-w-[140px]"
                      style={{ color: col.theme === 'dark' ? '#fff' : '#161616' }}
                    >
                      {col.tagline}
                    </p>
                    {/* Explore arrow */}
                    <div
                      className="flex items-center gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                    >
                      <span
                        className="text-[0.5625rem] tracking-[0.15em] uppercase"
                        style={{ color: col.accent }}
                      >
                        Explore
                      </span>
                      <ArrowRight size={10} style={{ color: col.accent }} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 flex md:hidden justify-center">
          <Link href="/collections" className="btn-secondary">
            All Collections
          </Link>
        </div>
      </div>
    </section>
  );
}
