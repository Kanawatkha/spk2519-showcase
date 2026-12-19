import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'small';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'h-9 px-6 rounded-[10px] bg-primary text-on-primary border border-primary text-[15px] font-medium hover:bg-charcoal',
  secondary:
    'h-9 px-6 rounded-[10px] bg-surface-strong text-charcoal border border-hairline text-[15px] font-medium hover:border-hairline-strong',
  small:
    'h-7 px-3.5 rounded-[8px] bg-surface-strong text-charcoal border border-hairline text-[13px] font-medium hover:border-hairline-strong',
};

export function Button({
  variant = 'primary',
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-spring)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
