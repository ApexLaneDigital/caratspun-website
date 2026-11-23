import type { Metadata } from 'next';
import CheckoutPageClient from './CheckoutPageClient';

export const metadata: Metadata = {
  title: 'Checkout | Caratspun',
  description:
    'Complete your Caratspun purchase securely. We offer multiple payment options with full transparency.',
  openGraph: {
    title: 'Checkout | Caratspun',
    description:
      'Complete your Caratspun purchase securely. We offer multiple payment options with full transparency.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function CheckoutPage() {
  return <CheckoutPageClient />;
}
