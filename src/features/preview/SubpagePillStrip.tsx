import { useEffect, useRef } from 'react';
import type { EntryPoint } from '@/catalog/types';
import { UI_TEXT } from '@/config/site';
import { cn } from '@/lib/cn';

type SubpagePillStripProps = {
  entries: EntryPoint[];
  activePath: string;
  onChange: (nextPath: string) => void;
};

export function SubpagePillStrip({ entries, activePath, onChange }: SubpagePillStripProps) {
  const pillRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  useEffect(() => {
    const activeBtn = pillRefs.current.get(activePath);
    activeBtn?.scrollIntoView?.({ inline: 'center', behavior: 'smooth', block: 'nearest' });
  }, [activePath]);

  if (entries.length <= 1) return null;

  return (
    <div
      role="tablist"
      aria-label={UI_TEXT.subpageLabel}
      className="md:hidden h-[42px] px-3 bg-surface-card border-b border-hairline flex items-center gap-1.5 overflow-x-auto overscroll-x-contain shrink-0"
    >
      {entries.map((entry) => {
        const active = entry.path === activePath;
        return (
          <button
            key={entry.path}
            ref={(el) => {
              if (el) pillRefs.current.set(entry.path, el);
              else pillRefs.current.delete(entry.path);
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(entry.path)}
            className={cn(
              'h-7 px-3 rounded-full text-[12px] whitespace-nowrap cursor-pointer transition-colors shrink-0 border',
              active
                ? 'bg-primary text-on-primary border-primary font-medium'
                : 'bg-canvas text-ink-muted border-hairline hover:text-ink',
            )}
          >
            {entry.labelTh}
          </button>
        );
      })}
    </div>
  );
}
