'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowRight,
  ShoppingBag,
  Clock,
  FileText,
  PhoneCall,
  Mail,
  Award,
} from 'lucide-react';

export function ThankYouClient({ initialOrderId }: { initialOrderId?: string | null } = {}) {
  let rawOrderId: string | null = initialOrderId !== undefined ? initialOrderId : null;
  if (initialOrderId === undefined) {
    try {
      const searchParams = useSearchParams();
      if (searchParams) {
        rawOrderId = searchParams.get('orderId');
      }
    } catch {
      // Fallback if rendered outside Next.js Router context
    }
  }

  const trimmed = rawOrderId?.trim();
  const orderId = trimmed
    ? trimmed.startsWith('#')
      ? trimmed
      : `#${trimmed}`
    : null;

  const steps = [
    {
      number: '01',
      title: 'Processing',
      subtitle: 'Artisan Workshop Allocation',
      description:
        'Your order has entered our bespoke atelier. Master goldsmiths verify purity specifications, gemstone calibrations, and ring sizing requirements.',
      icon: Clock,
      badge: 'Step 1 of 3',
    },
    {
      number: '02',
      title: 'Quality Check',
      subtitle: 'BIS Hallmarking & Gem Inspection',
      description:
        'Every creation undergoes laser assay certification, BIS 916 hallmarking, and strict gemological scrutiny by certified in-house gemologists.',
      icon: Award,
      badge: 'Step 2 of 3',
    },
    {
      number: '03',
      title: 'Shipped',
      subtitle: 'Tamper-Evident Insured Transit',
      description:
        'Securely encased in our signature velvet packaging and handed to specialist armoured logistics with end-to-end transit insurance.',
      icon: Truck,
      badge: 'Step 3 of 3',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D47A1] text-[#D8C49A] selection:bg-[#B8975A] selection:text-[#0D47A1] pt-12 pb-24 px-4 sm:px-6 lg:px-8">
      {/* Background ambient luxury lighting */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 15%, rgba(92, 11, 12, 0.45) 0%, rgba(36, 1, 1, 0.95) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Main Header / Confirmation Section */}
        <section className="text-center pt-8 pb-12 sm:pt-14 sm:pb-16" aria-labelledby="thank-you-heading">
          {/* Animated checkmark icon */}
          <div className="inline-flex items-center justify-center relative mb-8">
            <div className="absolute inset-0 rounded-full bg-[#B8975A]/20 blur-xl animate-pulse" />
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[#B8975A]/40 bg-gradient-to-b from-[#0D47A1]/60 to-[#0D47A1] flex items-center justify-center shadow-[0_0_50px_rgba(196,133,77,0.25)] animate-in zoom-in-75 duration-700">
              <CheckCircle2
                size={58}
                className="text-[#B8975A] sm:w-[68px] sm:h-[68px] transition-transform duration-500 hover:scale-105"
                strokeWidth={1.5}
              />
            </div>
          </div>

          {/* Eyebrow badge */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[0.6875rem] font-semibold tracking-[0.2em] uppercase bg-[#0D47A1]/70 text-[#D8C49A] border border-[#B8975A]/30 shadow-xs">
              <Sparkles size={12} className="text-[#B8975A]" />
              Order Successfully Received
            </span>
          </div>

          {/* Main Heading */}
          <h1
            id="thank-you-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-light text-[#FFFFFF] tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Thank You for Your Order
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl text-[#D8C49A]/90 max-w-2xl mx-auto leading-relaxed font-light">
            {orderId ? (
              <>
                Your order <strong className="font-semibold text-[#FFFFFF] underline decoration-[#B8975A]/60 underline-offset-4">{orderId}</strong> is confirmed.
              </>
            ) : (
              'Your order has been placed and is confirmed.'
            )}
          </p>

          {/* Decorative amber / garnet gradient divider */}
          <div className="flex items-center justify-center gap-3 my-8">
            <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#B8975A] to-[#B8975A]" />
            <span className="w-2 h-2 rotate-45 border border-[#B8975A] bg-[#0D47A1]" />
            <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#B8975A] to-[#B8975A]" />
          </div>

          {/* Estimated delivery banner */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#0D47A1]/80 border border-[#B8975A]/35 text-[#D8C49A] text-sm sm:text-base font-medium shadow-lg backdrop-blur-sm">
            <Truck size={20} className="text-[#B8975A] shrink-0" strokeWidth={1.75} />
            <span>Estimated delivery: <strong className="text-[#FFFFFF] font-semibold">4–6 business days</strong></span>
          </div>

          <p className="text-xs sm:text-sm text-[#D8C49A]/70 mt-4 max-w-lg mx-auto">
            A confirmation receipt and detailed jewellery certificate have been dispatched to your registered email address.
          </p>
        </section>

        {/* What happens next? Section */}
        <section
          className="mb-14 rounded-xl p-6 sm:p-10 border border-[#0D47A1] bg-gradient-to-b from-[#222222]/90 via-[#0D47A1]/95 to-[#0D47A1] shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-md"
          aria-labelledby="next-steps-heading"
        >
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[0.625rem] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#B8975A] block mb-2">
              Fulfilment Timeline
            </span>
            <h2
              id="next-steps-heading"
              className="text-2xl sm:text-3xl font-light text-[#FFFFFF]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              What happens next?
            </h2>
            <p className="text-xs sm:text-sm text-[#D8C49A]/75 mt-2">
              Each piece of Caratspun jewellery follows our stringent 3-phase journey from atelier to doorstep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="relative group rounded-lg p-6 bg-[#0D47A1]/80 border border-[#0D47A1]/80 hover:border-[#B8975A]/60 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Step badge & icon */}
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-xs font-mono font-bold tracking-widest text-[#B8975A] px-2.5 py-0.5 rounded bg-[#0D47A1]/40 border border-[#B8975A]/20">
                        {step.number}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-[#0D47A1]/50 border border-[#B8975A]/30 flex items-center justify-center text-[#D8C49A] group-hover:text-white group-hover:border-[#B8975A] transition-colors">
                        <Icon size={18} strokeWidth={1.5} />
                      </div>
                    </div>

                    <h3
                      className="text-xl font-normal text-[#FFFFFF] mb-1 group-hover:text-[#D8C49A] transition-colors"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[0.6875rem] font-semibold tracking-wider uppercase text-[#B8975A] mb-3">
                      {step.subtitle}
                    </p>
                    <p className="text-xs text-[#D8C49A]/80 leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#0D47A1]/40 flex items-center justify-between text-[0.6875rem] text-[#D8C49A]/60">
                    <span>{step.badge}</span>
                    <span className="text-[#B8975A]">✓ Insured</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Luxury Trust Indicators Banner */}
        <section className="mb-14 grid grid-cols-1 sm:grid-cols-3 gap-4" aria-label="Customer protections">
          <div className="flex items-center gap-3.5 p-4 rounded-lg bg-[#222222]/40 border border-[#0D47A1]/50">
            <ShieldCheck size={24} className="text-[#B8975A] shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-xs font-medium text-[#FFFFFF]">100% Insured Transit</p>
              <p className="text-[0.6875rem] text-[#D8C49A]/70">Full value protection until handover</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 p-4 rounded-lg bg-[#222222]/40 border border-[#0D47A1]/50">
            <Award size={24} className="text-[#B8975A] shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-xs font-medium text-[#FFFFFF]">BIS 916 Hallmarked</p>
              <p className="text-[0.6875rem] text-[#D8C49A]/70">Government certified pure gold</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 p-4 rounded-lg bg-[#222222]/40 border border-[#0D47A1]/50">
            <PackageCheck size={24} className="text-[#B8975A] shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-xs font-medium text-[#FFFFFF]">Tamper-Evident Box</p>
              <p className="text-[0.6875rem] text-[#D8C49A]/70">Luxury velvet box & authentication card</p>
            </div>
          </div>
        </section>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16">
          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-sm bg-[#B8975A] hover:bg-[#d4945c] text-[#0D47A1] font-semibold text-xs uppercase tracking-[0.15em] transition-all duration-200 shadow-[0_0_24px_rgba(196,133,77,0.3)] hover:shadow-[0_0_32px_rgba(196,133,77,0.5)] active:translate-y-px"
          >
            <ShoppingBag size={16} strokeWidth={2} />
            Continue Shopping
          </Link>
          <Link
            href="/account/orders"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-sm bg-[#0D47A1]/40 hover:bg-[#0D47A1]/70 text-[#FFFFFF] border border-[#B8975A]/50 hover:border-[#D8C49A] font-semibold text-xs uppercase tracking-[0.15em] transition-all duration-200 hover:text-white"
          >
            Track Order
            <ArrowRight size={16} strokeWidth={2} />
          </Link>
        </div>

        {/* Concierge Assistance Card */}
        <footer className="rounded-lg p-6 sm:p-8 bg-[#0D47A1]/90 border border-[#0D47A1] text-center text-xs text-[#D8C49A]/80">
          <p className="font-semibold text-sm text-[#FFFFFF] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Need Bespoke Assistance or Urgent Enquiries?
          </p>
          <p className="max-w-md mx-auto mb-4 text-[0.8125rem] leading-relaxed text-[#D8C49A]/75">
            Our luxury jewellery concierge is at your service for adjustments, valuation inquiries, or gift messaging.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-[0.8125rem]">
            <a
              href="mailto:contact@caratspun.com"
              className="inline-flex items-center gap-2 text-[#B8975A] hover:text-[#D8C49A] transition-colors"
            >
              <Mail size={14} />
              contact@caratspun.com
            </a>
            <span className="text-[#0D47A1]">•</span>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 text-[#B8975A] hover:text-[#D8C49A] transition-colors"
            >
              <PhoneCall size={14} />
              +91-98765-43210
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
