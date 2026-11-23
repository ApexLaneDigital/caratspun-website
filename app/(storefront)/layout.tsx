import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { ConciergePanel } from '@/components/ai/ConciergePanel';
import { CookieBanner } from '@/components/ui/CookieBanner';
import { StickyMobileCTA } from '@/components/layout/StickyMobileCTA';
import { LaunchLoadingOverlay } from '@/components/home/LaunchLoadingOverlay';

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LaunchLoadingOverlay />
      <AnnouncementBar />
      <Header />
      <CartDrawer />
      <main>{children}</main>
      <Footer />
      <CookieBanner />
      <StickyMobileCTA />
      <ConciergePanel />
    </>
  );
}

