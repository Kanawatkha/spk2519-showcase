import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/layout/EmptyState';
import { Button } from '@/components/ui/Button';
import { UI_TEXT } from '@/config/site';

export function NotFoundPage() {
  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-canvas">
      <EmptyState
        title={UI_TEXT.notFoundTitle}
        description={UI_TEXT.notFoundDesc}
        action={
          <Link to="/overview" className="no-underline">
            <Button variant="primary">{UI_TEXT.backToOverview}</Button>
          </Link>
        }
      />
    </div>
  );
}
