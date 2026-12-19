import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type CodeChipProps = {
  children: ReactNode;
  className?: string;
};

export function CodeChip({ children, className }: CodeChipProps) {
  return (
    <code
      className={cn(
        'inline-flex items-center rounded-[4px] bg-surface-strong border border-hairline px-1.5 py-0.5 font-mono text-[12px] leading-tight text-charcoal',
        className,
      )}
    >
      {children}
    </code>
  );
}
