import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SearchPageClient } from '@/components/search/SearchPageClient';

export const metadata: Metadata = {
  title: 'Search Jewellery | Caratspun',
  description:
    'Search Caratspun jewellery by name, category, metal, gemstone, diamond details, tags, or description.',
  alternates: {
    canonical: 'https://caratspun.com/search',
  },
  openGraph: {
    title: 'Search Jewellery | Caratspun',
    description:
      'Find rings, earrings, necklaces, bracelets, gold jewellery, diamonds, and more with Caratspun search.',
    url: 'https://caratspun.com/search',
  },
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <SearchPageClient />
    </Suspense>
  );
}
