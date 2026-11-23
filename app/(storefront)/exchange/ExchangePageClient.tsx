'use client';

import { useState } from 'react';
import { ArrowRight, RefreshCw, Calculator, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function ExchangeEstimatorPage() {
  const [weight, setWeight] = useState('');
  const [purity, setPurity] = useState('22K');
  const [estimate, setEstimate] = useState<number | null>(null);

  // Mock rates (per gram)
  const RATES: Record<string, number> = {
    '14K': 3650,
    '18K': 4750,
    '22K': 5850,
    '24K': 6350,
  };

  const handleEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    if (!isNaN(w) && w > 0) {
      const rate = RATES[purity];
      // Caratspun deducts 5% for melting/wastage on non-Caratspun gold
      const val = w * (rate || 0) * 0.95; 
      setEstimate(val);
    }
  };

  return (
    <div className="min-h-screen pb-20" style={{ backgroundColor: 'var(--gc-background)' }}>
      {/* Hero */}
      <section className="py-24 text-center" style={{ backgroundColor: 'var(--gc-surface-muted)' }}>
        <div className="gc-container max-w-[800px]">
          <span className="gc-badge gc-badge-copper mb-4 text-[0.6875rem] font-semibold tracking-[0.16em] inline-block shadow-xs">
            Bespoke Exchange Program
          </span>
          <h1 className="text-4xl md:text-5xl font-light mb-6 gc-garnet-gradient-text" style={{ fontFamily: 'var(--font-display)' }}>
            Turn your old gold into a new legacy.
          </h1>
          <p className="text-sm md:text-base text-[var(--gc-text-muted)] max-w-[600px] mx-auto">
            Bring in your existing gold jewellery and exchange it for a brand new piece from Caratspun. Use our estimator below to get an approximate value.
          </p>
        </div>
      </section>

      {/* Estimator Tool */}
      <section className="gc-section">
        <div className="gc-container max-w-[900px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            
            {/* Form */}
            <div className="gc-callout-ivory border-t-4 border-t-gc-garnet p-8 border shadow-sm rounded-sm">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-[var(--gc-border)]">
                <div className="w-10 h-10 rounded-full bg-gc-garnet/10 flex items-center justify-center text-gc-garnet">
                  <Calculator size={18} />
                </div>
                <div>
                  <h2 className="text-lg font-medium text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>Value Estimator</h2>
                  <p className="text-xs text-[var(--gc-text-muted)]">Calculate today's exchange value</p>
                </div>
              </div>

              <form onSubmit={handleEstimate} className="space-y-6">
                <div>
                  <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block font-medium" htmlFor="weight">
                    Gold Weight (Grams)
                  </label>
                  <input
                    id="weight"
                    type="number"
                    step="0.1"
                    min="1"
                    required
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="gc-input text-lg"
                    placeholder="e.g. 15.5"
                  />
                </div>

                <div>
                  <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block font-medium">
                    Gold Purity
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {['14K', '18K', '22K', '24K'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setPurity(k)}
                        className={`py-3 border text-sm font-medium rounded-sm transition-all ${
                          purity === k 
                            ? 'border-gc-garnet bg-gc-garnet text-white shadow-xs font-semibold' 
                            : 'border-[var(--gc-border)] bg-white text-[var(--gc-text)] hover:border-gc-garnet hover:text-gc-garnet'
                        }`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn-garnet shadow-garnet w-full py-4 text-sm mt-4">
                  Calculate Value
                </button>
              </form>

              {estimate !== null && (
                <div className="mt-8 p-6 gc-callout-garnet rounded-sm text-center animate-in fade-in slide-in-from-bottom-4 shadow-garnet">
                  <p className="text-xs uppercase tracking-widest text-gc-champagne/80 mb-2 font-medium">Estimated Value</p>
                  <p className="text-4xl font-light text-gc-champagne mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                    ₹{estimate.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </p>
                  <p className="text-xs text-white/70 max-w-[250px] mx-auto">
                    * This is an approximate value based on today's rate minus standard melting deduction. Final value determined in-store.
                  </p>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-light text-[var(--gc-text)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>How it works</h3>
                <ol className="space-y-6">
                  <li className="flex gap-4">
                    <span className="w-6 h-6 rounded-full bg-gc-garnet text-white flex items-center justify-center text-xs font-medium shrink-0">1</span>
                    <div>
                      <h4 className="text-sm font-medium text-[var(--gc-text)] mb-1">Get an Estimate</h4>
                      <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">Use our tool to get an approximate value for your old gold based on today's market rates.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="w-6 h-6 rounded-full bg-gc-garnet text-white flex items-center justify-center text-xs font-medium shrink-0">2</span>
                    <div>
                      <h4 className="text-sm font-medium text-[var(--gc-text)] mb-1">Book an Appointment</h4>
                      <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">Schedule an exchange consultation at your nearest Caratspun store.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="w-6 h-6 rounded-full bg-gc-garnet text-white flex items-center justify-center text-xs font-medium shrink-0">3</span>
                    <div>
                      <h4 className="text-sm font-medium text-[var(--gc-text)] mb-1">In-Store Valuation</h4>
                      <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">Our experts will test the purity and weight of your gold transparently in front of you.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="w-6 h-6 rounded-full bg-gc-garnet text-white flex items-center justify-center text-xs font-medium shrink-0">4</span>
                    <div>
                      <h4 className="text-sm font-medium text-[var(--gc-text)] mb-1">Choose New Jewellery</h4>
                      <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">Use the full valuation amount towards any new piece from our collections.</p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className="pt-8 border-t border-[var(--gc-border)]">
                <Link href="/appointments" className="btn-outline-garnet w-full flex justify-center py-3">
                  Book Exchange Appointment
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
