'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CalendarDays, Sparkles, ArrowRight, MapPin, Bell } from 'lucide-react';
import { ProductCard } from '@/components/jewellery/ProductCard';
import { ProductCardSkeleton } from '@/components/shop/ProductCardSkeleton';
import { getNewArrivals } from '@/lib/products/queries';
import type { Product } from '@/types';

const events = [
  {
    status: 'Upcoming',
    title: 'The Signature Trunk Show',
    date: 'September 12, 2026',
    time: '11:00 AM - 8:00 PM',
    location: 'Caratspun Flagship Studio',
    description:
      'An intimate preview of our newest gold and diamond pieces before they arrive online. Private styling slots available.',
    action: 'Book a private viewing',
    href: '/appointments',
  },
  {
    status: 'Live',
    title: 'Festive Edit Launch',
    date: 'Now Live',
    time: 'Limited availability',
    location: 'All stores + online',
    description:
      'Fresh arrivals inspired by celebration dressing, including statement necklaces, stackable bangles and occasion-ready diamond pieces.',
    action: 'Shop the festive edit',
    href: '/shop?special=new-arrivals',
  },
  {
    status: 'Upcoming',
    title: 'Men’s Jewellery Week',
    date: 'October 3-9, 2026',
    time: 'All day',
    location: 'Selected stores',
    description:
      'Discover signet rings, bracelets, chains and modern gifting ideas designed for men.',
    action: 'Explore men’s jewellery',
    href: '/shop?gender=men',
  },
];

const announcements = [
  {
    label: 'New arrivals',
    value: 'Weekly drops',
    note: 'Fresh pieces added regularly across gold, diamond and gemstone categories.',
  },
  {
    label: 'Event alerts',
    value: 'Private previews',
    note: 'Be first to know when a new launch, showcase or studio event opens.',
  },
  {
    label: 'Store moments',
    value: 'Local invites',
    note: 'Receive notifications for in-store showcases, styling sessions and festive edits.',
  },
];

const showcasePieces = [
  {
    title: 'Minimal Gold Ring',
    label: 'New arrival',
    image: 'https://itn.1117.tokyo/cdn/shop/files/4mm_53fe8293-a4be-4b9c-bfcf-a37c412b9bd8.jpg?crop=region&crop_height=1200&crop_left=0&crop_top=0&crop_width=1199&v=1723699982&width=1200',
    href: '/shop?material=gold',
  },
  {
    title: 'Simple Hoop Earrings',
    label: 'Featured drop',
    image: 'https://images.unsplash.com/photo-1632525230528-ec17c49bc168?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
    href: '/shop?type=earrings',
  },
  {
    title: 'Fine Chain Necklace',
    label: 'Spotlight',
    image: 'https://moukimou.com/cdn/shop/files/TenThousandThings_10_1024x1024.jpg?v=1725632156',
    href: '/shop?type=necklaces',
  },
  {
    title: 'Classic Gold Bracelet',
    label: 'Fresh pick',
    image: 'https://kld-magazine.sakura.ne.jp/magazine/wp-content/uploads/2023/07/KI-BR1M_SHINE_1-1.jpg',
    href: '/shop?type=bracelets',
  },
];

function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function EventsPageClient() {
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const items = await getNewArrivals(8);
      if (!cancelled) {
        setNewArrivals(items);
        setLoading(false);
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main>
      <section className="relative overflow-hidden pt-[110px] pb-16 bg-[linear-gradient(180deg,var(--gc-background)_0%,var(--gc-surface-muted)_45%,var(--gc-surface)_100%)]">
        <div
          className="absolute inset-x-0 top-0 h-[420px] opacity-70 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(247,197,137,0.22), transparent 30%), radial-gradient(circle at 80% 10%, rgba(36,1,1,0.06), transparent 28%)',
          }}
        />
        <div className="gc-container relative">
          <div className="max-w-3xl">
            <p className="gc-eyebrow mb-4">New & Events</p>
            <h1 className="gc-hero-title text-balance">
              What&apos;s new, what&apos;s live, and what&apos;s next
            </h1>
            <p className="mt-6 max-w-2xl text-sm sm:text-base leading-7 text-[var(--gc-text-muted)]">
              This is our live noticeboard for new arrivals, upcoming launches,
              store showcases and private appointments. Check back often for
              fresh pieces and event updates.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {announcements.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
                className="rounded-2xl border border-[var(--gc-border)] bg-white/80 p-6 shadow-[0_18px_40px_rgba(0,0,0,0.04)] backdrop-blur-sm"
              >
                <div className="flex items-center gap-2 text-[0.65rem] tracking-[0.18em] uppercase text-[var(--gc-text-muted)]">
                  <Sparkles size={13} />
                  {item.label}
                </div>
                <p className="mt-4 text-xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  {item.value}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--gc-text-muted)]">
                  {item.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="gc-section">
        <div className="gc-container">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="gc-eyebrow mb-3">Event Calendar</p>
              <h2 className="gc-section-title" style={{ fontSize: 'clamp(1.5rem,3vw,2.25rem)' }}>
                Upcoming and ongoing moments
              </h2>
            </div>
            <Link
              href="/appointments"
              className="hidden md:flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors"
            >
              Book appointment <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {events.map((event, index) => (
              <motion.article
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="flex h-full flex-col rounded-2xl border border-[var(--gc-border)] bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.04)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="gc-badge gc-badge-gold text-[0.55rem]">
                    {event.status}
                  </span>
                  <CalendarDays size={16} className="text-[var(--gc-gold)]" />
                </div>
                <h3 className="mt-5 text-2xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  {event.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[var(--gc-text-muted)]">
                  {event.description}
                </p>
                <div className="mt-6 space-y-3 text-sm text-[var(--gc-text)]">
                  <div className="flex items-start gap-2">
                    <CalendarDays size={15} className="mt-0.5 text-[var(--gc-gold)]" />
                    <span>{event.date} · {event.time}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin size={15} className="mt-0.5 text-[var(--gc-gold)]" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <div className="mt-auto pt-8">
                  <Link href={event.href} className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[var(--gc-text)] hover:text-[var(--gc-gold)] transition-colors">
                    {event.action}
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="gc-section pt-0">
        <div className="gc-container">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="gc-eyebrow mb-3">New Arrivals</p>
              <h2 className="gc-section-title" style={{ fontSize: 'clamp(1.5rem,3vw,2.25rem)' }}>
                Fresh pieces added to the collection
              </h2>
            </div>
            <Link
              href="/shop"
              className="hidden md:flex items-center gap-2 text-xs tracking-widest uppercase text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors"
            >
              Browse all jewellery <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          ) : newArrivals.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {newArrivals.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index < 4} />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {showcasePieces.map((piece, index) => (
                <motion.article
                  key={piece.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ delay: index * 0.06, duration: 0.45 }}
                  className="group overflow-hidden rounded-2xl border border-[var(--gc-border)] bg-white shadow-[0_20px_45px_rgba(0,0,0,0.04)]"
                >
                  <Link href={piece.href} className="block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[var(--gc-surface-muted)]">
                      <Image
                        src={piece.image}
                        alt={piece.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/8 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute left-4 top-4">
                        <span className="gc-badge gc-badge-gold text-[0.55rem]">
                          {piece.label}
                        </span>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <h3
                          className="text-xl font-light text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {piece.title}
                        </h3>
                        <p className="mt-2 text-[0.6875rem] tracking-[0.16em] uppercase text-white/70">
                          Explore the collection
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="gc-section pt-0 pb-24">
        <div className="gc-container">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl bg-[var(--gc-black)] p-8 sm:p-10 text-white">
              <div className="flex items-center gap-2 text-[0.65rem] tracking-[0.18em] uppercase text-white/60">
                <Bell size={14} />
                Stay Notified
              </div>
              <h3 className="mt-5 text-3xl font-light" style={{ fontFamily: 'var(--font-display)' }}>
                Be first to hear about launches and events
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
                Sign up for updates on new arrivals, private previews, trunk
                shows and limited-edition drops.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/register" className="btn-primary">
                  Create account
                </Link>
                <Link href="/search" className="btn-secondary bg-white/5 text-white border-white/20 hover:bg-white/10">
                  Search products
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-[var(--gc-border)] bg-white p-8 sm:p-10">
              <p className="gc-eyebrow mb-4">Quick Links</p>
              <div className="space-y-4">
                <Link href="/appointments" className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--gc-border)] px-5 py-4 hover:border-[var(--gc-gold)] transition-colors">
                  <div>
                    <p className="text-sm font-medium text-[var(--gc-text)]">Private consultation</p>
                    <p className="text-xs text-[var(--gc-text-muted)] mt-1">Book a one-on-one visit at the nearest store</p>
                  </div>
                  <ArrowRight size={16} className="text-[var(--gc-gold)]" />
                </Link>
                <Link href="/shop?special=new-arrivals" className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--gc-border)] px-5 py-4 hover:border-[var(--gc-gold)] transition-colors">
                  <div>
                    <p className="text-sm font-medium text-[var(--gc-text)]">New arrivals</p>
                    <p className="text-xs text-[var(--gc-text-muted)] mt-1">See the latest pieces now in the collection</p>
                  </div>
                  <ArrowRight size={16} className="text-[var(--gc-gold)]" />
                </Link>
                <Link href="/stores" className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--gc-border)] px-5 py-4 hover:border-[var(--gc-gold)] transition-colors">
                  <div>
                    <p className="text-sm font-medium text-[var(--gc-text)]">Store events</p>
                    <p className="text-xs text-[var(--gc-text-muted)] mt-1">Find upcoming in-store activations near you</p>
                  </div>
                  <ArrowRight size={16} className="text-[var(--gc-gold)]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
