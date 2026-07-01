import { useState, type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { SECTION_IDS } from '@/data/portfolio';
import { useActiveSection } from '@/hooks/useActiveSection';
import { FOCUS_RING } from '@/utils/styles';

interface AppShellProps {
  children: ReactNode;
}

/** App frame: skip link, top bar, sidebar, and the scrolling main column. */
export function AppShell({ children }: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  return (
    <div className="min-h-screen bg-background bg-blueprint">
      <a
        href="#overview"
        className={`sr-only left-4 top-2 z-[70] rounded-md border border-panel-border bg-panel px-3 py-2 font-mono text-xs text-text-primary focus:not-sr-only focus:absolute ${FOCUS_RING}`}
      >
        Skip to content
      </a>

      <TopBar onMenuToggle={() => setDrawerOpen(true)} />

      <div className="mx-auto flex w-full max-w-shell items-start">
        <Sidebar activeId={activeId} drawerOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
        <main id="overview-main" className="min-w-0 flex-1 px-6 sm:px-9 lg:px-12">
          {children}
        </main>
      </div>
    </div>
  );
}
