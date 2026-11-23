import type { Metadata } from 'next';
import ForgotPasswordPageClient from './ForgotPasswordPageClient';

export const metadata: Metadata = {
  title: 'Reset Password | Caratspun',
  description: 'Reset your Caratspun account password.',
  openGraph: {
    title: 'Reset Password | Caratspun',
    description: 'Reset your Caratspun account password.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordPageClient />;
}
