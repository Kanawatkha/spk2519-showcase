import { Search, X } from 'lucide-react';
import { cn } from '@/lib/cn';

type SearchInputProps = {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  ariaLabel: string;
  rightSlot?: string;
  onFocusTrigger?: () => void;
  className?: string;
};

export function SearchInput({
  value,
  onChange,
  placeholder,
  ariaLabel,
  rightSlot,
  onFocusTrigger,
  className,
}: SearchInputProps) {
  return (
    <div className={cn('relative w-full', className)}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-ink-muted"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="h-9 lg:h-[30px] w-full rounded-[8px] bg-canvas border border-hairline pl-8 pr-8 lg:pr-14 text-[13px] text-ink placeholder:text-ink-subtle focus:border-hairline-strong"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="ล้างคำค้นหา"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 size-5 inline-flex items-center justify-center rounded-[4px] text-ink-muted hover:text-ink cursor-pointer"
        >
          <X className="size-3" aria-hidden="true" />
        </button>
      ) : (
        rightSlot &&
        onFocusTrigger && (
          <button
            type="button"
            onClick={onFocusTrigger}
            aria-label="เปิดค้นหาด่วน (Ctrl+K)"
            className="hidden lg:inline-flex items-center absolute right-1.5 top-1/2 -translate-y-1/2 px-1.5 h-[20px] rounded-[4px] bg-surface-strong border border-hairline mono-xs text-ink-muted hover:text-ink cursor-pointer"
          >
            {rightSlot}
          </button>
        )
      )}
    </div>
  );
}
