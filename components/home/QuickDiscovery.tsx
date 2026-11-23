'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import GhostFibers from './GhostFibers';

const categories = [
  {
    label: 'Gold',
    href: '/shop?material=gold',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1792346114/blue_velvet_result7.1.jpg.jpg',
    alt: 'Gold ring with diamonds',
  },
  {
    label: 'Diamond',
    href: '/shop?material=diamond',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1792346157/elvet_fabric_16324F_earring2.jpg.jpg',
    alt: 'Diamond studded ring',
  },
  {
    label: 'Gemstones',
    href: '/shop?material=gemstone',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1792346215/blue_velvet_result4.1.jpg.jpg',
    alt: 'Gemstone earrings in ornate boxes',
  },
  {
    label: 'Rings',
    href: '/shop?type=rings',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1791955941/Diamond_Hoops_on_Golden_Satin.jpg.jpg',
    alt: 'Ring product image',
  },
  {
    label: 'Earrings',
    href: '/shop?type=earrings',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1792346251/velvet_fabric_16324F_earring.jpg.jpg',
    alt: 'Gold earrings on a textured surface',
  },
  {
    label: 'Necklaces',
    href: '/shop?type=necklaces',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1792348381/blue_velvet_result12.jpg.jpg',
    alt: 'Gold necklaces with gemstone pendants',
  },
  {
    label: 'Bracelets',
    href: '/shop?type=bracelets',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1791956261/Powder_Blue_Butterfly_Crystal_Cuff.jpg.jpg',
    alt: 'Gold bracelet close-up',
  },
  {
    label: 'Set Earring',
    href: '/shop?gender=men',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1792346251/velvet_fabric_16324F_earring.jpg.jpg',
    alt: 'Man wearing rings',
  },
];

export function QuickDiscovery() {
  return (
    <section className="gc-section quick-discovery-section relative isolate overflow-hidden bg-white" aria-labelledby="quick-discovery-heading">
      <GhostFibers
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-75"
        style={{ position: 'absolute', inset: 0 }}
        glowColor="#0d47a1"
        layers={3}
        twist={1.2}
        threads={72}
        fiberStyle="dots"
        depthOfField={0.85}
        hoverEffect="focus"
        intro
        mouseInteraction
        lineColor="#2196f3"
        secondaryColor="#0d47a1"
        gradient="depth"
        waves={1}
        volume={0.7}
        spread={1}
        scale={1}
        rotation={18}
        perspective={0.65}
        density={1}
        thickness={1}
        tips={0}
        foldGlow={1}
        speed={0.5}
        flow={0.4}
        rollSpeed={0.15}
        focusDepth={0}
        particles={0.5}
        sparkle={0.5}
        glow={0.8}
        brightness={1}
        vignette={0.3}
        grain={0.06}
        mouseStrength={1}
        pulseOnClick
        lightMode={false}
      />
      <div className="gc-container quick-discovery-container relative z-10">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 id="quick-discovery-heading" className="gc-section-title text-[#222222]" style={{ fontSize: 'clamp(2rem,3.5vw,3rem)' }}>
            Find Your Perfect Match
          </h2>
          <p className="mt-2 text-lg md:text-xl text-[#0D47A1]" style={{ fontFamily: 'var(--font-display)' }}>
            Shop by Categories
          </p>
        </div>

        {/* Four-column category grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-x-2 gap-y-8 md:gap-x-7 md:gap-y-12"
          role="list"
          aria-label="Browse jewellery categories"
        >
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              role="listitem"
              className="min-w-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link
                href={cat.href}
                className="group flex flex-col items-center gap-3 md:gap-4"
                aria-label={`Shop ${cat.label}`}
              >
                {/* Category tile */}
                <div
                  className="quick-discovery-tile relative w-full aspect-[1.45/1] overflow-hidden bg-[var(--gc-surface-muted)] transition-transform duration-500 group-hover:-translate-y-1 md:aspect-[4/5] md:rounded-xl md:border md:border-[#B8975A]/25 md:group-hover:border-[#B8975A]/70 md:group-hover:shadow-lg"
                >
                  <Image
                    src={cat.image}
                    alt={`${cat.label} jewellery collection`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  {/* Gold & Garnet accent bar */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left bg-gradient-to-r from-[#0D47A1] via-[#B8975A] to-[#D8C49A]"
                    aria-hidden="true"
                  />
                </div>
                {/* Label */}
                <span className="text-center text-base md:text-lg font-[500] tracking-[0.08em] uppercase text-[#222222] group-hover:text-[#0D47A1] transition-colors duration-300" style={{ fontFamily: 'var(--font-display)' }}>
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
