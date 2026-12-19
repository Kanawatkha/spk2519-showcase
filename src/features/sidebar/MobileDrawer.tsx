import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useAnimatedPresence } from '@/hooks/useAnimatedPresence';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useOverlayBackHandler } from '@/hooks/useOverlayBackHandler';

type MobileDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

const EXIT_MS = 260;

export function MobileDrawer({ isOpen, onClose, children }: MobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    startTime: number;
    lockedHorizontal: boolean;
    tracking: boolean;
  }>({
    startX: 0,
    startY: 0,
    startTime: 0,
    lockedHorizontal: false,
    tracking: false,
  });

  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const { mounted, visible } = useAnimatedPresence(isOpen, EXIT_MS);
  useFocusTrap(drawerRef, isOpen, onClose);
  useOverlayBackHandler(isOpen, onClose, 'mobile-drawer');

  useEffect(() => {
    if (!mounted) {
      setDragX(0);
      setIsDragging(false);
    }
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mounted]);

  if (!mounted) return null;

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    dragRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: performance.now(),
      lockedHorizontal: false,
      tracking: true,
    };
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch || !dragRef.current.tracking) return;
    const dx = touch.clientX - dragRef.current.startX;
    const dy = touch.clientY - dragRef.current.startY;

    if (!dragRef.current.lockedHorizontal) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        // User is scrolling vertically inside sidebar list
        dragRef.current.tracking = false;
        return;
      }
      if (dx < -8 && Math.abs(dx) > Math.abs(dy)) {
        dragRef.current.lockedHorizontal = true;
        setIsDragging(true);
      } else {
        return;
      }
    }

    setDragX(Math.min(0, dx));
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const touch = event.changedTouches[0];
    const wasLocked = dragRef.current.lockedHorizontal;
    const startX = dragRef.current.startX;
    const startTime = dragRef.current.startTime;

    dragRef.current.tracking = false;
    dragRef.current.lockedHorizontal = false;
    setIsDragging(false);

    if (!wasLocked || !touch) {
      setDragX(0);
      return;
    }

    const dx = touch.clientX - startX;
    const elapsed = Math.max(1, performance.now() - startTime);
    const velocity = dx / elapsed;

    if (dx < -64 || (dx < -24 && velocity < -0.45)) {
      setDragX(0);
      onClose();
      return;
    }

    setDragX(0);
  };

  const backdropOpacity = visible ? Math.max(0.08, 1 - Math.abs(dragX) / 290) : 0;
  const drawerTransform = !visible
    ? 'translateX(-100%)'
    : dragX < 0
      ? `translateX(${dragX}px)`
      : 'translateX(0)';

  return (
    <div
      className={isOpen ? 'fixed inset-0 z-50 flex' : 'fixed inset-0 z-50 flex pointer-events-none'}
      role="dialog"
      aria-modal="true"
      aria-label="เมนูโปรเจกต์"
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
      <aside
        ref={drawerRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          transform: drawerTransform,
          transition: isDragging ? 'none' : 'transform 260ms cubic-bezier(0.32, 0.72, 0, 1)',
        }}
        className="relative z-10 w-[290px] max-w-[85vw] h-full bg-surface-card border-r border-hairline touch-pan-y will-change-transform"
      >
        {children}
      </aside>
    </div>
  );
}
