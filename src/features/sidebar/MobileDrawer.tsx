import { useRef, type ReactNode } from 'react';
import { useFocusTrap } from '@/hooks/useFocusTrap';

type MobileDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

export function MobileDrawer({ isOpen, onClose, children }: MobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  useFocusTrap(drawerRef, isOpen, onClose);

  if (!isOpen) return null;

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
        className="relative z-10 w-[280px] max-w-[85vw] h-full bg-surface-card border-r border-hairline anim-drawer-left"
      >
        {children}
      </aside>
    </div>
  );
}
