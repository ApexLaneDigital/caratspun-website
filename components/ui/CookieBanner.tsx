'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import {
  ANALYTICS_CONSENT_KEY,
  notifyAnalyticsConsentChanged,
} from '@/lib/firebase/analytics';

const CONSENT_KEY = ANALYTICS_CONSENT_KEY;

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem(CONSENT_KEY);
      if (!consent) {
        setIsVisible(true);
      }
    } catch {
      // In case localStorage is blocked/unavailable
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(CONSENT_KEY, 'accepted');
    } catch {
      // Ignore
    }
    notifyAnalyticsConsentChanged();
    setIsVisible(false);
  };

  const handleDismiss = () => {
    try {
      localStorage.setItem(CONSENT_KEY, 'dismissed');
    } catch {
      // Ignore
    }
    notifyAnalyticsConsentChanged();
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-16 sm:bottom-0 left-0 right-0 z-[9999] bg-[#0D47A1]/92 backdrop-blur-xl border-t border-[#90CAF9]/40 text-[#E3F2FD] shadow-2xl transition-all duration-300 motion-reduce:transition-none"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6 text-sm">
        <p className="leading-relaxed text-center sm:text-left flex-1 text-xs sm:text-sm">
          We use cookies to enhance your experience and analyse site traffic. With your consent, Google Analytics helps us understand site traffic.{' '}
          <Link
            href="/privacy-policy"
            className="underline underline-offset-2 text-[#90CAF9] hover:text-white transition-colors ml-1 font-medium"
          >
            Privacy Policy
          </Link>
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleAccept}
            className="px-5 py-2 text-xs uppercase tracking-wider font-semibold bg-[#2196F3] hover:bg-[#1E88E5] text-white rounded-md shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#90CAF9]"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss cookie banner"
            className="p-1.5 text-[#E3F2FD]/70 hover:text-white transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-[#90CAF9]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
