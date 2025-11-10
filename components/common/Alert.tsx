import type { ReactNode } from 'react';

interface AlertProps {
  children: ReactNode;
  variant?: 'info' | 'success' | 'error' | 'warning';
}

const variantClasses: Record<NonNullable<AlertProps['variant']>, string> = {
  info: 'bg-blue-50 border-blue-200 text-blue-800',
  success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  error: 'bg-red-50 border-red-200 text-red-800',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
};

export const Alert = ({ children, variant = 'info' }: AlertProps) => (
  <div
    className={`w-full rounded-lg border px-4 py-3 text-sm ${variantClasses[variant]}`}
  >
    {children}
  </div>
);


