'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// Sample featured products for the editorial grid
const featuredProducts = [
  {
    id: 'aurelia-ring',
    name: 'Aurelia Solitaire Ring',
    slug: 'aurelia-solitaire-ring',
    material: '18K Yellow Gold',
    stone: 'Natural Diamond · 0.32 ct',
    price: '₹68,500',
    image: '/images/hero-ring.jpg',
    large: true,
  },
  {
    id: 'celeste-pendant',
    name: 'Celeste Diamond Pendant',
    slug: 'celeste-diamond-pendant',
    material: '18K White Gold',
    stone: 'Natural Diamond',
    price: '₹42,000',
    image: '/images/collection-necklace.jpg',
    large: false,
  },
  {
    id: 'solenne-bracelet',
    name: 'Solenne Diamond Bracelet',
    slug: 'solenne-diamond-bracelet',
    material: '18K Yellow Gold',
    stone: 'Diamonds · 1.2 ct',
    price: '₹1,24,000',
    image: '/images/bracelet-gold.jpg',
    large: false,
  },
];

export function FeaturedCollection() {
  return (
    <section
      className="gc-section"
      style={{ backgroundColor: 'var(--gc-black)', color: 'white' }}
      aria-labelledby="featured-collection-heading"
    >
      <div className="gc-container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
          <div>
            <motion.p
              className="gc-eyebrow mb-4"
              style={{ color: 'var(--gc-gold)' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              New Season
            </motion.p>
            <motion.h2
              id="featured-collection-heading"
              className="gc-section-title text-white text-balance"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              The Signature
              <br />
              Collection
            </motion.h2>
          </div>
          <motion.div
            className="max-w-[320px]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Modern forms sculpted from 18K gold. Each piece balanced between sculptural proportion and everyday elegance.
            </p>
            <Link
              href="/collections/signature"
              className="flex items-center gap-2 text-xs font-[500] tracking-[0.14em] uppercase text-white hover:text-[var(--gc-gold)] transition-colors group"
            >
              Explore Collection
              <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Large hero product */}
          <motion.div
            className="lg:col-span-2 lg:row-span-2"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Link href={`/product/${featuredProducts[0]!.slug}`} className="group block relative">
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: '4/5' }}
              >
                <Image
                  src={featuredProducts[0]!.image}
                  alt={featuredProducts[0]!.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 66vw"
                />
                {/* Overlay on hover */}
                <div
                  className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"
                  aria-hidden="true"
                />
                {/* New label */}
                <div className="absolute top-5 left-5">
                  <span className="gc-badge gc-badge-gold text-[0.5625rem]">New</span>
                </div>
              </div>
              {/* Product info */}
              <div className="pt-5 pb-2 flex items-start justify-between">
                <div>
                  <p className="text-xs text-white/45 tracking-[0.1em] uppercase mb-1">
                    {featuredProducts[0]!.material} · {featuredProducts[0]!.stone}
                  </p>
                  <h3 className="gc-product-title text-white group-hover:text-[var(--gc-gold)] transition-colors">
                    {featuredProducts[0]!.name}
                  </h3>
                </div>
                <p className="gc-price text-white ml-4 whitespace-nowrap">
                  {featuredProducts[0]!.price}
                </p>
              </div>
            </Link>
          </motion.div>

          {/* Smaller products */}
          {featuredProducts.slice(1).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * (i + 1), duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link href={`/product/${product.slug}`} className="group block">
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: '1/1' }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"
                    aria-hidden="true"
                  />
                </div>
                <div className="pt-4 pb-2 flex items-start justify-between">
                  <div>
                    <p className="text-xs text-white/45 tracking-[0.1em] uppercase mb-1">
                      {product.material}
                    </p>
                    <h3
                      className="text-base font-light text-white group-hover:text-[var(--gc-gold)] transition-colors"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {product.name}
                    </h3>
                  </div>
                  <p className="gc-price text-white ml-4 whitespace-nowrap text-sm">
                    {product.price}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Text CTA block */}
          <motion.div
            className="lg:row-span-1 flex flex-col justify-center p-8 border border-white/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            <p
              className="text-3xl font-light text-white leading-tight mb-6"
              style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}
            >
              "Modern forms.<br />Timeless materials."
            </p>
            <p className="text-sm text-white/50 mb-8 leading-relaxed">
              Every piece in the Signature collection is designed to become part of your daily life — not only your most important occasions.
            </p>
            <Link
              href="/collections/signature"
              className="btn-gold self-start text-xs"
            >
              Explore Signature
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
