'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { resetPassword } from '@/lib/firebase/auth';

interface ForgotPasswordFormInputs {
  email: string;
}

export default function ForgotPasswordPage() {
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormInputs>({
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordFormInputs) => {
    setError('');
    setLoading(true);

    try {
      await resetPassword(data.email);
      setSubmittedEmail(data.email);
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send password reset email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-20 flex items-center justify-center" style={{ backgroundColor: 'var(--gc-background)' }}>
      <div className="w-full max-w-[440px] px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light text-[var(--gc-text)] mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            Reset Password
          </h1>
          <p className="text-sm text-[var(--gc-text-muted)] leading-relaxed">
            Enter the email associated with your Caratspun account and we will send you a link to reset your password.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 border border-red-200 bg-red-50 text-red-600 text-sm flex gap-3 items-start rounded-sm" role="alert">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p className="leading-relaxed">{error}</p>
          </div>
        )}

        {submitted ? (
          <div className="p-6 border border-emerald-200 bg-emerald-50 text-emerald-900 rounded-sm text-center space-y-4">
            <CheckCircle size={32} className="mx-auto text-emerald-600" />
            <h2 className="text-base font-medium">Check your inbox</h2>
            <p className="text-xs text-emerald-700 leading-relaxed">
              If an account exists for <span className="font-semibold">{submittedEmail}</span>, you will receive an email instructions to reset your password shortly.
            </p>
            <div className="pt-2">
              <Link
                href="/login"
                className="btn-secondary w-full py-3 inline-flex items-center justify-center gap-2 text-sm"
              >
                <ArrowLeft size={14} />
                Return to Sign In
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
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

            <button
              type="submit"
              disabled={loading}
              className={`btn-primary w-full py-4 mt-2 flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Sending link...' : 'Send Reset Link'}
            </button>

            <div className="text-center pt-4">
              <Link
                href="/login"
                className="text-xs text-[var(--gc-text-muted)] hover:text-[var(--gc-text)] inline-flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft size={12} />
                Back to Sign In
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
