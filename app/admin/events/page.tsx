'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays, Plus, Edit3, Eye } from 'lucide-react';

const mockEvents = [
  { title: 'Festive Edit Launch', status: 'Live', date: 'August 26, 2026', channel: 'Homepage + store banner' },
  { title: 'Signature Trunk Show', status: 'Upcoming', date: 'September 12, 2026', channel: 'Appointments + email' },
  { title: 'Men’s Jewellery Week', status: 'Planned', date: 'October 3, 2026', channel: 'Social + events page' },
];

export default function AdminEventsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  const filteredEvents = mockEvents.filter((event) =>
    [event.title, event.status, event.date, event.channel].join(' ').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-gray-400 mb-3 flex items-center gap-2">
            <CalendarDays size={14} /> Events management
          </p>
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Events & Announcements</h1>
          <p className="text-sm text-gray-500 max-w-2xl">
            Publish launches, showcases, store activations, and the latest brand notices here.
          </p>
        </div>
        <button onClick={() => router.push('/admin/events/new')} className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2.5 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2">
          <Plus size={16} /> Create Event
        </button>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-gray-50/50">
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:max-w-md px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          />
          <div className="text-sm text-gray-500">Manage homepage, banners, and noticeboard content</div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredEvents.map((event) => (
            <div key={event.title} className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs px-2.5 py-1 rounded-full ${
                    event.status === 'Live' ? 'bg-green-50 text-green-700' : event.status === 'Upcoming' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {event.status}
                  </span>
                  <span className="text-xs text-gray-400">{event.channel}</span>
                </div>
                <h2 className="text-lg font-medium text-gray-900">{event.title}</h2>
                <p className="text-sm text-gray-500 mt-1">{event.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => router.push('/events')} aria-label={`View ${event.title}`} className="p-2 rounded-md border border-gray-200 hover:bg-gray-50 text-gray-600">
                  <Eye size={16} />
                </button>
                <button onClick={() => router.push(`/admin/events?edit=${encodeURIComponent(event.title)}`)} aria-label={`Edit ${event.title}`} className="p-2 rounded-md border border-gray-200 hover:bg-gray-50 text-gray-600">
                  <Edit3 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
