import type { Metadata } from 'next';
import OrdersPageClient from './OrdersPageClient';

export const metadata: Metadata = {
  title: 'Order History | Caratspun',
  description: 'Track and review all your Caratspun orders.',
  openGraph: {
    title: 'Order History | Caratspun',
    description: 'Track and review all your Caratspun orders.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function AccountOrdersPage() {
  return <OrdersPageClient />;
}
