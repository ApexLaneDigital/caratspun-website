'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

const stylingSlides = [
  { title: 'The Signature Sparkle', subtitle: 'Mark your moment with diamonds', image: '/images/hero-ring.jpg', href: '/shop?material=diamond', alt: 'Diamond ring on a dark jeweller’s display' },
  { title: 'Modern Heirlooms', subtitle: 'Jewellery to treasure always', image: '/images/collection-necklace.jpg', href: '/shop?type=necklaces', alt: 'A fine gold necklace styled for a special occasion' },
  { title: 'Everyday Diamonds', subtitle: 'A little brilliance, every day', image: '/images/earrings-sapphire.jpg', href: '/shop?type=earrings', alt: 'Gemstone earrings with fine diamond details' },
  { title: 'Made for Your Moments', subtitle: 'The finishing touch to your look', image: '/images/bracelet-gold.jpg', href: '/shop?type=bracelets', alt: 'Gold bracelet catching the light' },
  { title: 'Crafted to Last', subtitle: 'Made by hand, worn for a lifetime', image: '/images/craftsmanship-hands.jpg', href: '/collections/signature', alt: 'A craftsperson carefully creating fine jewellery' },
];

export function DiamondStyling() {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const firstDuplicateRef = useRef<HTMLAnchorElement | null>(null);
  const isPausedRef = useRef(false);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const pauseAutoplay = useCallback(() => {
    isPausedRef.current = true;
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, 4000);
  }, []);

  const goToSlide = useCallback((index: number) => {
    const normalizedIndex = (index + stylingSlides.length) % stylingSlides.length;
    const track = trackRef.current;
    const slide = slideRefs.current[normalizedIndex];
    if (!track || !slide) return;

    pauseAutoplay();
    setActiveIndex(normalizedIndex);
    track.scrollTo({
      left: slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2,
      behavior: 'smooth',
    });
  }, [pauseAutoplay]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationFrame: number | null = null;
    let previousTime = performance.now();
    let isVisible = false;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

    const advance = (time: number) => {
      animationFrame = null;
      if (!isVisible || document.hidden || motionPreference.matches) return;

      const elapsed = Math.min(time - previousTime, 32);
      previousTime = time;
      const firstSlide = slideRefs.current[0];
      const firstDuplicate = firstDuplicateRef.current;
      const loopWidth = firstSlide && firstDuplicate
        ? firstDuplicate.offsetLeft - firstSlide.offsetLeft
        : track.scrollWidth / 2;

      if (!isPausedRef.current && loopWidth > 0) {
        track.scrollLeft += (elapsed / 16.67) * 0.55;
        if (track.scrollLeft >= loopWidth) track.scrollLeft -= loopWidth;
      }

      animationFrame = window.requestAnimationFrame(advance);
    };

    const stopAnimation = () => {
      if (animationFrame === null) return;
      window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
    };
    const syncVisibility = () => {
      if (document.hidden || !isVisible || motionPreference.matches) {
        stopAnimation();
        return;
      }
      if (animationFrame === null) {
        previousTime = performance.now();
        animationFrame = window.requestAnimationFrame(advance);
      }
    };
    const intersectionObserver = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? false;
      syncVisibility();
    });
    intersectionObserver.observe(track);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      stopAnimation();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    };
  }, []);

  const updateActiveSlide = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = activeIndex;
    let closestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
      const distance = Math.abs(center - slideCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex((current) => current === closestIndex ? current : closestIndex);
  };

  return (
    <section className="gc-section diamond-styling-section overflow-hidden" aria-labelledby="diamond-styling-heading">
      <div className="gc-container">
        <header className="mb-8 text-center md:mb-12">
          <p className="gc-eyebrow mb-3">The Diamond Edit</p>
          <h2
            id="diamond-styling-heading"
            className="gc-section-title text-[#3B1012]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            Styling 101 With Diamonds
          </h2>
          <p className="mt-2 text-lg text-[#6B4A2C] md:text-xl" style={{ fontFamily: 'var(--font-display)' }}>
            Trendsetting diamond jewellery suited for every occasion
          </p>
        </header>

        <div
          ref={trackRef}
          onScroll={updateActiveSlide}
          onPointerDown={pauseAutoplay}
          onWheel={pauseAutoplay}
          onMouseEnter={() => {
            isPausedRef.current = true;
            if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
          }}
          onMouseLeave={(event) => {
            if (!event.currentTarget.contains(document.activeElement)) isPausedRef.current = false;
          }}
          onFocusCapture={() => {
            isPausedRef.current = true;
            if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
          }}
          onBlurCapture={(event) => {
            if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
              isPausedRef.current = false;
            }
          }}
          className="relative left-1/2 flex w-screen -translate-x-1/2 gap-4 overflow-x-auto overscroll-x-contain px-[13vw] pb-4 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6 sm:px-[calc((100vw-340px)/2)] lg:gap-8 lg:px-[calc((100vw-360px)/2)]"
          role="region"
          aria-roledescription="carousel"
          aria-label="Diamond styling inspiration"
        >
          {[...stylingSlides, ...stylingSlides].map((slide, index) => {
            const originalIndex = index % stylingSlides.length;
            const isDuplicate = index >= stylingSlides.length;

            return (
              <motion.article
                key={`${slide.title}-${index}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: originalIndex * 0.06 }}
                className="w-[74vw] max-w-[360px] shrink-0 sm:w-[340px] lg:w-[360px]"
              >
                <Link
                  ref={(element) => {
                    if (!isDuplicate) slideRefs.current[originalIndex] = element;
                  if (isDuplicate && originalIndex === 0) firstDuplicateRef.current = element;
                  }}
                  href={slide.href}
                  className="diamond-styling-card group relative block aspect-[0.68/1] overflow-hidden rounded-[26px] border border-[#B8975A]/45 bg-[#160d20] shadow-[0_18px_50px_rgba(26,17,12,0.18)]"
                  aria-label={`${slide.title}: ${slide.subtitle}`}
                  aria-current={activeIndex === originalIndex ? 'true' : undefined}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 640px) 74vw, 360px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-b from-[#151321]/45 via-transparent to-[#181220]/85" aria-hidden="true" />
                  <span className="diamond-pearl-shine" aria-hidden="true" />

                  <span className="absolute inset-x-4 top-4 flex items-center gap-2 rounded-xl border border-white/20 bg-black/30 px-3 py-2 text-xs font-medium text-white backdrop-blur-md">
                    <Sparkles size={14} className="shrink-0 text-[#f0d38e]" aria-hidden="true" />
                    <span className="truncate">{slide.subtitle}</span>
                  </span>

                  <span className="absolute inset-x-5 bottom-6 text-center text-white drop-shadow-lg">
                    <span className="block font-display text-2xl sm:text-3xl">{slide.title}</span>
                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#f0d38e]">
                      Discover the edit <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-center gap-5" aria-label="Carousel controls">
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B8975A]/45 text-[#0D47A1] transition hover:bg-[#FAF5EE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B8975A]"
            aria-label="Previous diamond styling photo"
          >
            <ArrowLeft size={17} />
          </button>
          <div className="flex items-center gap-2" role="group" aria-label="Choose a diamond styling photo">
            {stylingSlides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => goToSlide(index)}
                className={`h-[3px] rounded-full transition-all ${activeIndex === index ? 'w-9 bg-[#B8975A]' : 'w-5 bg-[#B8975A]/35 hover:bg-[#B8975A]/70'}`}
                aria-label={`Show photo ${index + 1}: ${slide.title}`}
                aria-current={activeIndex === index ? 'true' : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B8975A]/45 text-[#0D47A1] transition hover:bg-[#FAF5EE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B8975A]"
            aria-label="Next diamond styling photo"
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
