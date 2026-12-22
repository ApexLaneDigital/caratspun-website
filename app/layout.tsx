import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CartProvider } from '@/components/providers/CartProvider';
import { AuthProvider } from '@/components/providers/AuthProvider';
import { WishlistProvider } from '@/components/providers/WishlistProvider';
import { ToastProvider } from '@/components/providers/ToastProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { AnalyticsProvider } from '@/components/providers/AnalyticsProvider';
import { LaunchingSoonConnect } from '@/components/LaunchingSoonConnect';
import { CookieBanner } from '@/components/ui/CookieBanner';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  metadataBase: new URL('https://caratspun-web.web.app'),
  title: {
    default: 'Caratspun — Crafted in Gold. Designed to Last.',
    template: '%s | Caratspun',
  },
  description:
    'Discover Caratspun — a luxury jewellery brand combining manufacturing expertise with transparent craftsmanship. Gold, diamond, and gemstone jewellery crafted for those who understand the difference.',
  keywords: [
    'luxury jewellery India',
    'gold jewellery',
    'diamond rings',
    'gemstone jewellery',
    '18K gold',
    'certified diamonds',
    'bridal jewellery',
    'jewellery manufacturer India',
  ],
  authors: [{ name: 'Caratspun' }],
  creator: 'Caratspun',
  publisher: 'Caratspun',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://caratspun.com',
    siteName: 'Caratspun',
    title: 'Caratspun — Crafted in Gold. Designed to Last.',
    description:
      'Luxury gold, diamond, and gemstone jewellery. Manufacturer-direct. Transparent specifications. Expert guidance.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Caratspun — Luxury Jewellery',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Caratspun — Crafted in Gold. Designed to Last.',
    description: 'Luxury gold, diamond, and gemstone jewellery. Manufacturer-direct.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: 'https://res.cloudinary.com/pwpraklu/image/upload/v1795438004/logo_full_new.png',
    shortcut: 'https://res.cloudinary.com/pwpraklu/image/upload/v1795438004/logo_full_new.png',
    apple: 'https://res.cloudinary.com/pwpraklu/image/upload/v1795438004/logo_full_new.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0A111A',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <head>
        {/* Google Fonts — preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>
              <WishlistProvider>
                <CartProvider>
                  <AnalyticsProvider>
                    <LaunchingSoonConnect />
                    {children}
                    <CookieBanner />
                  </AnalyticsProvider>
                </CartProvider>
              </WishlistProvider>
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
