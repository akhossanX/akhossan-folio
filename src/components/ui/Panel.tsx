import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface PanelProps {
  children: ReactNode;
  className?: string;
}

/** Standard card chrome: rounded border + panel background. */
export function Panel({ children, className }: PanelProps) {
  return (
    <div className={cn('rounded-lg border border-panel-border bg-panel', className)}>
      {children}
    </div>
  );
}
