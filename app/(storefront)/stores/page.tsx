import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Find a Store',
  description: 'Locate your nearest GoldenCraft showroom. Private appointments available at all locations.',
};

const stores = [
  {
    id: 'bandra',
    name: 'GoldenCraft Bandra',
    city: 'Mumbai',
    address: '14, Linking Road, Bandra West, Mumbai — 400 050',
    phone: '+91 22 2600 0001',
    hours: 'Mon–Sat: 10:30 AM – 8:00 PM\nSun: 11:00 AM – 7:00 PM',
    services: ['General', 'Bridal', 'Gift Advisory', 'Repair', 'Exchange'],
    featured: true,
  },
  {
    id: 'khan-market',
    name: 'GoldenCraft Khan Market',
    city: 'New Delhi',
    address: 'Shop 12, Khan Market, New Delhi — 110 003',
    phone: '+91 11 4100 0002',
    hours: 'Mon–Sat: 10:30 AM – 8:00 PM\nSun: 11:00 AM – 7:00 PM',
    services: ['General', 'Bridal', 'Gift Advisory', 'Repair'],
    featured: true,
  },
  {
    id: 'koramangala',
    name: 'GoldenCraft Koramangala',
    city: 'Bengaluru',
    address: '80 Feet Road, Koramangala 4th Block, Bengaluru — 560 034',
    phone: '+91 80 4100 0003',
    hours: 'Mon–Sat: 10:30 AM – 8:30 PM\nSun: 11:00 AM – 7:30 PM',
    services: ['General', 'Bridal', 'Gift Advisory'],
    featured: false,
  },
];

export default function StoresPage() {
  return (
    <div style={{ backgroundColor: 'var(--gc-background)' }}>
      {/* Hero */}
      <section className="py-24 md:py-32 text-center" style={{ backgroundColor: 'var(--gc-surface-muted)' }}>
        <div className="gc-container">
          <p className="gc-eyebrow mb-4">Our Stores</p>
          <h1 className="gc-section-title mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
            Visit a GoldenCraft<br />
            <span style={{ fontStyle: 'italic', color: 'var(--gc-gold)' }}>Showroom</span>
          </h1>
          <p className="text-sm text-[var(--gc-text-muted)] max-w-[440px] mx-auto">
            Every GoldenCraft showroom is a space designed for unhurried discovery.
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
