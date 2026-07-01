/** Shared accent keys used across the design system. */
export type Accent = 'blue' | 'teal' | 'amber' | 'green' | 'slate';

export interface NavItem {
  id: string;
  label: string;
  path: string;
}

export interface TopologyNode {
  id: string;
  label: string;
  sub: string;
  /** x/y are in the topology's 760×430 viewBox coordinate space. */
  x: number;
  y: number;
  accent: Accent;
}

export interface TopologyEdge {
  from: string;
  to: string;
  accent: Accent;
  /** Dashed + animated stroke (a control/metrics link rather than a data path). */
  dashed: boolean;
  /** Whether a packet animates along this edge. */
  flow: boolean;
}

export interface Role {
  label: string;
  accent: Accent;
}

export interface EvolutionEntry {
  version: string;
  title: string;
  org: string;
  accent: Accent;
  /** Marks the current role ([HEAD → main]). */
  head?: boolean;
  body: string;
}

export interface SkillLayer {
  tag: string;
  name: string;
  accent: Accent;
  items: string[];
}

export interface ProjectMetric {
  value: string;
  label: string;
  accent: Accent;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  status: string;
  version: string;
  region: string;
  description: string;
  /** Service node labels for the mini architecture diagram. */
  nodes: string[];
  accent: Accent;
  tech: string[];
  challenge: string;
  metrics: ProjectMetric[];
  links: ProjectLink[];
}

export interface Article {
  title: string;
  summary: string;
  href: string;
  /** Short topic label shown as a tag. */
  tag: string;
  /** Human-readable date, e.g. "Mar 2025". */
  date?: string;
  accent: Accent;
}

export type EndpointKind = 'github' | 'linkedin' | 'email';

export interface Endpoint {
  method: 'GET' | 'POST';
  path: string;
  href: string;
  accent: Accent;
  kind: EndpointKind;
}
