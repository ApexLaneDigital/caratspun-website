// GoldenCraft — /shop page (Server Component)

import type { Metadata } from 'next';
import { ShopClient } from '@/components/shop/ShopClient';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Shop All Jewellery | GoldenCraft',
  description:
    'Browse the complete GoldenCraft collection — rings, earrings, necklaces, bracelets, bangles, chains and pendants in gold, diamond, gemstone and silver. Manufacturer-direct luxury jewellery.',
  alternates: {
    canonical: 'https://goldencraft.com/shop',
  },
  openGraph: {
    title: 'Shop All Jewellery | GoldenCraft',
    description:
      'Explore the full GoldenCraft range. Rings, earrings, necklaces, bracelets and more — crafted in 14K, 18K, 22K and 24K gold.',
    url: 'https://goldencraft.com/shop',
    images: [{ url: '/og-shop.jpg', width: 1200, height: 630 }],
  },
};

// BreadcrumbList structured data
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://goldencraft.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Shop All Jewellery',
      item: 'https://goldencraft.com/shop',
    },
  ],
};

export default async function ShopPage({
}: Record<string, never>) {
  return (
    <>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Editorial page header */}
      <section
        className="relative pt-[120px] pb-16"
        style={{ backgroundColor: '#F7F6F2' }}
        aria-labelledby="shop-heading"
      >
        <div className="gc-container">
          <div className="max-w-[680px]">
            {/* Eyebrow */}
            <p className="gc-eyebrow mb-5">The Collection</p>

            {/* H1 — Cormorant Garamond display */}
            <h1
              id="shop-heading"
              className="gc-hero-title text-balance"
              style={{ color: 'var(--gc-text)' }}
            >
              All Jewellery
            </h1>

            {/* Subline */}
            <p
              className="mt-6 max-w-[500px] text-[0.9375rem] leading-[1.75]"
              style={{ color: 'var(--gc-text-muted)' }}
            >
              Every piece is crafted with intention — from concept to carat.
              Explore our full range of gold, diamond, gemstone and silver
              jewellery, designed for women, men and the occasions that matter.
            </p>

            {/* Gold rule */}
            <div
              className="mt-8 h-[1px] w-16"
              style={{ backgroundColor: 'var(--gc-gold)' }}
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* Interactive shop client: filters + sort + grid */}
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
        <ShopClient initialParams={{}} />
      </Suspense>
    </>
  );
}
