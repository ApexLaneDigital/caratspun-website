'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

const LAUNCHING_SOON_PATH = '/launching-soon';

/** Keeps the pre-launch experience focused: every interactive control opens the launch page. */
export function LaunchingSoonRedirect() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (pathname === LAUNCHING_SOON_PATH) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const interactive = target.closest(
        'a, button, [role="button"], input[type="submit"], input[type="button"]',
      );
      if (!interactive || interactive.hasAttribute('disabled')) return;
      // Let the cookie banner handle its own controls. In particular, the
      // privacy link must navigate to the policy page and Accept/Close must
      // dismiss the banner instead of being redirected to Launching Soon.
      if (interactive.closest('[data-connect-panel], [aria-label="Cookie consent"]')) return;

      event.preventDefault();
      event.stopPropagation();
      router.push(LAUNCHING_SOON_PATH);
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [pathname, router]);

  return null;
}
