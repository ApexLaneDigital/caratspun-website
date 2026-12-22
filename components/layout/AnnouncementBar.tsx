'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

const messages = [
  'Complimentary Shipping on Orders Above ₹50,000',
  'Easy Customization · Certified Jewellery · Expert Assistance',
  'Book a Private Consultation at Your Nearest Store',
  'New Arrival — The Signature Collection Is Now Live',
];

export function AnnouncementBar() {
  const pathname = usePathname();
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const visible = pathname !== '/' && isVisible;
    document.documentElement.style.setProperty('--announcement-height', visible ? '36px' : '0px');

    return () => {
      document.documentElement.style.setProperty('--announcement-height', '0px');
    };
  }, [pathname, isVisible]);

  useEffect(() => {
    if (pathname === '/' || !isVisible) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [pathname, isVisible]);

  if (!isVisible || pathname === '/') return null;

  return (
    <div
      className="relative flex h-9 items-center justify-center overflow-hidden border-b border-[#90CAF9]/30 bg-gradient-to-r from-[#0D47A1] via-[#0D47A1] to-[#0A3880] px-4 sm:px-5 py-0 text-center text-[0.6875rem] font-[600] tracking-[0.14em] uppercase text-[#E3F2FD] shadow-xs"
      role="banner"
      aria-label="Announcement"
    >
      <div className="flex items-center justify-center gap-6 relative max-w-full px-6">
        {/* Marquee content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="inline-flex items-center gap-2 text-center tracking-widest truncate"
            aria-live="polite"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2196F3] animate-ping shrink-0" />
            <span className="truncate">{messages[index]}</span>
          </motion.div>
        </AnimatePresence>

        {/* Close button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-[#E3F2FD]/70 hover:text-white transition-opacity p-1"
          aria-label="Close announcement"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
