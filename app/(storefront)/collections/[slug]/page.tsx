// Caratspun — /collections/[slug] page (Server Component)

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { ProductCardSkeleton } from '@/components/shop/ProductCardSkeleton';
import { ProductCard } from '@/components/jewellery/ProductCard';
import { getProductsByCollection } from '@/lib/products/queries';
import { FALLBACK_PRODUCTS } from '@/lib/catalog-fallback';

// ─────────────────────────────────────────────
// Static collection data (no Firebase yet)
// ─────────────────────────────────────────────

interface CollectionDef {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  bg: string;
  dark: boolean;
}

const collections: CollectionDef[] = [
  {
    slug: 'signature',
    name: 'Signature',
    tagline: 'Modern forms. Timeless gold.',
    description:
      'The Signature collection distils contemporary design to its purest form — clean geometry, precise proportions and confident gold. Each piece is designed to stand alone and wear daily.',
    bg: '#0D47A1',
    dark: true,
  },
  {
    slug: 'heritage',
    name: 'Heritage',
    tagline: 'Classical Indian craft, reborn.',
    description:
      'Heritage draws from centuries of Indian goldsmithing tradition. Intricate filigree, meenakari enamel and jadau stone-setting techniques are reinterpreted for the modern wardrobe.',
    bg: '#FAF5EE',
    dark: false,
  },
  {
    slug: 'bridal',
    name: 'The Bridal Edit',
    tagline: 'For the most important day.',
    description:
      'The Bridal Edit is crafted for the woman who demands perfection on the most important day of her life. Full bridal sets, individual statement pieces and heirloom-quality finishing.',
    bg: '#0D47A1',
    dark: true,
  },
  {
    slug: 'everyday',
    name: 'Everyday Gold',
    tagline: 'Gold for daily life.',
    description:
      'Everyday Gold celebrates the idea that the best jewellery is the jewellery you actually wear. Lightweight, skin-safe, comfortable and quietly beautiful.',
    bg: '#F5ECE0',
    dark: false,
  },
  {
    slug: 'diamond-icons',
    name: 'Diamond Icons',
    tagline: 'Diamonds worth knowing by name.',
    description:
      'Diamond Icons presents a curated set of iconic diamond jewellery forms — solitaire rings, tennis bracelets, stud earrings and pendant drops — executed with exceptional stones and certified grading.',
    bg: '#0D47A1',
    dark: true,
  },
  {
    slug: 'mens',
    name: "Men's Atelier",
    tagline: 'Jewellery crafted for men.',
    description:
      "The Men's Atelier challenges the idea that jewellery is not for men. Solid gold chains, cufflinks, bracelets and signet rings in clean, confident designs that express personality without ostentation.",
    bg: '#0D47A1',
    dark: true,
  },
  {
    slug: 'modern-minimal',
    name: 'Modern Minimal',
    tagline: 'Less material, more meaning.',
    description:
      'Modern Minimal is for those who believe in restraint. Thin bands, subtle studs and whisper-thin chains — all crafted with the same care and quality as our most elaborate pieces.',
    bg: '#FDFBF7',
    dark: false,
  },
  {
    slug: 'gemstone-stories',
    name: 'Gemstone Stories',
    tagline: 'Colour, character, rarity.',
    description:
      "Gemstone Stories showcases the world's most desirable coloured stones — Burmese rubies, Colombian emeralds, Ceylon sapphires and more — each with documented provenance and origin.",
    bg: '#B8975A',
    dark: true,
  },
  {
    slug: 'limited',
    name: 'Limited Edition',
    tagline: 'Rare pieces. Created once.',
    description:
      'Limited Edition pieces are created in runs of fewer than ten. Each is individually numbered, certified and accompanied by a provenance certificate. When they are gone, they are gone.',
    bg: '#3B0808',
    dark: true,
  },
];

export async function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

// ─────────────────────────────────────────────
// Metadata
// ─────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = collections.find((c) => c.slug === slug);
  if (!col) return { title: 'Collection Not Found | Caratspun' };

  return {
    title: `${col.name} Collection | Caratspun`,
    description: col.description,
    alternates: {
      canonical: `https://caratspun.com/collections/${slug}`,
    },
    openGraph: {
      title: `${col.name} Collection | Caratspun`,
      description: col.tagline,
      url: `https://caratspun.com/collections/${slug}`,
    },
  };
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = collections.find((c) => c.slug === slug);

  if (!col) {
    notFound();
  }

  let products = await getProductsByCollection(slug);
  if (!products || products.length === 0) {
    products = FALLBACK_PRODUCTS.filter((p) => p.collectionIds?.includes(slug));
  }
  if (!products || products.length === 0) {
    products = FALLBACK_PRODUCTS.slice(0, 4);
  }

  const textColor = col.dark ? '#FFFFFF' : '#0D47A1';
  const mutedColor = col.dark ? 'rgba(255,255,255,0.7)' : 'rgba(36,1,1,0.65)';

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://caratspun.com' },
      { '@type': 'ListItem', position: 2, name: 'Collections', item: 'https://caratspun.com/collections' },
      { '@type': 'ListItem', position: 3, name: col.name, item: `https://caratspun.com/collections/${slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Full-width hero */}
      <section
        className="relative min-h-[90vh] flex flex-col justify-end pb-16 pt-[120px]"
        style={{ backgroundColor: col.bg }}
        aria-labelledby="collection-detail-heading"
      >
        {/* Subtle bottom-to-top gradient for legibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: col.dark
              ? 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)'
              : 'linear-gradient(to top, rgba(0,0,0,0.08) 0%, transparent 50%)',
          }}
          aria-hidden="true"
        />

        <div className="gc-container relative z-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 mb-12"
          >
            <Link
              href="/"
              className="text-[0.6875rem] tracking-[0.12em] uppercase transition-opacity hover:opacity-70"
              style={{ color: mutedColor }}
            >
              Home
            </Link>
            <ChevronRight
              size={12}
              aria-hidden="true"
              style={{ color: mutedColor }}
            />
            <Link
              href="/collections"
              className="text-[0.6875rem] tracking-[0.12em] uppercase transition-opacity hover:opacity-70"
              style={{ color: mutedColor }}
            >
              Collections
            </Link>
            <ChevronRight
              size={12}
              aria-hidden="true"
              style={{ color: mutedColor }}
            />
            <span
              className="text-[0.6875rem] tracking-[0.12em] uppercase"
              style={{ color: textColor }}
              aria-current="page"
            >
              {col.name}
            </span>
          </nav>

          {/* Eyebrow */}
          <div className="mb-5 inline-flex items-center gap-2 px-3.5 py-1 rounded-full gc-badge-amber text-[0.625rem] tracking-[0.18em] uppercase font-semibold shadow-xs">
            Curated Atelier Collection
          </div>

          {/* Collection name — massive display type */}
          <h1
            id="collection-detail-heading"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 9vw, 8rem)',
              fontWeight: 400,
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
              color: textColor,
              maxWidth: '14ch',
            }}
            className="text-balance"
          >
            {col.name}
          </h1>

          {/* Tagline */}
          <p
            className="mt-6 text-[1.0625rem] leading-[1.7] max-w-[520px]"
            style={{ color: mutedColor }}
          >
            {col.description}
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={`/shop?collection=${col.slug}`}
              className={col.dark ? "btn-ruby shadow-ruby" : "btn-garnet shadow-garnet"}
            >
              Shop the Collection
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              href="/collections"
              className="btn-secondary"
              style={{
                borderColor: col.dark
                  ? 'rgba(247,197,137,0.4)'
                  : 'var(--gc-border)',
                color: textColor,
              }}
            >
              All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Product grid — skeletons until Firebase data loads */}
      <section
        className="gc-section"
        style={{ backgroundColor: 'var(--gc-background)' }}
        aria-label={`${col.name} collection products`}
      >
        <div className="gc-container">
          {/* Section header */}
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="gc-eyebrow mb-2 text-gc-ruby font-semibold">Browse Exclusive Edit</p>
              <h2 className="gc-section-title gc-garnet-gradient-text">{col.name} Pieces</h2>
            </div>
            <Link
              href={`/shop?collection=${col.slug}`}
              className="hidden sm:flex items-center gap-2 text-[0.75rem] font-[500] tracking-[0.12em] uppercase text-gc-garnet hover:text-gc-ruby transition-colors"
            >
              View All
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
            {products.map((product, idx) => (
              <ProductCard key={product.id} product={product} priority={idx < 4} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
