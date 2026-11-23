'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useAuth } from '@/components/providers/AuthProvider';
import { signUp, signInWithGoogle } from '@/lib/firebase/auth';

interface RegisterFormInputs {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormInputs>({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
    },
  });

  const getSafeRedirectTarget = (redirectParam: string | null, defaultTarget: string = '/account'): string => {
    if (!redirectParam) return defaultTarget;
    const firstPart = redirectParam.split('?')[0] ?? '';
    const clean = firstPart.replace(/\/+$/, '');
    if (clean === '/login' || clean === '/register' || clean === '/forgot-password') {
      return defaultTarget;
    }
    return redirectParam;
  };

  // Handle authenticated redirection safely inside useEffect
  useEffect(() => {
    if (!authLoading && user) {
      const searchParams = new URLSearchParams(window.location.search);
      const redirectParam = searchParams.get('redirect');
      const target = getSafeRedirectTarget(redirectParam, '/account');
      router.replace(target);
    }
  }, [user, authLoading, router]);

  const onRegister = async (data: RegisterFormInputs) => {
    setError('');
    setLoading(true);

    try {
      const displayName = `${data.firstName} ${data.lastName}`.trim();
      await signUp(data.email, data.password, displayName);
      const searchParams = new URLSearchParams(window.location.search);
      const redirectParam = searchParams.get('redirect');
      const target = getSafeRedirectTarget(redirectParam, '/account');
      router.replace(target);
    } catch (err: any) {
      setError(err.message || 'Failed to create account.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithGoogle();
      const searchParams = new URLSearchParams(window.location.search);
      const redirectParam = searchParams.get('redirect');
      const target = getSafeRedirectTarget(redirectParam, '/account');
      router.replace(target);
    } catch (err: any) {
      setError(err.message || 'Failed to sign up with Google.');
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center" style={{ backgroundColor: 'var(--gc-background)' }}>
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-[#B8975A] rounded-full animate-spin mx-auto"></div>
          <p className="text-sm text-[var(--gc-text-muted)] font-medium">Redirecting to your account...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 flex items-center justify-center" style={{ backgroundColor: 'var(--gc-background)' }}>
      <div className="w-full max-w-[440px] px-6">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-light text-[var(--gc-text)] mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            Create an Account
          </h1>
          <p className="text-sm text-[var(--gc-text-muted)]">
            Join Caratspun for a seamless shopping experience and exclusive previews.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 border border-red-200 bg-red-50 text-red-600 text-sm flex gap-3 items-start rounded-sm" role="alert">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onRegister)} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="firstName">
                First Name
              </label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--gc-text-muted)]" />
                <input
                  id="firstName"
                  type="text"
                  aria-invalid={!!errors.firstName}
                  aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                  {...register('firstName', {
                    required: 'First name is required',
                  })}
                  className={`gc-input pl-11 ${errors.firstName ? 'border-red-500 focus:border-red-500' : ''}`}
                  placeholder="First name"
                />
              </div>
              {errors.firstName && (
                <p id="firstName-error" className="text-red-400 text-xs mt-1" role="alert">
                  {errors.firstName.message}
                </p>
              )}
            </div>
            <div>
              <label className="text-xs tracking-[0.08em] uppercase text-[var(--gc-text-muted)] mb-2 block" htmlFor="lastName">
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                aria-invalid={!!errors.lastName}
                aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                {...register('lastName', {
                  required: 'Last name is required',
                })}
                className={`gc-input ${errors.lastName ? 'border-red-500 focus:border-red-500' : ''}`}
                placeholder="Last name"
              />
              {errors.lastName && (
                <p id="lastName-error" className="text-red-400 text-xs mt-1" role="alert">
                  {errors.lastName.message}
                </p>
              )}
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
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Please enter a valid email address',
                  },
                })}
                className={`gc-input pl-11 ${errors.email ? 'border-red-500 focus:border-red-500' : ''}`}
                placeholder="you@example.com"
              />
            </div>
            {errors.email && (
              <p id="email-error" className="text-red-400 text-xs mt-1" role="alert">
                {errors.email.message}
              </p>
            )}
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
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'password-error' : undefined}
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters',
                  },
                })}
                className={`gc-input pl-11 ${errors.password ? 'border-red-500 focus:border-red-500' : ''}`}
                placeholder="••••••••"
              />
            </div>
            {errors.password ? (
              <p id="password-error" className="text-red-400 text-xs mt-1" role="alert">
                {errors.password.message}
              </p>
            ) : (
              <p className="mt-2 text-[0.6875rem] text-[var(--gc-text-muted)]">Must be at least 8 characters.</p>
            )}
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

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[var(--gc-border)]"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[var(--gc-background)] px-4 text-[var(--gc-text-muted)] tracking-[0.1em]">
              Or continue with
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGoogleRegister}
          disabled={loading}
          className="w-full py-3.5 px-4 border border-[var(--gc-border)] bg-[var(--gc-surface)] hover:bg-[var(--gc-surface-muted)] text-[var(--gc-text)] text-sm font-[500] transition-colors rounded-sm flex items-center justify-center gap-3"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Google
        </button>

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
