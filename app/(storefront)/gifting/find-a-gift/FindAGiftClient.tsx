'use client';

// Caratspun — /gifting/find-a-gift (Client Page)
// Reads URL search params: recipient, occasion, priceMax, style
// Shows filter context pills, sidebar refiner, and skeleton product grid.

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { ProductCardSkeleton } from '@/components/shop/ProductCardSkeleton';
import { ProductCard } from '@/components/jewellery/ProductCard';
import { getFeaturedProducts } from '@/lib/products/queries';
import type { Product } from '@/types';

// ─────────────────────────────────────────────
// Option sets (mirror GiftFinderTeaser)
// ─────────────────────────────────────────────

const recipientOptions = [
  { value: 'mother', label: 'Mother' },
  { value: 'father', label: 'Father' },
  { value: 'partner', label: 'Partner' },
  { value: 'friend', label: 'Friend' },
  { value: 'sibling', label: 'Sibling' },
  { value: 'yourself', label: 'Yourself' },
];

const occasionOptions = [
  { value: 'birthday', label: 'Birthday' },
  { value: 'anniversary', label: 'Anniversary' },
  { value: 'wedding', label: 'Wedding' },
  { value: 'festival', label: 'Festival' },
  { value: 'milestone', label: 'Milestone' },
  { value: 'no-occasion', label: 'No Occasion' },
];

const budgetOptions = [
  { value: '10000', label: 'Under ₹10,000' },
  { value: '25000', label: 'Under ₹25,000' },
  { value: '50000', label: 'Under ₹50,000' },
  { value: '100000', label: 'Under ₹1,00,000' },
  { value: '200000', label: 'Under ₹2,00,000' },
  { value: '999999', label: '₹2,00,000+' },
];

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function getLabel(options: { value: string; label: string }[], value: string | null) {
  if (!value) return null;
  return options.find((o) => o.value === value)?.label ?? value;
}

// ─────────────────────────────────────────────
// Sidebar selector widget
// ─────────────────────────────────────────────

interface SelectorProps {
  label: string;
  options: { value: string; label: string }[];
  selected: string;
  onChange: (val: string) => void;
}

function Selector({ label, options, selected, onChange }: SelectorProps) {
  return (
    <div className="mb-7">
      <p
        className="text-[0.6875rem] font-[500] tracking-[0.16em] uppercase mb-3"
        style={{ color: 'var(--gc-text)' }}
      >
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isActive = selected === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className="px-3 py-1.5 text-[0.75rem] font-[500] border rounded-sm transition-all duration-200"
              style={{
                borderColor: isActive ? '#0D47A1' : 'var(--gc-border)',
                backgroundColor: isActive
                  ? '#0D47A1'
                  : 'var(--gc-surface)',
                color: isActive ? '#FFFFFF' : 'var(--gc-text)',
                boxShadow: isActive ? '0 2px 8px rgba(92,11,12,0.25)' : 'none',
              }}
              aria-pressed={isActive}
            >
              {opt.label}
              {isActive && (
                <Check
                  size={10}
                  className="inline-block ml-1.5 text-gc-champagne"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Page component
// ─────────────────────────────────────────────

function FindAGiftContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read initial values from URL
  const [recipient, setRecipient] = useState(
    searchParams.get('recipient') ?? ''
  );
  const [occasion, setOccasion] = useState(
    searchParams.get('occasion') ?? ''
  );
  const [priceMax, setPriceMax] = useState(
    searchParams.get('priceMax') ?? ''
  );
  const [style, setStyle] = useState(searchParams.get('style') ?? '');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function loadGifts() {
      setLoading(true);
      try {
        const result = await getFeaturedProducts(12);
        if (!cancelled) {
          let list = result;
          if (priceMax) {
            const max = Number(priceMax);
            if (!isNaN(max)) {
              list = list.filter((p) => p.price <= max);
            }
          }
          if (recipient === 'father' || recipient === 'partner') {
            const genderFiltered = list.filter(
              (p) => p.gender === 'men' || p.gender === 'unisex'
            );
            if (genderFiltered.length > 0) list = genderFiltered;
          }
          setProducts(list.length > 0 ? list : result);
        }
      } catch (err) {
        console.warn('[find-a-gift] Error loading gift recommendations:', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void loadGifts();
    return () => {
      cancelled = true;
    };
  }, [recipient, occasion, priceMax, style]);

  // Derive display labels
  const recipientLabel = getLabel(recipientOptions, recipient);
  const occasionLabel = getLabel(occasionOptions, occasion);
  const budgetLabel = getLabel(budgetOptions, priceMax);

  // Active context pills
  const pills: { key: string; label: string; onRemove: () => void }[] = [
    ...(recipientLabel ? [{ key: 'recipient', label: `For: ${recipientLabel}`, onRemove: () => setRecipient('') }] : []),
    ...(occasionLabel ? [{ key: 'occasion', label: occasionLabel, onRemove: () => setOccasion('') }] : []),
    ...(budgetLabel ? [{ key: 'budget', label: budgetLabel, onRemove: () => setPriceMax('') }] : []),
    ...(style ? [{ key: 'style', label: style, onRemove: () => setStyle('') }] : []),
  ];

  // Apply filters → update URL
  const handleApply = () => {
    const sp = new URLSearchParams();
    if (recipient) sp.set('recipient', recipient);
    if (occasion) sp.set('occasion', occasion);
    if (priceMax) sp.set('priceMax', priceMax);
    if (style) sp.set('style', style);
    router.replace(`/gifting/find-a-gift?${sp.toString()}`, { scroll: false });
  };

  const headingText = recipientLabel
    ? `Gifts for ${recipientLabel}`
    : 'Personalised Gift Recommendations';

  return (
    <div
      style={{ backgroundColor: 'var(--gc-background)', minHeight: '100vh' }}
    >
      {/* Page header */}
      <section
        className="pt-[110px] pb-12"
        style={{ backgroundColor: 'var(--gc-surface-muted)' }}
        aria-labelledby="find-gift-heading"
      >
        <div className="gc-container">
          {/* Back link */}
          <Link
            href="/gifting"
            className="inline-flex items-center gap-2 text-[0.75rem] font-[500] tracking-[0.12em] uppercase mb-8 transition-colors hover:text-[var(--gc-gold)]"
            style={{ color: 'var(--gc-text-muted)' }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Gifting
          </Link>

          <p className="gc-eyebrow mb-3">Gift Finder Results</p>
          <h1
            id="find-gift-heading"
            className="gc-section-title"
            style={{ color: 'var(--gc-text)' }}
          >
            {headingText}
          </h1>

          {/* Active filter pills */}
          {pills.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {pills.map((pill) => (
                <span
                  key={pill.key}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[0.6875rem] font-[500] tracking-[0.08em] uppercase border rounded-sm border-gc-garnet/40 bg-[#FFFFFF] text-gc-garnet shadow-xs"
                >
                  {pill.label}
                  <button
                    onClick={pill.onRemove}
                    aria-label={`Remove ${pill.label} filter`}
                    className="ml-0.5 hover:text-gc-ruby"
                  >
                    <X size={10} strokeWidth={2.5} />
                  </button>
                </span>
              ))}

              <Link
                href="/gifting"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[0.6875rem] font-[500] tracking-[0.08em] uppercase border rounded-sm transition-colors text-gc-garnet border-gc-garnet/30 hover:text-gc-ruby hover:border-gc-ruby"
              >
                Start Over
              </Link>
            </div>
          )}

          {pills.length === 0 && (
            <div className="mt-6">
              <Link href="/gifting" className="btn-secondary">
                <ArrowLeft size={14} aria-hidden="true" />
                Start Over
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Main content */}
      <section className="gc-section">
        <div className="gc-container">
          <div className="flex gap-10 xl:gap-14">
            {/* ── Refine sidebar ── */}
            <aside
              className="hidden lg:block w-[220px] xl:w-[240px] shrink-0"
              aria-label="Refine your gift search"
            >
              <div className="sticky top-[100px]">
                <div
                  className="pb-4 mb-5 border-b"
                  style={{ borderColor: 'var(--gc-border)' }}
                >
                  <span
                    className="text-[0.6875rem] font-[500] tracking-[0.18em] uppercase"
                    style={{ color: 'var(--gc-text)' }}
                  >
                    Refine Your Search
                  </span>
                </div>

                <Selector
                  label="Recipient"
                  options={recipientOptions}
                  selected={recipient}
                  onChange={setRecipient}
                />

                <Selector
                  label="Occasion"
                  options={occasionOptions}
                  selected={occasion}
                  onChange={setOccasion}
                />

                <Selector
                  label="Budget"
                  options={budgetOptions}
                  selected={priceMax}
                  onChange={setPriceMax}
                />

                <button
                  onClick={handleApply}
                  className="btn-primary w-full mt-2"
                >
                  Apply
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            </aside>

            {/* ── Product grid ── */}
            <div className="flex-1 min-w-0">
              {/* Mobile: inline selectors */}
              <div className="lg:hidden mb-8 space-y-5">
                <Selector
                  label="Recipient"
                  options={recipientOptions}
                  selected={recipient}
                  onChange={setRecipient}
                />
                <Selector
                  label="Occasion"
                  options={occasionOptions}
                  selected={occasion}
                  onChange={setOccasion}
                />
                <Selector
                  label="Budget"
                  options={budgetOptions}
                  selected={priceMax}
                  onChange={setPriceMax}
                />
                <button
                  onClick={handleApply}
                  className="btn-primary"
                >
                  Apply Filters
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>

              {/* Count line */}
              <p
                className="text-[0.8125rem] mb-8"
                style={{ color: 'var(--gc-text-muted)' }}
              >
                {loading
                  ? 'Finding the perfect gift…'
                  : `Showing ${products.length} recommended gifts`}
              </p>

              {/* Product grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-10">
                {loading
                  ? Array.from({ length: 8 }).map((_, i) => (
                      <ProductCardSkeleton key={i} />
                    ))
                  : products.map((product, idx) => (
                      <ProductCard key={product.id} product={product} priority={idx < 4} />
                    ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function FindAGiftClient() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <FindAGiftContent />
    </Suspense>
  );
}
