import { useEffect } from 'react';

type ShortcutHandlers = {
  onOpenCommandPalette: () => void;
  onPrevRepo?: () => void;
  onNextRepo?: () => void;
};

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return target.isContentEditable;
}

export function useKeyboardShortcuts({
  onOpenCommandPalette,
  onPrevRepo,
  onNextRepo,
}: ShortcutHandlers) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenCommandPalette();
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey || isEditableElement(event.target)) {
        return;
      }

      if (event.key === '[' && onPrevRepo) {
        event.preventDefault();
        onPrevRepo();
      } else if (event.key === ']' && onNextRepo) {
        event.preventDefault();
        onNextRepo();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenCommandPalette, onPrevRepo, onNextRepo]);
}
