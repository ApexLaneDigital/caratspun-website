import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FromRoughToRadiance } from '@/components/home/FromRoughToRadiance';

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

const guideSlugs = ['diamond', 'gold', 'gemstone', 'silver', 'craftsmanship'];

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  
  if (slug === 'diamond') {
    return {
      title: 'The Diamond Guide | Caratspun',
      description: 'Understanding the 4Cs of a diamond: Cut, Colour, Clarity, and Carat.',
    };
  }

  if (slug === 'craftsmanship') {
    return {
      title: 'From Rough to Radiance | Caratspun Craftsmanship',
      description:
        'Explore how Caratspun jewellery is made, from responsibly sourced materials to expert finishing and hallmarking.',
    };
  }

  return {
    title: `${slug.charAt(0).toUpperCase() + slug.slice(1)} Guide | Caratspun`,
    description: `Caratspun guide for ${slug}.`,
  };
}

export async function generateStaticParams() {
  return guideSlugs.map((slug) => ({ slug }));
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;

  if (!guideSlugs.includes(slug)) {
    notFound();
  }

  if (slug === 'craftsmanship') {
    return <FromRoughToRadiance />;
  }

  if (slug === 'diamond') {
    return (
      <div style={{ backgroundColor: 'var(--gc-background)' }}>
        {/* Hero Section */}
        <section className="py-24 text-center text-white bg-gradient-to-b from-[#0D47A1] via-[#3B0808] to-[#0D47A1]">
          <div className="gc-container">
            <span className="gc-badge gc-badge-amber mb-4 inline-block text-[0.625rem] font-semibold tracking-[0.16em] shadow-xs">5 min atelier read</span>
            <h1 className="text-4xl md:text-5xl font-light mb-6 text-gc-champagne" style={{ fontFamily: 'var(--font-display)' }}>
              The Diamond Guide
            </h1>
            <p className="text-sm md:text-base max-w-[600px] mx-auto text-[#D8C49A]/90 font-light">
              Everything you need to know about the 4Cs — Cut, Colour, Clarity, and Carat — and how to choose the perfect diamond for your piece.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="gc-section">
          <div className="gc-container max-w-[800px]">
            {/* Cut */}
            <div className="mb-16">
              <p className="gc-eyebrow mb-2 text-gc-ruby font-semibold">The First C</p>
              <h2 className="text-3xl font-light text-[var(--gc-text)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>Cut</h2>
              <p className="text-[var(--gc-text-muted)] text-sm leading-relaxed mb-6">
                The cut of a diamond determines its brilliance. It is not about the shape (e.g., round, oval), but how effectively the diamond returns light to the eye. A well-cut diamond will appear more brilliant and even larger than a poorly cut diamond of the same carat weight.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse border border-[var(--gc-border)]">
                  <thead className="bg-gc-garnet/5 text-gc-garnet">
                    <tr>
                      <th className="p-3 border border-[var(--gc-border)] font-semibold">Grade</th>
                      <th className="p-3 border border-[var(--gc-border)] font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-3 border border-[var(--gc-border)] font-[500]">Ideal / Excellent</td>
                      <td className="p-3 border border-[var(--gc-border)]">Reflects nearly all light. Rare and exceptionally beautiful.</td>
                    </tr>
                    <tr>
                      <td className="p-3 border border-[var(--gc-border)] font-[500]">Very Good</td>
                      <td className="p-3 border border-[var(--gc-border)]">Reflects almost as much light as ideal. Excellent value.</td>
                    </tr>
                    <tr>
                      <td className="p-3 border border-[var(--gc-border)] font-[500]">Good</td>
                      <td className="p-3 border border-[var(--gc-border)]">Reflects most light. Represents a good balance of quality and budget.</td>
                    </tr>
                    <tr>
                      <td className="p-3 border border-[var(--gc-border)] font-[500]">Fair / Poor</td>
                      <td className="p-3 border border-[var(--gc-border)]">Light escapes from the bottom or sides. Noticeably duller.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Colour */}
            <div className="mb-16">
              <p className="gc-eyebrow mb-2 text-gc-ruby font-semibold">The Second C</p>
              <h2 className="text-3xl font-light text-[var(--gc-text)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>Colour</h2>
              <p className="text-[var(--gc-text-muted)] text-sm leading-relaxed mb-6">
                Diamond colour is actually graded by the absence of colour. The GIA grades diamonds on a scale from D (colourless) to Z (light yellow or brown).
              </p>
              <p className="text-[var(--gc-text-muted)] text-sm leading-relaxed mb-6">
                <strong>D, E, F:</strong> Colourless. Extremely rare and highly valued.<br />
                <strong>G, H, I, J:</strong> Near Colourless. Great value; colour is typically unnoticeable to the untrained eye.<br />
                <strong>K, L, M:</strong> Faint Colour. A slight warm tint is visible.
              </p>
            </div>

            {/* Clarity */}
            <div className="mb-16">
              <p className="gc-eyebrow mb-2 text-gc-ruby font-semibold">The Third C</p>
              <h2 className="text-3xl font-light text-[var(--gc-text)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>Clarity</h2>
              <p className="text-[var(--gc-text-muted)] text-sm leading-relaxed mb-6">
                Clarity refers to the absence of inclusions (internal flaws) and blemishes (surface flaws). Because diamonds form deep within the earth under extreme heat and pressure, almost all diamonds have some unique identifying marks.
              </p>
              <p className="text-[var(--gc-text-muted)] text-sm leading-relaxed">
                <strong>FL / IF:</strong> Flawless / Internally Flawless.<br />
                <strong>VVS1 / VVS2:</strong> Very, Very Slightly Included.<br />
                <strong>VS1 / VS2:</strong> Very Slightly Included.<br />
                <strong>SI1 / SI2:</strong> Slightly Included.<br />
                <strong>I1 / I2 / I3:</strong> Included (Flaws may be visible to the naked eye).
              </p>
            </div>

            {/* Carat */}
            <div className="mb-16">
              <p className="gc-eyebrow mb-2 text-gc-ruby font-semibold">The Fourth C</p>
              <h2 className="text-3xl font-light text-[var(--gc-text)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>Carat</h2>
              <p className="text-[var(--gc-text-muted)] text-sm leading-relaxed mb-6">
                Carat is the measurement of a diamond's weight, not its physical size. One carat equals 0.20 grams. While a higher carat weight typically means a larger diamond, the cut proportions also heavily influence how large the diamond appears.
              </p>
            </div>

            {/* Promise */}
            <div className="mb-16 p-8 gc-callout-garnet rounded-sm text-center shadow-garnet">
              <h3 className="text-2xl font-light text-gc-champagne mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                The Caratspun Promise
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6 max-w-[500px] mx-auto">
                Every Caratspun diamond is guaranteed to be natural, untreated, and ethically sourced in compliance with the Kimberley Process. All diamonds over 0.30 carats come with a GIA grading report.
              </p>
              <Link href="/shop?material=Diamond" className="btn-ruby">
                Shop Diamond Jewellery
              </Link>
            </div>

          </div>
        </section>
      </div>
    );
  }

  // Placeholder for other guides
  return (
    <div style={{ backgroundColor: 'var(--gc-background)' }} className="min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-3xl md:text-4xl font-light mb-4 text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
        {slug.charAt(0).toUpperCase() + slug.slice(1)} Guide
      </h1>
      <p className="text-[var(--gc-text-muted)] text-sm mb-6">
        Full guide content is coming soon.
      </p>
      <Link href="/guides" className="btn-secondary text-xs">
        Back to Guides
      </Link>
    </div>
  );
}
