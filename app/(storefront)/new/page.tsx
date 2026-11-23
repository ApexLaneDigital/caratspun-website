import type { Metadata } from 'next';
import { NewArrivalsPageClient } from '@/components/events/NewArrivalsPageClient';

export const metadata: Metadata = {
  title: 'New Arrivals | Caratspun',
  description:
    'Discover the latest gold, diamond and gemstone jewellery arrivals from Caratspun.',
  alternates: {
    canonical: 'https://caratspun.com/new',
  },
};

export default function NewPage() {
  return <NewArrivalsPageClient />;
}
