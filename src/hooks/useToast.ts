import { useCallback, useRef, useState } from 'react';

export type ToastMessage = {
  id: number;
  text: string;
};

export function useToast(durationMs = 2200) {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (text: string) => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      const nextId = Date.now();
      setToast({ id: nextId, text });
      timerRef.current = window.setTimeout(() => {
        setToast((current) => (current?.id === nextId ? null : current));
      }, durationMs);
    },
    [durationMs],
  );

  const dismissToast = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setToast(null);
  }, []);

  return { toast, showToast, dismissToast };
}
