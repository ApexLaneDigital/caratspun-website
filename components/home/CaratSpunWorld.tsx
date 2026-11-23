'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const occasions = [
  {
    name: 'Wedding',
    href: '/collections/signature',
    image: '/images/craftsmanship-hands.jpg',
    alt: 'Jewellery craftsmanship for a wedding occasion',
  },
  {
    name: 'Diamond',
    href: '/shop?material=diamond',
    image: '/images/earrings-sapphire.jpg',
    alt: 'Diamond and gemstone jewellery',
  },
  {
    name: 'Gold',
    href: '/shop?material=gold',
    image: '/images/collection-necklace.jpg',
    alt: 'Gold necklace from the Caratspun collection',
  },
];

export function CaratSpunWorld() {
  return (
    <section className="gc-section home-tone-dark bg-white" aria-labelledby="caratspun-world-heading">
      <div className="gc-container">
        <header className="mb-12 text-center md:mb-14">
          <h2
            id="caratspun-world-heading"
            className="gc-section-title text-[#3B1012]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            Caratspun World
          </h2>
          <p
            className="mt-2 text-lg text-[#6B4A2C] md:text-xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            A companion for every occasion
          </p>
        </header>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
          {occasions.map((occasion, index) => (
            <motion.article
              key={occasion.name}
              className={index === 2 ? 'col-span-2 md:col-span-1' : ''}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.08, duration: 0.65 }}
            >
              <Link
                href={occasion.href}
                className={`golden-world-card group relative block overflow-hidden rounded-2xl border border-[#B8975A]/25 bg-[#FAF5EE] shadow-sm ${index === 2 ? 'aspect-[3.1/1] md:aspect-[1.55/1]' : 'aspect-[1.55/1]'}`}
              >
                <Image
                  src={occasion.image}
                  alt={occasion.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <span className="golden-world-card__tint" aria-hidden="true" />
                <span className="golden-world-card__shine" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#28180D]/70 to-transparent px-6 pb-7 pt-20 text-center font-display text-3xl text-[#FFF0C2] drop-shadow md:text-4xl">
                  {occasion.name}
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
