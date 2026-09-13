import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SearchPageClient } from '@/components/search/SearchPageClient';

export const metadata: Metadata = {
  title: 'Search Jewellery | GoldenCraft',
  description:
    'Search GoldenCraft jewellery by name, category, metal, gemstone, diamond details, tags, or description.',
  alternates: {
    canonical: 'https://goldencraft.com/search',
  },
  openGraph: {
    title: 'Search Jewellery | GoldenCraft',
    description:
      'Find rings, earrings, necklaces, bracelets, gold jewellery, diamonds, and more with GoldenCraft search.',
    url: 'https://goldencraft.com/search',
  },
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <SearchPageClient />
    </Suspense>
  );
}
