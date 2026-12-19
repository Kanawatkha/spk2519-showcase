import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  active?: boolean;
  children: ReactNode;
};

export function IconButton({
  label,
  active = false,
  className,
  type = 'button',
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'size-9 lg:size-7 inline-flex items-center justify-center rounded-[8px] border cursor-pointer transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-spring)] active:scale-[0.96] shrink-0 disabled:opacity-40 disabled:cursor-not-allowed',
        active
          ? 'bg-surface-strong text-ink border-hairline-strong'
          : 'bg-surface-card text-charcoal border-hairline hover:bg-surface-strong hover:border-hairline-strong',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
