import type { Metadata } from 'next';
import { EventsPageClient } from '@/components/events/EventsPageClient';

export const metadata: Metadata = {
  title: 'Events | Caratspun',
  description:
    'Discover exclusive Caratspun jewellery showcases, trunk shows, and private events.',
  openGraph: {
    title: 'Events | Caratspun',
    description:
      'Discover exclusive Caratspun jewellery showcases, trunk shows, and private events.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function EventsPage() {
  return <EventsPageClient />;
}
