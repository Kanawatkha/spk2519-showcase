import { cn } from '@/lib/cn';

type HairlineRuleProps = {
  className?: string;
};

export function HairlineRule({ className }: HairlineRuleProps) {
  return <hr className={cn('border-0 border-t border-hairline m-0', className)} />;
}
