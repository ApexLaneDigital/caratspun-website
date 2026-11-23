'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Gem, ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/jewellery/ProductCard';
import { ProductCardSkeleton } from '@/components/shop/ProductCardSkeleton';
import { getNewArrivals } from '@/lib/products/queries';
import type { Product } from '@/types';

const edits = [
  {
    title: 'Auspicious Occasion',
    image: '/images/diamond-rough.jpg',
    href: '/shop?special=new-arrivals',
    alt: 'An elegant jewellery edit for celebrations and special occasions',
  },
  {
    title: 'Everyday Gold',
    image: '/images/collection-necklace.jpg',
    href: '/shop?material=gold',
    alt: 'Gold jewellery from the latest Caratspun arrivals',
  },
];

const fallbackPieces = [
  { title: 'The Gold Edit', image: '/images/raw-gold.jpg', href: '/shop?material=gold' },
  { title: 'Diamond Details', image: '/images/earrings-sapphire.jpg', href: '/shop?material=diamond' },
  { title: 'Modern Heirlooms', image: '/images/hero-ring.jpg', href: '/collections/signature' },
  { title: 'Everyday Icons', image: '/images/bracelet-gold.jpg', href: '/shop' },
];

export function NewArrivalsPageClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const arrivals = await getNewArrivals(8);
      if (!cancelled) {
        setProducts(arrivals);
        setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="overflow-hidden bg-white">
      <section className="relative isolate h-[430px] overflow-hidden sm:h-[500px] lg:h-[540px]">
        <Image
          src="/images/hero-ring.jpg"
          alt="New Caratspun gold and diamond rings"
          fill
          priority
          className="object-cover object-[58%_48%]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(47,31,17,0.58)_0%,rgba(80,55,27,0.28)_48%,rgba(42,27,14,0.08)_100%)]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#342313]/25 via-transparent to-[#fff6df]/10" aria-hidden="true" />

        <div className="gc-container relative flex h-full items-start pt-16 sm:pt-20 lg:pt-24">
          <div className="max-w-2xl text-white">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <h1 className="gc-hero-title text-white" style={{ fontSize: 'clamp(2.75rem, 5vw, 4rem)' }}>
                New Arrivals
              </h1>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#f2d99c]/80 bg-white/25 px-4 py-2 text-sm font-medium text-white shadow-[0_4px_18px_rgba(55,36,11,0.14)] backdrop-blur-md">
                <Gem size={17} className="text-[#ffe5a1]" />
                500+ New Items
              </span>
            </div>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white drop-shadow sm:text-xl">
              New arrivals dropping daily, Monday through Friday.
              <br className="hidden sm:block" /> Explore the latest launches now.
            </p>
          </div>
        </div>
      </section>

      <div className="gc-container relative z-10 -mt-28 pb-14 sm:-mt-40 lg:-mt-48">
        <div className="grid gap-5 md:grid-cols-2 md:gap-7">
          {edits.map((edit) => (
            <Link
              key={edit.title}
              href={edit.href}
              className="group relative block aspect-[1.55/1] overflow-hidden rounded-2xl border-[7px] border-white bg-[#FAF5EE] shadow-[0_18px_48px_rgba(54,36,17,0.16)] ring-1 ring-[#B8975A]/25"
            >
              <Image
                src={edit.image}
                alt={edit.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#4a1e1a]/75 via-[#9b602b]/5 to-transparent transition-colors duration-500 group-hover:from-[#80521d]/70" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3 px-5 pb-7 pt-16 text-center font-display text-2xl text-[#fff1c7] drop-shadow-[0_2px_10px_rgba(35,20,9,0.6)] transition-transform duration-300 group-hover:-translate-y-1 sm:text-3xl">
                {edit.title}
                <ArrowRight size={18} className="text-[#f3d992]" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      <section className="pb-20 pt-3 sm:pt-8">
        <div className="gc-container">
          <div className="mb-9 flex items-end justify-between gap-4">
            <div>
              <p className="gc-eyebrow mb-3">Just Launched</p>
              <h2 className="gc-section-title text-[#222222]" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>
                Fresh from the atelier
              </h2>
            </div>
            <Link href="/shop?special=new-arrivals" className="hidden items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#0D47A1] transition-colors hover:text-[#B8975A] sm:flex">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => <ProductCardSkeleton key={index} />)}
            </div>
          ) : products.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index < 4} />
              ))}
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {fallbackPieces.map((piece) => (
                <Link key={piece.title} href={piece.href} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#FAF5EE]">
                    <Image src={piece.image} alt={piece.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 640px) 50vw, 25vw" />
                  </div>
                  <h3 className="mt-3 font-display text-xl text-[#3B1012] transition-colors group-hover:text-[#B8975A]">{piece.title}</h3>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
