'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Calendar } from 'lucide-react';

export function StoreSection() {
  return (
    <section
      className="gc-section relative overflow-hidden"
      style={{ backgroundColor: 'var(--gc-black)' }}
      aria-labelledby="store-section-heading"
    >
      <div className="gc-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/images/store-interior.jpg"
                alt="GoldenCraft jewellery boutique interior — warm lighting, marble and gold display cases"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Gold frame decoration */}
              <div
                className="absolute top-4 left-4 right-4 bottom-4 border opacity-20 pointer-events-none"
                style={{ borderColor: 'var(--gc-gold)' }}
                aria-hidden="true"
              />
            </div>

            {/* Store badge */}
            <div
              className="absolute -bottom-5 -right-5 bg-[var(--gc-gold)] text-white p-6 rounded-sm"
              aria-hidden="true"
            >
              <p className="text-2xl font-light" style={{ fontFamily: 'var(--font-display)' }}>5</p>
              <p className="text-[0.5625rem] tracking-[0.18em] uppercase mt-1">Stores</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="lg:pl-8"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="gc-eyebrow mb-5" style={{ color: 'var(--gc-gold)' }}>
              The Store Experience
            </p>
            <h2
              id="store-section-heading"
              className="text-4xl lg:text-5xl font-light text-white leading-tight mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              See it.
              <br />
              Feel it.
              <br />
              <span style={{ fontStyle: 'italic', color: 'var(--gc-gold)' }}>
                Make it yours.
              </span>
            </h2>
            <p className="text-sm text-white/55 leading-relaxed mb-10 max-w-[400px]">
              Visit a GoldenCraft store for a private jewellery consultation. Experience the weight, the light, and the craft of every piece — in person, with expert guidance.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-10">
              {[
                'Personal jewellery consultation',
                'Bridal and gifting expertise',
                'Old gold exchange evaluation',
                'Size and fitting service',
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-3">
                  <div
                    className="w-4 h-[1px]"
                    style={{ backgroundColor: 'var(--gc-gold)' }}
                    aria-hidden="true"
                  />
                  <p className="text-sm text-white/60">{feat}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link href="/stores" className="flex items-center gap-2 btn-gold">
                <MapPin size={15} strokeWidth={1.5} />
                Find a Store
              </Link>
              <Link href="/appointments" className="flex items-center gap-2 btn-secondary border-white/20 text-white hover:border-white/50 hover:bg-transparent">
                <Calendar size={15} strokeWidth={1.5} />
                Book Appointment
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
