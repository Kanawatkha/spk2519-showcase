import { useEffect, useState } from 'react';
import { useAnimatedPresence } from '@/hooks/useAnimatedPresence';
import type { ToastMessage } from '@/hooks/useToast';

type ToastHostProps = {
  toast: ToastMessage | null;
  onDismiss: () => void;
};

export function ToastHost({ toast, onDismiss }: ToastHostProps) {
  const [lastText, setLastText] = useState(toast?.text ?? '');
  const { mounted, visible } = useAnimatedPresence(Boolean(toast), 200);

  useEffect(() => {
    if (toast?.text) {
      setLastText(toast.text);
    }
  }, [toast]);

  if (!mounted || !lastText) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        transition:
          'opacity 200ms cubic-bezier(0.32, 0.72, 0, 1), transform 200ms cubic-bezier(0.32, 0.72, 0, 1)',
      }}
      className="fixed left-1/2 -translate-x-1/2 bottom-[76px] md:left-auto md:translate-x-0 md:bottom-4 md:right-4 z-50"
    >
      <button
        type="button"
        onClick={onDismiss}
        className="px-4 py-2 rounded-[10px] bg-primary text-on-primary text-[13px] font-medium border border-hairline-dark cursor-pointer whitespace-nowrap"
      >
        {lastText}
      </button>
    </div>
  );
}
