'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { LogOut, User, ShoppingBag, Heart, MapPin, ChevronRight } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { logOut } from '@/lib/firebase/auth';

const sidebarNav = [
  { href: '/account', label: 'Overview', icon: User },
  { href: '/account/orders', label: 'Order History', icon: ShoppingBag },
  { href: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { href: '/account/addresses', label: 'Saved Addresses', icon: MapPin },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    // Basic protection - if not loading, not logging out, and no user, go to login
    if (!loading && !user && !loggingOut) {
      router.replace('/login?redirect=' + encodeURIComponent(pathname));
    }
  }, [user, loading, loggingOut, router, pathname]);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logOut();
      router.replace('/login');
    } catch (err) {
      console.error('Logout error', err);
      setLoggingOut(false);
    }
  };

  if (loading || (!user && !loggingOut)) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center" style={{ backgroundColor: 'var(--gc-background)' }}>
        <div className="w-6 h-6 border-2 border-[var(--gc-border)] border-t-[var(--gc-gold)] rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] py-16 lg:py-24" style={{ backgroundColor: 'var(--gc-background)' }}>
      <div className="gc-container max-w-[1200px]">
        
        {/* Mobile breadcrumb navigation & logout */}
        <div className="lg:hidden mb-8 space-y-3">
          <select 
            value={pathname} 
            onChange={(e) => {
              if (e.target.value === '__logout') {
                handleLogout();
              } else {
                router.push(e.target.value);
              }
            }}
            className="gc-input"
          >
            {sidebarNav.map((item) => (
              <option key={item.href} value={item.href}>{item.label}</option>
            ))}
            <option value="__logout">Sign Out</option>
          </select>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center justify-center gap-2 p-2.5 text-xs font-[500] uppercase tracking-[0.08em] text-red-600 bg-red-50 hover:bg-red-100 rounded-sm transition-colors border border-red-200 disabled:opacity-50"
          >
            <LogOut size={14} strokeWidth={1.5} />
            {loggingOut ? 'Signing Out...' : 'Sign Out'}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 xl:gap-16">
          {/* Sidebar */}
          <aside className="hidden lg:block w-[240px] shrink-0">
            <h1 className="text-2xl font-light text-[var(--gc-text)] mb-8" style={{ fontFamily: 'var(--font-display)' }}>
              My Account
            </h1>
            <nav className="space-y-1">
              {sidebarNav.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between p-3 rounded-sm transition-all text-sm font-[450] ${
                      isActive 
                        ? 'bg-[var(--gc-surface-muted)] text-[var(--gc-text)]' 
                        : 'text-[var(--gc-text-muted)] hover:text-[var(--gc-text)] hover:bg-[var(--gc-surface-muted)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={16} strokeWidth={1.5} className={isActive ? 'text-[var(--gc-gold)]' : ''} />
                      {item.label}
                    </div>
                    {isActive && <ChevronRight size={14} className="text-[var(--gc-gold)]" />}
                  </Link>
                );
              })}
              
              <button 
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full flex items-center gap-3 p-3 mt-4 text-sm font-[450] text-red-600 hover:bg-red-50 rounded-sm transition-all text-left disabled:opacity-50"
              >
                <LogOut size={16} strokeWidth={1.5} />
                {loggingOut ? 'Signing Out...' : 'Sign Out'}
              </button>
            </nav>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
