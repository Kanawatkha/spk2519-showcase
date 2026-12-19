import { X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { UI_TEXT } from '@/config/site';
import { useAnimatedPresence } from '@/hooks/useAnimatedPresence';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useOverlayBackHandler } from '@/hooks/useOverlayBackHandler';
import { cn } from '@/lib/cn';

type BottomSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  overlayId?: string;
};

const EXIT_MS = 280;
const MAX_RUBBER_BAND_PX = 20;

export function BottomSheet({
  isOpen,
  onClose,
  title,
  children,
  overlayId = 'bottom-sheet',
}: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startY: number; startTime: number; active: boolean }>({
    startY: 0,
    startTime: 0,
    active: false,
  });

  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isSnapBack, setIsSnapBack] = useState(false);

  const { mounted, visible } = useAnimatedPresence(isOpen, EXIT_MS);
  useFocusTrap(sheetRef, isOpen, onClose);
  useOverlayBackHandler(isOpen, onClose, overlayId);

  useEffect(() => {
    if (!mounted) {
      setDragY(0);
      setIsDragging(false);
      setIsSnapBack(false);
    }
  }, [mounted]);

  // Prevent background page scroll while sheet is open
  useEffect(() => {
    if (!mounted) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mounted]);

  const finishDragRef = useRef<(clientY: number) => void>(() => {});
  const updateDragRef = useRef<(clientY: number) => void>(() => {});

  const beginDrag = (clientY: number) => {
    dragRef.current = { startY: clientY, startTime: performance.now(), active: true };
    setIsSnapBack(false);
    setIsDragging(true);
  };

  const updateDrag = (clientY: number) => {
    if (!dragRef.current.active) return;
    const delta = clientY - dragRef.current.startY;
    if (delta >= 0) {
      setDragY(delta);
    } else {
      // Heavy rubber-band resistance upward: caps at 20px so it never floats away, then snaps back
      const resisted = -Math.min(MAX_RUBBER_BAND_PX, Math.sqrt(Math.abs(delta)) * 1.6);
      setDragY(resisted);
    }
  };

  const finishDrag = (clientY: number) => {
    if (!dragRef.current.active) return;
    const delta = clientY - dragRef.current.startY;
    const elapsed = Math.max(1, performance.now() - dragRef.current.startTime);
    const velocity = delta / elapsed; // px per ms

    dragRef.current.active = false;
    setIsDragging(false);

    // Downward dismiss via distance or flick velocity
    if (delta > 72 || (delta > 28 && velocity > 0.45)) {
      setIsSnapBack(false);
      setDragY(0);
      onClose();
      return;
    }

    // Any upward over-drag or short downward pull springs smoothly back to resting position
    if (Math.abs(delta) > 2) {
      setIsSnapBack(true);
    }
    setDragY(0);
  };

  updateDragRef.current = updateDrag;
  finishDragRef.current = finishDrag;

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (event: PointerEvent) => updateDragRef.current(event.clientY);
    const onUp = (event: PointerEvent) => finishDragRef.current(event.clientY);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [isDragging]);

  if (!mounted) return null;

  const handleHeaderPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    beginDrag(event.clientY);
  };

  const handleHeaderPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    updateDrag(event.clientY);
  };

  const handleHeaderPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    }
    finishDrag(event.clientY);
  };

  // Allow dragging down smoothly from the body content when already scrolled to top
  const handleBodyTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const body = bodyRef.current;
    const touch = event.touches[0];
    if (!body || !touch || body.scrollTop > 0) return;
    dragRef.current = { startY: touch.clientY, startTime: performance.now(), active: false };
  };

  const handleBodyTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    const body = bodyRef.current;
    const touch = event.touches[0];
    if (!body || !touch) return;
    const delta = touch.clientY - dragRef.current.startY;
    if (!dragRef.current.active) {
      if (body.scrollTop <= 0 && delta > 8) {
        dragRef.current.active = true;
        setIsDragging(true);
      } else {
        return;
      }
    }
    updateDrag(touch.clientY);
  };

  const handleBodyTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    if (!dragRef.current.active || !touch) return;
    finishDrag(touch.clientY);
  };

  const backdropOpacity = visible ? Math.max(0.08, 1 - Math.max(0, dragY) / 320) : 0;
  const sheetTransform = !visible
    ? 'translateY(100%)'
    : dragY !== 0
      ? `translateY(${dragY}px)`
      : 'translateY(0)';

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-end justify-center',
        !isOpen && 'pointer-events-none',
      )}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      aria-hidden={!isOpen || undefined}
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          opacity: backdropOpacity,
          transition: isDragging ? 'none' : 'opacity 240ms cubic-bezier(0.32, 0.72, 0, 1)',
        }}
        className="fixed inset-0 bg-primary/35 backdrop-blur-[1px] touch-none"
      />
      <div
        ref={sheetRef}
        data-sheet-panel="true"
        onTransitionEnd={() => {
          if (isSnapBack) setIsSnapBack(false);
        }}
        style={{
          transform: sheetTransform,
          transition: isDragging
            ? 'none'
            : isSnapBack && visible
              ? 'transform 320ms var(--ease-spring)'
              : 'transform 280ms cubic-bezier(0.32, 0.72, 0, 1)',
        }}
        className="relative z-10 w-full max-w-lg rounded-t-[16px] bg-canvas border-t border-x border-hairline-strong max-h-[82dvh] flex flex-col pb-[env(safe-area-inset-bottom)] will-change-transform after:content-[''] after:absolute after:inset-x-[-1px] after:top-full after:h-12 after:bg-canvas after:border-x after:border-hairline-strong after:pointer-events-none"
      >
        <div
          data-sheet-handle="true"
          onPointerDown={handleHeaderPointerDown}
          onPointerMove={handleHeaderPointerMove}
          onPointerUp={handleHeaderPointerUp}
          onPointerCancel={handleHeaderPointerUp}
          className="pt-2.5 pb-2 px-4 border-b border-hairline shrink-0 touch-none select-none cursor-grab active:cursor-grabbing"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-hairline-strong"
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

        <div
          ref={bodyRef}
          onTouchStart={handleBodyTouchStart}
          onTouchMove={handleBodyTouchMove}
          onTouchEnd={handleBodyTouchEnd}
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-3"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
