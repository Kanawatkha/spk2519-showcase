import { useEffect, useState } from 'react';

export type AnimatedPresence = {
  mounted: boolean;
  visible: boolean;
};

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export function useAnimatedPresence(isOpen: boolean, exitDurationMs = 260): AnimatedPresence {
  const [mounted, setMounted] = useState(isOpen);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      let raf1 = 0;
      let raf2 = 0;
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setVisible(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }

    setVisible(false);
    const delay = prefersReducedMotion() ? 0 : exitDurationMs;
    const timer = window.setTimeout(() => {
      setMounted(false);
    }, delay);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isOpen, exitDurationMs]);

  return { mounted, visible };
}
