'use client';

import { useState } from 'react';
import { Settings, Save, Bell, Shield, Store } from 'lucide-react';

export default function AdminSettingsPage() {
  const [storeOpen, setStoreOpen] = useState(true);
  const [eventEmails, setEventEmails] = useState(true);
  const [productAlerts, setProductAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs tracking-[0.18em] uppercase text-gray-400 mb-3 flex items-center gap-2">
          <Settings size={14} /> Admin settings
        </p>
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Settings</h1>
        <p className="text-sm text-gray-500 max-w-2xl">
          Control storefront notices, admin alerts, and the basic settings used across the site.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
            <Store size={16} /> Storefront
          </div>
          <label className="flex items-center justify-between gap-4 p-4 rounded-md border border-gray-200">
            <div>
              <p className="text-sm font-medium text-gray-900">Store open</p>
              <p className="text-xs text-gray-500 mt-1">Show the storefront as open to visitors</p>
            </div>
            <input type="checkbox" checked={storeOpen} onChange={(e) => setStoreOpen(e.target.checked)} />
          </label>
          <label className="flex items-center justify-between gap-4 p-4 rounded-md border border-gray-200">
            <div>
              <p className="text-sm font-medium text-gray-900">Event emails</p>
              <p className="text-xs text-gray-500 mt-1">Send launch notices to subscribers</p>
            </div>
            <input type="checkbox" checked={eventEmails} onChange={(e) => setEventEmails(e.target.checked)} />
          </label>
          <label className="flex items-center justify-between gap-4 p-4 rounded-md border border-gray-200">
            <div>
              <p className="text-sm font-medium text-gray-900">Product alerts</p>
              <p className="text-xs text-gray-500 mt-1">Notify the team when new products are added</p>
            </div>
            <input type="checkbox" checked={productAlerts} onChange={(e) => setProductAlerts(e.target.checked)} />
          </label>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
            <Shield size={16} /> Admin controls
          </div>
          <div className="rounded-md border border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-900">Store banner text</p>
            <textarea
              className="mt-3 w-full border border-gray-300 rounded-md p-3 text-sm"
              rows={4}
              defaultValue="Book a private consultation at your nearest store."
            />
          </div>
          <div className="rounded-md border border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-900">Default event message</p>
            <textarea
              className="mt-3 w-full border border-gray-300 rounded-md p-3 text-sm"
              rows={4}
              defaultValue="Stay tuned for new arrivals, event previews, and store announcements."
            />
          </div>
          <button onClick={() => setSaved(true)} className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2.5 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2">
            <Save size={16} /> Save Settings
          </button>
          {saved && <p className="text-xs text-green-700" role="status">Settings saved for this session.</p>}
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Bell size={14} />
            Changes here are currently local dashboard controls.
          </div>
        </div>
      </div>
    </div>
  );
}
