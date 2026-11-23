'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import MaskedHeading from '@/components/MaskedHeading';

const launchFilm =
  'https://res.cloudinary.com/hvgjqgpj/video/upload/v1792301619/Caratspun_Ad_share.mp4';

export function LaunchLoadingOverlay() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (pathname !== '/') {
      setVisible(false);
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 2300);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (pathname !== '/' || !visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#0A111A] px-5 text-[#F5F1E8] transition-opacity duration-500"
      role="status"
      aria-live="polite"
      aria-label="Caratspun"
    >
      <div className="w-full max-w-[1440px]">
        <MaskedHeading
          tag="h1"
          text="Caratspun"
          mediaType="video"
          src={launchFilm}
          poster="/images/hero-ring.jpg"
          fillScale={1.25}
          parallax={26}
          reveal="scale"
          trigger="view"
          spotlight={false}
          spotlightRadius={180}
          outline={false}
          duration={1.1}
          stagger={0.09}
          drift={18}
          hoverZoom={0}
          align="center"
          brightness={1}
          saturation={1}
          grayscale={false}
          outlineWidth={1}
          weight={700}
          tracking={-0.03}
          lineHeight={1.06}
          textScale={0.115}
          className="text-[#F5F1E8]"
        />
        <span className="sr-only">Loading the homepage</span>
      </div>
    </div>
  );
}
