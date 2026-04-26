import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-xl px-2.5 py-0.5 text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2',
        {
          'bg-slate-100 text-slate-900': variant === 'default',
          'bg-indigo-100 text-indigo-800': variant === 'success',
          'bg-amber-100 text-amber-800': variant === 'warning',
          'bg-rose-100 text-rose-800': variant === 'danger',
        },
        className
      )}
      {...props}
    />
  );
}
