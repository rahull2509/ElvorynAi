export interface IntegrationItem {
  id: string;
  name: string;
  category:
    | 'AI Providers'
    | 'Databases'
    | 'Deployment'
    | 'Development Tools'
    | 'Authentication'
    | 'Storage'
    | 'APIs';
  description: string;
  status: 'Built-In' | 'Configurable' | 'Planned';
  docLink: string;
}

export const INTEGRATIONS: IntegrationItem[] = [
  {
    id: 'elvoryn-blueprint-engine',
    name: 'ElvorynAi Blueprint Engine',
    category: 'AI Providers',
    description:
      'Built-in deterministic prompt parser and category blueprint generator powering starter HTML, CSS, and JavaScript scaffolding in server/generator.ts.',
    status: 'Built-In',
    docLink: '/docs',
  },
  {
    id: 'external-llm-providers',
    name: 'External LLM APIs',
    category: 'AI Providers',
    description:
      'Not connected in the current build. Can be added later behind the server generation route to replace or augment blueprint scaffolding.',
    status: 'Planned',
    docLink: '/api-reference',
  },
  {
    id: 'local-json-store',
    name: 'File-Backed JSON Store',
    category: 'Databases',
    description:
      'Built-in development store persisted at data/db.json (or /tmp on Vercel) for users, sessions, projects, and contact messages.',
    status: 'Built-In',
    docLink: '/docs',
  },
  {
    id: 'managed-postgres',
    name: 'Managed SQL / Postgres',
    category: 'Databases',
    description:
      'No external database driver is installed yet. Recommended replacement for multi-instance production persistence beyond file-backed storage.',
    status: 'Planned',
    docLink: '/docs',
  },
  {
    id: 'vercel-hosting',
    name: 'Vercel Static + Serverless',
    category: 'Deployment',
    description:
      'Pre-configured via vercel.json and api/index.ts to serve the built Vite frontend alongside Express serverless API routes with CSP headers.',
    status: 'Built-In',
    docLink: '/docs',
  },
  {
    id: 'vite-typescript',
    name: 'Vite & TypeScript Pipeline',
    category: 'Development Tools',
    description:
      'Fast local development server, route-level code splitting, strict type checking via tsc --noEmit, and production builds via Vite 6.',
    status: 'Built-In',
    docLink: '/docs',
  },
  {
    id: 'sandbox-preview',
    name: 'Sandboxed Preview Runner',
    category: 'Development Tools',
    description:
      'Isolated preview-frame.html and preview-runner.js rendered inside the project workspace with dedicated preview CSP headers.',
    status: 'Built-In',
    docLink: '/features',
  },
  {
    id: 'cookie-session-auth',
    name: 'HttpOnly Cookie Sessions',
    category: 'Authentication',
    description:
      'Built-in email/password authentication using scrypt salted password hashing and 14-day HttpOnly, SameSite=Lax session cookies.',
    status: 'Built-In',
    docLink: '/api-reference',
  },
  {
    id: 'oauth-providers',
    name: 'Third-Party OAuth / SSO',
    category: 'Authentication',
    description:
      'OAuth providers are not currently configured in this repository. Only native email/password sign-up and sign-in are active.',
    status: 'Planned',
    docLink: '/solutions/enterprises',
  },
  {
    id: 'project-file-storage',
    name: 'Workspace File Bundle Storage',
    category: 'Storage',
    description:
      'Generated project files (index.html, styles.css, app.js, elvoryn.config.json) are stored directly per project record in the server store.',
    status: 'Built-In',
    docLink: '/docs',
  },
  {
    id: 'elvoryn-rest-api',
    name: 'ElvorynAi Express REST API',
    category: 'APIs',
    description:
      'Built-in JSON API under /api/* covering health, authentication, project CRUD, blueprint generation, prompt refinement, and contact submissions.',
    status: 'Built-In',
    docLink: '/api-reference',
  },
  {
    id: 'webhooks-export',
    name: 'Custom Webhooks',
    category: 'APIs',
    description:
      'Not yet configured. Outbound webhook triggers can be layered onto project creation and update handlers as needed.',
    status: 'Configurable',
    docLink: '/contact',
  },
];

export interface ChangelogEntry {
  version: string;
  date: string;
  commit: string;
  title: string;
  type: 'Feature' | 'Improvement' | 'Fix' | 'Security & Perf';
  summary: string;
  changes: string[];
}

// Derived directly from actual repository git commits
export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: '1.6.0',
    date: '2026-12-29',
    commit: '8031fed',
    title: 'Generated UI preview images for Showcase & Explore',
    type: 'Feature',
    summary:
      'Replaced placeholder card blocks in the Showcase Gallery and five Explore Blueprints categories with high-resolution generated UI previews.',
    changes: [
      'Added six 1344×756 mockup previews under public/showcase/ with tailored object-cover framing.',
      'Added five category previews under public/explore/ (Dashboards, Ecommerce, Websites, AI Applications, Portfolios).',
      'Updated vercel.json rewrites and immutable cache headers for /showcase/ and /explore/ static assets.',
    ],
  },
  {
    version: '1.5.0',
    date: '2026-12-29',
    commit: 'dc07518',
    title: 'Color system unification, contrast polish & static footer/buttons',
    type: 'Improvement',
    summary:
      'Aligned Hero Electric Blue, Vermilion-Orange accents, warm alabaster surfaces, WCAG AA contrast, and calmer motion across the entire landing page.',
    changes: [
      'Centralized Tailwind and CSS custom property tokens across all landing components and modals.',
      'Removed floating/bobbing animation on the footer ElvorynAi wordmark and magnetic hover pull on buttons.',
      'Improved mobile touch targets, 360px/390px starter chip layout, and PillNav inactive link contrast.',
    ],
  },
  {
    version: '1.4.0',
    date: '2026-12-27',
    commit: '3178350',
    title: 'Tabpanel accessibility fixes and non-critical JS deferral',
    type: 'Security & Perf',
    summary:
      'Refined semantic tabpanel/list markup and deferred non-critical landing bundles to improve LCP and TBT.',
    changes: [
      'Corrected ARIA tabpanel and list semantics across interactive sections.',
      'Split below-the-fold sections and PillNav/GradientWaves into lazy-loaded chunks.',
    ],
  },
  {
    version: '1.3.0',
    date: '2026-12-27',
    commit: 'd76dc35',
    title: 'Vercel serverless ESM compatibility fix',
    type: 'Fix',
    summary:
      'Updated internal server imports to explicit .js ESM extensions for reliable runtime execution on Vercel serverless functions.',
    changes: [
      'Ensured api/index.ts and server/* modules resolve cleanly under Node ESM on Vercel.',
    ],
  },
  {
    version: '1.2.0',
    date: '2026-12-27',
    commit: '2c5ca6b',
    title: 'Production security hardening & WCAG AA audit',
    type: 'Security & Perf',
    summary:
      'Self-hosted WOFF2 fonts, enforced strict Content Security Policy with Trusted Types, and hardened response headers.',
    changes: [
      'Added CSP, COOP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, HSTS, and Permissions-Policy headers.',
      'Added dedicated isolated CSP policy for /preview-frame.html.',
      'Added /api/auth/session verification, sitemap.xml, robots.txt, and og-image.svg metadata.',
    ],
  },
  {
    version: '1.1.0',
    date: '2026-12-25',
    commit: '48724d2',
    title: 'Copy accuracy refinement & PillNav navigation',
    type: 'Improvement',
    summary:
      'Audited landing claims against actual blueprint generator code, introduced PillNav, and removed unused 3D modules.',
    changes: [
      'Aligned copy honestly with deterministic template scaffolding in server/generator.ts.',
      'Added unified SVG favicon matching the ElvorynAi mark and cleaned unused hero 3D files.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-12-24',
    commit: 'b0a1e61',
    title: 'Initial ElvorynAi platform launch',
    type: 'Feature',
    summary:
      'Core Vite/React frontend, Express API backend, authentication, blueprint code generator, dashboard, and live workspace editor.',
    changes: [
      'Built Express API with scrypt-hashed auth, HttpOnly cookie sessions, project CRUD, generate, and refine endpoints.',
      'Built LandingPage with GradientWaves hero, PromptComposer, ProductShowcase, ExploreCategories, HowItWorks, ShowcaseGallery, and WhyElvorynAi.',
      'Built WorkspaceDashboard and ProjectWorkspace with visual token editor, code editor, and sandboxed live preview.',
    ],
  },
];

export interface SolutionConfig {
  slug: string;
  path: string;
  audience: string;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  summaryPoints: string[];
  workflows: Array<{ step: string; title: string; detail: string }>;
  useCases: Array<{ title: string; detail: string; category: string }>;
  faqs: Array<{ id: string; question: string; answer: string }>;
}

export const SOLUTIONS: SolutionConfig[] = [
  {
    slug: 'developers',
    path: '/solutions/developers',
    audience: 'Developers',
    eyebrow: 'Solutions · Developers',
    title: 'Skip repetitive boilerplate.',
    accent: 'Keep every line editable.',
    description:
      'Start from clean, readable HTML, CSS, and JavaScript bundles generated by category-matched blueprints, then edit source code and visual tokens directly inside the workspace.',
    summaryPoints: [
      'Generates four structured files: index.html, styles.css, app.js, and elvoryn.config.json',
      'No vendor lock-in: standard web markup, CSS variables, and vanilla JavaScript',
      'Isolated sandbox preview runner with separate CSP headers',
      'REST API endpoints for auth, projects, generation, and refinement',
    ],
    workflows: [
      {
        step: '01',
        title: 'Scaffold from a short brief',
        detail: 'Submit a prompt from the landing composer or workspace. The backend infers category metadata and generates structured starter files.',
      },
      {
        step: '02',
        title: 'Iterate via code or refinement prompts',
        detail: 'Edit files directly or send refinement commands to adjust accent color tokens, corner radius, headings, or inject new sections.',
      },
      {
        step: '03',
        title: 'Verify across viewports',
        detail: 'Inspect responsive behavior side-by-side inside the sandboxed preview frame before moving code into your own stack.',
      },
    ],
    useCases: [
      { category: 'Dashboards', title: 'Operational KPI starters', detail: 'Metric cards, watchlist rows, and client-side search ready to wire to real telemetry APIs.' },
      { category: 'Internal Tools', title: 'Sprint & release trackers', detail: 'Clean task rows with completion toggles, priority badges, and inline task creation.' },
      { category: 'Admin Panels', title: 'Moderation & queue views', detail: 'Readable tabular records with status pills and instant filter controls.' },
    ],
    faqs: [
      {
        id: 'dev-1',
        question: 'What files does ElvorynAi generate for each project?',
        answer: 'Each generated project includes standard index.html, styles.css, app.js, and elvoryn.config.json files stored per project in your account.',
      },
      {
        id: 'dev-2',
        question: 'Does the current backend call an external LLM?',
        answer: 'No. The current build uses deterministic category-matched blueprints and template helpers in server/generator.ts for predictable, fast scaffolding.',
      },
    ],
  },
  {
    slug: 'startups',
    path: '/solutions/startups',
    audience: 'Startups',
    eyebrow: 'Solutions · Startups',
    title: 'Move from idea to',
    accent: 'working draft.',
    description:
      'Turn early product concepts into interactive prototypes you can click through, test visually, and reshape in minutes—without spinning up heavy tooling first.',
    summaryPoints: [
      'Category-matched layouts for SaaS apps, dashboards, storefronts, and portals',
      'Prompt preservation across sign-up so founders never lose an idea mid-flow',
      'Fast visual token adjustments for colors, radii, and headline copy',
      'Central workspace keeping every concept organized in one dashboard',
    ],
    workflows: [
      {
        step: '01',
        title: 'Capture your concept',
        detail: 'Start from an Explore category prompt or write your own plain-language brief describing the interface you want to validate.',
      },
      {
        step: '02',
        title: 'Review an interactive layout',
        detail: 'Navigate tabs, filter rows, and test starter interactions inside the live preview frame.',
      },
      {
        step: '03',
        title: 'Adjust brand style & copy',
        detail: 'Use visual controls or prompt instructions to refine colors, headings, and card geometry before sharing.',
      },
    ],
    useCases: [
      { category: 'SaaS Applications', title: 'First-draft SaaS workspaces', detail: 'Navigation shells, billing views, and account metrics for product validation.' },
      { category: 'Ecommerce', title: 'Storefront concept mockups', detail: 'Curated object catalogs with collection tabs and quick item actions.' },
      { category: 'Portfolios', title: 'Early launch pages', detail: 'Minimal editorial landing starters ready for your brand copy.' },
    ],
    faqs: [
      {
        id: 'st-1',
        question: 'Do I need to configure billing to try the workspace?',
        answer: 'No payment gateway or billing tier is currently enabled in this repository build. Creating an account lets you create and manage projects directly.',
      },
      {
        id: 'st-2',
        question: 'Can I keep multiple product experiments?',
        answer: 'Yes. Every project persists under your account inside /workspace so you can open, refine, or delete drafts at any time.',
      },
    ],
  },
  {
    slug: 'it-agencies',
    path: '/solutions/it-agencies',
    audience: 'IT Agencies',
    eyebrow: 'Solutions · IT Agencies',
    title: 'Standardize client kickoffs',
    accent: 'without rigid templates.',
    description:
      'Give client teams tangible interactive starting points early in discovery. Keep drafts cleanly organized, easy to customize via CSS tokens, and grounded in standard web code.',
    summaryPoints: [
      'Deterministic blueprint scaffolding gives repeatable starting structures',
      'Instant theme adjustments via visual tokens (accent, surface, background, radius)',
      'Dedicated project dashboard for creating, renaming, revisiting, and deleting drafts',
      'Readable vanilla HTML/CSS/JS output fits smoothly into client handoffs',
    ],
    workflows: [
      {
        step: '01',
        title: 'Draft a discovery prototype',
        detail: 'Turn workshop notes into a structured starter matching dashboards, CRMs, portfolios, or storefronts.',
      },
      {
        step: '02',
        title: 'Apply client visual tokens',
        detail: 'Set client accent hex colors, background tone, and border radius directly in the visual controls panel.',
      },
      {
        step: '03',
        title: 'Hand off clean starter code',
        detail: 'Edit markup and styles cleanly inside the workspace before integrating into client repositories.',
      },
    ],
    useCases: [
      { category: 'CRM', title: 'Sales pipeline concepts', detail: 'Weighted KPI cards, deal stages, and searchable rows for client review sessions.' },
      { category: 'Websites', title: 'Editorial brand sites', detail: 'Clean studio layout structures ready for approved photography and messaging.' },
      { category: 'Dashboards', title: 'Client reporting portals', detail: 'Consistent visual framing for executive metrics and status lists.' },
    ],
    faqs: [
      {
        id: 'ag-1',
        question: 'Does ElvorynAi support multi-user agency workspaces yet?',
        answer: 'Not currently. Each project is scoped strictly to the authenticated user account that created it.',
      },
      {
        id: 'ag-2',
        question: 'Can client branding be applied quickly?',
        answer: 'Yes. Changing visual tokens automatically updates CSS variables in styles.css and metadata in elvoryn.config.json.',
      },
    ],
  },
  {
    slug: 'product-teams',
    path: '/solutions/product-teams',
    audience: 'Product Teams',
    eyebrow: 'Solutions · Product Teams',
    title: 'Align on working layouts',
    accent: 'before sprint one.',
    description:
      'Replace static bullet lists with clickable UI drafts. Explore multiple layout directions from simple prompts, adjust copy and emphasis directly, and inspect across device sizes.',
    summaryPoints: [
      'Explore eight curated categories directly from the landing page',
      'Compare copy, layout hierarchy, and status flows inside the live preview',
      'Refinement chat history tracks every prompt instruction and changed file',
      'No design-tool export step required to test responsive behavior',
    ],
    workflows: [
      {
        step: '01',
        title: 'Write a concise user-story prompt',
        detail: 'Describe the view you are exploring—tabs, metric strip, filterable list, or workflow queue.',
      },
      {
        step: '02',
        title: 'Refine copy & emphasis together',
        detail: 'Update headings, subheadings, accent colors, and add highlighted sections using refinement instructions.',
      },
      {
        step: '03',
        title: 'Inspect desktop & mobile framing',
        detail: 'Switch preview frames inside the workspace to verify readability before handing specs to engineering.',
      },
    ],
    useCases: [
      { category: 'AI Applications', title: 'Assistant workspace shells', detail: 'Clean prompt bars, sidebar modules, and summary card grids.' },
      { category: 'Project Management', title: 'Workflow boards', detail: 'Progress strips, task rows, and priority labels for internal feature reviews.' },
      { category: 'Admin Panels', title: 'Operations consoles', detail: 'Structured tables with clear status indicators and quick note actions.' },
    ],
    faqs: [
      {
        id: 'pt-1',
        question: 'Does ElvorynAi save a history of refinement changes?',
        answer: 'Yes. Each project keeps a message log recording prompts, assistant replies, and the exact list of modified files.',
      },
      {
        id: 'pt-2',
        question: 'Are real-time multiplayer cursors included?',
        answer: 'No. Real-time collaborative editing is not implemented in the current release.',
      },
    ],
  },
  {
    slug: 'enterprises',
    path: '/solutions/enterprises',
    audience: 'Enterprises',
    eyebrow: 'Solutions · Enterprises',
    title: 'Clear architecture.',
    accent: 'No hidden black boxes.',
    description:
      'Review exactly how ElvorynAi handles authentication, isolation, headers, and persistence today—with straightforward technical boundaries and zero exaggerated security claims.',
    summaryPoints: [
      'Strict Content Security Policy (CSP) with Trusted Types enforced across the app',
      'Dedicated isolated CSP policy for sandboxed preview frames (/preview-frame.html)',
      'Scrypt salted password hashing with constant-time verification and HttpOnly cookies',
      'Explicit notice: no SOC 2/ISO certifications, SSO, or enterprise SLA are currently claimed',
    ],
    workflows: [
      {
        step: '01',
        title: 'Inspect security & header posture',
        detail: 'Review enforced CSP, COOP, X-Frame-Options, HSTS, Referrer-Policy, and Permissions-Policy rules in vercel.json and server/app.ts.',
      },
      {
        step: '02',
        title: 'Evaluate storage requirements',
        detail: 'The default store uses file-backed JSON (data/db.json locally, /tmp on Vercel). Replace server/store.ts with managed SQL for production durability.',
      },
      {
        step: '03',
        title: 'Plan custom integrations',
        detail: 'Wire SSO/OAuth, external LLM providers, or audit logging behind the existing Express API boundary when needed.',
      },
    ],
    useCases: [
      { category: 'Security Review', title: 'Transparent CSP & isolation', detail: 'Preview code executes in a restricted frame separate from the host application origin rules.' },
      { category: 'Internal Prototyping', title: 'Deterministic scaffolding', detail: 'Generate predictable UI starters without sending proprietary prompts to third-party LLM APIs.' },
      { category: 'API Architecture', title: 'Clean Express boundary', detail: 'Straightforward route handlers ready for enterprise auth middleware and database adapters.' },
    ],
    faqs: [
      {
        id: 'en-1',
        question: 'Does ElvorynAi hold SOC 2, ISO 27001, or HIPAA certification?',
        answer: 'No. No external compliance certifications are currently held or claimed. Review the codebase directly for technical controls.',
      },
      {
        id: 'en-2',
        question: 'Is SAML/SSO supported out of the box?',
        answer: 'No. The current build supports native email/password authentication with HttpOnly session cookies.',
      },
    ],
  },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Draft configuration for solo exploration and early prototyping.',
    monthlyLabel: 'TBD',
    yearlyLabel: 'TBD',
    note: 'Pricing pending business confirmation — no payment integration is active yet.',
    features: [
      'Account creation & HttpOnly cookie sessions',
      'Prompt-based blueprint scaffolding',
      'HTML, CSS, JS & config file editing',
      'Sandboxed live preview workspace',
    ],
    ctaLabel: 'Get Started',
    ctaTo: '/get-started',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Configurable tier placeholder for active builders and frequent iteration.',
    monthlyLabel: 'TBD',
    yearlyLabel: 'TBD',
    note: 'Quota, pricing, and billing terms require business confirmation.',
    features: [
      'Everything currently available in Starter',
      'Planned: external LLM generation providers',
      'Planned: managed cloud database persistence',
      'Planned: custom export & deployment hooks',
    ],
    ctaLabel: 'Discuss Needs',
    ctaTo: '/contact',
    highlighted: true,
  },
  {
    id: 'team',
    name: 'Team / Enterprise',
    tagline: 'Configurable tier placeholder for organizations needing custom setup.',
    monthlyLabel: 'Custom',
    yearlyLabel: 'Custom',
    note: 'Contact us to review deployment, storage, and integration requirements.',
    features: [
      'Custom persistence adapter planning',
      'Security header & CSP review support',
      'Planned: SSO / OAuth integration path',
      'Direct technical discussion via /contact',
    ],
    ctaLabel: 'Contact Us',
    ctaTo: '/contact',
    highlighted: false,
  },
];
