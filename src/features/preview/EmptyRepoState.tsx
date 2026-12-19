import { ExternalLink } from 'lucide-react';
import type { RepoCatalogItem } from '@/catalog/types';
import { EmptyState } from '@/components/layout/EmptyState';
import { Button } from '@/components/ui/Button';
import { UI_TEXT } from '@/config/site';

type EmptyRepoStateProps = {
  repo: RepoCatalogItem;
};

export function EmptyRepoState({ repo }: EmptyRepoStateProps) {
  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-canvas">
      <EmptyState
        title={UI_TEXT.emptyRepoTitle}
        description={`${repo.id} — ${UI_TEXT.emptyRepoDesc}`}
        action={
          <a
            href={repo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline"
          >
            <Button variant="secondary">
              <span>{UI_TEXT.githubLink}</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </Button>
          </a>
        }
      />
    </div>
  );
}
