'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, CheckCircle } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import { useAuth } from '@/components/providers/AuthProvider';

interface Store {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
}

interface Service {
  value: string;
  label: string;
}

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
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [form, setForm] = useState({
    storeId: '',
    service: '',
    date: '',
    time: '',
    name: user?.displayName || '',
    email: user?.email || '',
    phone: user?.phoneNumber || '',
    notes: '',
  });

  // Pre-fill user details if logged in
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.displayName || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phoneNumber || '',
      }));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.time) {
      setErrorMsg('Please select a preferred time slot.');
      return;
    }
    setErrorMsg(null);
    setIsSubmitting(true);

    const store = stores.find((s) => s.id === form.storeId);
    const serviceObj = services.find((s) => s.value === form.service);

    const appointmentPayload = {
      storeId: form.storeId,
      storeName: store ? store.name : form.storeId,
      storeCity: store ? store.city : '',
      service: form.service,
      serviceLabel: serviceObj ? serviceObj.label : form.service,
      date: form.date,
      time: form.time,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      notes: form.notes?.trim() || '',
      status: 'pending' as const,
      confirmationSent: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...(user?.uid ? { userId: user.uid } : {}),
    };

    // 1. Resilient offline / demo fallback via localStorage
    if (typeof window !== 'undefined') {
      try {
        const localKey = 'gc_appointments';
        const existing = JSON.parse(localStorage.getItem(localKey) || '[]');
        localStorage.setItem(
          localKey,
          JSON.stringify([{ id: `apt_${Date.now()}`, ...appointmentPayload }, ...existing])
        );
      } catch (err) {
        console.warn('[appointments] LocalStorage write deferred:', err);
      }
    }

    // 2. Live Firestore write to the appointments collection
    if (isFirebaseConfigured()) {
      try {
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Appointment Firestore write timeout')), 4000)
        );
        await Promise.race([
          addDoc(collection(db, 'appointments'), appointmentPayload),
          timeoutPromise,
        ]);
      } catch (err) {
        console.warn('[appointments] Live Firestore write deferred/offline:', err);
      }
    }

    setIsSubmitting(false);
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
        <button
          onClick={() => {
            setSubmitted(false);
            setStep(1);
            setForm({
              storeId: '',
              service: '',
              date: '',
              time: '',
              name: user?.displayName || '',
              email: user?.email || '',
              phone: user?.phoneNumber || '',
              notes: '',
            });
          }}
          className="btn-secondary text-xs"
        >
          Book Another Appointment
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {errorMsg && (
        <div className="p-4 rounded-sm bg-red-50 border border-red-200 text-red-700 text-xs">
          {errorMsg}
        </div>
      )}

      {/* Step 1 — Location & Service */}
      <div className="p-6 border border-[var(--gc-border)] rounded-sm" style={{ backgroundColor: 'var(--gc-surface)' }}>
        <h3 className="text-sm font-[500] tracking-[0.1em] uppercase text-[var(--gc-text)] mb-5 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-gc-garnet text-white text-[0.625rem] flex items-center justify-center font-semibold">1</span>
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
          <span className="w-5 h-5 rounded-full bg-gc-garnet text-white text-[0.625rem] flex items-center justify-center font-semibold">2</span>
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
            >
            </input>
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
                  onClick={() => {
                    setForm({ ...form, time: slot });
                    if (errorMsg) setErrorMsg(null);
                  }}
                  className={`py-2 text-xs rounded-sm border font-medium transition-all ${
                    form.time === slot
                      ? 'border-gc-garnet bg-gc-garnet text-white shadow-xs'
                      : 'border-[var(--gc-border)] text-[var(--gc-text)] hover:border-gc-garnet hover:text-gc-garnet'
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
          <span className="w-5 h-5 rounded-full bg-gc-garnet text-white text-[0.625rem] flex items-center justify-center font-semibold">3</span>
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

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-garnet shadow-garnet w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Requesting Appointment...' : 'Request Appointment'}
      </button>

      <p className="text-xs text-center text-[var(--gc-text-muted)]">
        All appointments are complimentary and private. No obligation to purchase.
      </p>
    </form>
  );
}
