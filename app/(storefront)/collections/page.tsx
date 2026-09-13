// GoldenCraft — /collections page (Server Component)

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Collections | GoldenCraft',
  description:
    'Explore the nine GoldenCraft collections — from the Signature Modern edit to the Heritage bridal range. Each collection tells a different story in gold, diamond and gemstone.',
  alternates: {
    canonical: 'https://goldencraft.com/collections',
  },
  openGraph: {
    title: 'Our Collections | GoldenCraft',
    description:
      "Nine curated jewellery collections. Find your story in Signature, Heritage, Bridal, Everyday, Diamond Icons, Men's Atelier, Modern Minimal, Gemstone Stories and Limited Edition.",
    url: 'https://goldencraft.com/collections',
  },
};

// ─────────────────────────────────────────────
// Collection data (static — no Firebase needed yet)
// ─────────────────────────────────────────────

interface CollectionDef {
  slug: string;
  name: string;
  tagline: string;
  bg: string;
  /** Determines whether overlay text is light or dark */
  dark: boolean;
}

const collections: CollectionDef[] = [
  {
    slug: 'signature',
    name: 'Signature',
    tagline: 'Modern forms. Timeless gold.',
    bg: '#1B1B1A',
    dark: true,
  },
  {
    slug: 'heritage',
    name: 'Heritage',
    tagline: 'Classical Indian craft, reborn.',
    bg: '#F0EDE5',
    dark: false,
  },
  {
    slug: 'bridal',
    name: 'The Bridal Edit',
    tagline: 'For the most important day.',
    bg: '#2C1F1F',
    dark: true,
  },
  {
    slug: 'everyday',
    name: 'Everyday Gold',
    tagline: 'Gold for daily life.',
    bg: '#ECEAE4',
    dark: false,
  },
  {
    slug: 'diamond-icons',
    name: 'Diamond Icons',
    tagline: 'Diamonds worth knowing by name.',
    bg: '#111111',
    dark: true,
  },
  {
    slug: 'mens',
    name: "Men's Atelier",
    tagline: 'Jewellery crafted for men.',
    bg: '#1E2028',
    dark: true,
  },
  {
    slug: 'modern-minimal',
    name: 'Modern Minimal',
    tagline: 'Less material, more meaning.',
    bg: '#F5F5F3',
    dark: false,
  },
  {
    slug: 'gemstone-stories',
    name: 'Gemstone Stories',
    tagline: 'Colour, character, rarity.',
    bg: '#1A2A1A',
    dark: true,
  },
  {
    slug: 'limited',
    name: 'Limited Edition',
    tagline: 'Rare pieces. Created once.',
    bg: '#1A1510',
    dark: true,
  },
];

// BreadcrumbList schema
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://goldencraft.com' },
    { '@type': 'ListItem', position: 2, name: 'Collections', item: 'https://goldencraft.com/collections' },
  ],
};

export default function CollectionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Editorial hero */}
      <section
        className="relative flex items-end pt-[140px] pb-20"
        style={{ backgroundColor: '#161616' }}
        aria-labelledby="collections-heading"
      >
        <div className="gc-container">
          <p className="gc-eyebrow mb-5" style={{ color: 'var(--gc-gold)' }}>
            Curated
          </p>
          <h1
            id="collections-heading"
            className="gc-hero-title text-balance"
            style={{ color: '#FFFFFF' }}
          >
            Our Collections
          </h1>
          <p
            className="mt-6 max-w-[520px] text-[0.9375rem] leading-[1.75]"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            Nine distinct worlds, each expressing a different facet of gold and
            craftsmanship. From everyday minimalism to once-in-a-lifetime bridal
            jewellery.
          </p>
        </div>
      </section>

      {/* Collection grid */}
      <section
        className="gc-section"
        style={{ backgroundColor: 'var(--gc-background)' }}
        aria-label="Browse collections"
      >
        <div className="gc-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {collections.map((col) => {
              const textColor = col.dark ? '#FFFFFF' : '#161616';
              const mutedColor = col.dark
                ? 'rgba(255,255,255,0.55)'
                : 'rgba(22,22,22,0.55)';
              const arrowColor = col.dark
                ? 'rgba(255,255,255,0.8)'
                : 'rgba(22,22,22,0.8)';

              return (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="group relative flex flex-col justify-end overflow-hidden rounded-sm"
                  style={{
                    backgroundColor: col.bg,
                    // 3:5 tall card
                    aspectRatio: '3 / 5',
                  }}
                  aria-label={`${col.name} — ${col.tagline}`}
                >
                  {/* Subtle gradient overlay at bottom for readability */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: col.dark
                        ? 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)'
                        : 'linear-gradient(to top, rgba(255,255,255,0.25) 0%, transparent 60%)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Text content */}
                  <div className="relative z-10 p-6 pb-8">
                    <p
                      className="gc-eyebrow mb-3 transition-colors duration-300"
                      style={{ color: 'var(--gc-gold)' }}
                    >
                      Collection
                    </p>
                    <h2
                      className="text-[1.75rem] leading-[1.15] tracking-[-0.02em] font-[400] mb-2"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: textColor,
                      }}
                    >
                      {col.name}
                    </h2>
                    <p
                      className="text-[0.875rem] leading-[1.6] mb-5"
                      style={{ color: mutedColor }}
                    >
                      {col.tagline}
                    </p>

                    {/* CTA arrow */}
                    <span
                      className="inline-flex items-center gap-2 text-[0.6875rem] font-[500] tracking-[0.14em] uppercase transition-all duration-400 group-hover:gap-3"
                      style={{ color: arrowColor }}
                    >
                      Explore
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-400 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
