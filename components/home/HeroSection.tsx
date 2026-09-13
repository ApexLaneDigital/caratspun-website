'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ minHeight: '95vh' }}
      aria-label="GoldenCraft hero"
    >
      {/* Parallax background image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: imageY }}
      >
        <Image
          src="/images/hero-ring.jpg"
          alt="Aurelia Solitaire Ring — 18K Yellow Gold, Natural Diamond, crafted by GoldenCraft"
          fill
          priority
          fetchPriority="high"
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(22,22,22,0.75) 0%, rgba(22,22,22,0.40) 55%, rgba(22,22,22,0.08) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(22,22,22,0.5) 0%, transparent 50%)',
          }}
          aria-hidden="true"
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 gc-container flex flex-col justify-center"
        style={{ minHeight: '95vh', y: textY, opacity }}
      >
        <div className="max-w-[660px] pt-32 pb-24">
          {/* Eyebrow */}
          <motion.p
            className="gc-eyebrow mb-8"
            style={{ color: 'var(--gc-gold)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Manufacturer · Designer · Jeweller
          </motion.p>

          {/* Hero title */}
          <motion.h1
            className="gc-hero-title text-white mb-7"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Crafted in Gold.
            <br />
            <span style={{ color: 'var(--gc-gold-light, #E1C46A)', fontStyle: 'italic' }}>
              Designed
            </span>{' '}
            to Last.
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="text-base md:text-lg text-white/70 leading-relaxed max-w-[480px] mb-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            A collection shaped by craftsmanship, precision and stories worth keeping.
            We manufacture jewellery — now we bring it directly to you.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Link
              href="/collections"
              className="btn-gold group flex items-center gap-2"
            >
              Explore Collection
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/craftsmanship"
              className="flex items-center gap-2 text-[0.75rem] font-[500] tracking-[0.14em] uppercase text-white/80 hover:text-white transition-colors border-b border-white/30 hover:border-white pb-0.5"
            >
              Discover Our Craft
            </Link>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            className="flex flex-wrap gap-8 mt-14 pt-10 border-t border-white/15"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            {[
              { value: '18K', label: 'Gold Standard' },
              { value: 'GIA', label: 'Certified Diamonds' },
              { value: '25+', label: 'Years Manufacturing' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span
                  className="text-xl font-light"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--gc-gold)' }}
                >
                  {stat.value}
                </span>
                <span className="text-[0.625rem] tracking-[0.16em] uppercase text-white/50 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          aria-hidden="true"
        >
          <div className="w-[1px] h-10 bg-white/30 relative overflow-hidden">
            <motion.div
              className="absolute inset-x-0 top-0 bg-[var(--gc-gold)]"
              animate={{ y: ['0%', '100%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              style={{ height: '40%' }}
            />
          </div>
          <span className="text-[0.5625rem] tracking-[0.2em] uppercase text-white/40">Scroll</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
