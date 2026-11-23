import type { Metadata } from 'next';
import AddressesPageClient from './AddressesPageClient';

export const metadata: Metadata = {
  title: 'Saved Addresses | Caratspun',
  description: 'Manage your delivery addresses for faster checkout.',
  openGraph: {
    title: 'Saved Addresses | Caratspun',
    description: 'Manage your delivery addresses for faster checkout.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function AccountAddressesPage() {
  return <AddressesPageClient />;
}
