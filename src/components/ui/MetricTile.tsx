import type { ProjectMetric } from '@/types';
import { accentText } from '@/theme/accent';
import { cn } from '@/utils/cn';

/** Single SLO / scale metric tile used in project cards. */
export function MetricTile({ value, label, accent }: ProjectMetric) {
  return (
    <div className="rounded-md border border-panel-border bg-panel-inset px-3 py-2.5">
      <div className={cn('font-mono text-[17px] font-semibold leading-none', accentText[accent])}>
        {value}
      </div>
      <div className="mt-1.5 font-mono text-[9.5px] text-text-muted">{label}</div>
    </div>
  );
}
