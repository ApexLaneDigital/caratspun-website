// Caratspun — /guides page (Server Component)
// Buying Guides landing page

import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ArrowRight, ChevronDown } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Buying Guides | Caratspun',
  description:
    'Before you buy jewellery, read the Caratspun guides. Everything you need to know about diamonds, gold purity, gemstone quality and how to make a confident purchase.',
  alternates: {
    canonical: 'https://caratspun.com/guides',
  },
  openGraph: {
    title: 'The Caratspun Buying Guide',
    description:
      'Expert guidance on diamonds, gold, gemstones and silver. Make every purchase with confidence.',
    url: 'https://caratspun.com/guides',
  },
};

// ─────────────────────────────────────────────
// Guide cards data
// ─────────────────────────────────────────────

const guides = [
  {
    slug: 'diamond',
    title: 'The Diamond Guide',
    description:
      'Understand the 4Cs — Cut, Colour, Clarity and Carat — and how to choose a diamond that delivers maximum beauty at your budget. Includes certification, shape comparisons and Caratspun grading.',
    readingTime: 5,
    bg: '#0D47A1',
    accent: '#D8C49A',
    icon: '💎',
    category: 'Diamond',
  },
  {
    slug: 'gold',
    title: 'The Gold Guide',
    description:
      'From 14K to 24K, yellow to rose — learn what gold purity means, how it affects durability and colour, and which karat is right for everyday wear versus special occasions.',
    readingTime: 4,
    bg: '#B8975A',
    accent: '#B8975A',
    icon: '✨',
    category: 'Gold',
  },
  {
    slug: 'gemstone',
    title: 'The Gemstone Guide',
    description:
      'Rubies, emeralds, sapphires and more. Discover how to evaluate colour, clarity, origin and treatment in coloured gemstones, and what makes a stone truly rare.',
    readingTime: 6,
    bg: '#0D47A1',
    accent: '#D8C49A',
    icon: '🌿',
    category: 'Gemstone',
  },
  {
    slug: 'silver',
    title: 'Silver & Platinum Guide',
    description:
      'Sterling silver, 925 hallmarks and platinum purity explained. Understand the difference between white metals, how to care for them and when to choose silver versus white gold versus platinum.',
    readingTime: 3,
    bg: '#0D47A1',
    accent: '#B8975A',
    icon: '🔗',
    category: 'Silver & Platinum',
  },
];

// ─────────────────────────────────────────────
// FAQ data
// ─────────────────────────────────────────────

const faqs = [
  {
    q: 'What does hallmarking mean, and why does it matter?',
    a: 'Hallmarking is the official certification of metal purity carried out by a government-approved assaying and hallmarking centre. In India, the Bureau of Indian Standards (BIS) oversees gold hallmarking. A hallmark on a piece of jewellery guarantees that the metal meets the stated purity — for example, 22K gold (91.6% pure gold). Choose beautifully hand made jewellery with confidence.',
  },
  {
    q: 'What is the difference between 18K and 22K gold jewellery?',
    a: '18K gold contains 75% pure gold, with 25% alloy metals. It is harder and more durable, making it ideal for diamond-set and gemstone jewellery. 22K gold contains 91.6% pure gold and has a richer warm colour, preferred for traditional Indian jewellery. 24K is 99.9% pure but too soft for wearable jewellery — it is used for gold coins and bars.',
  },
  {
    q: 'How do I choose the right diamond?',
    a: 'Prioritise Cut above all other Cs — a well-cut diamond sparkles even at lower colour and clarity grades. Then consider Colour (D–G is colourless to near-colourless) and Clarity (VS1–SI1 is eye-clean for most shapes). Carat determines size; note that a higher-cut-grade stone will appear larger and more brilliant than a heavier, poorly-cut stone. Always ask for a GIA or IGI certificate.',
  },
  {
    q: 'Are Caratspun diamonds ethically sourced?',
    a: 'Yes. Every diamond sold by Caratspun is certified conflict-free under the Kimberley Process Certification Scheme. We source from IGI and GIA certified merchants who follow full chain-of-custody traceability. Natural diamonds only — we do not sell lab-grown diamonds.',
  },
  {
    q: 'What gemstones are considered the most valuable?',
    a: 'The "Big Three" precious gemstones — rubies, emeralds and sapphires — command the highest prices per carat after diamonds. Within each, origin matters greatly: Burmese ("Pigeon Blood") rubies, Colombian emeralds and Ceylon/Kashmir sapphires all carry a premium. Other sought-after stones include Paraíba tourmalines, alexandrite and natural pearls.',
  },
  {
    q: 'How should I care for my jewellery?',
    a: 'Store each piece separately in a soft pouch or compartmentised jewellery box to prevent scratching. Remove jewellery before swimming (chlorine and saltwater corrode metals and affect stones), exercising and applying cosmetics or perfume. Clean gold jewellery with mild soap, warm water and a soft brush. For diamond jewellery, a periodic professional clean at your Caratspun store is recommended. Avoid ultrasonic cleaners for emeralds and pearls — they are sensitive to vibration.',
  },
];

// ─────────────────────────────────────────────
// FAQ Accordion — server-compatible details/summary
// ─────────────────────────────────────────────

function FAQItem({ q, a }: { q: string; a: string }) {
  return (
    <details
      className="group border-b py-5"
      style={{ borderColor: 'var(--gc-border)' }}
    >
      <summary
        className="flex items-center justify-between cursor-pointer list-none"
        aria-expanded={undefined}
      >
        <span
          className="text-[0.9375rem] font-[400] leading-[1.5] pr-6"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--gc-text)' }}
        >
          {q}
        </span>
        <ChevronDown
          size={16}
          strokeWidth={1.5}
          className="shrink-0 transition-transform duration-300 group-open:rotate-180"
          style={{ color: 'var(--gc-gold)' }}
          aria-hidden="true"
        />
      </summary>
      <p
        className="mt-4 text-[0.875rem] leading-[1.75] pr-8"
        style={{ color: 'var(--gc-text-muted)' }}
      >
        {a}
      </p>
    </details>
  );
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────

export default function GuidesPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://caratspun.com' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://caratspun.com/guides' },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Editorial banner */}
      <section
        className="relative pt-[130px] pb-20"
        style={{ backgroundColor: 'var(--gc-background)' }}
        aria-labelledby="guides-heading"
      >
        <div className="gc-container">
          <p className="gc-eyebrow mb-5">Knowledge</p>
          <h1
            id="guides-heading"
            className="gc-hero-title text-balance max-w-[14ch]"
            style={{ color: 'var(--gc-text)' }}
          >
            The Caratspun Guide
          </h1>
          <p
            className="mt-6 text-[1rem] leading-[1.75] max-w-[520px]"
            style={{ color: 'var(--gc-text-muted)' }}
          >
            Everything you need to know before you buy. Expert, factual guidance
            on diamonds, gold, gemstones and precious metals — written by people
            who understand jewellery down to the atom.
          </p>
        </div>
      </section>

      {/* Guide cards */}
      <section
        className="gc-section"
        style={{ backgroundColor: 'var(--gc-background)' }}
        aria-label="Buying guides"
      >
        <div className="gc-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group relative flex flex-col justify-end overflow-hidden rounded-sm p-8 pb-10 min-h-[320px] transition-transform duration-400 hover:-translate-y-1"
                style={{ backgroundColor: guide.bg }}
                aria-label={`${guide.title} — ${guide.readingTime} min read`}
              >
                {/* Subtle glow */}
                <div
                  className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full blur-[80px] opacity-10 pointer-events-none"
                  style={{ backgroundColor: guide.accent }}
                  aria-hidden="true"
                />

                {/* Category pill */}
                <span
                  className="absolute top-8 left-8 gc-badge text-[0.5625rem]"
                  style={{ color: guide.accent, borderColor: guide.accent }}
                >
                  {guide.category}
                </span>

                {/* Large icon */}
                <div className="relative z-10">
                  <span className="text-4xl mb-4 block" aria-hidden="true">
                    {guide.icon}
                  </span>

                  <h2
                    className="text-[1.625rem] font-[400] leading-[1.2] tracking-[-0.02em] mb-3"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: '#FFFFFF',
                    }}
                  >
                    {guide.title}
                  </h2>

                  <p
                    className="text-[0.875rem] leading-[1.7] mb-6 max-w-[380px]"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    {guide.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span
                      className="flex items-center gap-1.5 text-[0.6875rem] font-[500] tracking-[0.12em] uppercase transition-colors"
                      style={{ color: guide.accent }}
                    >
                      Read Guide
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-400 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>

                    <span
                      className="flex items-center gap-1.5 text-[0.75rem]"
                      style={{ color: 'rgba(255,255,255,0.45)' }}
                    >
                      <Clock size={12} strokeWidth={1.5} aria-hidden="true" />
                      {guide.readingTime} min read
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ section */}
      <section
        className="gc-section"
        style={{ backgroundColor: 'var(--gc-surface-muted)' }}
        aria-labelledby="faq-heading"
      >
        <div className="gc-container">
          <div className="max-w-[760px] mx-auto">
            <div className="text-center mb-14">
              <p className="gc-eyebrow mb-4">Questions</p>
              <h2 id="faq-heading" className="gc-section-title">
                Frequently Asked Questions
              </h2>
            </div>

            <div>
              {faqs.map((faq, i) => (
                <FAQItem key={i} q={faq.q} a={faq.a} />
              ))}
            </div>

            {/* CTA after FAQ */}
            <div className="mt-14 text-center">
              <p
                className="text-[0.9375rem] mb-6"
                style={{ color: 'var(--gc-text-muted)' }}
              >
                Still have questions? Our jewellery experts are here to help.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/contact" className="btn-primary">
                  Speak to an Expert
                </Link>
                <Link href="/shop" className="btn-secondary">
                  Browse Jewellery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
