# Abdelilah Khossan — Systems Portfolio

A system-observability portfolio for a backend & data engineer. The interface is
modeled on a network operations center: a live service topology, streaming
metrics, a layered stack architecture, and projects presented as deployed
production systems.

Built as a production-ready single-page application — `npm install`,
`npm run build`, deploy to Netlify with no modifications.

---

## Tech Stack

- **React 19** + **TypeScript** (strict, no `any`)
- **Vite 6** build tooling
- **Tailwind CSS 3** with a token-driven design system
- **Framer Motion** for calm, reduced-motion-aware animation
- **Lucide React** icons
- **clsx** for conditional classes
- **ESLint** (flat config) + **Prettier**

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Type-check + production build → dist/
npm run build

# 4. Preview the production build locally
npm run preview
```

Other commands:

```bash
npm run lint      # ESLint
npm run format    # Prettier (writes src/**)
```

Requires **Node 18+** (Netlify is pinned to Node 20 via `netlify.toml`).

---

## Deploying to Netlify

The repo is Netlify-ready out of the box.

**Option A — Git integration (recommended)**

1. Push this project to a Git repository.
2. In Netlify: **Add new site → Import an existing project**.
3. Netlify reads `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy. SPA routing falls back to `index.html` (configured in both
   `netlify.toml` and `public/_redirects`).

**Option B — Netlify CLI**

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Environment variables

No environment variables are required to run or build the site. If you add any,
prefix browser-exposed variables with `VITE_` (e.g. `VITE_ANALYTICS_ID`) and set
them in **Netlify → Site settings → Environment variables**. Access them in code
via `import.meta.env.VITE_ANALYTICS_ID`.

---

## Project Structure

```
systems-portfolio/
├── index.html                 # App entry, font preloads, meta
├── netlify.toml               # Build config + SPA redirect + cache headers
├── vite.config.ts             # Vite + React + "@/" path alias + chunking
├── tailwind.config.ts         # Design tokens mapped from src/theme/palette.ts
├── tsconfig.*.json            # Strict TypeScript (project references)
├── eslint.config.js           # Flat ESLint config
├── public/
│   ├── _redirects             # SPA fallback
│   └── favicon.svg            # Topology-glyph favicon
└── src/
    ├── main.tsx               # React root
    ├── App.tsx                # Shell + lazy-loaded sections
    ├── index.css              # Tailwind layers, scrollbar, reduced-motion
    ├── theme/
    │   ├── palette.ts         # Single source of truth for color
    │   └── accent.ts          # Accent → Tailwind / hex maps
    ├── types/index.ts         # All shared TypeScript interfaces
    ├── data/portfolio.ts      # All content (nav, topology, projects, …)
    ├── hooks/
    │   ├── useActiveSection.ts  # Scroll-spy via IntersectionObserver
    │   ├── useLiveMetrics.ts    # Simulated streaming metrics + sparkline
    │   └── useSessionTimer.ts   # hh:mm:ss session clock
    ├── animations/variants.ts # Framer Motion variants
    ├── utils/                 # cn, scroll, focus-ring constants
    └── components/
        ├── layout/            # AppShell, TopBar, Sidebar
        ├── diagrams/          # TopologyMap, MiniArchitecture, Sparkline (SVG)
        ├── ui/                # Panel, Tag, MetricTile, StatusDot, SectionHeading, Reveal
        └── sections/          # Overview, Evolution, Architecture, Deployments, Writing, Contact
```

---

## Architecture Notes

**Design system.** Color lives in exactly one place — `src/theme/palette.ts`.
`tailwind.config.ts` imports it to generate semantic tokens (`background`,
`panel`, `python-blue`, `observability-green`, …), and SVG components read the
same palette for presentation attributes. Components reference tokens, not raw
hex.

**Sections are independent, typed components.** Each receives data from
`src/data/portfolio.ts` through strongly-typed interfaces — no hardcoded,
repeated JSX. Editing content means editing data, not markup.

**SVG diagrams, never images.** The hero topology and per-project architecture
chains are pure, responsive SVG (`viewBox`-scaled). Edges pulse, packets travel
along data paths, health dots breathe.

**Performance.** Below-the-fold sections are `React.lazy` code-split; `react`,
`react-dom`, and `framer-motion` are split into separate chunks; diagrams are
memoized. Fonts are preconnected and `display=swap`.

**Accessibility.** Semantic landmarks (`header`/`nav`/`main`/`section`/`article`),
a single `<h1>` with an ordered heading hierarchy, a skip-to-content link, ARIA
labels on diagrams and icon buttons, visible focus-visible rings, full keyboard
navigation, and `aria-current` on the active nav item.

**Reduced motion.** Honored three ways: Framer Motion's `useReducedMotion`
(reveals, drawer), conditional rendering of SVG packets, and a global CSS
safety net in `index.css`.

**Responsive.** Fluid from 320px to ultra-wide. The sidebar is a fixed rail on
`lg+` and an animated drawer below it; the content column is capped at
`max-w-shell` (1800px) and centered on very wide screens. No horizontal scroll.

---

## Customizing Content

All copy and data are in `src/data/portfolio.ts`: profile, navigation, topology
nodes/edges, roles, evolution timeline, skill layers, projects, articles, and
contact endpoints. Update values there; types in `src/types/index.ts` keep edits
honest.

**Writing / Medium.** Featured articles live in the `ARTICLES` array. It ships
empty (the Writing section renders a placeholder); add entries — `title`,
`summary`, `href`, `tag`, optional `date`, `accent` — to populate the feed. Set
`PROFILE.mediumUrl` to link the placeholder to your Medium profile in the
meantime.
