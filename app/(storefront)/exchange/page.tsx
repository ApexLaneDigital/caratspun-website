import type { Metadata } from 'next';
import ExchangePageClient from './ExchangePageClient';

export const metadata: Metadata = {
  title: 'Exchange Programme | Caratspun',
  description:
    "Upgrade your jewellery with Caratspun's transparent exchange programme. Trade in old gold and diamonds at fair value.",
  openGraph: {
    title: 'Exchange Programme | Caratspun',
    description:
      "Upgrade your jewellery with Caratspun's transparent exchange programme. Trade in old gold and diamonds at fair value.",
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function ExchangePage() {
  return <ExchangePageClient />;
}
