import type { Metadata } from 'next';
import { AppointmentForm } from '@/components/appointments/AppointmentForm';

export const metadata: Metadata = {
  title: 'Book an Appointment',
  description:
    'Book a private jewellery consultation at your nearest GoldenCraft store. Expert guidance for rings, bridal jewellery, gifts, and repairs.',
};

const stores = [
  { id: 'bandra', name: 'GoldenCraft Bandra', city: 'Mumbai', address: '14, Linking Road, Bandra West, Mumbai 400050', phone: '+91 22 2600 0001' },
  { id: 'khan-market', name: 'GoldenCraft Khan Market', city: 'New Delhi', address: 'Shop 12, Khan Market, New Delhi 110003', phone: '+91 11 4100 0002' },
  { id: 'koramangala', name: 'GoldenCraft Koramangala', city: 'Bengaluru', address: '80 Feet Road, Koramangala 4th Block, Bengaluru 560034', phone: '+91 80 4100 0003' },
];

const services = [
  { value: 'general', label: 'General Consultation', description: 'Browse our collection with a personal advisor.' },
  { value: 'bridal', label: 'Bridal Consultation', description: 'Curated guidance for wedding and engagement jewellery.' },
  { value: 'gift', label: 'Gift Advisory', description: 'Let us help you find the perfect gift.' },
  { value: 'consultation', label: 'Design Consultation', description: 'Discuss a custom or bespoke piece.' },
  { value: 'repair', label: 'Repair & Restoration', description: 'Assessment for repair or restoration work.' },
  { value: 'exchange', label: 'Exchange & Upgrade', description: 'Explore your old gold exchange options.' },
];

export default function AppointmentsPage() {
  return (
    <div style={{ backgroundColor: 'var(--gc-background)' }}>
      {/* Hero */}
      <section
        className="py-24 md:py-32 text-center"
        style={{ backgroundColor: 'var(--gc-surface-muted)' }}
      >
        <div className="gc-container max-w-[600px] mx-auto">
          <p className="gc-eyebrow mb-4">In-Store Experience</p>
          <h1
            className="gc-section-title mb-5"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Book a Private<br />
            <span style={{ fontStyle: 'italic', color: 'var(--gc-gold)' }}>Consultation</span>
          </h1>
          <p className="text-sm text-[var(--gc-text-muted)] leading-relaxed max-w-[440px] mx-auto">
            Our jewellery advisors are here to help — whether you are choosing a first piece,
            planning a proposal, or simply exploring.
            Every appointment is private, unhurried, and complimentary.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="gc-section">
        <div className="gc-container">
          <h2 className="gc-eyebrow text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-20">
            {services.map((svc) => (
              <div
                key={svc.value}
                className="p-6 border border-[var(--gc-border)] rounded-sm"
                style={{ backgroundColor: 'var(--gc-surface)' }}
              >
                <h3
                  className="text-base font-light text-[var(--gc-text)] mb-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {svc.label}
                </h3>
                <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">{svc.description}</p>
              </div>
            ))}
          </div>

          {/* Booking form */}
          <div className="max-w-[680px] mx-auto">
            <div className="text-center mb-12">
              <h2
                className="text-3xl font-light text-[var(--gc-text)] mb-3"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Choose Your Date
              </h2>
              <p className="text-sm text-[var(--gc-text-muted)]">
                Select your preferred store, service, and time. We will confirm within 2 hours.
              </p>
            </div>
            <AppointmentForm stores={stores} services={services} />
          </div>
        </div>
      </section>
    </div>
  );
}
