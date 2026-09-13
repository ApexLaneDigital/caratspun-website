'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, CheckCircle } from 'lucide-react';

interface Store { id: string; name: string; city: string; address: string; phone: string; }
interface Service { value: string; label: string; }

interface AppointmentFormProps {
  stores: Store[];
  services: Service[];
}

const timeSlots = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM',
];

export function AppointmentForm({ stores, services }: AppointmentFormProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    storeId: '',
    service: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Firestore write
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        className="text-center py-16 px-8 border border-[var(--gc-border)] rounded-sm"
        style={{ backgroundColor: 'var(--gc-surface)' }}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <CheckCircle size={40} strokeWidth={1.5} style={{ color: 'var(--gc-gold)' }} className="mx-auto mb-5" />
        <h3
          className="text-2xl font-light text-[var(--gc-text)] mb-3"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Appointment Requested
        </h3>
        <p className="text-sm text-[var(--gc-text-muted)] mb-6 max-w-[360px] mx-auto">
          We have received your request for <strong className="text-[var(--gc-text)]">{form.date}</strong> at{' '}
          <strong className="text-[var(--gc-text)]">{form.time}</strong>. We will confirm within 2 hours via email.
        </p>
        <button onClick={() => { setSubmitted(false); setStep(1); setForm({ storeId: '', service: '', date: '', time: '', name: '', email: '', phone: '', notes: '' }); }} className="btn-secondary text-xs">
          Book Another Appointment
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Step 1 — Location & Service */}
      <div className="p-6 border border-[var(--gc-border)] rounded-sm" style={{ backgroundColor: 'var(--gc-surface)' }}>
        <h3 className="text-sm font-[500] tracking-[0.1em] uppercase text-[var(--gc-text)] mb-5 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-[var(--gc-gold)] text-white text-[0.625rem] flex items-center justify-center">1</span>
          Store & Service
        </h3>
        <div className="space-y-4">
          <div>
            <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="store">
              Select Store
            </label>
            <select
              id="store"
              required
              value={form.storeId}
              onChange={(e) => setForm({ ...form, storeId: e.target.value })}
              className="gc-input"
            >
              <option value="">Choose a store…</option>
              {stores.map((s) => (
                <option key={s.id} value={s.id}>{s.name} — {s.city}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="service-select">
              Service Required
            </label>
            <select
              id="service-select"
              required
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="gc-input"
            >
              <option value="">Choose a service…</option>
              {services.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Step 2 — Date & Time */}
      <div className="p-6 border border-[var(--gc-border)] rounded-sm" style={{ backgroundColor: 'var(--gc-surface)' }}>
        <h3 className="text-sm font-[500] tracking-[0.1em] uppercase text-[var(--gc-text)] mb-5 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-[var(--gc-gold)] text-white text-[0.625rem] flex items-center justify-center">2</span>
          Date & Time
        </h3>
        <div className="space-y-4">
          <div>
            <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 flex items-center gap-1.5" htmlFor="date">
              <CalendarDays size={12} /> Preferred Date
            </label>
            <input
              id="date"
              type="date"
              required
              min={new Date().toISOString().split('T')[0]}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="gc-input"
            />
          </div>
          <div>
            <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 flex items-center gap-1.5">
              <Clock size={12} /> Preferred Time
            </label>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setForm({ ...form, time: slot })}
                  className={`py-2 text-xs rounded-sm border transition-all ${
                    form.time === slot
                      ? 'border-[var(--gc-gold)] bg-[var(--gc-gold)] text-white'
                      : 'border-[var(--gc-border)] text-[var(--gc-text)] hover:border-[var(--gc-gold)]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Step 3 — Personal Details */}
      <div className="p-6 border border-[var(--gc-border)] rounded-sm" style={{ backgroundColor: 'var(--gc-surface)' }}>
        <h3 className="text-sm font-[500] tracking-[0.1em] uppercase text-[var(--gc-text)] mb-5 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-[var(--gc-gold)] text-white text-[0.625rem] flex items-center justify-center">3</span>
          Your Details
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="name">Full Name</label>
              <input id="name" type="text" required placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="gc-input" />
            </div>
            <div>
              <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="phone">Phone Number</label>
              <input id="phone" type="tel" required placeholder="+91 98XXX XXXXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="gc-input" />
            </div>
          </div>
          <div>
            <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="email">Email Address</label>
            <input id="email" type="email" required placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="gc-input" />
          </div>
          <div>
            <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="notes">Notes (Optional)</label>
            <textarea id="notes" rows={3} placeholder="Tell us anything that would help us prepare…" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="gc-input resize-none" maxLength={500} />
          </div>
        </div>
      </div>

      <button type="submit" className="btn-primary w-full py-4">
        Request Appointment
      </button>

      <p className="text-xs text-center text-[var(--gc-text-muted)]">
        All appointments are complimentary and private. No obligation to purchase.
      </p>
    </form>
  );
}
