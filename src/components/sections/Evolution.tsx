import { GitCommitHorizontal } from 'lucide-react';
import { Panel } from '@/components/ui/Panel';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EVOLUTION } from '@/data/portfolio';
import { accentBorder, accentText } from '@/theme/accent';
import { cn } from '@/utils/cn';

/** Career as a changelog of architectural upgrades. */
export default function Evolution() {
  return (
    <section
      id="evolution"
      aria-labelledby="evolution-title"
      className="border-t border-hairline py-14"
    >
      <Reveal>
        <SectionHeading
          icon={GitCommitHorizontal}
          title="SYSTEM EVOLUTION"
          note="changelog of an engineer"
        />
        <p className="mb-9 max-w-xl text-sm text-text-secondary">
          Career as a series of architectural upgrades — each release rebuilding the layer beneath
          it.
        </p>

        <ol className="relative flex flex-col gap-5 pl-8">
          <span
            className="absolute bottom-2 left-[6px] top-2 w-0.5 bg-panel-border"
            aria-hidden="true"
          />
          {EVOLUTION.map((entry) => (
            <li key={entry.version} className="relative">
              <span
                className={cn(
                  'absolute -left-[30px] top-1.5 h-3.5 w-3.5 rounded-full border-2 bg-background',
                  accentBorder[entry.accent],
                  entry.head &&
                    'shadow-[0_0_0_3px_#0b0e14,0_0_9px_rgba(86,201,138,0.6)] animate-pulse-node motion-reduce:animate-none'
                )}
                aria-hidden="true"
              />
              <Panel className="bg-panel-raised px-4 py-4">
                <div className="mb-2 flex flex-wrap items-center gap-3">
                  <span className={cn('font-mono text-xs font-semibold', accentText[entry.accent])}>
                    {entry.version}
                  </span>
                  <span className="text-[15px] font-medium text-text-primary">{entry.title}</span>
                  <span
                    className={cn(
                      'rounded border px-1.5 py-0.5 font-mono text-[10.5px]',
                      entry.head ? accentBorder.green : 'border-panel-border',
                      entry.head ? accentText.green : 'text-panel-border'
                    )}
                  >
                    {entry.head ? '[HEAD → main]' : entry.org}
                  </span>
                </div>
                <p className="text-[13.5px] leading-relaxed text-text-secondary">{entry.body}</p>
              </Panel>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
