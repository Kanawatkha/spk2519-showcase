import type { ToastMessage } from '@/hooks/useToast';

type ToastHostProps = {
  toast: ToastMessage | null;
  onDismiss: () => void;
};

export function ToastHost({ toast, onDismiss }: ToastHostProps) {
  if (!toast) return null;

  return (
    <div role="status" aria-live="polite" className="fixed bottom-4 right-4 z-50 anim-toast-in">
      <button
        type="button"
        onClick={onDismiss}
        className="px-4 py-2 rounded-[10px] bg-primary text-on-primary text-[13px] font-medium border border-hairline-dark cursor-pointer"
      >
        {toast.text}
      </button>
    </div>
  );
}
