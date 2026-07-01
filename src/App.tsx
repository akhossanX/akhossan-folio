import { lazy, Suspense } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import Overview from '@/components/sections/Overview';

// Below-the-fold sections are code-split to keep the initial bundle lean.
const Evolution = lazy(() => import('@/components/sections/Evolution'));
const Architecture = lazy(() => import('@/components/sections/Architecture'));
const Deployments = lazy(() => import('@/components/sections/Deployments'));
const Writing = lazy(() => import('@/components/sections/Writing'));
const Contact = lazy(() => import('@/components/sections/Contact'));

function SectionFallback() {
  return (
    <div className="py-20 text-center font-mono text-xs text-text-muted" role="status">
      loading module…
    </div>
  );
}

export default function App() {
  return (
    <AppShell>
      <Overview />
      <Suspense fallback={<SectionFallback />}>
        <Evolution />
        <Architecture />
        <Deployments />
        <Writing />
        <Contact />
      </Suspense>
    </AppShell>
  );
}
