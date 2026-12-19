import { useEffect, useState } from 'react';

type CountUpProps = {
  value: number;
  durationMs?: number;
};

export function CountUp({ value, durationMs = 450 }: CountUpProps) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);

  const [display, setDisplay] = useState(() => (prefersReduced ? value : 0));

  useEffect(() => {
    if (prefersReduced || value <= 0) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      // Expo-out easing
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, durationMs, prefersReduced]);

  return <span className="tabular">{display}</span>;
}
