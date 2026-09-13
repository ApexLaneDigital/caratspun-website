'use client';

import Link from 'next/link';
import { Package, ShoppingCart, Users, TrendingUp, CalendarDays, Settings, Sparkles, ArrowRight } from 'lucide-react';

export default function AdminDashboard() {
  const quickActions = [
    {
      title: 'Manage Products',
      description: 'Edit names, prices, images, stock, and descriptions.',
      href: '/admin/products',
      icon: Package,
    },
    {
      title: 'Update Events',
      description: 'Publish launches, showcases, and new arrival notices.',
      href: '/admin/events',
      icon: CalendarDays,
    },
    {
      title: 'Review Users',
      description: 'See logged-in customers and session activity.',
      href: '/admin/customers',
      icon: Users,
    },
    {
      title: 'Settings',
      description: 'Edit store details, banners, and admin preferences.',
      href: '/admin/settings',
      icon: Settings,
    },
  ];

  const liveUsers = [
    { name: 'Riya Sharma', email: 'riya@example.com', status: 'Online' },
    { name: 'Karan Patel', email: 'karan@example.com', status: 'Viewing products' },
    { name: 'Anjali Desai', email: 'anjali@example.com', status: 'Wishlist active' },
  ];

  return (
    <div className="animate-in fade-in">
      <div className="mb-8">
        <p className="text-xs tracking-[0.18em] uppercase text-gray-400 mb-3 flex items-center gap-2">
          <Sparkles size={14} /> Admin control center
        </p>
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-sm text-gray-500 max-w-2xl">
          Use this workspace to manage jewellery products, events, customer activity, and the content shown across the storefront.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Revenue</h2>
            <div className="p-2 bg-green-50 text-green-600 rounded-md">
              <TrendingUp size={18} />
            </div>
          </div>
          <p className="text-3xl font-semibold text-gray-900 mb-1">₹0.00</p>
          <p className="text-sm text-gray-500">Demo mode</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Orders</h2>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-md">
              <ShoppingCart size={18} />
            </div>
          </div>
          <p className="text-3xl font-semibold text-gray-900 mb-1">0</p>
          <p className="text-sm text-gray-500">Waiting for first order</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Products</h2>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-md">
              <Package size={18} />
            </div>
          </div>
          <p className="text-3xl font-semibold text-gray-900 mb-1">24</p>
          <p className="text-sm text-gray-500">Active products</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Customers</h2>
            <div className="p-2 bg-orange-50 text-orange-600 rounded-md">
              <Users size={18} />
            </div>
          </div>
          <p className="text-3xl font-semibold text-gray-900 mb-1">1</p>
          <p className="text-sm text-gray-500">Registered users</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              href={action.href}
              className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="p-2 bg-gray-50 rounded-md text-gray-700">
                  <Icon size={18} />
                </div>
                <ArrowRight size={16} className="text-gray-400" />
              </div>
              <h2 className="mt-4 text-lg font-medium text-gray-900">{action.title}</h2>
              <p className="mt-2 text-sm text-gray-500 leading-6">{action.description}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-medium text-gray-900">Recent Orders</h3>
            <Link href="/admin/orders" className="text-sm text-blue-600 hover:underline">View All</Link>
          </div>
          <div className="p-6 text-center text-gray-500 py-12">
            No orders have been placed yet.
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-medium text-gray-900">Live Users</h3>
            <Link href="/admin/customers" className="text-sm text-blue-600 hover:underline">View Users</Link>
          </div>
          <div className="p-6 space-y-4">
            {liveUsers.map((user) => (
              <div key={user.email} className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-green-50 text-green-700">
                  {user.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
