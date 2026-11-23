import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ThankYouClient } from './ThankYouClient';

export const metadata: Metadata = {
  title: 'Order Confirmed | Caratspun',
  description:
    'Thank you for your Caratspun purchase. Your luxury fine jewellery order is confirmed and handcrafted with precision.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0D47A1] flex items-center justify-center text-[#D8C49A] py-20 px-4">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 rounded-full border-2 border-[#B8975A] border-t-transparent animate-spin" />
            <p
              className="text-lg tracking-widest text-[#D8C49A] uppercase font-light"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Loading Confirmation...
            </p>
          </div>
        </div>
      }
    >
      <ThankYouClient />
    </Suspense>
  );
}
