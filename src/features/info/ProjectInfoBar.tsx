import { Camera, ExternalLink, GitCommitHorizontal } from 'lucide-react';
import type { CategoryMeta, RepoCatalogItem } from '@/catalog/types';
import { Badge } from '@/components/ui/Badge';
import { UI_TEXT } from '@/config/site';
import { formatThaiDate } from '@/lib/format';
import { TechStackList } from './TechStackList';

type ProjectInfoBarProps = {
  repo: RepoCatalogItem;
  category?: CategoryMeta;
  isOpen: boolean;
};

export function ProjectInfoBar({ repo, category, isOpen }: ProjectInfoBarProps) {
  return (
    <div id="project-info-accordion" className="accordion-panel shrink-0" data-open={isOpen}>
      <div className="accordion-inner">
        <section
          aria-label={UI_TEXT.infoToggle}
          aria-hidden={!isOpen}
          className="px-4 py-3.5 bg-surface-card border-b border-hairline text-[13px] max-h-[42dvh] overflow-y-auto md:max-h-none"
        >
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                {category && <Badge variant="oat">{category.labelTh}</Badge>}
                <span className="inline-flex items-center gap-1 mono-xs text-ink-muted tabular">
                  <GitCommitHorizontal className="size-3.5" aria-hidden="true" />
                  {repo.commitCount} COMMITS
                </span>
                <span className="mono-xs text-ink-muted tabular">
                  UPDATED {formatThaiDate(repo.lastUpdated)}
                </span>
                <span className="mono-xs text-ink-muted tabular">{repo.files.length} FILES</span>
                {repo.simulatedCamera && (
                  <span className="inline-flex items-center gap-1 text-[12px] text-ink-muted">
                    <Camera className="size-3.5" aria-hidden="true" />
                    {UI_TEXT.cameraNote}
                  </span>
                )}
              </div>

              <p className="m-0 text-[14px] leading-[1.6] text-ink font-medium">{repo.titleTh}</p>
              <p className="m-0 text-[13px] leading-[1.6] text-ink-muted">{repo.summaryTh}</p>

              {repo.demoNotesTh && (
                <p className="m-0 text-[12px] leading-[1.55] text-ink-muted pt-1 border-t border-hairline">
                  <span className="font-mono uppercase text-[11px] text-ink mr-2">DEMO MODE</span>
                  {repo.demoNotesTh}
                </p>
              )}
            </div>

            <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
              <TechStackList items={repo.techStack} />
              <a
                href={repo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isOpen ? undefined : -1}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-ink hover:underline underline-offset-4"
              >
                <span>{UI_TEXT.githubLink}</span>
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
