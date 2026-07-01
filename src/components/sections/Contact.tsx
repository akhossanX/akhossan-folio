import { Github, Linkedin, Mail, Radio, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ENDPOINTS, PROFILE } from '@/data/portfolio';
import type { EndpointKind } from '@/types';
import { accentBorder, accentText } from '@/theme/accent';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '@/utils/styles';

const ENDPOINT_ICON: Record<EndpointKind, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

/** Contact rendered as available API endpoints. */
export default function Contact() {
  return (
    <section
      id="connect"
      aria-labelledby="connect-title"
      className="border-t border-hairline py-14 pb-28"
    >
      <Reveal>
        <SectionHeading icon={Radio} title="OPEN CHANNEL" note="available endpoints" />
        <p className="mb-7 max-w-lg text-sm text-text-secondary">
          Open to backend &amp; data engineering roles and consulting. Pick an endpoint.
        </p>

        <div className="max-w-xl overflow-hidden rounded-xl border border-panel-border">
          <ul>
            {ENDPOINTS.map((endpoint) => {
              const Icon = ENDPOINT_ICON[endpoint.kind];
              return (
                <li key={endpoint.path}>
                  <a
                    href={endpoint.href}
                    target={endpoint.kind === 'email' ? undefined : '_blank'}
                    rel="noreferrer noopener"
                    className={`flex items-center gap-3.5 border-b border-hairline px-4 py-4 transition-colors hover:bg-[#0f1620] ${FOCUS_RING}`}
                  >
                    <span
                      className={cn(
                        'w-[52px] rounded border px-2 py-0.5 text-center font-mono text-[11px] font-semibold',
                        accentBorder[endpoint.accent],
                        accentText[endpoint.accent]
                      )}
                    >
                      {endpoint.method}
                    </span>
                    <Icon className="h-4 w-4 flex-none text-text-secondary" aria-hidden="true" />
                    <span className="flex-1 truncate font-mono text-[13.5px] text-text-primary">
                      {endpoint.path}
                    </span>
                    <span className="font-mono text-[11px] text-observability-green">200</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="px-4 py-3.5 font-mono text-[11px] text-text-muted">
            // response time &lt; 24h · {PROFILE.region} · {PROFILE.timezone}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
