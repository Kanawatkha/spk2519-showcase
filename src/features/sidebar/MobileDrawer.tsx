import { useRef, useState, type ReactNode } from 'react';
import { useFocusTrap } from '@/hooks/useFocusTrap';

type MobileDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

export function MobileDrawer({ isOpen, onClose, children }: MobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef<number | null>(null);
  const [dragX, setDragX] = useState(0);

  useFocusTrap(drawerRef, isOpen, onClose);

  if (!isOpen) return null;

  const handleTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    if (!touch) return;
    startXRef.current = touch.clientX;
  };

  const handleTouchMove = (event: React.TouchEvent) => {
    const startX = startXRef.current;
    const touch = event.touches[0];
    if (startX === null || !touch) return;
    const delta = touch.clientX - startX;
    if (delta < 0) {
      setDragX(delta);
    }
  };

  const handleTouchEnd = () => {
    if (dragX < -56) {
      setDragX(0);
      startXRef.current = null;
      onClose();
      return;
    }
    setDragX(0);
    startXRef.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="เมนูโปรเจกต์"
    >
      <div
        className="fixed inset-0 bg-primary/35 backdrop-blur-[1px] anim-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        ref={drawerRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={dragX < 0 ? { transform: `translateX(${dragX}px)`, transition: 'none' } : undefined}
        className="relative z-10 w-[290px] max-w-[85vw] h-full bg-surface-card border-r border-hairline anim-drawer-left"
      >
        {children}
      </aside>
    </div>
  );
}
