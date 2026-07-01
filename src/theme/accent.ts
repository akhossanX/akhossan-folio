import type { Accent } from '@/types';
import { palette } from './palette';

/** Map an accent key to its raw hex value (for SVG attributes). */
export const accentHex: Record<Accent, string> = {
  blue: palette.accent.blue,
  teal: palette.accent.teal,
  amber: palette.accent.amber,
  green: palette.accent.green,
  slate: palette.accent.slate,
};

/** Map an accent key to a Tailwind text-color utility. */
export const accentText: Record<Accent, string> = {
  blue: 'text-python-blue',
  teal: 'text-metrics-teal',
  amber: 'text-warning-amber',
  green: 'text-observability-green',
  slate: 'text-slate-node',
};

/** Map an accent key to a Tailwind border-color utility. */
export const accentBorder: Record<Accent, string> = {
  blue: 'border-python-blue',
  teal: 'border-metrics-teal',
  amber: 'border-warning-amber',
  green: 'border-observability-green',
  slate: 'border-slate-node',
};

/** Map an accent key to a Tailwind background-color utility. */
export const accentBg: Record<Accent, string> = {
  blue: 'bg-python-blue',
  teal: 'bg-metrics-teal',
  amber: 'bg-warning-amber',
  green: 'bg-observability-green',
  slate: 'bg-slate-node',
};
