import type { Project, ProjectCategory, ProjectFile, VisualTokens } from './types.js';

interface BlueprintSpec {
  category: ProjectCategory;
  name: string;
  accentColor: string;
  surfaceColor: string;
  backgroundColor: string;
  headingText: string;
  subheadingText: string;
  navItems: string[];
  metrics: Array<{ label: string; value: string; delta: string }>;
  items: Array<{ id: string; title: string; subtitle: string; tag: string; value: string }>;
  actionLabel: string;
  itemNoun: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function titleCase(str: string): string {
  return str
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function inferProjectMeta(prompt: string): { name: string; category: ProjectCategory } {
  const lower = prompt.toLowerCase();

  let category: ProjectCategory = 'Websites';
  if (lower.includes('crm') || lower.includes('sales') || lower.includes('pipeline')) {
    category = 'CRM';
  } else if (lower.includes('ecommerce') || lower.includes('store') || lower.includes('shop') || lower.includes('commerce')) {
    category = 'Ecommerce';
  } else if (lower.includes('dashboard') || lower.includes('analytics') || lower.includes('metrics') || lower.includes('finance')) {
    category = 'Dashboards';
  } else if (lower.includes('project management') || lower.includes('kanban') || lower.includes('task') || lower.includes('sprint')) {
    category = 'Project Management';
  } else if (lower.includes('portfolio') || lower.includes('agency') || lower.includes('studio')) {
    category = 'Portfolios';
  } else if (lower.includes('admin') || lower.includes('moderator') || lower.includes('console')) {
    category = 'Admin Panels';
  } else if (lower.includes('ai') || lower.includes('assistant') || lower.includes('chat') || lower.includes('agent')) {
    category = 'AI Applications';
  } else if (lower.includes('internal') || lower.includes('inventory') || lower.includes('ops')) {
    category = 'Internal Tools';
  } else if (lower.includes('saas') || lower.includes('platform') || lower.includes('subscription')) {
    category = 'SaaS Applications';
  }

  const cleaned = prompt
    .replace(/^(build|create|make|design|develop|generate)\s+(a|an|the)?\s*/i, '')
    .replace(/^(modern|responsive|clean|simple|ai-powered|interactive)\s+/i, '')
    .trim();

  const words = cleaned.split(/\s+/).slice(0, 4).join(' ');
  const name = words.length > 2 ? titleCase(words.replace(/[.,!?]+$/, '')) : `${category} Studio`;

  return { name, category };
}

function buildBlueprint(prompt: string, name: string, category: ProjectCategory): BlueprintSpec {
  switch (category) {
    case 'Dashboards':
    case 'SaaS Applications':
      return {
        category,
        name,
        accentColor: '#2353E8',
        surfaceColor: '#FFFFFF',
        backgroundColor: '#F5F6FA',
        headingText: name,
        subheadingText: `Real-time operational overview built from: "${prompt}"`,
        navItems: ['Overview', 'Cohorts', 'Revenue', 'Reports'],
        metrics: [
          { label: 'Active Workspaces', value: '1,482', delta: '+14.2%' },
          { label: 'Net Retention', value: '118.4%', delta: '+3.1%' },
          { label: 'Median Response', value: '142 ms', delta: '-18 ms' },
          { label: 'Monthly Volume', value: '$84,920', delta: '+21.6%' },
        ],
        items: [
          { id: '1', title: 'Enterprise Usage Cohort', subtitle: '48 active seats · Automated daily sync', tag: 'Healthy', value: '$18,400' },
          { id: '2', title: 'Growth Plan Funnel', subtitle: 'Conversion across onboarding flows', tag: 'Rising', value: '34.8%' },
          { id: '3', title: 'API Latency Watchlist', subtitle: 'Edge workers in EU & US-East', tag: 'Optimal', value: '99.98%' },
          { id: '4', title: 'Quarterly Forecast', subtitle: 'Projected expansion revenue', tag: 'On Track', value: '$264K' },
        ],
        actionLabel: 'Add Report View',
        itemNoun: 'metric report',
      };
    case 'Ecommerce':
      return {
        category,
        name,
        accentColor: '#E8522E',
        surfaceColor: '#FFFFFF',
        backgroundColor: '#F7F4EF',
        headingText: name,
        subheadingText: `Curated storefront & interactive cart generated from: "${prompt}"`,
        navItems: ['New Arrivals', 'Objects', 'Editorial', 'Bag'],
        metrics: [
          { label: 'Featured Pieces', value: '24', delta: 'Season 04' },
          { label: 'Fulfillment', value: 'Same Day', delta: 'Verified' },
          { label: 'Cart Items', value: '0', delta: 'Interactive' },
          { label: 'Catalog Rating', value: '4.9 / 5', delta: 'Curated' },
        ],
        items: [
          { id: '1', title: 'Architectural Desk Lamp', subtitle: 'Anodized aluminum · Warm 2700K diffuser', tag: 'In Stock', value: '$240' },
          { id: '2', title: 'Merino Studio Throw', subtitle: 'Woven natural wool · Sand & slate palette', tag: 'Limited', value: '$165' },
          { id: '3', title: 'Ceramic Pour-Over Set', subtitle: 'Hand-glazed stoneware carafe & dripper', tag: 'Bestseller', value: '$98' },
          { id: '4', title: 'Modular Leather Folio', subtitle: 'Vegetable-tanned sleeve for 14" devices', tag: 'New', value: '$145' },
        ],
        actionLabel: 'Add Custom Product',
        itemNoun: 'product',
      };
    case 'Project Management':
    case 'Internal Tools':
      return {
        category,
        name,
        accentColor: '#0F8A64',
        surfaceColor: '#FFFFFF',
        backgroundColor: '#F4F6F5',
        headingText: name,
        subheadingText: `Focused execution workspace generated from: "${prompt}"`,
        navItems: ['Board', 'Timeline', 'Backlog', 'Team'],
        metrics: [
          { label: 'Sprint Progress', value: '72%', delta: '18 / 25 tasks' },
          { label: 'In Review', value: '5', delta: 'Ready' },
          { label: 'Cycle Time', value: '2.4 days', delta: '-0.6d' },
          { label: 'Milestones', value: '3 Active', delta: 'On Schedule' },
        ],
        items: [
          { id: '1', title: 'Design interactive onboarding flow', subtitle: 'Product Design · Assigned to Maya', tag: 'In Progress', value: 'High' },
          { id: '2', title: 'Optimize workspace query caching', subtitle: 'Platform Engineering · Assigned to Alex', tag: 'Review', value: 'Critical' },
          { id: '3', title: 'Ship responsive mobile drawer', subtitle: 'Frontend · Assigned to Jordan', tag: 'Done', value: 'Medium' },
          { id: '4', title: 'Prepare release changelog notes', subtitle: 'Operations · Assigned to Priya', tag: 'Planned', value: 'Low' },
        ],
        actionLabel: 'Add Task',
        itemNoun: 'task',
      };
    case 'CRM':
      return {
        category,
        name,
        accentColor: '#2353E8',
        surfaceColor: '#FFFFFF',
        backgroundColor: '#F6F7FB',
        headingText: name,
        subheadingText: `AI-assisted pipeline & relationship tracker built from: "${prompt}"`,
        navItems: ['Pipeline', 'Accounts', 'Signals', 'Forecast'],
        metrics: [
          { label: 'Weighted Pipeline', value: '$412,500', delta: '+19%' },
          { label: 'Active Deals', value: '28', delta: '6 closing' },
          { label: 'Win Rate', value: '36.4%', delta: '+4.2%' },
          { label: 'Follow-ups Due', value: '4', delta: 'Today' },
        ],
        items: [
          { id: '1', title: 'Northstar Logistics — Annual Platform', subtitle: 'VP Engineering engaged · Security review complete', tag: 'Proposal', value: '$68,000' },
          { id: '2', title: 'Kestrel Biotech — Team Expansion', subtitle: 'Pilot workspace active with 22 seats', tag: 'Negotiation', value: '$94,000' },
          { id: '3', title: 'Helios Energy — Analytics Suite', subtitle: 'Technical demo scheduled Thursday', tag: 'Discovery', value: '$42,000' },
          { id: '4', title: 'Solstice Retail — Multi-Region', subtitle: 'Procurement sign-off pending', tag: 'Closing', value: '$125,000' },
        ],
        actionLabel: 'Add Deal',
        itemNoun: 'deal',
      };
    case 'Portfolios':
      return {
        category,
        name,
        accentColor: '#12131A',
        surfaceColor: '#FFFFFF',
        backgroundColor: '#F7F5F0',
        headingText: name,
        subheadingText: `Editorial portfolio & selected works generated from: "${prompt}"`,
        navItems: ['Selected Work', 'Practice', 'Journal', 'Contact'],
        metrics: [
          { label: 'Featured Works', value: '12', delta: '2023–2026' },
          { label: 'Disciplines', value: '4', delta: 'Digital & Print' },
          { label: 'Availability', value: 'Open', delta: 'Q1 Booking' },
          { label: 'Location', value: 'Remote', delta: 'Worldwide' },
        ],
        items: [
          { id: '1', title: 'Monolith Spatial Identity', subtitle: 'Brand architecture & interactive exhibition site', tag: 'Web & Identity', value: '2026' },
          { id: '2', title: 'Vespera Sound Engine', subtitle: 'WebGL acoustic synthesizer interface', tag: 'Interactive', value: '2025' },
          { id: '3', title: 'Kanso Architectural Press', subtitle: 'Editorial reading system & archive', tag: 'Publishing', value: '2025' },
          { id: '4', title: 'Lumen Robotics System', subtitle: 'Design language & industrial typography', tag: 'Product', value: '2024' },
        ],
        actionLabel: 'Add Case Study',
        itemNoun: 'project',
      };
    default:
      return {
        category,
        name,
        accentColor: '#E8522E',
        surfaceColor: '#FFFFFF',
        backgroundColor: '#F7F5F0',
        headingText: name,
        subheadingText: `Interactive web application generated from: "${prompt}"`,
        navItems: ['Workspace', 'Modules', 'Activity', 'Settings'],
        metrics: [
          { label: 'Active Modules', value: '6', delta: 'Live' },
          { label: 'Response Time', value: '38 ms', delta: 'Fast' },
          { label: 'Saved Items', value: '4', delta: 'Editable' },
          { label: 'Layout Mode', value: 'Responsive', delta: 'Verified' },
        ],
        items: [
          { id: '1', title: 'Primary Workflow Engine', subtitle: 'Core interactive state & live filtering', tag: 'Active', value: 'v1.0' },
          { id: '2', title: 'Smart Assistant Stream', subtitle: 'Contextual actions and structured output', tag: 'Ready', value: 'Online' },
          { id: '3', title: 'Modular Surface System', subtitle: 'Editable visual tokens & responsive layout', tag: 'Synced', value: 'Custom' },
          { id: '4', title: 'Exportable Configuration', subtitle: 'Clean HTML, CSS, and JavaScript files', tag: 'Clean', value: '100%' },
        ],
        actionLabel: 'Add Item',
        itemNoun: 'item',
      };
  }
}

export function renderFilesFromState(
  spec: {
    name: string;
    category: ProjectCategory;
    prompt: string;
    navItems: string[];
    metrics: Array<{ label: string; value: string; delta: string }>;
    items: Array<{ id: string; title: string; subtitle: string; tag: string; value: string }>;
    actionLabel: string;
    itemNoun: string;
  },
  tokens: VisualTokens
): ProjectFile[] {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(tokens.headingText)}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">
        <span class="brand-dot"></span>
        <strong>${escapeHtml(spec.name)}</strong>
        <span class="pill">${escapeHtml(spec.category)}</span>
      </div>
      <nav class="nav" id="nav-tabs">
        ${spec.navItems
          .map(
            (item, idx) =>
              `<button class="nav-btn${idx === 0 ? ' active' : ''}" data-tab="${escapeHtml(item)}">${escapeHtml(item)}</button>`
          )
          .join('\n        ')}
      </nav>
    </header>

    <main class="content">
      <section class="hero-card">
        <div>
          <p class="eyebrow">Generated by ElvorynAi</p>
          <h1 id="hero-heading">${escapeHtml(tokens.headingText)}</h1>
          <p class="subtitle" id="hero-subheading">${escapeHtml(tokens.subheadingText)}</p>
        </div>
        <div class="hero-actions">
          <input id="search-input" class="search" type="search" placeholder="Filter ${escapeHtml(spec.itemNoun)}s..." />
          <button id="add-btn" class="primary-btn">${escapeHtml(spec.actionLabel)}</button>
        </div>
      </section>

      <section class="metrics-grid" id="metrics-grid">
        ${spec.metrics
          .map(
            (m) => `<article class="metric-card">
          <span class="metric-label">${escapeHtml(m.label)}</span>
          <strong class="metric-value">${escapeHtml(m.value)}</strong>
          <span class="metric-delta">${escapeHtml(m.delta)}</span>
        </article>`
          )
          .join('\n        ')}
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h2 id="active-tab-title">${escapeHtml(spec.navItems[0] || 'Overview')}</h2>
            <p class="panel-sub">Click any item to toggle status or add a new ${escapeHtml(spec.itemNoun)}.</p>
          </div>
          <span class="count-badge" id="item-count">${spec.items.length} items</span>
        </div>
        <div class="items-list" id="items-list"></div>
      </section>
    </main>
  </div>
  <script src="app.js"></script>
</body>
</html>`;

  const css = `:root {
  --accent: ${tokens.accentColor};
  --bg: ${tokens.backgroundColor};
  --surface: ${tokens.surfaceColor};
  --ink: #12131A;
  --muted: #585D6E;
  --border: rgba(18, 19, 26, 0.1);
  --radius: ${tokens.borderRadius}px;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.5;
  padding: 20px;
}

.app-shell {
  max-width: 1080px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.topbar {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 14px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
}

.brand-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: var(--accent);
}

.pill {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: var(--accent);
}

.nav {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.nav-btn {
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted);
  font-size: 13px;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: calc(var(--radius) * 0.65);
  cursor: pointer;
  transition: all 0.18s ease;
}

.nav-btn.active,
.nav-btn:hover {
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--accent);
}

.hero-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
}

.eyebrow {
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 6px;
}

h1 {
  font-size: clamp(24px, 3vw, 34px);
  letter-spacing: -0.02em;
  margin-bottom: 6px;
}

.subtitle {
  color: var(--muted);
  font-size: 14px;
  max-width: 560px;
}

.hero-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.search {
  border: 1px solid var(--border);
  border-radius: calc(var(--radius) * 0.7);
  padding: 10px 14px;
  font-size: 13px;
  min-width: 210px;
  background: var(--bg);
  color: var(--ink);
}

.primary-btn {
  border: none;
  background: var(--accent);
  color: #FFFFFF;
  font-weight: 600;
  font-size: 13px;
  padding: 10px 16px;
  border-radius: calc(var(--radius) * 0.7);
  cursor: pointer;
  transition: transform 0.15s ease, opacity 0.15s ease;
}

.primary-btn:hover {
  opacity: 0.92;
  transform: translateY(-1px);
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 14px;
}

.metric-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.metric-label {
  font-size: 12px;
  color: var(--muted);
}

.metric-value {
  font-size: 24px;
  letter-spacing: -0.02em;
}

.metric-delta {
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
}

.panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 12px;
}

.panel-header h2 {
  font-size: 17px;
}

.panel-sub {
  font-size: 13px;
  color: var(--muted);
}

.count-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--bg);
  border: 1px solid var(--border);
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 16px;
  border-radius: calc(var(--radius) * 0.75);
  border: 1px solid var(--border);
  background: var(--bg);
  cursor: pointer;
  transition: border-color 0.15s ease, transform 0.15s ease;
}

.item-row:hover {
  border-color: var(--accent);
  transform: translateX(2px);
}

.item-row.done {
  opacity: 0.65;
}

.item-title {
  font-weight: 600;
  font-size: 14px;
}

.item-sub {
  font-size: 12px;
  color: var(--muted);
}

.item-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tag {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: var(--accent);
}

.val {
  font-weight: 700;
  font-size: 14px;
}`;

  const js = `const initialItems = ${JSON.stringify(spec.items, null, 2)};

let state = {
  items: [...initialItems],
  query: '',
  activeTab: ${JSON.stringify(spec.navItems[0] || 'Overview')},
};

function render() {
  const list = document.getElementById('items-list');
  const count = document.getElementById('item-count');
  const title = document.getElementById('active-tab-title');
  if (!list || !count || !title) return;

  title.textContent = state.activeTab;
  const filtered = state.items.filter((item) =>
    (item.title + ' ' + item.subtitle + ' ' + item.tag)
      .toLowerCase()
      .includes(state.query.toLowerCase())
  );
  count.textContent = filtered.length + ' items';

  list.innerHTML = filtered
    .map(
      (item) => \`
      <div class="item-row \${item.completed ? 'done' : ''}" data-id="\${item.id}">
        <div>
          <div class="item-title">\${item.title}</div>
          <div class="item-sub">\${item.subtitle}</div>
        </div>
        <div class="item-right">
          <span class="tag">\${item.completed ? 'Completed' : item.tag}</span>
          <span class="val">\${item.value}</span>
        </div>
      </div>\`
    )
    .join('');

  list.querySelectorAll('.item-row').forEach((row) => {
    row.addEventListener('click', () => {
      const id = row.getAttribute('data-id');
      state.items = state.items.map((it) =>
        it.id === id ? { ...it, completed: !it.completed } : it
      );
      render();
    });
  });
}

document.getElementById('search-input')?.addEventListener('input', (e) => {
  state.query = e.target.value || '';
  render();
});

document.getElementById('add-btn')?.addEventListener('click', () => {
  const nextNum = state.items.length + 1;
  state.items.unshift({
    id: String(Date.now()),
    title: 'New ${spec.itemNoun} #' + nextNum,
    subtitle: 'Created interactively in ' + state.activeTab,
    tag: 'New',
    value: 'Active',
  });
  render();
});

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeTab = btn.getAttribute('data-tab') || 'Overview';
    render();
  });
});

render();`;

  const config = JSON.stringify(
    {
      name: spec.name,
      category: spec.category,
      prompt: spec.prompt,
      visualTokens: tokens,
      generatedBy: 'ElvorynAi',
    },
    null,
    2
  );

  return [
    { path: 'index.html', language: 'html', content: html },
    { path: 'styles.css', language: 'css', content: css },
    { path: 'app.js', language: 'javascript', content: js },
    { path: 'elvoryn.config.json', language: 'json', content: config },
  ];
}

export function generateApplicationFiles(prompt: string, name: string, category: ProjectCategory): {
  files: ProjectFile[];
  visualTokens: VisualTokens;
  summary: string;
} {
  const bp = buildBlueprint(prompt, name, category);
  const visualTokens: VisualTokens = {
    accentColor: bp.accentColor,
    surfaceColor: bp.surfaceColor,
    backgroundColor: bp.backgroundColor,
    borderRadius: 14,
    headingText: bp.headingText,
    subheadingText: bp.subheadingText,
  };

  const files = renderFilesFromState(
    {
      name: bp.name,
      category: bp.category,
      prompt,
      navItems: bp.navItems,
      metrics: bp.metrics,
      items: bp.items,
      actionLabel: bp.actionLabel,
      itemNoun: bp.itemNoun,
    },
    visualTokens
  );

  const summary = `Generated "${bp.name}" (${bp.category}) with 4 editable files: index.html, styles.css, app.js, and elvoryn.config.json. You can inspect the live interactive preview, tweak visual tokens, edit source code directly, or ask me to refine any part of the interface.`;

  return { files, visualTokens, summary };
}

export function applyVisualTokensToFiles(files: ProjectFile[], tokens: VisualTokens): ProjectFile[] {
  return files.map((file) => {
    if (file.path === 'styles.css') {
      const updated = file.content
        .replace(/--accent:\s*[^;]+;/, `--accent: ${tokens.accentColor};`)
        .replace(/--bg:\s*[^;]+;/, `--bg: ${tokens.backgroundColor};`)
        .replace(/--surface:\s*[^;]+;/, `--surface: ${tokens.surfaceColor};`)
        .replace(/--radius:\s*[^;]+;/, `--radius: ${tokens.borderRadius}px;`);
      return { ...file, content: updated };
    }
    if (file.path === 'index.html') {
      const updated = file.content
        .replace(
          /<h1 id="hero-heading">[\s\S]*?<\/h1>/,
          `<h1 id="hero-heading">${escapeHtml(tokens.headingText)}</h1>`
        )
        .replace(
          /<p class="subtitle" id="hero-subheading">[\s\S]*?<\/p>/,
          `<p class="subtitle" id="hero-subheading">${escapeHtml(tokens.subheadingText)}</p>`
        );
      return { ...file, content: updated };
    }
    if (file.path === 'elvoryn.config.json') {
      try {
        const parsed = JSON.parse(file.content);
        parsed.visualTokens = tokens;
        return { ...file, content: JSON.stringify(parsed, null, 2) };
      } catch {
        return file;
      }
    }
    return file;
  });
}

export function refineProjectWithPrompt(
  project: Project,
  instruction: string
): {
  files: ProjectFile[];
  visualTokens: VisualTokens;
  reply: string;
  changedFiles: string[];
} {
  const lower = instruction.toLowerCase();
  const nextTokens: VisualTokens = { ...project.visualTokens };
  let nextFiles = project.files.map((f) => ({ ...f }));
  const changed = new Set<string>();
  const notes: string[] = [];

  // Color changes
  const colorMap: Record<string, string> = {
    green: '#0F8A64',
    emerald: '#0F8A64',
    jade: '#0F8A64',
    blue: '#2353E8',
    cobalt: '#2353E8',
    red: '#E8522E',
    coral: '#E8522E',
    orange: '#E8522E',
    vermilion: '#E8522E',
    amber: '#D98A1A',
    gold: '#D98A1A',
    purple: '#6D3CE8',
    violet: '#6D3CE8',
    black: '#12131A',
    slate: '#1E293B',
  };

  for (const [colorWord, hex] of Object.entries(colorMap)) {
    if (lower.includes(colorWord)) {
      nextTokens.accentColor = hex;
      changed.add('styles.css');
      changed.add('elvoryn.config.json');
      notes.push(`Updated the primary accent palette to ${colorWord} (${hex}).`);
      break;
    }
  }

  // Radius / rounded style changes
  if (lower.includes('sharp') || lower.includes('square')) {
    nextTokens.borderRadius = 4;
    changed.add('styles.css');
    notes.push('Adjusted component corners to a crisp architectural 4px radius.');
  } else if (lower.includes('round') || lower.includes('pill') || lower.includes('soft')) {
    nextTokens.borderRadius = 22;
    changed.add('styles.css');
    notes.push('Softened card and button geometry to a 22px radius.');
  }

  // Title / heading change
  const titleMatch = instruction.match(/(?:title|heading|rename|call it)\s+(?:to\s+)?["']?([^"'\n.]{3,60})["']?/i);
  if (titleMatch && titleMatch[1]) {
    nextTokens.headingText = titleMatch[1].trim();
    changed.add('index.html');
    changed.add('elvoryn.config.json');
    notes.push(`Updated main heading to "${nextTokens.headingText}".`);
  }

  // Apply token updates first
  nextFiles = applyVisualTokensToFiles(nextFiles, nextTokens);

  // Add a custom card / section / metric if requested
  if (lower.includes('add') || lower.includes('include') || lower.includes('feature') || lower.includes('section')) {
    const htmlFile = nextFiles.find((f) => f.path === 'index.html');
    if (htmlFile) {
      const featureLabel = instruction.replace(/^(please\s+)?(add|include)\s+(a|an|the)?\s*/i, '').trim();
      const shortLabel = featureLabel.slice(0, 48) || 'Custom Highlight';
      const injection = `
      <section class="panel" style="border-left: 3px solid var(--accent);">
        <div class="panel-header">
          <div>
            <h2>${escapeHtml(titleCase(shortLabel))}</h2>
            <p class="panel-sub">Added via ElvorynAi refinement prompt.</p>
          </div>
          <span class="tag">Updated</span>
        </div>
      </section>
    </main>`;
      if (htmlFile.content.includes('</main>')) {
        htmlFile.content = htmlFile.content.replace('</main>', injection);
        changed.add('index.html');
        notes.push(`Added a new "${titleCase(shortLabel)}" module to index.html.`);
      }
    }
  }

  // Fallback general refinement if no specific pattern matched
  if (notes.length === 0) {
    nextTokens.subheadingText = `Refined view: ${instruction.slice(0, 120)}`;
    nextFiles = applyVisualTokensToFiles(nextFiles, nextTokens);
    changed.add('index.html');
    changed.add('elvoryn.config.json');
    notes.push(`Refined the interface copy and configuration based on your request: "${instruction}".`);
  }

  return {
    files: nextFiles,
    visualTokens: nextTokens,
    reply: notes.join(' '),
    changedFiles: Array.from(changed),
  };
}
