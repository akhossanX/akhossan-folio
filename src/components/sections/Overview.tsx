import { ArrowRight } from 'lucide-react';
import { TopologyMap } from '@/components/diagrams/TopologyMap';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';
import { PROFILE, ROLES } from '@/data/portfolio';
import { scrollToSection } from '@/utils/scroll';
import { FOCUS_RING } from '@/utils/styles';

const LEGEND = [
  { label: 'request', accent: 'text-python-blue' },
  { label: 'data', accent: 'text-metrics-teal' },
  { label: 'event', accent: 'text-warning-amber' },
  { label: 'metrics', accent: 'text-observability-green' },
] as const;

/** Hero / system overview with the live topology panel. */
export default function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="py-16 lg:py-[4.5rem]">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-12">
        {/* Intro */}
        <Reveal>
          <p className="mb-5 font-mono text-[11.5px] tracking-[0.1em] text-python-blue">
            // SYSTEM OVERVIEW
          </p>
          <h1
            id="overview-title"
            className="mb-5 text-display font-medium text-text-primary [text-wrap:balance]"
          >
            I design reliable <span className="text-python-blue">systems</span>,{' '}
            <span className="text-metrics-teal">data platforms</span>, and backend{' '}
            <span className="text-warning-amber">architectures</span>.
          </h1>
          <p className="mb-6 max-w-md text-[15px] leading-relaxed text-text-secondary">
            Backend &amp; data engineer building distributed services, ingestion pipelines, and the
            observability around them — from the kernel up.
          </p>

          <ul className="mb-7 flex flex-wrap gap-2">
            {ROLES.map((role) => (
              <li key={role.label}>
                <Tag label={role.label} dot={role.accent} />
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('deployments')}
              className={`inline-flex items-center gap-2 rounded-md border border-python-blue bg-python-blue px-4 py-2.5 font-mono text-[13px] font-semibold text-background transition-colors hover:bg-[#5d9ce0] ${FOCUS_RING}`}
            >
              view deployments
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('connect')}
              className={`rounded-md border border-panel-border px-4 py-2.5 font-mono text-[13px] text-text-secondary transition-colors hover:border-[#3a92c4] hover:text-text-primary ${FOCUS_RING}`}
            >
              open channel
            </button>
          </div>
        </Reveal>

        {/* Topology panel */}
        <Reveal>
          <div className="overflow-hidden rounded-xl border border-panel-border bg-panel shadow-[0_18px_50px_-28px_rgba(0,0,0,0.9)]">
            <div className="flex items-center gap-2.5 border-b border-hairline px-3.5 py-2.5 font-mono text-[11px] text-text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-python-blue" aria-hidden="true" />
              service_topology.live
              <span className="ml-auto text-observability-green">10 nodes · healthy</span>
            </div>
            <div className="bg-grid" aria-hidden={false}>
              <TopologyMap />
            </div>
            <div className="flex flex-wrap gap-5 border-t border-hairline px-4 py-2.5 font-mono text-[10px] text-text-muted">
              {LEGEND.map((item) => (
                <span key={item.label}>
                  <span className={item.accent}>●</span> {item.label}
                </span>
              ))}
            </div>
          </div>
          <p className="sr-only">
            {PROFILE.name}, backend and data engineer based in {PROFILE.region}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
