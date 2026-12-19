import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type BadgeProps = {
  variant?: 'solid' | 'oat';
  children: ReactNode;
  className?: string;
};

export function Badge({ variant = 'oat', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center h-[21px] px-2 rounded-[4px] font-mono text-[11px] leading-[16.5px] tracking-[0.2px] uppercase whitespace-nowrap',
        variant === 'solid'
          ? 'bg-primary text-on-primary'
          : 'bg-surface-strong text-charcoal border border-hairline',
        className,
      )}
    >
      {children}
    </span>
  );
}
