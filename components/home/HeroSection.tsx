import HeroVideo from './HeroVideo';

const heroPoster =
  'https://res.cloudinary.com/pwpraklu/video/upload/so_0,q_auto,f_jpg,w_1280/v1795073931/Caratspun_Ad_share.jpg';
const heroMp4 =
  'https://res.cloudinary.com/pwpraklu/video/upload/v1795073931/Caratspun_Ad_share.mp4';

export function HeroSection() {
  return (
    <section
      className="home-tone-dark w-full p-0"
      aria-label="Caratspun jewellery campaign"
    >
      <div className="relative mx-auto h-[100svh] w-full overflow-hidden bg-[#0A111A] md:h-auto md:aspect-video">
        <div className="absolute inset-0 md:hidden">
          <HeroVideo />
        </div>
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={heroPoster}
          className="absolute inset-0 hidden h-full w-full object-contain md:block"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={heroMp4} type="video/mp4" />
        </video>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A111A]/10 via-transparent to-[#0A111A]/35"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-6 bottom-7 z-10 hidden text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)] sm:inset-x-10 sm:bottom-10 sm:block">
          <p
            className="text-3xl tracking-[0.08em] sm:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Caratspun
          </p>
          <p className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-[#F8F4EC] sm:text-xs">
            Crafted with Trust. Defined by Quality.
          </p>
        </div>
      </div>
    </section>
  );
}
