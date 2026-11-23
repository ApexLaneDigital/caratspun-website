'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const featuredProducts = [
  {
    id: 'aurelia-ring',
    name: 'Aurelia Solitaire Ring',
    material: '18K Yellow Gold',
    stone: 'Natural Diamond · 0.32 ct',
    price: '₹68,500',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1791953059/Pear-Shaped_Diamond_Ring_on_Satin.jpg.jpg',
    href: '/product/aurelia-solitaire-ring',
  },
  {
    id: 'celeste-pendant',
    name: 'Celeste Diamond Pendant',
    material: '18K White Gold',
    stone: 'Natural Diamond',
    price: '₹42,000',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1791953031/Champagne_Velvet_Diamond_Ring_Display.png',
    href: '/product/celeste-diamond-pendant',
  },
  {
    id: 'solenne-bracelet',
    name: 'Solenne Diamond Bracelet',
    material: '18K Yellow Gold',
    stone: 'Diamonds · 1.2 ct',
    price: '₹1,24,000',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1791955941/Jeweled_Formula_Car_on_Golden_Satin.jpg.jpg',
    href: '/product/solenne-diamond-bracelet',
  },
  {
    id: 'sapphire-earrings',
    name: 'Sapphire Drop Earrings',
    material: '18K Yellow Gold',
    stone: 'Blue Sapphire',
    price: 'Explore',
    image: 'https://res.cloudinary.com/hvgjqgpj/image/upload/v1791955945/Amethyst_and_Moonstone_Gold_Rings.jpg.jpg',
    href: '/shop?type=earrings',
  },
];

export function FeaturedCollection() {
  return (
    <section
      className="gc-section home-tone-light relative overflow-hidden border-y border-[#B8975A]/40 bg-white text-[#222222]"
      aria-labelledby="featured-collection-heading"
    >
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(184, 151, 90, 0.15) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="gc-container relative z-10">
        <div className="mb-10 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-4"
            >
              <span className="gc-badge gc-badge-ruby text-[0.625rem]">New Season</span>
            </motion.div>
            <motion.h2
              id="featured-collection-heading"
              className="whitespace-nowrap text-[clamp(1.15rem,5vw,4rem)] leading-tight tracking-[-0.035em] text-[#222222]"
              style={{ fontFamily: 'var(--font-display)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              The Signature <span className="gc-gold-gradient-text">Collection</span>
            </motion.h2>
          </div>
          <motion.div
            className="max-w-[320px] shrink-0"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <p className="mb-4 text-sm leading-relaxed text-[#5D5550]">
              Modern forms sculpted from 18K gold. Each piece balanced between sculptural proportion and everyday elegance.
            </p>
            <Link
              href="/collections/signature"
              className="group flex items-center gap-2 text-xs font-[500] uppercase tracking-[0.14em] text-[#0D47A1] transition-colors hover:text-[#B8975A]"
            >
              Explore Collection
              <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="min-w-0"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link href={product.href} className="group block">
                <div className="simple-product-image">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <span
                    className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-[#B8975A]/20"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex min-h-[82px] items-start justify-between gap-2 pt-4 pb-2">
                  <div className="min-w-0">
                    <p className="mb-1 line-clamp-1 text-[0.6rem] uppercase tracking-[0.08em] text-[#827970] sm:text-xs">
                      {product.material} · {product.stone}
                    </p>
                    <h3 className="line-clamp-2 text-sm text-[#222222] transition-colors group-hover:text-[#0D47A1] sm:text-base" style={{ fontFamily: 'var(--font-display)' }}>
                      {product.name}
                    </h3>
                  </div>
                  <p className="shrink-0 whitespace-nowrap pt-0.5 text-xs font-medium text-[#0D47A1] sm:text-sm">
                    {product.price}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
