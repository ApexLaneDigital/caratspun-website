import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  Database,
  Cookie,
  UserCheck,
  FileText,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Caratspun',
  description:
    'Caratspun Privacy Policy. Learn how we collect, safeguard, and process your personal and transaction data in accordance with Indian information technology regulations.',
  alternates: {
    canonical: 'https://caratspun.com/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | Caratspun Luxury Fine Jewellery',
    description:
      'Our commitment to privacy, data confidentiality, and transparent handling of client records.',
    url: 'https://caratspun.com/privacy-policy',
  },
};

const sections = [
  { id: 'introduction', number: '01', title: 'Introduction' },
  { id: 'information-we-collect', number: '02', title: 'Information We Collect' },
  { id: 'how-we-use-information', number: '03', title: 'How We Use Your Information' },
  { id: 'cookies-and-tracking', number: '04', title: 'Cookies and Tracking' },
  { id: 'data-storage', number: '05', title: 'Data Storage & Security' },
  { id: 'third-party-services', number: '06', title: 'Third-Party Services' },
  { id: 'your-rights', number: '07', title: 'Your Rights' },
  { id: 'childrens-privacy', number: '08', title: "Children's Privacy" },
  { id: 'changes-to-policy', number: '09', title: 'Changes to This Policy' },
  { id: 'contact-us', number: '10', title: 'Contact Us' },
];

export default function PrivacyPolicyPage() {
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
            <span className="text-[#FFFFFF]">Privacy Policy</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[0.6875rem] font-semibold tracking-[0.2em] uppercase bg-black/40 text-[#D8C49A] border border-[#B8975A]/30 mb-6 backdrop-blur-sm">
            <ShieldCheck size={14} className="text-[#B8975A]" />
            Client Privacy & Data Protection
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-light text-[#FFFFFF] mb-6 tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Privacy Policy
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#D8C49A]/80 border-t border-white/10 pt-6">
            <div className="flex items-center gap-2">
              <Clock size={15} className="text-[#B8975A]" />
              <span>Last updated: <strong className="text-white font-medium">October 2026</strong></span>
            </div>
            <span className="text-white/30">•</span>
            <span>Version 2.4 — In Accordance with IT Act (India)</span>
          </div>
        </div>
      </header>

      {/* Main Content Layout with Sidebar Navigation */}
      <main className="gc-container max-w-5xl py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 lg:gap-16 items-start">
          
          {/* Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block sticky top-28 p-6 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)] shadow-xs">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-[#B8975A] mb-4">
              Table of Contents
            </p>
            <nav className="space-y-1.5" aria-label="Privacy policy sections">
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

            <div className="mt-8 pt-6 border-t border-[var(--gc-border)]">
              <p className="text-xs text-[var(--gc-text-muted)] mb-3">Questions about your data?</p>
              <a
                href="mailto:contact@caratspun.com"
                className="text-xs font-medium text-[#0D47A1] dark:text-[#B8975A] hover:underline flex items-center gap-1.5"
              >
                <Mail size={13} /> contact@caratspun.com
              </a>
            </div>
          </aside>

          {/* Policy Text Articles */}
          <article className="prose prose-stone max-w-none space-y-12 text-[0.9375rem] leading-relaxed text-[var(--gc-text)]">
            
            {/* Section 1: Introduction */}
            <section id="introduction" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">01</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Introduction
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed">
                Caratspun Jewellers (&quot;Caratspun&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to honoring the trust placed in us by our distinguished patrons. When you commission bespoke fine jewellery, purchase from our catalog, schedule boutique appointments, or browse our digital platforms, we preserve the confidentiality, integrity, and security of your personal data with the same meticulous precision we dedicate to our precious metals and gemstones.
              </p>
              <p className="text-[var(--gc-text-muted)] leading-relaxed mt-4">
                This Privacy Policy explains how we collect, process, safeguard, and disclose your personal information in compliance with the Digital Personal Data Protection Act, 2023, the Information Technology Act, 2000, and associated regulations applicable in India.
              </p>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 2: Information We Collect */}
            <section id="information-we-collect" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">02</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Information We Collect
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] mb-4">
                We collect information directly from you when you interact with our website or create an account, as well as automatically during navigation:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="p-5 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)]">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-text)] mb-2 flex items-center gap-2">
                    <UserCheck size={16} className="text-[#B8975A]" /> Identity & Contact
                  </h3>
                  <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                    Full name, email address, telephone numbers, billing address, and insured recipient shipping address.
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)]">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-text)] mb-2 flex items-center gap-2">
                    <Lock size={16} className="text-[#B8975A]" /> Payment Metadata
                  </h3>
                  <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                    Order IDs, transaction identifiers, payment modes (UPI, NetBanking, Card token), and GST registration numbers for luxury invoices. We do not store raw card numbers or CVVs.
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)]">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-text)] mb-2 flex items-center gap-2">
                    <Database size={16} className="text-[#B8975A]" /> Device & Network Data
                  </h3>
                  <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                    IP address, browser type and version, operating system, screen dimensions, time zone, and language preferences.
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)]">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-text)] mb-2 flex items-center gap-2">
                    <FileText size={16} className="text-[#B8975A]" /> Firebase Analytics Data
                  </h3>
                  <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                    Page visits, viewing durations, search queries, bag events, wishlist interactions, and conversion telemetry to refine boutique performance.
                  </p>
                </div>
              </div>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 3: How We Use Your Information */}
            <section id="how-we-use-information" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">03</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  How We Use Your Information
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] mb-4">
                Caratspun processes collected data under legitimate business interests, contractual necessities, and statutory requirements:
              </p>
              <ul className="space-y-3 list-none pl-0 text-[var(--gc-text-muted)]">
                <li className="flex items-start gap-3">
                  <span className="text-[#B8975A] font-bold text-sm mt-0.5">•</span>
                  <span><strong className="text-[var(--gc-text)]">Order Processing & Fulfillment:</strong> Handcrafting bespoke jewellery, conducting laser hallmarking, preparing insurance documentation, and arranging door-to-door insured shipping.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#B8975A] font-bold text-sm mt-0.5">•</span>
                  <span><strong className="text-[var(--gc-text)]">Personalisation:</strong> Remembering ring sizes, gemstone preferences, custom engraving requests, and curating private previews aligned with your past acquisitions.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#B8975A] font-bold text-sm mt-0.5">•</span>
                  <span><strong className="text-[var(--gc-text)]">Client Communications:</strong> Transmitting order confirmations, tracking dispatch alerts, answering concierge inquiries, and issuing digital certificates of authenticity.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#B8975A] font-bold text-sm mt-0.5">•</span>
                  <span><strong className="text-[var(--gc-text)]">Telemetry & Analytics:</strong> Diagnosing interface bottlenecks, assessing collection interest, improving search accuracy, and preventing fraudulent transactions.</span>
                </li>
              </ul>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 4: Cookies and Tracking */}
            <section id="cookies-and-tracking" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">04</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Cookies and Tracking
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] mb-4">
                We utilise essential browser storage and analytics beacons to maintain your active luxury session:
              </p>
              <div className="space-y-4">
                <div className="p-4 rounded-md border border-[var(--gc-border)] bg-[var(--gc-surface)]">
                  <h3 className="text-sm font-semibold text-[var(--gc-text)] flex items-center gap-2 mb-1">
                    <Cookie size={16} className="text-[#B8975A]" /> Firebase & Google Analytics Cookies
                  </h3>
                  <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                    Anonymous session tokens and event trackers evaluate user journeys across collection pages without inspecting individual identity.
                  </p>
                </div>
                <div className="p-4 rounded-md border border-[var(--gc-border)] bg-[var(--gc-surface)]">
                  <h3 className="text-sm font-semibold text-[var(--gc-text)] flex items-center gap-2 mb-1">
                    <Database size={16} className="text-[#B8975A]" /> LocalStorage for Shopping Bag & Wishlist
                  </h3>
                  <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                    Persistent client-side browser storage preserves items placed in your shopping bag and curated wishlist across visits, even if you are not authenticated.
                  </p>
                </div>
              </div>
              <p className="text-xs text-[var(--gc-text-muted)] mt-4">
                You may disable non-essential cookies via your browser settings at any time, though cart persistence may be affected.
              </p>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 5: Data Storage */}
            <section id="data-storage" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">05</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Data Storage & Sovereign Security
                </h2>
              </div>
              <div className="p-6 rounded-lg bg-gradient-to-br from-[#0D47A1]/20 to-[#0D47A1]/10 border border-[#0D47A1]/40 mb-4">
                <div className="flex items-start gap-4">
                  <Database size={24} className="text-[#B8975A] shrink-0 mt-1" />
                  <div>
                    <h3 className="text-base font-medium text-[var(--gc-text)] mb-1">
                      Firebase Firestore — Google Cloud India Region
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--gc-text-muted)] leading-relaxed">
                      All customer records, order histories, address books, and authentication states are housed in enterprise Firebase Firestore clusters located in the <strong className="text-[var(--gc-text)]">Google Cloud India (Mumbai / asia-south1)</strong> jurisdiction, ensuring full data sovereignty under Indian law.
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-[var(--gc-text-muted)] text-sm leading-relaxed">
                Data transmissions are safeguarded using TLS 1.3 encryption in transit, and stored utilizing AES-256 encryption at rest. Strict Firebase Security Rules enforce role-based access control, preventing unauthorized cross-tenant inspection.
              </p>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 6: Third-Party Services */}
            <section id="third-party-services" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">06</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Third-Party Service Providers
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] mb-4">
                To guarantee uninterrupted luxury execution, we partner with specialized, security-certified providers:
              </p>
              <div className="space-y-3 text-xs sm:text-sm text-[var(--gc-text-muted)]">
                <div className="p-4 rounded-md border border-[var(--gc-border)] bg-[var(--gc-surface)] flex justify-between items-center">
                  <div>
                    <strong className="text-[var(--gc-text)] block mb-0.5">Firebase (Google LLC)</strong>
                    <span>Authentication, database management, cloud hosting, and storage.</span>
                  </div>
                  <span className="text-xs font-mono text-[#B8975A]">SOC 1/2/3 · ISO 27001</span>
                </div>
                <div className="p-4 rounded-md border border-[var(--gc-border)] bg-[var(--gc-surface)] flex justify-between items-center">
                  <div>
                    <strong className="text-[var(--gc-text)] block mb-0.5">Razorpay Software Pvt. Ltd.</strong>
                    <span>PCI-DSS Level 1 certified gateway processing UPI, cards, and banking payments.</span>
                  </div>
                  <span className="text-xs font-mono text-[#B8975A]">PCI-DSS Compliant</span>
                </div>
                <div className="p-4 rounded-md border border-[var(--gc-border)] bg-[var(--gc-surface)] flex justify-between items-center">
                  <div>
                    <strong className="text-[var(--gc-text)] block mb-0.5">Google Analytics</strong>
                    <span>Aggregated audience measurement and site telemetry.</span>
                  </div>
                  <span className="text-xs font-mono text-[#B8975A]">Anonymized IP</span>
                </div>
              </div>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 7: Your Rights */}
            <section id="your-rights" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">07</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Your Rights
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] mb-4">
                As a valued Caratspun patron, you hold autonomous control over your personal data:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)] text-center">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--gc-text)] mb-2">Right of Access</h3>
                  <p className="text-xs text-[var(--gc-text-muted)]">Request a machine-readable summary of your stored profile and order records.</p>
                </div>
                <div className="p-4 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)] text-center">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--gc-text)] mb-2">Right of Correction</h3>
                  <p className="text-xs text-[var(--gc-text-muted)]">Rectify inaccurate contact numbers, recipient names, or postal delivery locations.</p>
                </div>
                <div className="p-4 rounded-lg bg-[var(--gc-surface)] border border-[var(--gc-border)] text-center">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--gc-text)] mb-2">Right of Erasure</h3>
                  <p className="text-xs text-[var(--gc-text-muted)]">Request deletion of non-statutory account records and promotional subscriptions.</p>
                </div>
              </div>
              <div className="p-5 rounded-lg bg-[#0D47A1]/10 border border-[#0D47A1]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[var(--gc-text)]">To exercise any data rights:</p>
                  <p className="text-xs text-[var(--gc-text-muted)]">Email our Data Protection Officer with your registered email and account reference.</p>
                </div>
                <a
                  href="mailto:contact@caratspun.com?subject=Data%20Rights%20Request"
                  className="px-5 py-2.5 rounded-sm bg-[#0D47A1] text-white hover:bg-[#0D47A1] text-xs font-medium uppercase tracking-wider transition-colors shrink-0"
                >
                  contact@caratspun.com
                </a>
              </div>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 8: Children's Privacy */}
            <section id="childrens-privacy" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">08</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Children&apos;s Privacy
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed">
                Caratspun services, high-value catalog offerings, and transactional checkout flows are exclusively directed to individuals aged 18 years and older. We do not intentionally solicit or register data belonging to minors. If you believe a minor has provided us with personal information without parental consent, please alert our concierge immediately for prompt deletion.
              </p>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 9: Changes to This Policy */}
            <section id="changes-to-policy" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">09</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Changes to This Policy
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] leading-relaxed">
                We periodically review this policy to reflect legislative updates, technological improvements, and enhanced client protections. Material alterations will be published on this page accompanied by an updated &quot;Last updated&quot; timestamp. Continued engagement with our digital services following published revisions constitutes acceptance.
              </p>
            </section>

            <div className="h-px bg-[var(--gc-border)]" />

            {/* Section 10: Contact Us */}
            <section id="contact-us" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] bg-[#0D47A1]/10 dark:bg-[#0D47A1]/40 px-2 py-0.5 rounded border border-[#B8975A]/30">10</span>
                <h2 className="text-2xl sm:text-3xl font-light text-[var(--gc-text)]" style={{ fontFamily: 'var(--font-display)' }}>
                  Contact Us
                </h2>
              </div>
              <p className="text-[var(--gc-text-muted)] mb-6">
                For formal privacy inquiries, grievance redressal, or data erasure requests, please contact our Legal & Compliance Desk:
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
                    <p className="text-xs text-[var(--gc-text-muted)]">Direct Inquiries:</p>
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
                    <p className="text-xs text-[var(--gc-text-muted)]">Concierge Telephone:</p>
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
