import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'max-w-lg w-full rounded-[16px] bg-surface-card border border-hairline p-8 text-center anim-stagger',
        className,
      )}
    >
      <h2 className="text-[21px] font-bold leading-[1.35] text-ink m-0">{title}</h2>
      <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted m-0">{description}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}
