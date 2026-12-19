import { useEffect, useState, type RefObject } from 'react';

type ScrollProgressBarProps = {
  scrollContainerRef: RefObject<HTMLElement | null>;
};

export function ScrollProgressBar({ scrollContainerRef }: ScrollProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const update = () => {
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
    };

    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [scrollContainerRef]);

  return (
    <div
      aria-hidden="true"
      className="sticky top-0 z-20 h-[1px] w-full pointer-events-none bg-transparent"
    >
      <div
        className="h-full w-full bg-primary origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
