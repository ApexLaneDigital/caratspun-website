'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const categories = [
  {
    label: 'Gold',
    href: '/shop?material=gold',
    image: 'https://images.pexels.com/photos/6438667/pexels-photo-6438667.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Gold ring with diamonds',
  },
  {
    label: 'Diamond',
    href: '/shop?material=diamond',
    image: 'https://images.pexels.com/photos/5442463/pexels-photo-5442463.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Diamond studded ring',
  },
  {
    label: 'Gemstones',
    href: '/shop?material=gemstone',
    image: 'https://images.pexels.com/photos/5830201/pexels-photo-5830201.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Gemstone earrings in ornate boxes',
  },
  {
    label: 'Rings',
    href: '/shop?type=rings',
    image: 'https://images.pexels.com/photos/1302307/pexels-photo-1302307.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Ring product image',
  },
  {
    label: 'Earrings',
    href: '/shop?type=earrings',
    image: 'https://images.pexels.com/photos/12145058/pexels-photo-12145058.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Gold earrings on a textured surface',
  },
  {
    label: 'Necklaces',
    href: '/shop?type=necklaces',
    image: 'https://images.pexels.com/photos/32382447/pexels-photo-32382447.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Gold necklaces with gemstone pendants',
  },
  {
    label: 'Bracelets',
    href: '/shop?type=bracelets',
    image: 'https://images.pexels.com/photos/12194305/pexels-photo-12194305.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Gold bracelet close-up',
  },
  {
    label: 'Men',
    href: '/shop?gender=men',
    image: 'https://images.pexels.com/photos/2002502/pexels-photo-2002502.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Man wearing rings',
  },
];

export function QuickDiscovery() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="gc-section" aria-labelledby="quick-discovery-heading">
      <div className="gc-container">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="gc-eyebrow mb-3">Explore</p>
            <h2 id="quick-discovery-heading" className="gc-section-title" style={{ fontSize: 'clamp(1.5rem,3vw,2.25rem)' }}>
              Find Your Piece
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden md:flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors"
          >
            All Jewellery <ChevronRight size={14} />
          </Link>
        </div>

        {/* Horizontal scroll */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar pb-2"
          role="list"
          aria-label="Browse jewellery categories"
        >
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              role="listitem"
              className="flex-shrink-0"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link
                href={cat.href}
                className="group flex flex-col items-center gap-3"
                aria-label={`Shop ${cat.label}`}
              >
                {/* Category tile */}
                <div
                  className="w-[120px] h-[150px] md:w-[140px] md:h-[175px] relative overflow-hidden rounded-sm bg-[var(--gc-surface-muted)] transition-all duration-500 group-hover:shadow-luxury-lg"
                >
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 120px, 140px"
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-400"
                    aria-hidden="true"
                  />
                  {/* Category title */}
                  <div
                    className="absolute inset-0 flex items-end justify-center p-3"
                    aria-hidden="true"
                  >
                    <span className="text-[0.7rem] font-[500] tracking-[0.16em] uppercase text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                      {cat.label}
                    </span>
                  </div>
                  {/* Gold accent bar */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left"
                    style={{ backgroundColor: 'var(--gc-gold)' }}
                    aria-hidden="true"
                  />
                </div>
                {/* Label */}
                <span className="text-[0.6875rem] font-[500] tracking-[0.16em] uppercase text-[var(--gc-text)] group-hover:text-[var(--gc-gold)] transition-colors duration-300">
                  {cat.label}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile "See All" */}
        <div className="mt-8 flex md:hidden justify-center">
          <Link href="/shop" className="btn-secondary text-xs">
            Browse All Jewellery
          </Link>
        </div>
      </div>
    </section>
  );
}
