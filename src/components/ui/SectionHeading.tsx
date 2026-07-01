import type { LucideIcon } from 'lucide-react';

interface SectionHeadingProps {
  icon: LucideIcon;
  title: string;
  note: string;
}

/** Consistent monospace section header with icon, title, and a // note. */
export function SectionHeading({ icon: Icon, title, note }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
        <span className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-python-blue" aria-hidden="true" />
          <h2 className="font-mono text-[13px] font-semibold tracking-[0.08em] text-text-primary">
            {title}
          </h2>
        </span>
        <span className="font-mono text-[11px] text-text-muted">// {note}</span>
      </div>
    </div>
  );
}
