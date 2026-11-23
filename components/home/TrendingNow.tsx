'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const trends = [
  {
    title: 'Auspicious Occasion',
    href: '/collections/occasion',
    image: '/images/collection-necklace.jpg',
    alt: 'Gold pendant jewellery for a special occasion',
  },
  {
    title: 'Gifting Jewellery',
    href: '/gifting',
    image: '/images/hero-ring.jpg',
    alt: 'A fine gold jewellery piece ready for gifting',
  },
  {
    title: 'Origami Edit',
    href: '/collections/signature',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1791953053/Gold_Diamond_Rings_on_Champagne_Satin.jpg.jpg',
    alt: 'Gold diamond rings arranged on champagne satin',
  },
];

export function TrendingNow() {
  return (
    <section className="gc-section home-tone-light bg-white" aria-labelledby="trending-now-heading">
      <div className="gc-container">
        <header className="mb-12 text-center md:mb-14">
          <h2
            id="trending-now-heading"
            className="gc-section-title text-[#222222]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            Trending Now
          </h2>
          <p
            className="mt-2 text-lg text-[#0D47A1] md:text-xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Jewellery pieces everyone’s eyeing right now
          </p>
        </header>

        <div
          className="-mx-4 overflow-x-auto overscroll-x-contain px-4 pb-3 snap-x snap-mandatory touch-pan-x sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0"
          role="region"
          aria-label="Trending jewellery. Scroll horizontally to explore."
        >
          <div className="flex gap-4 sm:grid sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-5">
            {trends.map((trend, index) => (
              <motion.article
                key={trend.title}
                className="min-w-[82%] snap-start sm:min-w-0"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <Link href={trend.href} className="group block text-center">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#FAF5EE] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_16px_40px_rgba(184,151,90,0.2)]">
                    <Image
                      src={trend.image}
                      alt={trend.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <h3
                    className="mt-4 text-xl font-normal text-[#4B3027] transition-colors duration-300 group-hover:text-[#0D47A1] md:text-2xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {trend.title}
                  </h3>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
        <p className="mt-1 text-center text-xs text-[#79695A] sm:hidden">Swipe to explore</p>
      </div>
    </section>
  );
}
