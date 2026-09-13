import type { Metadata } from 'next';
import './globals.css';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartProvider } from '@/components/providers/CartProvider';
import { AuthProvider } from '@/components/providers/AuthProvider';
import { WishlistProvider } from '@/components/providers/WishlistProvider';
import { ToastProvider } from '@/components/providers/ToastProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { ConciergePanel } from '@/components/ai/ConciergePanel';

export const metadata: Metadata = {
  metadataBase: new URL('https://goldencraft.com'),
  title: {
    default: 'GoldenCraft — Crafted in Gold. Designed to Last.',
    template: '%s | GoldenCraft',
  },
  description:
    'Discover GoldenCraft — a luxury jewellery brand combining manufacturing expertise with transparent craftsmanship. Gold, diamond, and gemstone jewellery crafted for those who understand the difference.',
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
  authors: [{ name: 'GoldenCraft' }],
  creator: 'GoldenCraft',
  publisher: 'GoldenCraft',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://goldencraft.com',
    siteName: 'GoldenCraft',
    title: 'GoldenCraft — Crafted in Gold. Designed to Last.',
    description:
      'Luxury gold, diamond, and gemstone jewellery. Manufacturer-direct. Transparent specifications. Expert guidance.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'GoldenCraft — Luxury Jewellery',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoldenCraft — Crafted in Gold. Designed to Last.',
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
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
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
                  <AnnouncementBar />
                  <Header />
                  <CartDrawer />
                  <main>{children}</main>
                  <Footer />
                  <ConciergePanel />
                </CartProvider>
              </WishlistProvider>
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
