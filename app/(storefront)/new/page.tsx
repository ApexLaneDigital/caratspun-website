import type { Metadata } from 'next';
import { EventsPageClient } from '@/components/events/EventsPageClient';

export const metadata: Metadata = {
  title: 'New & Events | GoldenCraft',
  description:
    'Explore GoldenCraft new arrivals, upcoming events, private previews, and in-store showcases.',
  alternates: {
    canonical: 'https://goldencraft.com/new',
  },
};

export default function NewPage() {
  return <EventsPageClient />;
}
