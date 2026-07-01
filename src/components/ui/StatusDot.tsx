import type { Accent } from '@/types';
import { accentBg } from '@/theme/accent';
import { cn } from '@/utils/cn';

interface StatusDotProps {
  accent: Accent;
  /** Pulse to indicate a live/healthy signal. */
  pulse?: boolean;
  className?: string;
}

/** Small health indicator dot. */
export function StatusDot({ accent, pulse = false, className }: StatusDotProps) {
  return (
    <span
      className={cn(
        'inline-block h-2 w-2 rounded-full',
        accentBg[accent],
        pulse && 'animate-pulse-node motion-reduce:animate-none',
        className
      )}
      aria-hidden="true"
    />
  );
}
