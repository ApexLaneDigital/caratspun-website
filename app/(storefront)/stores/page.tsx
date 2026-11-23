import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Phone, Clock, ArrowRight, Mail } from 'lucide-react';

import { FALLBACK_STORES } from '@/lib/catalog-fallback';

export const metadata: Metadata = {
  title: 'Our Stores | Caratspun',
  description:
    'Find a Caratspun boutique near you. Visit us for a personalised jewellery consultation.',
  openGraph: {
    title: 'Our Stores | Caratspun',
    description:
      'Find a Caratspun boutique near you. Visit us for a personalised jewellery consultation.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

const stores = FALLBACK_STORES;


export default function StoresPage() {
  return (
    <div style={{ backgroundColor: 'var(--gc-background)' }}>
      {/* Hero */}
      <section className="py-24 md:py-32 text-center" style={{ backgroundColor: 'var(--gc-surface-muted)' }}>
        <div className="gc-container">
          <p className="gc-eyebrow mb-4">Our Stores</p>
          <h1 className="gc-section-title mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
            Visit a Caratspun<br />
            <span style={{ fontStyle: 'italic', color: 'var(--gc-gold)' }}>Showroom</span>
          </h1>
          <p className="text-sm text-[var(--gc-text-muted)] max-w-[440px] mx-auto">
            Every Caratspun showroom is a space designed for unhurried discovery.
            All visits are private. Appointments are complimentary.
          </p>
        </div>
      </section>

      {/* Stores list */}
      <section className="gc-section">
        <div className="gc-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {stores.map((store) => (
              <div
                key={store.id}
                className="p-8 border border-[var(--gc-border)] rounded-sm flex flex-col"
                style={{ backgroundColor: 'var(--gc-surface)' }}
              >
                {store.featured && (
                  <span className="gc-badge gc-badge-gold text-[0.5rem] mb-4 self-start">Flagship</span>
                )}
                <p className="gc-eyebrow mb-2" style={{ color: 'var(--gc-gold)' }}>{store.city}</p>
                <h2
                  className="text-xl font-light text-[var(--gc-text)] mb-5"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {store.name}
                </h2>

                <div className="space-y-3 flex-1">
                  <div className="flex gap-3">
                    <MapPin size={14} strokeWidth={1.5} style={{ color: 'var(--gc-gold)', flexShrink: 0, marginTop: 2 }} />
                    <p className="text-sm text-[var(--gc-text-muted)]">{store.address}</p>
                  </div>
                  <div className="flex gap-3">
                    <Phone size={14} strokeWidth={1.5} style={{ color: 'var(--gc-gold)', flexShrink: 0, marginTop: 2 }} />
                    <a href={`tel:${store.phone}`} className="text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors">
                      {store.phone}
                    </a>
                  </div>
                  {store.email && (
                    <div className="flex gap-3">
                      <Mail size={14} strokeWidth={1.5} style={{ color: 'var(--gc-gold)', flexShrink: 0, marginTop: 2 }} />
                      <a href={`mailto:${store.email}`} className="text-sm text-[var(--gc-text-muted)] hover:text-[var(--gc-gold)] transition-colors">
                        {store.email}
                      </a>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <Clock size={14} strokeWidth={1.5} style={{ color: 'var(--gc-gold)', flexShrink: 0, marginTop: 2 }} />
                    <p className="text-sm text-[var(--gc-text-muted)] whitespace-pre-line">{store.hours}</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-[var(--gc-border)]">
                  <p className="text-xs font-[500] tracking-[0.08em] uppercase text-[var(--gc-text)] mb-3">Services Available</p>
                  <div className="flex flex-wrap gap-1.5">
                    {store.services.map((s) => (
                      <span key={s} className="gc-badge gc-badge-dark text-[0.5rem]">{s}</span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/appointments?store=${store.id}`}
                  className="btn-secondary mt-6 flex items-center justify-center gap-2 text-xs"
                >
                  Book Appointment
                  <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section for Mumbai Flagship */}
      <section className="py-16 border-t border-[var(--gc-border)]" style={{ backgroundColor: 'var(--gc-surface-muted)' }}>
        <div className="gc-container">
          <div className="max-w-[720px] mx-auto text-center mb-10">
            <p className="gc-eyebrow mb-2" style={{ color: 'var(--gc-gold)' }}>Flagship Location</p>
            <h2 className="text-3xl font-light text-[var(--gc-text)] mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              Visit Caratspun Zaveri Bazaar
            </h2>
            <p className="text-sm text-[var(--gc-text-muted)]">
              Located in the heart of Mumbai's historic jewellery district. 123 Jewellers Quarter, Zaveri Bazaar, Mumbai, Maharashtra 400002.
            </p>
          </div>

          <div className="border border-[var(--gc-border)] rounded-sm overflow-hidden shadow-sm bg-[var(--gc-surface)]">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=72.8380%2C18.9490%2C72.8420%2C18.9520&layer=mapnik"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              title="Caratspun Store Location"
            />
          </div>
        </div>
      </section>

      {/* Book CTA */}
      <section className="py-20 text-center" style={{ backgroundColor: 'var(--gc-text)' }}>
        <div className="gc-container">
          <p className="gc-eyebrow mb-4" style={{ color: 'var(--gc-gold)' }}>Private & Complimentary</p>
          <h2
            className="text-3xl font-light text-white mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Every appointment is personal.
          </h2>
          <Link href="/appointments" className="btn-gold">
            Book a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
