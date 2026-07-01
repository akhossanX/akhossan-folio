import type { Config } from 'tailwindcss';
import { palette } from './src/theme/palette';

/**
 * Single source of truth for the design system lives in src/theme/palette.ts
 * and is mapped to Tailwind tokens here. Components reference tokens only —
 * no raw hex values are hardcoded across the component tree.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: palette.background,
        panel: {
          DEFAULT: palette.panel,
          raised: palette.panelRaised,
          inset: palette.panelInset,
        },
        'panel-border': palette.panelBorder,
        hairline: palette.hairline,
        selection: palette.selection,
        'text-primary': palette.textPrimary,
        'text-secondary': palette.textSecondary,
        'text-muted': palette.textMuted,
        'python-blue': palette.accent.blue,
        'metrics-teal': palette.accent.teal,
        'warning-amber': palette.accent.amber,
        'observability-green': palette.accent.green,
        'slate-node': palette.accent.slate,
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display': ['clamp(1.75rem, 1.2rem + 2.4vw, 2.5rem)', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        shell: '1800px',
      },
      keyframes: {
        'pulse-node': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        'dash-flow': {
          to: { strokeDashoffset: '-14' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'pulse-node': 'pulse-node 2.6s ease-in-out infinite',
        'dash-flow': 'dash-flow 1s linear infinite',
        'fade-in': 'fade-in 0.4s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
