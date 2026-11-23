import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const experiences = [
  { title: 'Visit Our Store', image: '/images/store-interior.jpg', href: '/stores', alt: 'Warmly lit Caratspun jewellery boutique' },
  { title: 'Book an Appointment', image: '/images/craftsmanship-hands.jpg', href: '/appointments', alt: 'A jewellery specialist carefully working on a piece' },
  { title: 'Talk to an Expert', image: '/images/collection-necklace.jpg', href: '/appointments', alt: 'A fine gold necklace from Caratspun' },
  { title: 'Explore Gold', image: '/images/raw-gold.jpg', href: '/shop?material=gold', alt: 'Raw gold, the beginning of every Caratspun creation' },
  { title: 'Stories & Inspiration', image: '/images/diamond-rough.jpg', href: '/guides', alt: 'A close look at the materials behind fine jewellery' },
  { title: 'Jewellery Guides', image: '/images/earrings-sapphire.jpg', href: '/guides', alt: 'A detailed gemstone jewellery piece' },
];

export function CaratSpunExperience() {
  return (
    <section className="home-tone-light bg-white px-2 py-8 sm:px-6 sm:py-16" aria-labelledby="caratspun-experience-heading">
      <div className="mx-auto max-w-[1500px] overflow-hidden rounded-2xl border border-[#222222]/10">
        <header className="px-3 py-8 text-center sm:px-5 sm:py-12">
          <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#9A7540]">Personal, in every detail</p>
          <h2 id="caratspun-experience-heading" className="font-display text-[clamp(1.65rem,5vw,3rem)] leading-tight text-[#171313]">The Caratspun Experience</h2>
          <p className="mt-2 font-display text-base text-[#79695A] sm:text-xl">Find a boutique or book a consultation</p>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-3">
          {experiences.map((experience) => (
            <Link key={experience.title} href={experience.href} className="group border-t border-[#222222]/10 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#B8975A]">
              <div className="relative aspect-square overflow-hidden bg-[#FAF5EE] sm:aspect-[1.45/1]">
                <Image
                  src={experience.image}
                  alt={experience.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#24130f]/35 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </div>
              <span className="flex min-h-[58px] items-center justify-center gap-1 bg-white px-1.5 text-center font-display text-[0.68rem] uppercase leading-tight text-[#2b1917] transition-colors group-hover:text-[#0D47A1] sm:min-h-[64px] sm:gap-2 sm:px-3 sm:text-lg">
                {experience.title}
                <ArrowUpRight size={15} className="text-[#B8975A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
