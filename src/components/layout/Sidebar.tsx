import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { drawerVariants } from '@/animations/variants';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';
import type { NavItem } from '@/types';
import { cn } from '@/utils/cn';
import { scrollToSection } from '@/utils/scroll';
import { FOCUS_RING } from '@/utils/styles';

interface SidebarProps {
  activeId: string;
  drawerOpen: boolean;
  onClose: () => void;
}

interface NavListProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

function Brand() {
  return (
    <div className="mb-6">
      <div className="font-mono text-[15px] font-semibold tracking-[0.02em] text-text-primary">
        {PROFILE.name}
      </div>
      <div className="mt-1 font-mono text-[11px] text-text-muted">{PROFILE.tagline}</div>
    </div>
  );
}

function NavList({ activeId, onNavigate }: NavListProps) {
  return (
    <nav aria-label="Section navigation" className="flex flex-col gap-0.5 lg:flex-row lg:flex-wrap">
      {NAV_ITEMS.map((item: NavItem) => {
        const active = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={active ? 'true' : undefined}
            className={cn(
              'flex items-center gap-2.5 rounded-md px-3 py-2.5 font-mono text-[12.5px] transition-colors',
              active ? 'bg-[#121a24]' : 'hover:bg-[#141b24]',
              FOCUS_RING
            )}
          >
            <span
              className={cn(
                'h-1.5 w-1.5 flex-none rounded-full',
                active ? 'bg-python-blue' : 'bg-panel-border'
              )}
              aria-hidden="true"
            />
            <span className={cn('flex-1 text-left', active ? 'text-text-primary' : 'text-text-secondary')}>
              {item.label}
            </span>
            <span className="text-[10.5px] text-panel-border">{item.path}</span>
          </button>
        );
      })}
    </nav>
  );
}

function SidebarFooter() {
  return (
    <div className="mt-auto hidden border-t border-hairline pt-5 font-mono text-[10.5px] leading-loose text-text-muted lg:block">
      <div>
        region&nbsp;&nbsp;<span className="text-text-secondary">{PROFILE.region}</span>
      </div>
      <div>
        tz&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-text-secondary">{PROFILE.timezone}</span>
      </div>
      <div>
        status&nbsp;&nbsp;<span className="text-observability-green">accepting work</span>
      </div>
    </div>
  );
}

/** Persistent left sidebar on desktop; animated drawer on mobile. */
export function Sidebar({ activeId, drawerOpen, onClose }: SidebarProps) {
  const reduceMotion = useReducedMotion();

  const handleNavigate = (id: string) => {
    scrollToSection(id);
    onClose();
  };

  return (
    <>
      {/* Desktop */}
      <aside className="sticky top-[46px] hidden h-[calc(100vh-46px)] w-[230px] flex-none flex-col border-r border-panel-border px-4 py-6 lg:flex">
        <Brand />
        <NavList activeId={activeId} onNavigate={handleNavigate} />
        <SidebarFooter />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
              onClick={onClose}
              aria-hidden="true"
            />
            <motion.aside
              className="absolute left-0 top-0 flex h-full w-[270px] flex-col border-r border-panel-border bg-background px-4 py-5"
              role="dialog"
              aria-label="Navigation"
              variants={reduceMotion ? undefined : drawerVariants}
              initial={reduceMotion ? false : 'hidden'}
              animate="visible"
              exit={reduceMotion ? undefined : 'exit'}
            >
              <div className="mb-4 flex items-center justify-between">
                <Brand />
                <button
                  type="button"
                  onClick={onClose}
                  className={`rounded-md p-1.5 text-text-secondary transition-colors hover:text-text-primary ${FOCUS_RING}`}
                  aria-label="Close navigation menu"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <NavList activeId={activeId} onNavigate={handleNavigate} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
