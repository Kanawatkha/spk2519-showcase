import { X } from 'lucide-react';
import { useRef, useState, type ReactNode } from 'react';
import { UI_TEXT } from '@/config/site';
import { useFocusTrap } from '@/hooks/useFocusTrap';

type BottomSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

export function BottomSheet({ isOpen, onClose, title, children }: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);

  useFocusTrap(sheetRef, isOpen, onClose);

  if (!isOpen) return null;

  const handleTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    if (!touch) return;
    startYRef.current = touch.clientY;
  };

  const handleTouchMove = (event: React.TouchEvent) => {
    const startY = startYRef.current;
    const touch = event.touches[0];
    if (startY === null || !touch) return;
    const delta = touch.clientY - startY;
    if (delta > 0) {
      setDragOffset(delta);
    }
  };

  const handleTouchEnd = () => {
    if (dragOffset > 64) {
      setDragOffset(0);
      startYRef.current = null;
      onClose();
      return;
    }
    setDragOffset(0);
    startYRef.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="fixed inset-0 bg-primary/35 backdrop-blur-[1px] anim-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={sheetRef}
        style={
          dragOffset > 0
            ? { transform: `translateY(${dragOffset}px)`, transition: 'none' }
            : undefined
        }
        className="relative z-10 w-full max-w-lg rounded-t-[16px] bg-canvas border-t border-x border-hairline-strong max-h-[82dvh] flex flex-col anim-sheet-up pb-[env(safe-area-inset-bottom)]"
      >
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="pt-2.5 pb-2 px-4 border-b border-hairline shrink-0"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-hairline-strong"
          />
          <div className="flex items-center justify-between gap-2">
            <h2 className="m-0 text-[15px] font-bold text-ink truncate">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={UI_TEXT.closeMenu}
              className="size-10 inline-flex items-center justify-center rounded-[8px] bg-surface-card border border-hairline text-ink-muted hover:text-ink cursor-pointer shrink-0"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3">{children}</div>
      </div>
    </div>
  );
}
