import type { Metadata } from 'next';
import LoginPageClient from './LoginPageClient';

export const metadata: Metadata = {
  title: 'Sign In | Caratspun',
  description:
    'Sign in to your Caratspun account to view orders, manage your wishlist, and access exclusive member benefits.',
  openGraph: {
    title: 'Sign In | Caratspun',
    description:
      'Sign in to your Caratspun account to view orders, manage your wishlist, and access exclusive member benefits.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function LoginPage() {
  return <LoginPageClient />;
}
