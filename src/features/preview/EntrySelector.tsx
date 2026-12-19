import type { EntryPoint } from '@/catalog/types';

type EntrySelectorProps = {
  entries: EntryPoint[];
  activePath: string;
  onChange: (nextPath: string) => void;
};

export function EntrySelector({ entries, activePath, onChange }: EntrySelectorProps) {
  if (entries.length <= 1) return null;

  return (
    <label className="inline-flex items-center text-[13px]">
      <span className="sr-only">เลือกหน้าเว็บย่อย</span>
      <select
        aria-label="เลือกหน้าเว็บย่อย"
        value={activePath}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 lg:h-7 max-w-[140px] sm:max-w-[200px] truncate rounded-[8px] bg-surface-card border border-hairline px-2.5 text-[12px] text-ink cursor-pointer hover:border-hairline-strong focus:border-hairline-strong"
      >
        {entries.map((entry) => (
          <option key={entry.path} value={entry.path}>
            {entry.labelTh}
          </option>
        ))}
      </select>
    </label>
  );
}
