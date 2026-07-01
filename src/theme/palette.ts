/**
 * Design palette — the single source of truth for color.
 * Imported by tailwind.config.ts (to generate utility tokens) and by SVG
 * diagram components (which need raw hex values for presentation attributes).
 * Do not hardcode these values anywhere else.
 */
export const palette = {
  background: '#0b0e14',
  panel: '#0c1018',
  panelRaised: '#0d121b',
  panelInset: '#0e141d',
  panelBorder: '#1a212c',
  hairline: '#141b24',
  selection: '#1f3a52',
  textPrimary: '#e6edf5',
  textSecondary: '#8a96a6',
  textMuted: '#5c6878',
  gridLine: '#11161f',
  edge: '#283341',
  accent: {
    blue: '#4d8fd6',
    teal: '#2bb8a6',
    amber: '#d99a4e',
    green: '#56c98a',
    slate: '#647183',
  },
} as const;

export type Palette = typeof palette;
