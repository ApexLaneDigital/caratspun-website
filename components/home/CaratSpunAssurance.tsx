import { Gem, Hammer, HeartHandshake } from 'lucide-react';

const assurances = [
  { title: 'Quality', detail: 'Craftsmanship', icon: Hammer },
  { title: 'Responsibly', detail: 'Sourced', icon: HeartHandshake },
  { title: 'Complete', detail: 'Transparency', icon: Gem },
];

export function CaratSpunAssurance() {
  return (
    <section className="gc-section home-tone-light bg-white" aria-labelledby="caratspun-assurance-heading">
      <div className="gc-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-0">
          <div className="text-center lg:pr-10 lg:text-left">
            <h2
              id="caratspun-assurance-heading"
              className="font-display text-[clamp(2.8rem,5vw,5rem)] leading-[1.05] tracking-[-0.035em] text-[#222222]"
            >
              Caratspun <span className="text-[#0D47A1]">Assurance</span>
            </h2>
            <p className="mt-4 text-lg text-[#79695A] sm:text-xl" style={{ fontFamily: 'var(--font-display)' }}>
              Crafted by experts, cherished by you
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-[#B8975A]/25 pt-8 sm:gap-8 lg:border-l lg:border-t-0 lg:py-8 lg:pl-10">
            {assurances.map(({ title, detail, icon: Icon }) => (
              <div key={detail} className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#B8975A]/55 bg-[radial-gradient(circle_at_35%_30%,#fffdf8_0%,#FAF5EE_72%,#F1E5D2_100%)] text-[#A47C3F] shadow-[0_5px_18px_rgba(83,54,22,0.08)] ring-1 ring-[#B8975A]/15 sm:h-[4.5rem] sm:w-[4.5rem]">
                  <Icon size={31} strokeWidth={1.45} aria-hidden="true" />
                </div>
                <p className="font-display text-base leading-tight text-[#3B1012] sm:text-xl">
                  {title}
                  <br />
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
