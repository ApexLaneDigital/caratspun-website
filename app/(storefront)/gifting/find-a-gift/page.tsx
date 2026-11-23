import type { Metadata } from 'next';
import FindAGiftClient from './FindAGiftClient';

export const metadata: Metadata = {
  title: 'Gift Finder | Caratspun',
  description:
    'Find the perfect luxury jewellery gift tailored by recipient, occasion, and budget. Curated gold, diamond, and gemstone pieces.',
  openGraph: {
    title: 'Gift Finder — Curated Fine Jewellery Gifting | Caratspun',
    description:
      'Find the perfect luxury jewellery gift tailored by recipient, occasion, and budget. Curated gold, diamond, and gemstone pieces.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function FindAGiftPage() {
  return <FindAGiftClient />;
}
