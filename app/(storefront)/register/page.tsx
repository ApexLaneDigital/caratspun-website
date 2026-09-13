'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, AlertCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { signUp } from '@/lib/firebase/auth';

export default function RegisterPage() {
  const router = useRouter();
  const { user } = useAuth();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // If already logged in, redirect
  if (user) {
    router.replace('/account');
    return null;
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const displayName = `${firstName} ${lastName}`.trim();
      await signUp(email, password, displayName);
      router.push('/account');
    } catch (err: any) {
      setError(err.message || 'Failed to create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-20 flex items-center justify-center" style={{ backgroundColor: 'var(--gc-background)' }}>
      <div className="w-full max-w-[440px] px-6">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-light text-[var(--gc-text)] mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            Create an Account
          </h1>
          <p className="text-sm text-[var(--gc-text-muted)]">
            Join GoldenCraft for a seamless shopping experience and exclusive previews.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 border border-red-200 bg-red-50 text-red-600 text-sm flex gap-3 items-start rounded-sm">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="firstName">
                First Name
              </label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--gc-text-muted)]" />
                <input
                  id="firstName"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="gc-input pl-11"
                  placeholder="First name"
                />
              </div>
            </div>
            <div>
              <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="lastName">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="gc-input"
                placeholder="Last name"
              />
            </div>
          </div>
          
          <div>
            <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="email">
              Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--gc-text-muted)]" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="gc-input pl-11"
                placeholder="you@example.com"
              />
            </div>
          </div>
          
          <div>
            <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--gc-text-muted)]" />
              <input
                id="password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="gc-input pl-11"
                placeholder="••••••••"
              />
            </div>
            <p className="mt-2 text-[0.6875rem] text-[var(--gc-text-muted)]">Must be at least 8 characters.</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`btn-primary w-full py-4 mt-4 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Creating account...' : 'Create Account'}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>

        <p className="mt-10 text-center text-sm text-[var(--gc-text-muted)]">
          Already have an account?{' '}
          <Link href="/login" className="text-[var(--gc-text)] hover:text-[var(--gc-gold)] font-[500] underline underline-offset-4 transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
