'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Check } from 'lucide-react';

type Step = 1 | 2 | 3 | 4;

interface GiftChoice {
  recipient: string;
  occasion: string;
  budget: number;
  style: string;
}

const steps = {
  1: {
    label: 'Who are you gifting?',
    options: [
      { value: 'mother', label: 'Mother' },
      { value: 'father', label: 'Father' },
      { value: 'partner', label: 'Partner' },
      { value: 'friend', label: 'Friend' },
      { value: 'sibling', label: 'Sibling' },
      { value: 'yourself', label: 'Yourself' },
    ],
  },
  2: {
    label: 'What is the occasion?',
    options: [
      { value: 'birthday', label: 'Birthday' },
      { value: 'anniversary', label: 'Anniversary' },
      { value: 'wedding', label: 'Wedding' },
      { value: 'festival', label: 'Festival' },
      { value: 'milestone', label: 'Milestone' },
      { value: 'no-occasion', label: 'No Occasion' },
    ],
  },
  3: {
    label: 'What is your budget?',
    options: [
      { value: '10000', label: 'Under ₹10,000' },
      { value: '25000', label: 'Under ₹25,000' },
      { value: '50000', label: 'Under ₹50,000' },
      { value: '100000', label: 'Under ₹1,00,000' },
      { value: '200000', label: 'Under ₹2,00,000' },
      { value: '999999', label: '₹2,00,000+' },
    ],
  },
  4: {
    label: 'What style suits them?',
    options: [
      { value: 'minimal', label: 'Minimal' },
      { value: 'classic', label: 'Classic' },
      { value: 'modern', label: 'Modern' },
      { value: 'statement', label: 'Statement' },
      { value: 'traditional', label: 'Traditional' },
    ],
  },
};

export function GiftFinderTeaser() {
  const [step, setStep] = useState<Step>(1);
  const [choices, setChoices] = useState<Partial<GiftChoice>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const currentStep = steps[step];
  const totalSteps = 4;

  const handleSelect = (value: string) => {
    setSelected(value);
  };

  const handleNext = () => {
    if (!selected) return;
    const key = step === 1 ? 'recipient' : step === 2 ? 'occasion' : step === 3 ? 'budget' : 'style';
    const newChoices = { ...choices, [key]: step === 3 ? Number(selected) : selected };
    setChoices(newChoices);

    if (step < 4) {
      setStep((step + 1) as Step);
      setSelected(null);
    } else {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((step - 1) as Step);
      setSelected(null);
    }
  };

  const getResultHref = () => {
    const params = new URLSearchParams();
    if (choices.recipient) params.set('recipient', choices.recipient);
    if (choices.occasion) params.set('occasion', choices.occasion);
    if (choices.budget) params.set('priceMax', String(choices.budget));
    if (choices.style) params.set('style', choices.style);
    return `/gifting/find-a-gift?${params.toString()}`;
  };

  return (
    <section
      className="gc-section relative overflow-hidden"
      style={{ backgroundColor: 'var(--gc-surface-muted)' }}
      aria-labelledby="gift-finder-heading"
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full opacity-[0.04] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, var(--gc-gold) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="gc-container">
        <div className="max-w-[640px] mx-auto text-center">
          {/* Header */}
          <motion.p
            className="gc-eyebrow mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Gift Discovery
          </motion.p>
          <motion.h2
            id="gift-finder-heading"
            className="gc-section-title mb-3"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Find a Gift They&apos;ll Remember
          </motion.h2>
          <motion.p
            className="text-[var(--gc-text-muted)] mb-12 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Answer four quick questions and we&apos;ll find something they&apos;ll treasure.
          </motion.p>

          {/* Progress bar */}
          <div className="flex gap-2 mb-10">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className="flex-1 h-[2px] rounded-pill transition-all duration-500"
                style={{
                  backgroundColor:
                    s < step || completed
                      ? 'var(--gc-gold)'
                      : s === step
                      ? 'var(--gc-gold)'
                      : 'var(--gc-border)',
                  opacity: s === step && !completed ? 0.6 : 1,
                }}
                aria-hidden="true"
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {!completed ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {/* Step label */}
                <div className="mb-2 flex items-center justify-center gap-2">
                  <span className="gc-eyebrow" style={{ color: 'var(--gc-gold)' }}>
                    Step {step} of {totalSteps}
                  </span>
                </div>
                <h3
                  className="text-xl font-light text-[var(--gc-text)] mb-8"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {currentStep.label}
                </h3>

                {/* Option buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                  {currentStep.options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleSelect(opt.value)}
                      className={`relative px-4 py-4 text-sm font-[450] border rounded-sm transition-all duration-300 ${
                        selected === opt.value
                          ? 'border-[var(--gc-gold)] bg-[var(--gc-gold)] text-white'
                          : 'border-[var(--gc-border)] bg-[var(--gc-surface)] text-[var(--gc-text)] hover:border-[var(--gc-gold)]'
                      }`}
                      aria-pressed={selected === opt.value}
                    >
                      {opt.label}
                      {selected === opt.value && (
                        <Check
                          size={12}
                          className="absolute top-2 right-2 text-white"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <button
                    onClick={handleBack}
                    disabled={step === 1}
                    className={`flex items-center gap-1 text-xs tracking-widest uppercase transition-colors ${
                      step === 1
                        ? 'text-[var(--gc-border)] cursor-not-allowed'
                        : 'text-[var(--gc-text-muted)] hover:text-[var(--gc-text)]'
                    }`}
                  >
                    <ChevronLeft size={14} /> Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!selected}
                    className={`flex items-center gap-2 btn-primary text-xs ${
                      !selected ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''
                    }`}
                  >
                    {step === 4 ? 'Find Gifts' : 'Continue'}
                    <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: 'rgba(200, 162, 74, 0.12)', border: '1px solid var(--gc-gold)' }}
                >
                  <Check size={24} style={{ color: 'var(--gc-gold)' }} />
                </div>
                <h3
                  className="text-2xl font-light text-[var(--gc-text)] mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Personalised gifts ready
                </h3>
                <p className="text-sm text-[var(--gc-text-muted)] mb-8">
                  We&apos;ve curated jewellery that matches your choices perfectly.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link href={getResultHref()} className="btn-gold">
                    View Gift Recommendations
                    <ArrowRight size={14} />
                  </Link>
                  <button
                    onClick={() => {
                      setStep(1);
                      setChoices({});
                      setSelected(null);
                      setCompleted(false);
                    }}
                    className="btn-secondary text-xs"
                  >
                    Start Over
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
