'use client';

import { Toaster } from 'sonner';

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--gc-surface)',
            border: '1px solid var(--gc-border)',
            color: 'var(--gc-text)',
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            borderRadius: '2px',
          },
          classNames: {
            success: 'border-l-2 border-l-[#B8975A]',
            error: 'border-l-2 border-l-[#0D47A1]',
          },
        }}
        richColors={false}
      />
    </>
  );
}
