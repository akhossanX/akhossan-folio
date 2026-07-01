import { Activity, Menu } from 'lucide-react';
import { Sparkline } from '@/components/diagrams/Sparkline';
import { useLiveMetrics } from '@/hooks/useLiveMetrics';
import { useSessionTimer } from '@/hooks/useSessionTimer';
import { FOCUS_RING } from '@/utils/styles';

interface TopBarProps {
  onMenuToggle: () => void;
}

/** Sticky status bar: system health, live metrics, sparkline, session timer. */
export function TopBar({ onMenuToggle }: TopBarProps) {
  const metrics = useLiveMetrics();
  const session = useSessionTimer();

  return (
    <header className="sticky top-0 z-50 flex h-[46px] items-center gap-4 border-b border-panel-border bg-background/90 px-4 font-mono text-[11.5px] backdrop-blur">
      <button
        type="button"
        onClick={onMenuToggle}
        className={`-ml-1 rounded-md p-1.5 text-text-secondary transition-colors hover:text-text-primary lg:hidden ${FOCUS_RING}`}
        aria-label="Open navigation menu"
      >
        <Menu className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="flex items-center gap-2 font-semibold text-text-primary">
        <Activity className="h-3.5 w-3.5 text-observability-green" aria-hidden="true" />
        <span className="hidden sm:inline">SYSTEM&nbsp;</span>
        <span className="text-observability-green">OPERATIONAL</span>
      </div>

      <div className="ml-2 hidden items-center gap-5 text-text-muted md:flex">
        <span>
          req/s <span className="text-python-blue">{metrics.rps}</span>
        </span>
        <span>
          p99 <span className="text-warning-amber">{metrics.p99}ms</span>
        </span>
        <span>
          err <span className="text-observability-green">{metrics.err}%</span>
        </span>
        <span className="hidden lg:inline">
          uptime <span className="text-text-primary">99.98%</span>
        </span>
        <Sparkline points={metrics.spark} />
      </div>

      <div className="ml-auto flex items-center gap-4 text-text-muted">
        <span className="hidden sm:inline">
          session <span className="text-text-secondary">{session}</span>
        </span>
        <span className="text-panel-border">build a3f9b12</span>
      </div>
    </header>
  );
}
