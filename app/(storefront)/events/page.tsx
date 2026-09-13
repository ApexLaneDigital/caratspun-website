import type { Metadata } from 'next';
import { EventsPageClient } from '@/components/events/EventsPageClient';

export const metadata: Metadata = {
  title: 'Events | GoldenCraft',
  description:
    'See GoldenCraft events, product launches, private previews, and new arrival announcements.',
  alternates: {
    canonical: 'https://goldencraft.com/events',
  },
};

export default function EventsPage() {
  return <EventsPageClient />;
}
