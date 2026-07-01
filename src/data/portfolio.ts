import type {
  Article,
  Endpoint,
  EvolutionEntry,
  NavItem,
  Project,
  Role,
  SkillLayer,
  TopologyEdge,
  TopologyNode,
} from '@/types';

export const PROFILE = {
  name: 'Abdelilah Khossan',
  handle: 'akhossanX',
  tagline: 'python · backend · data',
  region: 'casablanca / remote',
  timezone: 'UTC+1',
  mediumUrl: 'https://medium.com/@abdelilah.khossan',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'overview', label: 'OVERVIEW', path: '/overview' },
  { id: 'evolution', label: 'EVOLUTION', path: '/about' },
  { id: 'architecture', label: 'ARCHITECTURE', path: '/skills' },
  { id: 'deployments', label: 'DEPLOYMENTS', path: '/projects' },
  { id: 'writing', label: 'WRITING', path: '/writing' },
  { id: 'connect', label: 'CONNECT', path: '/contact' },
];

/** Stable list of section ids for the scroll-spy observer. */
export const SECTION_IDS: readonly string[] = NAV_ITEMS.map((item) => item.id);

export const ROLES: readonly Role[] = [
  { label: 'Python Backend', accent: 'blue' },
  { label: 'Data Engineer', accent: 'teal' },
  { label: 'MDM Consultant', accent: 'green' },
  { label: 'Automation / AI', accent: 'amber' },
];

export const TOPOLOGY_NODES: readonly TopologyNode[] = [
  { id: 'ingress', label: 'NGINX', sub: 'edge proxy', x: 66, y: 235, accent: 'slate' },
  { id: 'gateway', label: 'API GATEWAY', sub: 'routing', x: 210, y: 235, accent: 'blue' },
  { id: 'auth', label: 'AUTH', sub: 'jwt / oauth', x: 210, y: 118, accent: 'blue' },
  { id: 'api', label: 'FASTAPI', sub: 'backend', x: 372, y: 235, accent: 'blue' },
  { id: 'redis', label: 'REDIS', sub: 'cache / pubsub', x: 372, y: 118, accent: 'teal' },
  { id: 'kafka', label: 'AIRFLOW', sub: 'etl dags', x: 532, y: 235, accent: 'amber' },
  { id: 'worker', label: 'ETL WORKER', sub: 'async', x: 672, y: 132, accent: 'blue' },
  { id: 'postgres', label: 'POSTGRES', sub: 'sqlmodel', x: 532, y: 360, accent: 'teal' },
  { id: 'warehouse', label: 'MDM HUB', sub: 'semarchy', x: 688, y: 360, accent: 'green' },
  { id: 'prometheus', label: 'LOGFIRE', sub: 'observability', x: 372, y: 360, accent: 'green' },
];

export const TOPOLOGY_EDGES: readonly TopologyEdge[] = [
  { from: 'ingress', to: 'gateway', accent: 'blue', dashed: false, flow: true },
  { from: 'gateway', to: 'auth', accent: 'blue', dashed: false, flow: false },
  { from: 'gateway', to: 'api', accent: 'blue', dashed: false, flow: true },
  { from: 'api', to: 'redis', accent: 'teal', dashed: false, flow: true },
  { from: 'api', to: 'kafka', accent: 'amber', dashed: false, flow: true },
  { from: 'api', to: 'postgres', accent: 'teal', dashed: false, flow: true },
  { from: 'kafka', to: 'worker', accent: 'amber', dashed: false, flow: true },
  { from: 'worker', to: 'warehouse', accent: 'green', dashed: false, flow: true },
  { from: 'api', to: 'prometheus', accent: 'green', dashed: true, flow: false },
  { from: 'kafka', to: 'postgres', accent: 'teal', dashed: true, flow: false },
];

export const EVOLUTION: readonly EvolutionEntry[] = [
  {
    version: 'v0.1',
    title: 'Electronics Foundation',
    org: 'USMS',
    accent: 'slate',
    body: 'Licence in Industrial Electronic Systems (Université Sultan Moulay Slimane, 2010–2013) — the hardware substrate under every abstraction.',
  },
  {
    version: 'v0.2',
    title: 'Business Intelligence',
    org: 'FST',
    accent: 'slate',
    body: "Master's in Business Intelligence (2013–2016) — big data analysis, data mining, databases, and statistical modeling.",
  },
  {
    version: 'v1.0',
    title: 'Systems / 42',
    org: '1337',
    accent: 'amber',
    body: 'Project-based, peer-to-peer CS at 1337 (42 Network, 2019–2022) — C, memory, processes, networking, and Unix internals from scratch. Cursus level 13.',
  },
  {
    version: 'v2.0',
    title: 'Backend Developer',
    org: 'WAYO · SWINGIT',
    accent: 'blue',
    body: 'Django / DRF backend and REST APIs for platforms serving 90+ clients across Europe (2021–2025). Raised test coverage from 45% to 82%; integrated third-party payment, calendar, and notification APIs.',
  },
  {
    version: 'v2.5',
    title: 'Backend / Data Engineer',
    org: 'SWISH',
    accent: 'teal',
    body: 'FastAPI services and automated Airflow ETL pipelines (2025) — real-time log streaming with Logfire, Redis Pub/Sub, Redisearch full-text + geospatial search, deployed on Docker / Kubernetes.',
  },
  {
    version: 'v3.0',
    title: 'Data Consultant — MDM',
    org: 'JEMS',
    accent: 'green',
    head: true,
    body: 'Master Data Management on Semarchy xDM (Dec 2025 → present) — golden records, governance workflows, SemQL quality rules, and Azure deployment via Docker Compose. Certified Semarchy xDM Hybrid.',
  },
];

export const SKILL_LAYERS: readonly SkillLayer[] = [
  {
    tag: 'L5',
    name: 'MDM · GOVERNANCE',
    accent: 'green',
    items: ['Semarchy xDM', 'SemQL', 'Golden Records', 'Data Quality', 'App Builder'],
  },
  {
    tag: 'L4',
    name: 'DATA · ETL',
    accent: 'teal',
    items: ['Airflow', 'ETL', 'pandas', 'numpy', 'Validation', 'Modeling'],
  },
  {
    tag: 'L3',
    name: 'BACKEND',
    accent: 'blue',
    items: ['Python', 'FastAPI', 'Django', 'DRF', 'SQLModel', 'REST'],
  },
  {
    tag: 'L2',
    name: 'STORAGE',
    accent: 'teal',
    items: ['PostgreSQL', 'SQL Server', 'MySQL', 'Redis', 'Redisearch'],
  },
  {
    tag: 'L1',
    name: 'AUTOMATION · AI',
    accent: 'amber',
    items: ['n8n', 'Claude API', 'LLM Integration', 'Webhooks', 'Prompt Eng.'],
  },
  {
    tag: 'L0',
    name: 'DEVOPS · SYSTEMS',
    accent: 'slate',
    items: ['Docker', 'Kubernetes', 'Nginx', 'Azure', 'Git', 'CI/CD', 'Linux', 'C'],
  },
];

export const PROJECTS: readonly Project[] = [
  {
    name: 'llm-chat-bot',
    status: 'PUBLIC',
    version: 'v1.0',
    region: 'ai · fullstack',
    description:
      'Full-stack LLM chat application exposing a single interface over multiple providers (Anthropic Claude, OpenAI, Gemini). FastAPI backend, React + TypeScript frontend, provider switching driven entirely by configuration.',
    nodes: ['REACT', 'FASTAPI', 'PROVIDER', 'LLM'],
    accent: 'blue',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker'],
    challenge:
      'Abstracting three provider SDKs behind one interface (Strategy + Factory) so models can be swapped by env var without touching call sites.',
    metrics: [
      { value: '3', label: 'providers', accent: 'blue' },
      { value: '2', label: 'patterns', accent: 'teal' },
      { value: 'Docker', label: 'deploy', accent: 'green' },
    ],
    links: [{ label: 'repo', href: 'https://github.com/akhossanX/llm_chat_bot' }],
  },
  {
    name: 'apply-bot',
    status: 'LOCAL',
    version: 'v1.2',
    region: 'automation · n8n',
    description:
      'Self-hosted n8n workflow (local, not published) that watches job-board RSS feeds, scores relevance with the Claude API, auto-drafts tailored applications, and sends Gmail notifications — with a local Ollama (Llama 3.1) fallback when API quota runs out.',
    nodes: ['RSS', 'n8n', 'CLAUDE', 'GMAIL'],
    accent: 'amber',
    tech: ['n8n', 'Claude API', 'Python', 'Ollama', 'Docker'],
    challenge:
      'Keeping the pipeline running end-to-end under API quota limits by falling back to a local Llama model without losing scoring quality.',
    metrics: [
      { value: 'RSS', label: 'ingest', accent: 'amber' },
      { value: 'Claude', label: 'scoring', accent: 'blue' },
      { value: 'Local', label: 'fallback', accent: 'green' },
    ],
    links: [],
  },
  {
    name: 'lyrics-analyzer',
    status: 'PUBLIC',
    version: 'v1.0',
    region: 'web app · ai',
    description:
      'Web app that fetches song lyrics via the MusixMatch API and uses an LLM to summarize them and extract mentioned countries, behind an authenticated admin interface with response caching.',
    nodes: ['AUTH', 'MUSIXMATCH', 'GPT', 'WEB UI'],
    accent: 'teal',
    tech: ['Python', 'OpenAI', 'Docker', 'HTML'],
    challenge:
      'Chaining a third-party lyrics API with an LLM summarizer while caching results to keep responses fast and inside rate limits.',
    metrics: [
      { value: '2', label: 'apis', accent: 'teal' },
      { value: 'Auth', label: 'admin', accent: 'blue' },
      { value: 'Docker', label: 'deploy', accent: 'green' },
    ],
    links: [{ label: 'repo', href: 'https://github.com/akhossanX/lyrics_analyzer' }],
  },
  {
    name: 'django-i18n-auto',
    status: 'PRIVATE',
    version: 'v1.0',
    region: 'internal · cli',
    description:
      'Internal CLI built at Swingit that auto-translates Django .po locale files across multiple translation APIs, preserving format placeholders and inline HTML markup during translation. (Company-internal — not public.)',
    nodes: ['.PO', 'PARSER', 'TRANSLATE', '.PO'],
    accent: 'green',
    tech: ['Python', 'polib', 'deep-translator'],
    challenge:
      'Translating gettext catalogs without corrupting format placeholders or inline HTML across different translation backends.',
    metrics: [
      { value: 'CLI', label: 'tool', accent: 'green' },
      { value: 'i18n', label: 'gettext', accent: 'teal' },
      { value: 'Django', label: 'catalogs', accent: 'amber' },
    ],
    links: [],
  },
  {
    name: 'vending-api',
    status: 'PUBLIC',
    version: 'v1.0',
    region: 'rest api',
    description:
      'Role-based REST API for a vending machine — sellers manage products, buyers deposit coins and purchase, with change returned in valid denominations. Full CRUD, authentication, and per-role permissions.',
    nodes: ['CLIENT', 'API', 'AUTH', 'DB'],
    accent: 'blue',
    tech: ['Python', 'REST', 'PostgreSQL'],
    challenge:
      'Enforcing seller / buyer role permissions and correct coin-change logic across the deposit and purchase endpoints.',
    metrics: [
      { value: '2', label: 'roles', accent: 'blue' },
      { value: 'CRUD', label: 'resources', accent: 'teal' },
      { value: 'JSON', label: 'api', accent: 'green' },
    ],
    links: [{ label: 'repo', href: 'https://github.com/akhossanX/mvp-match-api' }],
  },
  {
    name: 'roger-skyline',
    status: 'ARCHIVED',
    version: '42',
    region: '42 · networking',
    description:
      'System-administration project: provision a Linux server on a VM with a static network configuration, hardened SSH (custom port, key-only, no root), a firewall, automatic security updates, a deployed web server, and a self-healing monitoring/watchdog script.',
    nodes: ['VM', 'NETWORK', 'FIREWALL', 'MONITOR'],
    accent: 'green',
    tech: ['Linux', 'Nginx', 'Bash', 'cron', 'iptables'],
    challenge:
      'Locking down and automating a server end to end — network, SSH hardening, firewall, unattended updates, and service monitoring — with no manual intervention.',
    metrics: [
      { value: 'SSH', label: 'hardened', accent: 'green' },
      { value: 'cron', label: 'auto-update', accent: 'blue' },
      { value: 'nginx', label: 'served', accent: 'teal' },
    ],
    links: [],
  },
  {
    name: 'lem-in',
    status: 'ARCHIVED',
    version: '42',
    region: '42 · networking',
    description:
      'Network-flow project in C: parse a graph of rooms and tunnels ("ant farm"), then route N ants from start to end in the fewest turns using shortest-path search and maximum-flow path selection.',
    nodes: ['GRAPH', 'BFS', 'MAX-FLOW', 'ANTS'],
    accent: 'amber',
    tech: ['C', 'Graphs', 'BFS', 'Max-Flow'],
    challenge:
      'Finding an optimal set of vertex-disjoint paths and scheduling ants across them to minimize total turns — a max-flow / shortest-path problem.',
    metrics: [
      { value: 'BFS', label: 'pathfind', accent: 'amber' },
      { value: 'flow', label: 'algorithm', accent: 'blue' },
      { value: 'C', label: 'lang', accent: 'teal' },
    ],
    links: [{ label: 'repo', href: 'https://github.com/akhossanX/lemin' }],
  },
  {
    name: 'corewar',
    status: 'ARCHIVED',
    version: '42',
    region: '42 · systems',
    description:
      'Team project: build a bytecode virtual machine and an assembly compiler where multiple "champion" programs compete for control of a shared memory arena — covering a custom instruction set, process scheduling, and a low-level memory model.',
    nodes: ['ASM', 'BYTECODE', 'VM', 'ARENA'],
    accent: 'blue',
    tech: ['C', 'Virtual Machine', 'Assembly', 'Memory'],
    challenge:
      'Designing a virtual machine and its assembler from scratch — instruction decoding, cyclic memory, and fair process scheduling between competing programs.',
    metrics: [
      { value: 'VM', label: 'built', accent: 'blue' },
      { value: 'asm', label: 'compiler', accent: 'teal' },
      { value: 'C', label: 'lang', accent: 'green' },
    ],
    links: [{ label: 'repo', href: 'https://github.com/akhossanX/corewar' }],
  },
  {
    name: 'push-swap',
    status: 'ARCHIVED',
    version: '42',
    region: '42 · algorithms',
    description:
      'Algorithmic project in C: sort a stack of integers using only a restricted instruction set, minimizing the number of operations via a chunk/radix sorting strategy.',
    nodes: ['STACK A', 'MOVES', 'SORT', 'STACK B'],
    accent: 'teal',
    tech: ['C', 'Algorithms', 'Sorting'],
    challenge:
      'Sorting with a limited operation set while minimizing total moves — choosing an efficient strategy that scales from tiny to large inputs.',
    metrics: [
      { value: '2', label: 'stacks', accent: 'teal' },
      { value: 'min-ops', label: 'goal', accent: 'blue' },
      { value: 'C', label: 'lang', accent: 'green' },
    ],
    links: [{ label: 'repo', href: 'https://github.com/akhossanX/push_swap' }],
  },
];

/**
 * Featured writing. Add Medium articles here once URLs are confirmed; an empty
 * list renders a placeholder in the Writing section.
 */
export const ARTICLES: readonly Article[] = [
  {
    title: 'Django internationalization debunked [Part 1]',
    summary:
      "Configuring Django's i18n module end to end — marking strings for translation, extracting message catalogs, and compiling them to ship a multi-language app.",
    href: 'https://medium.com/@abdelilah.khossan/django-internationalization-debunked-fa368d21a133',
    tag: 'django · i18n',
    date: 'Nov 2022',
    accent: 'green',
  },
  {
    title: 'Django internationalization debunked [Part 2]',
    summary:
      'Making JavaScript translatable in Django with django-statici18n, using gettext() and interpolate() to localize client-side strings.',
    href: 'https://medium.com/@abdelilah.khossan/django-internationalization-debunked-part-2-3bf864c5d60e',
    tag: 'django · i18n',
    date: 'Nov 2022',
    accent: 'blue',
  },
];

export const ENDPOINTS: readonly Endpoint[] = [
  {
    method: 'GET',
    path: 'github.com/akhossanX',
    href: 'https://github.com/akhossanX',
    accent: 'blue',
    kind: 'github',
  },
  {
    method: 'GET',
    path: 'linkedin.com/in/akhossan',
    href: 'https://www.linkedin.com/in/akhossan',
    accent: 'teal',
    kind: 'linkedin',
  },
  {
    method: 'POST',
    path: 'abdelilah.khossan@gmail.com',
    href: 'mailto:abdelilah.khossan@gmail.com',
    accent: 'amber',
    kind: 'email',
  },
];
