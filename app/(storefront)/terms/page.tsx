import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Scale,
  Award,
  Truck,
  RotateCcw,
  Sparkles,
  CreditCard,
  ShieldAlert,
  Gavel,
  Mail,
  Phone,
  MapPin,
  Clock,
  ExternalLink,
  CheckCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Caratspun',
  description:
    'Caratspun Terms and Conditions. Master terms governing online orders, bespoke commissions, hallmarking, returns, insured delivery, and dispute resolution.',
  alternates: {
    canonical: 'https://caratspun.com/terms',
  },
  openGraph: {
    title: 'Terms & Conditions | Caratspun Luxury Fine Jewellery',
    description:
      'Master commercial terms, warranty assurances, BIS hallmarking standards, and 7-day return policies.',
    url: 'https://caratspun.com/terms',
  },
};

const sections = [
  { id: 'acceptance', number: '01', title: 'Acceptance of Terms' },
  { id: 'products-pricing', number: '02', title: 'Products and Pricing' },
  { id: 'orders-payment', number: '03', title: 'Orders and Payment' },
  { id: 'shipping-delivery', number: '04', title: 'Shipping and Delivery' },
  { id: 'returns-exchange', number: '05', title: 'Returns and Exchange' },
  { id: 'product-authenticity', number: '06', title: 'Product Authenticity' },
  { id: 'jewellery-care', number: '07', title: 'Jewellery Care' },
  { id: 'intellectual-property', number: '08', title: 'Intellectual Property' },
  { id: 'limitation-liability', number: '09', title: 'Limitation of Liability' },
  { id: 'governing-law', number: '10', title: 'Governing Law' },
  { id: 'contact', number: '11', title: 'Contact' },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[var(--gc-background)] text-[var(--gc-text)]">
      {/* Luxury Garnet Gradient Header Banner */}
      <header
        className="relative py-20 md:py-28 text-white overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0D47A1 0%, #0D47A1 50%, #0D47A1 100%)',
        }}
      >
        {/* Subtle decorative geometric overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, #D8C49A 1px, transparent 1px), radial-gradient(circle at 20% 80%, #B8975A 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
          aria-hidden="true"
        />

        <div className="gc-container relative max-w-5xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#D8C49A]/80 uppercase tracking-widest">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#FFFFFF]">Terms & Conditions</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[0.6875rem] font-semibold tracking-[0.2em] uppercase bg-black/40 text-[#D8C49A] border border-[#B8975A]/30 mb-6 backdrop-blur-sm">
            <Scale size={14} className="text-[#B8975A]" />
            Commercial & Patron Agreement
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-light text-[#FFFFFF] mb-6 tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Terms & Conditions
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#D8C49A]/80 border-t border-white/10 pt-6">
            <div className="flex items-center gap-2">
              <Clock size={15} className="text-[#B8975A]" />
              <span>Last updated: <strong className="text-white font-medium">October 2026</strong></span>
            </div>
            <span className="text-white/30">•</span>
            <span>Applicable across All Purchases & Atelier Commissions</span>
          </div>
        </div>
      </header>

      {/* Main Content Layout with Sidebar Navigation */}
      <main className="gc-container max-w-5xl py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 lg:gap-16 items-start">
          
          {/* Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block sticky top-28 p-6 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)] shadow-xs">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-[#B8975A] mb-4">
              Clauses & Articles
            </p>
            <nav className="space-y-1.5" aria-label="Terms and conditions sections">
              {sections.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex items-center gap-2.5 py-1.5 text-xs text-[var(--gc-text-muted)] hover:text-[#0D47A1] dark:hover:text-[#D8C49A] hover:translate-x-0.5 transition-all"
                >
                  <span className="font-mono text-[0.6875rem] text-[#B8975A]/80">{item.number}</span>
                  <span className="truncate">{item.title}</span>
                </a>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-[var(--gc-border)] space-y-2">
              <Link
                href="/privacy-policy"
                className="text-xs text-[#0D47A1] dark:text-[#B8975A] hover:underline flex items-center justify-between"
              >
                <span>Privacy Policy</span>
                <ExternalLink size={12} />
              </Link>
              <Link
                href="/exchange"
                className="text-xs text-[#0D47A1] dark:text-[#B8975A] hover:underline flex items-center justify-between"
              >
                <span>Exchange Programme</span>
                <ExternalLink size={12} />
              </Link>
            </div>
          </aside>

          {/* Terms Articles */}
          <article className="prose prose-stone max-w-none space-y-12 text-[0.9375rem] leading-relaxed text-[var(--gc-text)]">
            
            {/* Section 1: Acceptance of Terms */}
            <section id="acceptance" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">01</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Acceptance of Terms
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed">
                By browsing, registering an account, booking a private consultation, or placing an order on the Caratspun website (&quot;Site&quot;), you agree to be bound unconditionally by these Terms &amp; Conditions and all applicable statutory regulations under Indian Law. If you do not accept these terms in their entirety, you must refrain from purchasing or commissioning works from Caratspun.
              </p>
              <p className="text-[var(--gc-text-muted)] leading-relaxed mt-4">
                These terms operate in conjunction with our{' '}
                <Link
                  href="/privacy-policy"
                  className="font-medium text-[#0D47A1] dark:text-[#D8C49A] underline decoration-[#B8975A]/60 underline-offset-4 hover:text-[#B8975A] transition-colors"
                >
                  Privacy Policy
                </Link>
                , which details our handling of patron data, payment security standards, and communication preferences.
              </p>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 2: Products and Pricing */}
            <section id="products-pricing" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">02</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Products and Pricing
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed">
                All jewellery pieces displayed on Caratspun are handcrafted using authentic precious metals (14K, 18K, 22K, 24K gold, 925 sterling silver, and 950 platinum) and certified gemstones.
              </p>
              
              <div className="p-5 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)] my-4 space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={16} className="text-[#B8975A] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[var(--gc-text-muted)]">
                    <strong className="text-[var(--gc-text)]">Currency:</strong> All catalog prices are stated in Indian Rupees (INR ₹).
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={16} className="text-[#B8975A] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[var(--gc-text-muted)]">
                    <strong className="text-[var(--gc-text)]">Tax Inclusivity:</strong> Prices listed on checkout invoices are inclusive of all statutory Goods and Services Tax (GST at applicable jewellery rates, currently 3%).
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle size={16} className="text-[#B8975A] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[var(--gc-text-muted)]">
                    <strong className="text-[var(--gc-text)]">Precious Metal Volatility:</strong> Because gold, platinum, and diamond markets experience live international fluctuations, prices are dynamic and subject to change without prior notice. Confirmed orders honor the exact transaction value settled at checkout.
                  </span>
                </div>
              </div>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 3: Orders and Payment */}
            <section id="orders-payment" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">03</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Orders and Payment Processing
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed">
                An electronic order confirmation email containing your unique order identifier (e.g., GC-2026-XXXX) will be transmitted immediately upon successful checkout. Receipt of this message signifies that your requisition has been logged for atelier allocation.
              </p>
              <div className="p-5 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)] my-4 flex items-start gap-3.5">
                <CreditCard size={22} className="text-[#B8975A] shrink-0 mt-1" />
                <div className="text-xs sm:text-sm text-[var(--gc-text-muted)] leading-relaxed">
                  <strong className="text-[var(--gc-text)] block mb-1">Razorpay Secure Online Payments</strong>
                  All digital payments (Unified Payments Interface / UPI, NetBanking, Visa, Mastercard, American Express, and RuPay) are routed through Razorpay Software Pvt. Ltd. under PCI-DSS Level 1 compliance. Caratspun never stores or processes raw credit card credentials or banking PINs.
                </div>
              </div>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 4: Shipping and Delivery */}
            <section id="shipping-delivery" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">04</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Shipping and Delivery
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed mb-4">
                We provide complimentary, fully insured express delivery across all serviceable postal pincodes in India.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                <div className="p-5 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)]">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-text)] mb-2 flex items-center gap-2">
                    <Truck size={16} className="text-[#B8975A]" /> Delivery Window: 4–6 Business Days
                  </h3>
                  <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                    Standard orders are dispatched within 24–48 hours following hallmarking checks, with transit typically requiring 4–6 business days. Bespoke customizations may require up to 10–14 days.
                  </p>
                </div>
                <div className="p-5 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)]">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-text)] mb-2 flex items-center gap-2">
                    <ShieldAlert size={16} className="text-[#B8975A]" /> 100% Insured Transit
                  </h3>
                  <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                    Shipments are comprehensively insured by Caratspun until physical signature handover. Deliveries require one-time PIN (OTP) verification and government photo ID check upon arrival.
                  </p>
                </div>
              </div>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 5: Returns and Exchange */}
            <section id="returns-exchange" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">05</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Returns and Exchange
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed">
                Caratspun stands behind the timeless quality of each creation with transparent return and lifetime exchange options:
              </p>
              
              <div className="p-6 rounded-lg bg-gradient-to-br from-[#0D47A1]/20 to-[#0D47A1]/10 border border-[#0D47A1]/40 my-4 space-y-3">
                <div className="flex items-start gap-3">
                  <RotateCcw size={20} className="text-[#B8975A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--gc-text)] mb-1">
                      7-Day No-Questions-Asked Return Policy
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--gc-text-muted)] leading-relaxed">
                      You may return any standard catalogue piece within 7 calendar days of delivery for a 100% refund or store credit. Items must be in pristine, unworn condition with the tamper-evident security tag intact, in original luxury packaging, accompanied by the original BIS / IGI / GIA certification certificates.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#0D47A1]/30 pt-3 flex items-start gap-3">
                  <Sparkles size={20} className="text-[#B8975A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--gc-text)] mb-1">
                      Lifetime Exchange Programme
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--gc-text-muted)] leading-relaxed">
                      All Caratspun gold and diamond jewellery qualifies for our Lifetime Exchange Programme at prevailing metal market rates with minimal deduction. Explore our{' '}
                      <Link href="/exchange" className="text-[#0D47A1] dark:text-[#D8C49A] font-medium underline">
                        Exchange Value Estimator
                      </Link>{' '}
                      to calculate current valuations.
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[var(--gc-text-muted)]">
                Note: Custom-engraved items, bespoke bridal commissions, and altered ring sizes are non-refundable unless verified to exhibit manufacturing defects.
              </p>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 6: Product Authenticity */}
            <section id="product-authenticity" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">06</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Product Authenticity & Certification
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed mb-4">
                We believe exceptional jewellery begins with incontrovertible proof of origin and purity:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-md border border-[var(--gc-border)] bg-[var(--gc-surface)]">
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={18} className="text-[#B8975A]" />
                    <h3 className="text-sm font-semibold text-[var(--gc-text)]">BIS Hallmarked Gold</h3>
                  </div>
                  <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                    Every gram of 14K, 18K, 22K, and 24K gold is officially assayed and stamped with the Bureau of Indian Standards (BIS) hallmark and unique 6-digit HUID code.
                  </p>
                </div>
                <div className="p-4 rounded-md border border-[var(--gc-border)] bg-[var(--gc-surface)]">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={18} className="text-[#B8975A]" />
                    <h3 className="text-sm font-semibold text-[var(--gc-text)]">GIA / IGI Certified Diamonds</h3>
                  </div>
                  <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                    All solitaires and precious gemstone ornaments are accompanied by international gemological laboratory certificates detailing 4C specifications.
                  </p>
                </div>
              </div>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 7: Jewellery Care */}
            <section id="jewellery-care" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">07</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Jewellery Care
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed">
                Fine precious jewellery requires delicate maintenance to preserve its luster. Protect your creations from chlorinated swimming pools, harsh cosmetics, abrasive cleaning solvents, and extreme impact shocks. Caratspun offers complimentary annual ultrasonic cleaning and prong inspection at our boutique salons.
              </p>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 8: Intellectual Property */}
            <section id="intellectual-property" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">08</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Intellectual Property
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed">
                All designs, collection motifs, photography, graphics, brand hallmarks, trade dress, and written publications appearing on this platform are the proprietary intellectual property of Caratspun Jewellers. Unauthorised reproduction, distribution, imitation, or commercial exploitation is strictly prohibited and subject to legal action under Indian copyright and trademark statutes.
              </p>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 9: Limitation of Liability */}
            <section id="limitation-liability" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">09</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Limitation of Liability
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed">
                To the fullest extent permissible by applicable law, Caratspun shall not be liable for any indirect, incidental, or consequential damages resulting from website disruptions, postal transit strikes, or misuse of products. In any circumstance, our maximum aggregate commercial liability shall be strictly capped at the monetary purchase value settled for the piece in dispute.
              </p>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 10: Governing Law */}
            <section id="governing-law" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">10</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Governing Law and Jurisdiction
                </h2>
              </div>
              <div className="p-5 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)] flex items-start gap-3.5">
                <Gavel size={22} className="text-[#B8975A] shrink-0 mt-1" />
                <div className="text-xs sm:text-sm text-[var(--gc-text-muted)] leading-relaxed">
                  These Terms &amp; Conditions and any commercial dispute arising between the patron and Caratspun shall be governed by, construed, and enforced in accordance with the substantive laws of the Republic of India. The courts situated in <strong className="text-[var(--gc-text)]">Mumbai, Maharashtra</strong> shall possess exclusive territorial and subject-matter jurisdiction.
                </div>
              </div>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 11: Contact */}
            <section id="contact" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">11</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Contact Information
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] mb-6">
                For questions regarding terms interpretation, corporate gifting agreements, or warranty verifications, reach out to our legal and customer care representatives:
              </p>

              <div className="p-6 sm:p-8 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface)] space-y-4 shadow-xs">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#B8975A] shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--gc-text)]">Caratspun Jewellers</h3>
                    <p className="text-xs sm:text-sm text-[var(--gc-text-muted)]">
                      123 Jewellers Quarter, Mumbai, Maharashtra 400001, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Mail size={18} className="text-[#B8975A] shrink-0" />
                  <div>
                    <p className="text-xs text-[var(--gc-text-muted)]">Client Support Email:</p>
                    <a
                      href="mailto:contact@caratspun.com"
                      className="text-xs sm:text-sm font-medium text-[#0D47A1] dark:text-[#B8975A] hover:underline"
                    >
                      contact@caratspun.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Phone size={18} className="text-[#B8975A] shrink-0" />
                  <div>
                    <p className="text-xs text-[var(--gc-text-muted)]">Direct Concierge:</p>
                    <a
                      href="tel:+919876543210"
                      className="text-xs sm:text-sm font-medium text-[#0D47A1] dark:text-[#B8975A] hover:underline"
                    >
                      +91-98765-43210
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </article>
        </div>
      </main>
    </div>
  );
}
