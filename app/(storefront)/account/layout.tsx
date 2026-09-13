'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { LogOut, User, ShoppingBag, Heart, MapPin, ChevronRight } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
// import { signOut } from 'firebase/auth';
// import { auth } from '@/lib/firebase/client';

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

  useEffect(() => {
    // Basic protection - if not loading and no user, go to login
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  const handleLogout = async () => {
    try {
      // await signOut(auth);
      // Simulate logout
      await new Promise(r => setTimeout(r, 500));
      router.push('/login');
    } catch (err) {
      console.error('Logout error', err);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center" style={{ backgroundColor: 'var(--gc-background)' }}>
        <div className="w-6 h-6 border-2 border-[var(--gc-border)] border-t-[var(--gc-gold)] rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] py-16 lg:py-24" style={{ backgroundColor: 'var(--gc-background)' }}>
      <div className="gc-container max-w-[1200px]">
        
        {/* Mobile breadcrumb navigation */}
        <div className="lg:hidden mb-8">
          <select 
            value={pathname} 
            onChange={(e) => router.push(e.target.value)}
            className="gc-input"
          >
            {sidebarNav.map((item) => (
              <option key={item.href} value={item.href}>{item.label}</option>
            ))}
          </select>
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
                className="w-full flex items-center gap-3 p-3 mt-4 text-sm font-[450] text-red-600 hover:bg-red-50 rounded-sm transition-all text-left"
              >
                <LogOut size={16} strokeWidth={1.5} />
                Sign Out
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
