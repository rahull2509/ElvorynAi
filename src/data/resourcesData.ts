import type { FAQItem } from '../components/marketing/MarketingUI';

export interface DocSection {
  id: string;
  group: string;
  title: string;
  summary: string;
  paragraphs: string[];
  codeLabel?: string;
  code?: string;
  bullets?: string[];
}

export const DOC_SECTIONS: DocSection[] = [
  {
    id: 'getting-started',
    group: 'Overview',
    title: 'Getting Started',
    summary: 'How ElvorynAi is structured and how to create your first starter project.',
    paragraphs: [
      'ElvorynAi is a web application studio built with Vite, React, TypeScript, Tailwind CSS, and an Express API backend. You enter a natural-language prompt, authenticate via your workspace account, and receive editable HTML, CSS, JavaScript, and configuration files.',
      'In the current build, starter generation is powered by deterministic category-matched blueprints inside server/generator.ts rather than an external LLM call. That keeps generation fast, local, and predictable while providing clean code you can refine visually or manually.',
    ],
    bullets: [
      'Visit /landing or / to open the hero prompt composer.',
      'Sign up or sign in to create a persistent workspace session.',
      'Submit a prompt (at least 4 characters) to scaffold and open your project.',
    ],
  },
  {
    id: 'auth',
    group: 'Overview',
    title: 'Account & Authentication',
    summary: 'Native email/password auth backed by scrypt hashing and HttpOnly cookies.',
    paragraphs: [
      'Authentication is handled by /api/auth/signup, /api/auth/signin, /api/auth/signout, and /api/auth/session. Passwords are salted with 16 random bytes and hashed using Node crypto.scryptSync, verified with crypto.timingSafeEqual.',
      'Successful authentication sets an HttpOnly, SameSite=Lax session cookie named elvoryn_session (14-day maxAge). Over HTTPS, the Secure flag is automatically enabled.',
    ],
    codeLabel: 'Check session response shape',
    code: `GET /api/auth/session\n\n{\n  "authenticated": true,\n  "user": { "id": "usr_...", "name": "Builder", "email": "you@example.com", "createdAt": "..." },\n  "projectCount": 1\n}`,
  },
  {
    id: 'projects',
    group: 'Core Workflows',
    title: 'Project Creation & Blueprints',
    summary: 'How prompts map to categories and starter file bundles.',
    paragraphs: [
      'When POST /api/projects receives a prompt, inferProjectMeta() inspects keywords to assign one of 10 categories: SaaS Applications, Dashboards, Ecommerce, AI Applications, Project Management, CRM, Portfolios, Websites, Admin Panels, or Internal Tools.',
      'Calling POST /api/projects/:id/generate runs generateApplicationFiles(), producing index.html, styles.css, app.js, and elvoryn.config.json, then transitions project status from draft to ready.',
    ],
  },
  {
    id: 'workspace',
    group: 'Core Workflows',
    title: 'Workspace Usage',
    summary: 'Navigating /workspace and editing projects inside /workspace/:projectId.',
    paragraphs: [
      'Authenticated users with one or more projects are automatically routed to /workspace when visiting /. From the dashboard you can create new projects, open any saved project, or delete existing drafts.',
      'Inside the project workspace you can inspect generated files, modify visual tokens (accent color, surface color, background color, border radius, heading, and subheading), apply prompt refinements, and test inside the sandboxed preview frame.',
    ],
  },
  {
    id: 'integrations',
    group: 'Platform',
    title: 'Integrations & Storage',
    summary: 'Understanding what is built in versus configurable for production.',
    paragraphs: [
      'Local development persists data to data/db.json. In Vercel serverless deployments, server/store.ts uses os.tmpdir()/elvorynai-data/db.json, which is ephemeral across cold starts. For durable multi-user production deployments, replace the adapter functions in server/store.ts with a managed database.',
      'External LLM APIs and third-party OAuth providers are not currently wired. See /integrations for the exact status of every integration category.',
    ],
  },
  {
    id: 'troubleshooting',
    group: 'Platform',
    title: 'Troubleshooting',
    summary: 'Quick checks for common local setup and runtime issues.',
    paragraphs: [
      'If npm run dev reports EADDRINUSE on port 4100, stop the existing Node process listening on 127.0.0.1:4100 before restarting.',
      'If API calls return 401 on a fresh browser session, sign in again via the header Sign In action so the HttpOnly elvoryn_session cookie is issued. On preview issues, confirm /preview-frame.html is accessible and not blocked by custom proxy headers.',
    ],
    codeLabel: 'Verify local API health',
    code: `curl http://127.0.0.1:4100/api/health\n# { "status": "ok", "service": "elvorynai-api", "timestamp": "..." }`,
  },
];

export interface TutorialItem {
  slug: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  title: string;
  summary: string;
  duration: string;
  steps: Array<{ title: string; body: string }>;
}

export const TUTORIALS: TutorialItem[] = [
  {
    slug: 'first-project-from-prompt',
    level: 'Beginner',
    category: 'Getting Started',
    title: 'Scaffold your first web app starter from a prompt',
    summary: 'Walk through writing a focused brief, authenticating, and opening your generated files in the workspace.',
    duration: '5 min guide',
    steps: [
      { title: 'Pick or write a clear prompt', body: 'Open the landing composer at /landing or select a starter category from Explore. Mention the app type (dashboard, storefront, portfolio, CRM, or tracker) so category inference picks the right blueprint.' },
      { title: 'Authenticate without losing your draft', body: 'If you are signed out, ElvorynAi preserves your pending prompt while you sign up or sign in inside the AuthModal.' },
      { title: 'Inspect the generated bundle', body: 'Once created, you land in /workspace/:projectId with index.html, styles.css, app.js, and elvoryn.config.json ready to inspect and customize.' },
    ],
  },
  {
    slug: 'refine-with-visual-tokens',
    level: 'Beginner',
    category: 'Visual Editing',
    title: 'Customize brand colors and geometry with visual tokens',
    summary: 'Update accent color, background tone, surface cards, and corner radius without rewriting CSS by hand.',
    duration: '6 min guide',
    steps: [
      { title: 'Open Visual Controls in your project', body: 'Inside /workspace/:projectId, switch to visual token controls to see the project accent, surface, background, and radius values.' },
      { title: 'Update tokens and save', body: 'Changes call PATCH /api/projects/:id, which runs applyVisualTokensToFiles() to synchronize CSS variables inside styles.css and elvoryn.config.json.' },
      { title: 'Verify inside the live preview', body: 'Reload or watch the sandboxed preview frame update to confirm readability and spacing across desktop and mobile sizes.' },
    ],
  },
  {
    slug: 'prompt-refinement-commands',
    level: 'Intermediate',
    category: 'Workflows',
    title: 'Use refinement instructions effectively',
    summary: 'Learn the exact color, corner radius, heading, and section patterns supported by refineProjectWithPrompt().',
    duration: '7 min guide',
    steps: [
      { title: 'Change accent palettes', body: 'Include color keywords such as cobalt, blue, jade, emerald, vermilion, orange, amber, purple, or black to switch the project accent token.' },
      { title: 'Adjust geometry style', body: 'Use "sharp" or "square" for a 4px architectural radius, or "round", "pill", or "soft" for a 22px radius.' },
      { title: 'Rename headings or append a module', body: 'Phrases like "Rename title to Ops Pulse" update the main heading, while "Add a custom KPI highlight" injects a styled section into index.html.' },
    ],
  },
  {
    slug: 'understand-csp-and-preview-isolation',
    level: 'Advanced',
    category: 'Architecture',
    title: 'Configure Content Security Policy & preview isolation',
    summary: 'Inspect how ElvorynAi separates strict app CSP rules from the sandboxed /preview-frame.html runner.',
    duration: '10 min guide',
    steps: [
      { title: 'Review the host CSP header', body: 'Both server/app.ts and vercel.json enforce strict script-src, object-src none, frame-ancestors none, and require-trusted-types-for script on main routes.' },
      { title: 'Review the preview frame policy', body: 'The /preview-frame.html route applies a separate frame-ancestors self policy and default-src none so generated HTML/CSS/JS runs isolated from the host session.' },
      { title: 'Test headers locally before deploying', body: 'Run npm run build and inspect response headers on / and /preview-frame.html to verify policies match after any edits.' },
    ],
  },
];

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  paragraphs: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'inside-elvorynai-blueprint-architecture',
    category: 'Engineering',
    title: 'Why we started ElvorynAi with deterministic blueprints',
    excerpt: 'An honest look at why predictable HTML/CSS/JS starter bundles make a strong foundation before layering external AI models.',
    author: 'ElvorynAi Team (Editorial Draft)',
    date: '2026-12-29',
    readTime: '4 min read',
    featured: true,
    paragraphs: [
      'NOTE: This article is an initial editorial draft prepared for review, not an externally published press release.',
      'Many prototyping tools jump straight to opaque generation pipelines that break easily when you ask for a small color or layout tweak. In this initial release of ElvorynAi, we built the core workspace around deterministic category-matched blueprints.',
      'Every project yields clean index.html, styles.css, app.js, and elvoryn.config.json files backed by shared visual tokens. Changing a brand accent color, surface tone, or corner radius updates both the preview stylesheet and configuration deterministically.',
      'As the platform evolves, external LLM adapters can slot cleanly behind POST /api/projects/:id/generate and POST /api/projects/:id/refine without replacing the workspace editor, auth boundary, or preview sandbox.',
    ],
  },
  {
    slug: 'designing-with-electric-blue-and-warm-ivory',
    category: 'Design System',
    title: 'Balancing electric blue and warm ivory in developer tools',
    excerpt: 'How centralized tokens keep a bright light-mode interface cohesive, readable, and WCAG AA accessible.',
    author: 'ElvorynAi Team (Editorial Draft)',
    date: '2026-12-29',
    readTime: '3 min read',
    paragraphs: [
      'NOTE: This article is an initial editorial draft prepared for review.',
      'Developer products often default to dark neon dashboards. ElvorynAi takes the opposite direction: warm alabaster (#F7F5F0) and limestone (#EFECE4) surfaces paired with confident cobalt blue (#2266EE / #1B4DB8) and restrained vermilion-orange highlights (#D94B26 / #B93515).',
      'Keeping every muted label at #4A4E5D or darker ensures body copy and navigation links stay crisp and legible while letting primary CTAs and generated UI previews carry the visual weight.',
    ],
  },
  {
    slug: 'hardening-csp-and-trusted-types-in-vite',
    category: 'Security',
    title: 'Shipping CSP, Trusted Types, and isolated previews together',
    excerpt: 'Practical notes from securing a Vite SPA alongside an embedded code preview frame.',
    author: 'ElvorynAi Team (Editorial Draft)',
    date: '2026-12-27',
    readTime: '5 min read',
    paragraphs: [
      'NOTE: This article is an initial editorial draft prepared for review.',
      'Securing an application builder presents a classic tension: the host workspace needs a strict Content Security Policy, while user-generated HTML/CSS/JS inside a preview needs to render smoothly.',
      'We solved this by assigning /preview-frame.html its own restrictive CSP policy with frame-ancestors self and default-src none, while enforcing frame-ancestors none and require-trusted-types-for script across the primary ElvorynAi application.',
    ],
  },
];

export interface ApiEndpointDoc {
  id: string;
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  path: string;
  group: string;
  visibility: 'Public' | 'Session Required';
  summary: string;
  requestExample?: string;
  responseExample: string;
  errors: string[];
}

// Verified directly against server/app.ts
export const API_ENDPOINTS: ApiEndpointDoc[] = [
  {
    id: 'health',
    method: 'GET',
    path: '/api/health',
    group: 'System',
    visibility: 'Public',
    summary: 'Service health check confirming API availability and server timestamp.',
    responseExample: `{\n  "status": "ok",\n  "service": "elvorynai-api",\n  "timestamp": "2026-12-29T17:00:00.000Z"\n}`,
    errors: ['500 Internal Server Error'],
  },
  {
    id: 'session',
    method: 'GET',
    path: '/api/auth/session',
    group: 'Authentication',
    visibility: 'Public',
    summary: 'Inspects the HttpOnly elvoryn_session cookie (or Bearer token) and returns authentication state and project count.',
    responseExample: `{\n  "authenticated": false,\n  "user": null,\n  "projectCount": 0\n}`,
    errors: [],
  },
  {
    id: 'signup',
    method: 'POST',
    path: '/api/auth/signup',
    group: 'Authentication',
    visibility: 'Public',
    summary: 'Creates a new user account, hashes the password with scrypt, and issues a 14-day HttpOnly session cookie.',
    requestExample: `{\n  "name": "Aarav Patel",\n  "email": "aarav@example.com",\n  "password": "your-password-min-6-chars"\n}`,
    responseExample: `{\n  "authenticated": true,\n  "user": { "id": "usr_...", "name": "Aarav Patel", "email": "aarav@example.com", "createdAt": "..." },\n  "projectCount": 0\n}`,
    errors: ['400 Validation error', '409 Email already exists'],
  },
  {
    id: 'signin',
    method: 'POST',
    path: '/api/auth/signin',
    group: 'Authentication',
    visibility: 'Public',
    summary: 'Verifies email/password credentials and issues an HttpOnly session cookie.',
    requestExample: `{\n  "email": "aarav@example.com",\n  "password": "your-password"\n}`,
    responseExample: `{\n  "authenticated": true,\n  "user": { "id": "usr_...", "name": "Aarav Patel", "email": "aarav@example.com", "createdAt": "..." },\n  "projectCount": 2\n}`,
    errors: ['400 Email and password required', '401 Invalid email or password'],
  },
  {
    id: 'signout',
    method: 'POST',
    path: '/api/auth/signout',
    group: 'Authentication',
    visibility: 'Public',
    summary: 'Deletes the active server session record and clears the elvoryn_session cookie.',
    responseExample: `{ "ok": true }`,
    errors: [],
  },
  {
    id: 'list-projects',
    method: 'GET',
    path: '/api/projects',
    group: 'Projects',
    visibility: 'Session Required',
    summary: 'Lists all projects owned by the authenticated user, sorted newest update first.',
    responseExample: `{ "projects": [ /* Project[] */ ] }`,
    errors: ['401 Authentication required'],
  },
  {
    id: 'create-project',
    method: 'POST',
    path: '/api/projects',
    group: 'Projects',
    visibility: 'Session Required',
    summary: 'Creates a new draft project record from a prompt (minimum 4 characters) and infers its category.',
    requestExample: `{\n  "prompt": "Build a modern SaaS analytics dashboard",\n  "name": "PulseMetrics"\n}`,
    responseExample: `{ "project": { "id": "prj_...", "status": "draft", "category": "Dashboards", "files": [] } }`,
    errors: ['400 Prompt too short', '401 Authentication required'],
  },
  {
    id: 'generate-project',
    method: 'POST',
    path: '/api/projects/:id/generate',
    group: 'Projects',
    visibility: 'Session Required',
    summary: 'Runs deterministic blueprint generation for the project and sets status to ready.',
    requestExample: `{ "prompt": "Optional override prompt" }`,
    responseExample: `{ "project": { "id": "prj_...", "status": "ready", "files": [ /* 4 ProjectFile items */ ] } }`,
    errors: ['401 Authentication required', '404 Project not found'],
  },
  {
    id: 'refine-project',
    method: 'POST',
    path: '/api/projects/:id/refine',
    group: 'Projects',
    visibility: 'Session Required',
    summary: 'Applies keyword-driven refinement instructions (colors, radius, title, new section) to project files and visual tokens.',
    requestExample: `{ "instruction": "Switch accent color to emerald and use rounded corners" }`,
    responseExample: `{ "project": { "id": "prj_...", "visualTokens": { "accentColor": "#0F8A64", "borderRadius": 22 } } }`,
    errors: ['400 Empty instruction', '401 Authentication required', '404 Project not found'],
  },
  {
    id: 'get-project',
    method: 'GET',
    path: '/api/projects/:id',
    group: 'Projects',
    visibility: 'Session Required',
    summary: 'Fetches a single project owned by the authenticated user.',
    responseExample: `{ "project": { "id": "prj_...", "name": "...", "files": [] } }`,
    errors: ['401 Authentication required', '404 Project not found'],
  },
  {
    id: 'update-project',
    method: 'PATCH',
    path: '/api/projects/:id',
    group: 'Projects',
    visibility: 'Session Required',
    summary: 'Updates project name, edited files, or visual tokens. Automatically syncs CSS variables when visualTokens are sent without files.',
    requestExample: `{ "name": "Updated Name", "visualTokens": { "accentColor": "#2266EE", "borderRadius": 14 } }`,
    responseExample: `{ "project": { "id": "prj_...", "name": "Updated Name" } }`,
    errors: ['401 Authentication required', '404 Project not found'],
  },
  {
    id: 'delete-project',
    method: 'DELETE',
    path: '/api/projects/:id',
    group: 'Projects',
    visibility: 'Session Required',
    summary: 'Deletes a project owned by the authenticated user.',
    responseExample: `{ "ok": true }`,
    errors: ['401 Authentication required', '404 Project not found'],
  },
  {
    id: 'contact',
    method: 'POST',
    path: '/api/contact',
    group: 'Contact',
    visibility: 'Public',
    summary: 'Validates and stores a contact inquiry in the backend store. Rate-limited to 5 submissions per 15 minutes per IP with a honeypot spam field.',
    requestExample: `{\n  "name": "Aarav Patel",\n  "email": "aarav@example.com",\n  "subject": "Enterprise setup question",\n  "message": "Interested in discussing database persistence options."\n}`,
    responseExample: `{\n  "ok": true,\n  "id": "cnt_...",\n  "receivedAt": "2026-12-29T17:00:00.000Z"\n}`,
    errors: ['400 Validation error', '429 Rate limit exceeded'],
  },
];

export const ALL_FAQS: FAQItem[] = [
  {
    id: 'gen-1',
    category: 'General',
    question: 'What is ElvorynAi?',
    answer: 'ElvorynAi is a web application studio that turns short natural-language prompts into editable HTML, CSS, JavaScript, and configuration starter files inside a live preview workspace.',
  },
  {
    id: 'gen-2',
    category: 'General',
    question: 'Do example concepts in the Showcase Gallery represent customer deployments?',
    answer: 'No. Showcase Gallery entries and Explore category previews are illustrative sample concepts with starter prompts to help you kick off your own workspace draft.',
  },
  {
    id: 'acc-1',
    category: 'Account & Authentication',
    question: 'How does authentication work?',
    answer: 'Accounts use native email/password sign-up and sign-in backed by salted scrypt password hashing and a 14-day HttpOnly session cookie (elvoryn_session).',
  },
  {
    id: 'acc-2',
    category: 'Account & Authentication',
    question: 'What happens to my prompt if I am not signed in?',
    answer: 'Your draft prompt is preserved in client state while the AuthModal opens. After you sign up or sign in, ElvorynAi automatically creates and generates the project and navigates to /workspace/:projectId.',
  },
  {
    id: 'prj-1',
    category: 'Projects & Workspace',
    question: 'Where are my projects stored?',
    answer: 'Each project and its files are saved via the backend store (data/db.json locally, or temporary serverless storage on Vercel). For durable production hosting, swap server/store.ts for a managed database.',
  },
  {
    id: 'prj-2',
    category: 'Projects & Workspace',
    question: 'Can I edit generated code directly?',
    answer: 'Yes. You can inspect and modify index.html, styles.css, app.js, and elvoryn.config.json inside the workspace and save changes with PATCH /api/projects/:id.',
  },
  {
    id: 'ai-1',
    category: 'AI Features',
    question: 'Does the current version call an external LLM API?',
    answer: 'No. Current generation and refinement run through deterministic blueprint templates and keyword matching in server/generator.ts. External LLM providers can be integrated behind the same endpoints later.',
  },
  {
    id: 'ai-2',
    category: 'AI Features',
    question: 'Which refinement instructions are supported today?',
    answer: 'You can change accent colors by keyword, switch corner radii (sharp/square vs round/pill/soft), rename headings/titles, and append custom highlight sections.',
  },
  {
    id: 'int-1',
    category: 'Integrations',
    question: 'Which integrations are active right now?',
    answer: 'Built-in components include the blueprint engine, file-backed JSON store, Express REST API, HttpOnly cookie auth, sandboxed preview runner, and Vercel serverless configuration. Check /integrations for full status.',
  },
  {
    id: 'prc-1',
    category: 'Pricing & Billing',
    question: 'Is there an active paid plan or credit system?',
    answer: 'No payment gateway, subscription tier, or credit deduction logic is active in the current build. The /pricing page presents a clearly labeled configurable structure pending business confirmation.',
  },
  {
    id: 'sup-1',
    category: 'Technical Support',
    question: 'How can I reach the team with feedback or technical questions?',
    answer: 'Submit a message through the /contact form, which validates your request and persists it through POST /api/contact with rate limiting.',
  },
];
