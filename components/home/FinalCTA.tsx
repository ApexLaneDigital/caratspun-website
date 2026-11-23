'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section
      className="home-tone-dark relative overflow-hidden py-28 md:py-40"
      style={{ backgroundColor: 'var(--gc-background)' }}
      aria-labelledby="final-cta-heading"
    >
      {/* Decorative background */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, var(--gc-gold) 0%, transparent 70%)' }}
        />
      </div>

      <div className="gc-container relative">
        <div className="text-center max-w-[680px] mx-auto">
          {/* Gold & Amber divider */}
          <motion.div
            className="flex items-center gap-4 justify-center mb-10"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            aria-hidden="true"
          >
            <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-[#0D47A1]" />
            <div className="w-2 h-2 rounded-full bg-[#B8975A] ring-2 ring-[#0D47A1]/30" />
            <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-[#0D47A1]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-5"
          >
            <span className="gc-badge gc-badge-garnet">Caratspun Atelier</span>
          </motion.div>

          <motion.h2
            id="final-cta-heading"
            className="gc-section-title text-balance mb-6"
            style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.9 }}
          >
            Crafted for
            <br />
            <span className="gc-ruby-gradient-text italic">
              Your Story.
            </span>
          </motion.h2>

          <motion.p
            className="text-[var(--gc-text-muted)] leading-relaxed mb-12 text-base max-w-[480px] mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            Some jewellery marks a moment.
            Some becomes part of the story.
            <br />
            <br />
            Discover Caratspun — where the manufacturer meets the wearer.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.8 }}
          >
            <Link
              href="/shop"
              className="btn-garnet group flex items-center gap-2"
            >
              Explore Jewellery
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/guides"
              className="btn-secondary"
            >
              Buying Guides
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
