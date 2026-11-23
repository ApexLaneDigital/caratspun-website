import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Gem } from 'lucide-react';

const edits = [
  {
    title: 'Auspicious Occasion',
    image: '/images/diamond-rough.jpg',
    href: '/shop?special=new-arrivals',
    alt: 'An elegant jewellery edit for celebrations and special occasions',
  },
  {
    title: 'Everyday Gold',
    image: '/images/collection-necklace.jpg',
    href: '/shop?material=gold',
    alt: 'Gold jewellery from the latest Caratspun arrivals',
  },
];

export function NewArrivalsPromo() {
  return (
    <>
      <section className="relative isolate h-[430px] overflow-hidden sm:h-[500px] lg:h-[540px]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-ring.jpg"
          className="absolute inset-0 h-full w-full object-cover object-[58%_48%]"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source
            src="https://res.cloudinary.com/hvgjqgpj/video/upload/v1792307824/yellow_diamond_ad.mp4"
            type="video/mp4"
          />
        </video>
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(47,31,17,0.58)_0%,rgba(80,55,27,0.28)_48%,rgba(42,27,14,0.08)_100%)]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#342313]/25 via-transparent to-[#fff6df]/10" aria-hidden="true" />

        <div className="gc-container relative flex h-full items-start pt-16 sm:pt-20 lg:pt-24">
          <div className="max-w-2xl text-white">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <h2 className="gc-hero-title text-white" style={{ fontSize: 'clamp(1.75rem, 5vw, 4rem)' }}>
                New Arrivals
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f2d99c]/80 bg-white/25 px-2.5 py-1.5 text-[0.65rem] font-medium text-white shadow-[0_4px_18px_rgba(55,36,11,0.14)] backdrop-blur-md sm:gap-2 sm:px-4 sm:py-2 sm:text-sm">
                <Gem size={14} className="text-[#ffe5a1] sm:h-[17px] sm:w-[17px]" />
                100+ New Items
              </span>
            </div>
            <p className="mt-2 max-w-[18rem] text-xs leading-relaxed text-white drop-shadow sm:mt-4 sm:max-w-xl sm:text-lg sm:leading-relaxed md:text-xl">
              New arrivals dropping daily, Monday through Friday.
              <br className="hidden sm:block" /> Explore the latest launches now!
            </p>
          </div>
        </div>
      </section>

      <div className="gc-container relative z-10 -mt-28 pb-14 sm:-mt-40 lg:-mt-48">
        <div className="grid grid-cols-2 gap-2 sm:gap-5 md:gap-7">
          {edits.map((edit) => (
            <Link
              key={edit.title}
              href={edit.href}
              className="group relative block aspect-[1.15/1] overflow-hidden rounded-xl border-4 border-white bg-[#FAF5EE] shadow-[0_12px_30px_rgba(54,36,17,0.14)] ring-1 ring-[#B8975A]/25 sm:aspect-[1.55/1] sm:rounded-2xl sm:border-[7px] sm:shadow-[0_18px_48px_rgba(54,36,17,0.16)]"
            >
              <Image
                src={edit.image}
                alt={edit.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#4a1e1a]/75 via-[#9b602b]/5 to-transparent transition-colors duration-500 group-hover:from-[#80521d]/70" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-center gap-3 px-5 pb-7 pt-16 text-center font-display text-2xl text-[#fff1c7] drop-shadow-[0_2px_10px_rgba(35,20,9,0.6)] transition-transform duration-300 group-hover:-translate-y-1 sm:text-3xl">
                {edit.title}
                <ArrowRight size={18} className="text-[#f3d992]" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
