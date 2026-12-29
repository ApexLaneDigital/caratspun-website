import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { HeroSection } from '@/components/home/HeroSection';
import { QuickDiscovery } from '@/components/home/QuickDiscovery';
import { LiveRatesSection } from '@/components/rates/LiveRatesSection';
import { NewArrivalsPromo } from '@/components/home/NewArrivalsPromo';
import { DiamondStyling } from '@/components/home/DiamondStyling';
import { CaratSpunAssurance } from '@/components/home/CaratSpunAssurance';
import { ExchangeAndCuration } from '@/components/home/ExchangeAndCuration';
import { CaratSpunExperience } from '@/components/home/CaratSpunExperience';

export const metadata: Metadata = {
  title: 'Caratspun — Crafted in Gold. Designed to Last.',
  description:
    'Discover Caratspun — luxury gold, diamond and gemstone jewellery, crafted by manufacturers who understand every detail. Transparent specifications. Expert guidance. Manufacturer-direct.',
  alternates: {
    canonical: 'https://caratspun.com',
  },
  openGraph: {
    title: 'Caratspun — Crafted in Gold. Designed to Last.',
    description:
      'Luxury gold, diamond, and gemstone jewellery. Manufacturer-direct. Transparent specifications. Expert guidance.',
    url: 'https://caratspun.com',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

// Structured data for homepage
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'JewelryStore',
  name: 'Caratspun',
  url: 'https://caratspun.com',
  logo: 'https://caratspun.com/logo.png',
  description:
    'Luxury jewellery manufacturer and retailer specialising in gold, diamond, and gemstone jewellery.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Jewellers Quarter',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '400001',
    addressCountry: 'IN',
  },
  telephone: '+91-98765-43210',
  email: 'contact@caratspun.com',
  sameAs: [
    'https://www.instagram.com/caratspun',
    'https://www.facebook.com/caratspun',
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

      <div className="home-page">
      {/* Hero — full viewport */}
      <HeroSection />
      <QuickDiscovery />
      <LiveRatesSection />

      {/* Full image banner */}
      <section
        className="relative w-full overflow-hidden bg-[#0A111A]"
        aria-label="Yellow diamond necklace"
      >
        <div className="relative">
          <picture className="block">
            <source
              media="(max-width: 767px)"
              srcSet="https://res.cloudinary.com/hvgjqgpj/image/upload/v1792391245/Diamond_and_Yellow_Gemstone_Necklace_on_Navy_Texture.png"
            />
            <Image
              src="https://res.cloudinary.com/hvgjqgpj/image/upload/v1792306124/Luxury_Yellow_Diamond_Necklace_Arc.png"
              alt="Yellow diamond necklace on a sculptural gold display"
              width={2400}
              height={1600}
              sizes="100vw"
              className="block h-auto w-full"
            />
          </picture>
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0A111A]/20 via-[#0A111A]/10 to-[#0A111A]/75"
            aria-hidden="true"
          />
          <div className="absolute inset-x-3 bottom-3 z-10 mx-auto max-w-5xl text-center text-[#F9F5F0] drop-shadow-[0_2px_18px_rgba(0,0,0,0.75)] sm:bottom-8 sm:inset-x-8">
            <h2
              className="text-[1.6rem] leading-[1.05] text-white sm:text-4xl lg:text-[4.25rem]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Rare Jewels of the World
            </h2>
            <div className="mx-auto my-2 h-px w-[min(74vw,1100px)] bg-[#C5A15A] sm:my-5" />
            <p className="mx-auto hidden max-w-4xl text-[0.56rem] leading-[1.45] text-white/90 sm:block sm:text-base lg:text-[1.4rem] lg:leading-snug">
              Discover exceptional diamonds and precious gemstones, chosen for their rarity, beauty,
              and enduring quality. Explore the artistry behind every Caratspun creation.
            </p>
            <Link
              href="/collections"
              className="mt-3 inline-flex min-h-9 min-w-28 items-center justify-center border border-[#C5A15A] bg-[#F4F0EA]/95 px-5 py-2 text-[0.6rem] font-medium tracking-[0.12em] text-[#162235] transition-colors hover:bg-[#C5A15A] hover:text-[#0A111A] sm:mt-5 sm:min-h-14 sm:min-w-56 sm:px-7 sm:text-sm"
            >
              DISCOVER
            </Link>
          </div>
        </div>
      </section>

      {/* Find Your Perfect Match — shop by categories */}
      {/* New arrivals and collection edits */}
      <NewArrivalsPromo />

      {/* Styling 101 with Diamonds */}
      <DiamondStyling />

      {/* Caratspun assurance */}
      <CaratSpunAssurance />

      {/* Exchange program and curated jewellery */}
      <ExchangeAndCuration />

      {/* Offers — premium benefits */}

      <CaratSpunExperience />

      </div>
    </>
  );
}
