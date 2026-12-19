import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type SegmentedOption<T extends string> = {
  id: T;
  label: string;
  ariaLabel?: string;
  icon?: ReactNode;
};

type SegmentedControlProps<T extends string> = {
  ariaLabel: string;
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (next: T) => void;
  hideLabelsBelowXl?: boolean;
  className?: string;
};

export function SegmentedControl<T extends string>({
  ariaLabel,
  options,
  value,
  onChange,
  hideLabelsBelowXl = false,
  className,
}: SegmentedControlProps<T>) {
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.id === value),
  );

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        'relative inline-grid p-[2px] h-9 lg:h-7 rounded-[8px] bg-surface-card border border-hairline',
        className,
      )}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[2px] bottom-[2px] left-[2px] rounded-[6px] bg-surface-strong border border-hairline transition-transform duration-300 ease-[var(--ease-spring)]"
        style={{
          width: `calc((100% - 4px) / ${options.length})`,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            aria-label={opt.ariaLabel ?? opt.label}
            title={opt.ariaLabel ?? opt.label}
            onClick={() => onChange(opt.id)}
            className={cn(
              'relative z-10 px-2.5 h-full inline-flex items-center justify-center gap-1.5 text-[12px] leading-none whitespace-nowrap cursor-pointer transition-colors duration-150',
              active ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink',
            )}
          >
            {opt.icon}
            <span className={hideLabelsBelowXl ? 'hidden xl:inline' : undefined}>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
