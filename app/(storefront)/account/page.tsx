import type { Metadata } from 'next';
import AccountPageClient from './AccountPageClient';

export const metadata: Metadata = {
  title: 'My Account | Caratspun',
  description:
    'Manage your Caratspun account, view order history, and update your profile.',
  openGraph: {
    title: 'My Account | Caratspun',
    description:
      'Manage your Caratspun account, view order history, and update your profile.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function AccountPage() {
  return <AccountPageClient />;
}
