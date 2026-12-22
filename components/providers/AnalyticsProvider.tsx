'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  ANALYTICS_CONSENT_EVENT,
  hasAnalyticsConsent,
  trackPageView,
} from '@/lib/firebase/analytics';

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const sendPageView = () => {
      if (pathname && hasAnalyticsConsent()) {
        void trackPageView(pathname);
      }
    };

    sendPageView();
    window.addEventListener(ANALYTICS_CONSENT_EVENT, sendPageView);

    return () => {
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, sendPageView);
    };
  }, [pathname]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'gc_cookie_consent' && pathname && hasAnalyticsConsent()) {
        void trackPageView(pathname);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [pathname]);

  return <>{children}</>;
}
