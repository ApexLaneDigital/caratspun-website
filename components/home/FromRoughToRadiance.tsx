'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

const stages = [
  {
    id: 'raw',
    step: '01',
    label: 'Raw Material',
    desc: 'Every Caratspun piece begins with responsibly sourced gold — refined to the highest purity standards before a single tool touches it.',
    image: '/images/raw-gold.jpg',
    alt: 'Raw gold nuggets before jewellery crafting',
  },
  {
    id: 'craftsmanship',
    step: '02',
    label: 'Craftsmanship',
    desc: 'Skilled artisans with decades of experience shape the metal using techniques refined over generations — combining handwork with modern precision.',
    image: '/images/craftsmanship-hands.jpg',
    alt: 'Expert jeweller crafting a gold ring by hand',
  },
  {
    id: 'stone-selection',
    step: '03',
    label: 'Stone Selection',
    desc: 'Each diamond and gemstone is individually inspected, measured, and selected for its cut, colour, clarity, and character before it is set.',
    image: '/images/diamond-rough.jpg',
    alt: 'Rough diamond before cutting and polishing',
  },
  {
    id: 'setting',
    step: '04',
    label: 'Setting',
    desc: "The stone is precisely placed and secured into its setting — a process that can take several hours for a single piece.",
    image: '/images/hero-ring.jpg',
    alt: 'Solitaire diamond set in 18K gold ring on marble surface',
  },
  {
    id: 'finished',
    step: '05',
    label: 'Finished Piece',
    desc: "After polishing, quality inspection, and hallmarking — the jewellery is ready. Not just beautiful, but built to last a lifetime.",
    image: '/images/bracelet-gold.jpg',
    alt: 'Finished diamond tennis bracelet on marble',
  },
];

export function FromRoughToRadiance() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      ref={containerRef}
      id="craftsmanship"
      className="gc-section home-tone-dark relative scroll-mt-20"
      style={{ backgroundColor: 'var(--gc-black)' }}
      aria-labelledby="manufacturing-heading"
    >
      <div className="gc-container">
        {/* Header */}
        <div className="max-w-[600px] mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-5"
          >
            <span className="gc-badge gc-badge-amber">Our Process</span>
          </motion.div>
          <motion.h2
            id="manufacturing-heading"
            className="gc-section-title text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            From Rough
            <br />
            to <span className="gc-gold-gradient-text italic">Radiance</span>
          </motion.h2>
          <motion.p
            className="text-white/65 mt-6 text-sm leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            We don&apos;t just sell jewellery. We manufacture it. This is the journey every Caratspun piece takes — from raw material to the piece you wear.
          </motion.p>
        </div>

        {/* Stages */}
        <div className="space-y-0">
          {stages.map((stage, i) => (
            <motion.div
              key={stage.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-t border-[#0D47A1]/40 py-12 lg:py-16"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.1, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Image — alternates sides */}
              <div className={`relative ${i % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-[#0D47A1]/30 shadow-garnet">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Gold overlay */}
                  <div
                    className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-700"
                    style={{ background: 'linear-gradient(135deg, rgba(92,11,12,0.3) 0%, rgba(196,133,77,0.2) 100%)' }}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Text */}
              <div
                className={`flex flex-col justify-center px-0 lg:px-14 xl:px-20 mt-8 lg:mt-0 ${
                  i % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                {/* Step number */}
                <span
                  className="text-[3.5rem] font-light leading-none gc-ruby-gradient-text mb-4"
                  style={{ fontFamily: 'var(--font-display)' }}
                  aria-hidden="true"
                >
                  {stage.step}
                </span>
                <div className="mb-4">
                  <span className="gc-badge gc-badge-garnet text-[0.5625rem]">
                    Stage {stage.step} · {stage.label}
                  </span>
                </div>
                <h3
                  className="text-2xl lg:text-3xl font-light text-white mb-6 leading-snug"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {stage.label}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">{stage.desc}</p>

                {/* Connecting arrow (not last) */}
                {i < stages.length - 1 && (
                  <div className="mt-8 flex items-center gap-3" aria-hidden="true">
                    <div
                      className="h-[1px] w-12 bg-gradient-to-r from-[#0D47A1] to-[#B8975A]"
                    />
                    <span
                      className="text-[0.5625rem] tracking-[0.2em] uppercase text-[#D8C49A]"
                    >
                      Next
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
