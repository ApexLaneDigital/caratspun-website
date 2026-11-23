'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  CalendarDays,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { logOut } from '@/lib/firebase/auth';

const adminNav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/events', label: 'Events', icon: CalendarDays },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const userRole = (user as any)?.role;
  const isAdmin =
    userRole === 'admin' ||
    userRole === 'super_admin' ||
    userRole === 'store_manager' ||
    userRole === 'content_editor' ||
    userRole === 'staff' ||
    user?.email?.toLowerCase().includes('admin');

  useEffect(() => {
    // Basic protection: redirect unauthenticated users to login with redirect param
    if (!loading && !user && !loggingOut) {
      router.replace('/login?redirect=/admin');
    }
  }, [user, loading, loggingOut, router]);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logOut();
      router.replace('/login');
    } catch (err) {
      console.error('Admin logout error:', err);
      setLoggingOut(false);
    }
  };

  if (loading || (!user && !loggingOut)) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-[#B8975A] rounded-full animate-spin mx-auto"></div>
          <p className="text-sm text-gray-500 font-medium">Verifying administrator access...</p>
        </div>
      </div>
    );
  }

  // Access denied guard for non-admin authenticated users
  if (user && !isAdmin && !loggingOut) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-sm border border-gray-200 p-8 text-center space-y-5 shadow-sm">
          <div className="w-12 h-12 bg-amber-50 text-[#B8975A] rounded-full flex items-center justify-center mx-auto">
            <Sparkles size={24} />
          </div>
          <div>
            <h2 className="text-xl font-light text-gray-900 mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              Administrator Access Required
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              You are signed in as <span className="font-semibold text-gray-800">{user.email}</span> (Customer). This area is restricted to Carat Spun administrators and staff.
            </p>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              href="/account"
              className="flex-1 py-2.5 px-4 bg-gray-900 text-white text-xs uppercase tracking-wider font-medium rounded-sm hover:bg-gray-800 transition-colors"
            >
              My Account
            </Link>
            <button
              onClick={handleLogout}
              className="flex-1 py-2.5 px-4 border border-gray-300 text-gray-700 text-xs uppercase tracking-wider font-medium rounded-sm hover:bg-gray-50 transition-colors"
            >
              Sign Out
            </button>
          </div>
          <div>
            <Link href="/" className="text-xs text-[#B8975A] hover:underline font-medium">
              Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-[260px] bg-white border-r border-gray-200 flex flex-col hidden md:flex shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <Link href="/admin" className="text-xl font-[500] tracking-wide" style={{ fontFamily: 'var(--font-display)' }}>
            Carat Spun Admin
          </Link>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <div className="mb-4 px-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Management</p>
          </div>
          
          {adminNav.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive 
                    ? 'bg-gray-100 text-gray-900 font-medium' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-gray-900' : 'text-gray-400'} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="rounded-lg bg-gray-50 border border-gray-200 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-gray-500">
              <Sparkles size={14} />
              Admin workspace
            </div>
            <p className="mt-2 text-sm text-gray-700 leading-6">
              Manage products, edit event notices, review orders, and keep your
              store content up to date.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 md:px-8 shrink-0">
          <div className="md:hidden font-medium">Carat Spun Admin</div>
          <div className="flex-1"></div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-900">View Storefront</Link>
            <span className="text-xs text-gray-500 hidden sm:inline">{user?.email || 'Admin'}</span>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1.5 font-medium transition-colors disabled:opacity-50"
            >
              <LogOut size={14} />
              {loggingOut ? 'Signing Out...' : 'Sign Out'}
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
