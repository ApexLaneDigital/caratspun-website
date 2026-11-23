import Link from 'next/link';
import { Compass, Sparkles, Home, ShoppingBag, ArrowRight } from 'lucide-react';

export default function NotFound() {
  const quickLinks = [
    { label: 'Eternal Solitaires', href: '/collections/eternal-solitaires' },
    { label: 'Heritage Gold', href: '/collections/heritage-gold' },
    { label: 'Celestial Diamonds', href: '/collections/celestial-diamonds' },
    { label: 'Find a Gift', href: '/gifting/find-a-gift' },
  ];

  return (
    <div
      className="min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-20 relative overflow-hidden"
      style={{ backgroundColor: 'var(--gc-background, #0D47A1)' }}
    >
      {/* Decorative background radial glow */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none opacity-25"
        style={{
          background: 'radial-gradient(circle, #0D47A1 0%, #0D47A1 40%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[620px] mx-auto flex flex-col items-center">
        {/* Monogram badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#B8975A]/40 bg-[#0D47A1]/70 backdrop-blur-md mb-6 shadow-garnet">
          <Sparkles size={14} className="text-[#D8C49A] animate-pulse" />
          <span className="font-display text-[0.6875rem] font-medium tracking-[0.2em] uppercase text-[#D8C49A]">
            Caratspun Sanctuary
          </span>
        </div>

        {/* 404 display number */}
        <p
          className="text-7xl sm:text-8xl md:text-9xl font-light leading-none mb-3 tracking-tighter"
          style={{
            fontFamily: 'var(--font-display, serif)',
            color: 'var(--gc-gold, #B8975A)',
            opacity: 0.85,
            textShadow: '0 0 40px rgba(196,133,77,0.3)',
          }}
        >
          404
        </p>

        <h1
          className="text-2xl sm:text-3xl md:text-4xl font-light text-[#FFFFFF] mb-4 tracking-wide"
          style={{ fontFamily: 'var(--font-display, serif)' }}
        >
          The Piece You Seek Has Wandered
        </h1>

        <p className="text-sm sm:text-base text-[var(--gc-text-muted, #B8975A)] mb-8 max-w-[460px] leading-relaxed">
          The requested creation may have been relocated to our private archives, or the link may have expired. Allow us to guide you back to our curated collections.
        </p>

        {/* Main action buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Link
            href="/"
            className="btn-garnet inline-flex items-center gap-2.5 px-6 py-3 text-xs tracking-widest uppercase font-medium shadow-garnet"
          >
            <Home size={15} />
            Return Home
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2.5 px-6 py-3 text-xs tracking-widest uppercase font-medium rounded-sm border border-[#B8975A]/60 text-[#D8C49A] hover:bg-[#0D47A1]/40 transition-colors"
          >
            <ShoppingBag size={15} />
            Browse Catalogue
          </Link>
        </div>

        {/* Quick navigation pill links */}
        <div className="w-full pt-8 border-t border-white/10">
          <p className="text-[0.6875rem] tracking-[0.18em] uppercase text-[#FFFFFF]/60 mb-4 flex items-center justify-center gap-1.5 font-medium">
            <Compass size={13} className="text-[#B8975A]" />
            Explore Notable Collections
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs text-[#D8C49A] bg-[#0D47A1]/40 hover:bg-[#0D47A1] border border-[#B8975A]/30 hover:border-[#B8975A] transition-all group"
              >
                <span>{link.label}</span>
                <ArrowRight size={11} className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
