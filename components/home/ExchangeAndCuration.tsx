import Link from 'next/link';
import { ArrowRight, BadgeCheck, Gem, RefreshCw, ShieldCheck } from 'lucide-react';

const promises = [
  { title: 'Caratspun Exchange', icon: RefreshCw },
  { title: 'Purity Guaranteed', icon: BadgeCheck },
  { title: 'Transparent Pricing', icon: Gem },
  { title: 'Lifetime Care', icon: ShieldCheck },
];

export function ExchangeAndCuration() {
  return (
    <section className="home-tone-light bg-white py-16 sm:py-20" aria-label="Caratspun Exchange and benefits">
      <div className="gc-container">
        <header className="mb-8 text-center sm:mb-10">
          <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#9A7540]">A new chapter for old gold</p>
          <h2 className="font-display text-3xl text-[#222222] sm:text-4xl">The Caratspun Exchange</h2>
          <p className="mt-2 font-display text-lg text-[#79695A] sm:text-xl">A trusted way to make room for something new</p>
        </header>

        <Link href="/exchange" className="group relative block h-[260px] overflow-hidden rounded-2xl bg-[#3B2019] sm:h-[360px] lg:h-[420px]">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/store-interior.jpg"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src="https://res.cloudinary.com/hvgjqgpj/video/upload/v1791918581/VIDEO-2026-10-14-00-38-13.mp4" type="video/mp4" />
          </video>
          <span className="absolute inset-0 bg-gradient-to-r from-[#27120f]/75 via-[#351b14]/35 to-transparent" aria-hidden="true" />
          <span className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
            <span className="font-display text-2xl drop-shadow sm:text-4xl">Give your gold a new story</span>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FFFEFC] px-6 py-3 text-sm font-medium text-[#3B1012] transition group-hover:bg-[#B8975A] group-hover:text-white">
              Explore the Exchange <ArrowRight size={16} />
            </span>
          </span>
        </Link>

        <div className="mt-10 grid grid-cols-4 gap-x-2 gap-y-4 border-y border-[#B8975A]/20 py-6 sm:gap-8 sm:py-9">
          {promises.map(({ title, icon: Icon }) => (
            <div key={title} className="flex min-w-0 flex-col items-center gap-2 px-0.5 text-center sm:gap-3 sm:px-2">
              <Icon size={28} strokeWidth={1.45} className="shrink-0 text-[#B8975A] sm:h-[34px] sm:w-[34px]" />
              <span className="font-display text-[0.62rem] leading-tight text-[#3B1012] sm:text-base">{title}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
