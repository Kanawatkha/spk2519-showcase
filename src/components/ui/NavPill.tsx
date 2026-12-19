import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type NavPillProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
  children: ReactNode;
};

export function NavPill({
  active = false,
  className,
  type = 'button',
  children,
  ...rest
}: NavPillProps) {
  return (
    <button
      type={type}
      aria-pressed={active}
      className={cn(
        'h-7 px-3.5 rounded-full text-[13px] leading-none inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors border',
        active
          ? 'bg-surface-strong text-charcoal border-hairline-strong font-medium'
          : 'bg-surface-card text-ink-muted border-hairline hover:text-ink hover:border-hairline-strong',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
