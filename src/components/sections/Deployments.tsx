import { Boxes } from 'lucide-react';
import { MiniArchitecture } from '@/components/diagrams/MiniArchitecture';
import { MetricTile } from '@/components/ui/MetricTile';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StatusDot } from '@/components/ui/StatusDot';
import { Tag } from '@/components/ui/Tag';
import { PROJECTS } from '@/data/portfolio';
import type { Project } from '@/types';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '@/utils/styles';

const LIVE_STATUSES = new Set(['RUNNING', 'PUBLIC', 'LOCAL']);

function ProjectCard({ project }: { project: Project }) {
  const live = LIVE_STATUSES.has(project.status);
  return (
    <article className="overflow-hidden rounded-xl border border-panel-border bg-panel transition-colors hover:border-[#283a4e]">
      {/* Deployment header */}
      <div className="flex flex-wrap items-center gap-3 border-b border-hairline px-4 py-3.5 font-mono">
        <h3 className="text-sm font-semibold text-text-primary">{project.name}</h3>
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[10.5px]',
            live
              ? 'border-[#22463a] bg-[#0c1813] text-observability-green'
              : 'border-panel-border bg-panel-raised text-text-muted'
          )}
        >
          <StatusDot accent={live ? 'green' : 'slate'} pulse={live} />
          {project.status}
        </span>
        <span className="text-[11px] text-panel-border">{project.version}</span>
        <span className="ml-auto text-[11px] text-panel-border">{project.region}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.05fr_1fr]">
        {/* Left: description + diagram + stack */}
        <div className="border-b border-hairline p-5 md:border-b-0 md:border-r">
          <p className="mb-4 text-[13.5px] leading-relaxed text-text-secondary">
            {project.description}
          </p>
          <div className="rounded-lg border border-hairline bg-grid-sm px-1 py-1.5">
            <MiniArchitecture nodes={project.nodes} accent={project.accent} />
          </div>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Tag label={tech} />
              </li>
            ))}
          </ul>
        </div>

        {/* Right: challenge + metrics + links */}
        <div className="flex flex-col gap-4 p-5">
          <div>
            <h4 className="mb-2 font-mono text-[10.5px] tracking-[0.04em] text-text-muted">
              ENGINEERING CHALLENGE
            </h4>
            <p className="text-[13px] leading-relaxed text-text-secondary">{project.challenge}</p>
          </div>
          <div>
            <h4 className="mb-2.5 font-mono text-[10.5px] tracking-[0.04em] text-text-muted">
              SCALE / SLO
            </h4>
            <div className="grid grid-cols-3 gap-2.5">
              {project.metrics.map((metric) => (
                <MetricTile key={metric.label} {...metric} />
              ))}
            </div>
          </div>
          <div className="mt-auto flex flex-wrap gap-2 pt-1">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className={`rounded-md border border-panel-border px-2.5 py-1.5 font-mono text-[11px] text-text-secondary transition-colors hover:border-python-blue hover:text-text-primary ${FOCUS_RING}`}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

/** Projects as deployed production systems. */
export default function Deployments() {
  return (
    <section
      id="deployments"
      aria-labelledby="deployments-title"
      className="border-t border-hairline py-14"
    >
      <Reveal>
        <SectionHeading
          icon={Boxes}
          title="ACTIVE DEPLOYMENTS"
          note="selected projects, shown as systems"
        />
        <p className="mb-8 max-w-xl text-sm text-text-secondary">
          Selected projects — production, personal, and 42-school systems — each shown with its
          services, data flow, and the core engineering challenge it solved.
        </p>
      </Reveal>

      <div className="flex flex-col gap-5">
        {PROJECTS.map((project) => (
          <Reveal key={project.name}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
