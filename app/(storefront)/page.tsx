import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { QuickDiscovery } from '@/components/home/QuickDiscovery';
import { FeaturedCollection } from '@/components/home/FeaturedCollection';
import { OffersSection } from '@/components/home/OffersSection';
import { CollectionShowcase } from '@/components/home/CollectionShowcase';
import { RecipientSection } from '@/components/home/RecipientSection';
import { GiftFinderTeaser } from '@/components/home/GiftFinderTeaser';
import { FromRoughToRadiance } from '@/components/home/FromRoughToRadiance';
import { TrustSection } from '@/components/home/TrustSection';
import { StoreSection } from '@/components/home/StoreSection';
import { FinalCTA } from '@/components/home/FinalCTA';

export const metadata: Metadata = {
  title: 'GoldenCraft — Crafted in Gold. Designed to Last.',
  description:
    'Discover GoldenCraft — luxury gold, diamond and gemstone jewellery, crafted by manufacturers who understand every detail. Transparent specifications. Expert guidance. Manufacturer-direct.',
  alternates: {
    canonical: 'https://goldencraft.com',
  },
  openGraph: {
    title: 'GoldenCraft — Crafted in Gold. Designed to Last.',
    description:
      'Luxury gold, diamond, and gemstone jewellery. Manufacturer-direct. Transparent specifications. Expert guidance.',
    url: 'https://goldencraft.com',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

// Structured data for homepage
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'JewelryStore',
  name: 'GoldenCraft',
  url: 'https://goldencraft.com',
  logo: 'https://goldencraft.com/logo.png',
  description:
    'Luxury jewellery manufacturer and retailer specialising in gold, diamond, and gemstone jewellery.',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/goldencraft',
    'https://www.facebook.com/goldencraft',
  ],
};

export default function HomePage() {
  return (
    <>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* Hero — full viewport */}
      <HeroSection />

      {/* Quick discovery — horizontal category scroller */}
      <QuickDiscovery />

      {/* Featured Collection — dark editorial grid */}
      <FeaturedCollection />

      {/* Offers — premium benefits */}
      <OffersSection />

      {/* Collection Showcase */}
      <CollectionShowcase />

      {/* From Rough to Radiance — manufacturing story */}
      <FromRoughToRadiance />

      {/* Gifting by recipient */}
      <RecipientSection />

      {/* Gift Finder wizard */}
      <GiftFinderTeaser />

      {/* Trust / Why GoldenCraft */}
      <TrustSection />

      {/* Store Experience — dark section */}
      <StoreSection />

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
}
