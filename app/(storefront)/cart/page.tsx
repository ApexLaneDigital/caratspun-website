import type { Metadata } from 'next';
import CartPageClient from './CartPageClient';

export const metadata: Metadata = {
  title: 'Your Cart | Caratspun',
  description: 'Review your selected jewellery pieces before checkout.',
  openGraph: {
    title: 'Your Cart | Caratspun',
    description: 'Review your selected jewellery pieces before checkout.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function CartPage() {
  return <CartPageClient />;
}
