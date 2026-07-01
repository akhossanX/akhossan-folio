import { Layers } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SKILL_LAYERS } from '@/data/portfolio';
import { accentBg } from '@/theme/accent';
import { cn } from '@/utils/cn';

/** Skills as a layered system (L0 → L5), no skill bars. */
export default function Architecture() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-title"
      className="border-t border-hairline py-14"
    >
      <Reveal>
        <SectionHeading
          icon={Layers}
          title="STACK ARCHITECTURE"
          note="6 layers, systems → governance"
        />
        <p className="mb-8 max-w-xl text-sm text-text-secondary">
          Capabilities as a layered system. Each layer exposes services to the one above it.
        </p>

        <div className="overflow-hidden rounded-xl border border-panel-border">
          {SKILL_LAYERS.map((layer) => (
            <div
              key={layer.tag}
              className="grid grid-cols-1 items-center gap-3 border-b border-hairline bg-panel-raised px-5 py-4 transition-colors last:border-b-0 hover:bg-[#0f1620] sm:grid-cols-[170px_1fr] sm:gap-5"
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold text-background',
                    accentBg[layer.accent]
                  )}
                >
                  {layer.tag}
                </span>
                <span className="font-mono text-xs tracking-[0.04em] text-text-primary">
                  {layer.name}
                </span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {layer.items.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-panel-border bg-panel-raised px-2.5 py-1.5 font-mono text-xs text-text-primary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
