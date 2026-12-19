import { useState, type CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import type { RepoCatalogItem } from '@/catalog/types';
import { UI_TEXT } from '@/config/site';
import { cn } from '@/lib/cn';
import { buildRepoRoute } from '@/lib/urls';

type EditorialIllustrationProps = {
  repos: RepoCatalogItem[];
};

export function EditorialIllustration({ repos }: EditorialIllustrationProps) {
  const navigate = useNavigate();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeRepo = repos.find((r) => r.id === hoveredId) ?? null;

  return (
    <div className="w-full md:max-w-[280px] lg:max-w-[272px] select-none">
      <div className="relative py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-hairline anim-hairline"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-hairline anim-hairline"
        />

        <div
          role="group"
          aria-label="แผนผังคลังโปรเจกต์ทั้ง 12 ชิ้น"
          className="grid grid-cols-4 gap-2 py-2"
        >
          {repos.map((repo, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            const isAnchor = repo.id === 'knp' || idx === 0;
            const isFocused = hoveredId === repo.id;

            return (
              <button
                key={repo.id}
                type="button"
                aria-label={`${indexLabel} ${repo.titleTh} (${repo.id})`}
                onClick={() => navigate(buildRepoRoute(repo.id))}
                onMouseEnter={() => setHoveredId(repo.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === repo.id ? null : prev))}
                onFocus={() => setHoveredId(repo.id)}
                onBlur={() => setHoveredId((prev) => (prev === repo.id ? null : prev))}
                style={{ '--stagger': idx } as CSSProperties}
                className={cn(
                  'relative h-11 md:h-10 lg:h-11 rounded-[4px] border flex items-end justify-between px-2 sm:px-1.5 pb-1 cursor-pointer anim-stagger transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-spring)] hover:-translate-y-0.5 focus-visible:-translate-y-0.5 active:scale-[0.96]',
                  repo.isEmpty
                    ? 'border-dashed border-hairline-strong bg-transparent text-ink-subtle hover:border-ink'
                    : isAnchor
                      ? 'bg-primary border-primary text-on-primary'
                      : repo.simulatedCamera
                        ? 'bg-surface-card border-hairline-strong text-charcoal hover:border-primary hover:bg-surface-strong'
                        : 'bg-canvas border-ink text-ink hover:bg-surface-strong',
                  isFocused && !isAnchor && 'border-primary',
                )}
              >
                <span className="mono-xs text-[10px] leading-none tabular opacity-80">
                  {indexLabel}
                </span>
                {repo.demoPatched && !repo.isEmpty && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-1.5 rounded-full',
                      isAnchor ? 'bg-on-primary' : 'bg-primary',
                    )}
                  />
                )}
                {repo.isEmpty && (
                  <span aria-hidden="true" className="size-1 rounded-full bg-hairline-strong" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-2 min-h-[34px] flex flex-col justify-center">
        {activeRepo ? (
          <>
            <span className="mono-xs text-ink truncate">{activeRepo.id}</span>
            <span className="text-[12px] text-ink-muted truncate">{activeRepo.titleTh}</span>
          </>
        ) : (
          <>
            <span className="mono-xs text-ink-subtle">
              ARCHIVE MATRIX · {repos.length} PROJECTS
            </span>
            <span className="text-[12px] text-ink-subtle">{UI_TEXT.matrixCaptionDefault}</span>
          </>
        )}
      </div>
    </div>
  );
}
