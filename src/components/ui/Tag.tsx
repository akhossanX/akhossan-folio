import type { Accent } from '@/types';
import { accentBg } from '@/theme/accent';
import { cn } from '@/utils/cn';

interface TagProps {
  label: string;
  /** Optional leading status dot in the given accent. */
  dot?: Accent;
  className?: string;
}

/** Monospace chip used for tech stacks, roles, and flags. */
export function Tag({ label, dot, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-md border border-panel-border bg-panel-inset px-2.5 py-1 font-mono text-xs text-text-primary',
        className
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', accentBg[dot])} aria-hidden="true" />}
      {label}
    </span>
  );
}
