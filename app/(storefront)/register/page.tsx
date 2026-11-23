import type { Metadata } from 'next';
import RegisterPageClient from './RegisterPageClient';

export const metadata: Metadata = {
  title: 'Create Account | Caratspun',
  description:
    'Create your Caratspun account and enjoy personalised recommendations, order tracking, and exclusive early access to new collections.',
  openGraph: {
    title: 'Create Account | Caratspun',
    description:
      'Create your Caratspun account and enjoy personalised recommendations, order tracking, and exclusive early access to new collections.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function RegisterPage() {
  return <RegisterPageClient />;
}
