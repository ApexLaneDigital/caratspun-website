'use client';

import { Search, Users, Activity, Mail } from 'lucide-react';
import { useState } from 'react';

const mockUsers = [
  { name: 'Riya Sharma', email: 'riya@example.com', status: 'Online', role: 'Customer', lastActive: '2 min ago' },
  { name: 'Karan Patel', email: 'karan@example.com', status: 'Browsing', role: 'Customer', lastActive: '11 min ago' },
  { name: 'Anjali Desai', email: 'anjali@example.com', status: 'Wishlist active', role: 'Customer', lastActive: '24 min ago' },
  { name: 'Aman Khan', email: 'aman@example.com', status: 'Checkout started', role: 'Customer', lastActive: '31 min ago' },
];

export default function AdminCustomersPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = mockUsers.filter((user) =>
    [user.name, user.email, user.status, user.role].join(' ').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs tracking-[0.18em] uppercase text-gray-400 mb-3 flex items-center gap-2">
          <Users size={14} /> Customer activity
        </p>
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Users & Sessions</h1>
        <p className="text-sm text-gray-500 max-w-2xl">
          Review logged-in users, recent activity, and customer sessions from one place.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-gray-400">Active now</p>
          <p className="mt-3 text-3xl font-semibold text-gray-900">3</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-gray-400">Total customers</p>
          <p className="mt-3 text-3xl font-semibold text-gray-900">4</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-gray-400">Sessions today</p>
          <p className="mt-3 text-3xl font-semibold text-gray-900">18</p>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-gray-50/50">
          <div className="relative w-full sm:max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search users or sessions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />
          </div>
          <div className="text-sm text-gray-500 flex items-center gap-2">
            <Activity size={16} />
            Live customer activity
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Role</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Last Active</th>
                <th className="px-6 py-3 font-medium text-right">Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.email} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{user.name}</div>
                    <div className="text-gray-500 text-xs">{user.email}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{user.role}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{user.lastActive}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => { window.location.href = `mailto:${user.email}`; }} className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline">
                      <Mail size={14} />
                      Message
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
