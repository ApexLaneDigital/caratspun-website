import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Launching Soon',
  description: 'Caratspun is preparing something special for you.',
};

export default function LaunchingSoonPage() {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#18202d] px-5 py-10 text-white sm:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-ring.jpg')" }}
      />
      <video
        aria-hidden="true"
        autoPlay
        className="absolute inset-0 -z-10 h-full w-full object-cover motion-reduce:hidden"
        loop
        muted
        playsInline
        preload="metadata"
        poster="/images/hero-ring.jpg"
        tabIndex={-1}
      >
        <source
          src="https://res.cloudinary.com/pwpraklu/video/upload/v1792788216/WhatsApp_Video_2026-10-24_at_00.54.01.mp4"
          type="video/mp4"
        />
      </video>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#101927]/45" />

      <section className="w-full max-w-xl rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.025] via-white/[0.01] to-transparent px-6 py-9 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_24px_80px_rgba(5,15,30,0.22)] backdrop-blur-sm sm:px-9 sm:py-10 md:px-11">
        <p className="mb-5 font-display text-[0.65rem] font-medium uppercase tracking-[0.62em] text-[#102b55] sm:text-xs">
          Caratspun
        </p>
        <h1 className="font-[Georgia,serif] text-[clamp(2.5rem,6vw,4.25rem)] font-normal leading-[0.98] tracking-[-0.055em] text-[#102b55]">
          Available Shortly
        </h1>
        <div className="mx-auto my-6 h-px w-20 bg-[#102b55]/55" />
        <p className="mx-auto max-w-md font-[Georgia,serif] text-lg leading-relaxed text-[#102b55] sm:text-xl">
          We have something special in the works for you.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center border border-[#102b55]/65 px-8 text-[0.67rem] font-medium uppercase tracking-[0.28em] text-[#102b55] transition-colors hover:bg-[#102b55] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102b55] sm:px-9"
        >
          Return Home
        </Link>
      </section>
    </main>
  );
}
