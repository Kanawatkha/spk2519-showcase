import { cn } from '@/lib/cn';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn('size-6 shrink-0', className)}
    >
      <rect
        x="1.5"
        y="1.5"
        width="25"
        height="25"
        rx="5"
        className="stroke-ink"
        strokeWidth="1.5"
      />
      <rect
        x="6"
        y="6"
        width="6.5"
        height="6.5"
        rx="1.2"
        className="stroke-ink"
        strokeWidth="1.5"
      />
      <rect x="15.5" y="6" width="6.5" height="6.5" rx="1.2" className="fill-ink" />
      <rect
        x="6"
        y="15.5"
        width="6.5"
        height="6.5"
        rx="1.2"
        className="stroke-ink"
        strokeWidth="1.5"
      />
      <rect
        x="15.5"
        y="15.5"
        width="6.5"
        height="6.5"
        rx="1.2"
        className="stroke-ink"
        strokeWidth="1.5"
      />
    </svg>
  );
}
