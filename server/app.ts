import express from 'express';
import cookieParser from 'cookie-parser';
import {
  createId,
  createSession,
  deleteProjectForUser,
  deleteSession,
  findUserBySessionToken,
  getProjectForUser,
  hashPassword,
  listProjectsForUser,
  readDb,
  saveContactMessage,
  saveProject,
  toPublicUser,
  verifyPassword,
  writeDb,
} from './store.js';
import {
  applyVisualTokensToFiles,
  generateApplicationFiles,
  inferProjectMeta,
  refineProjectWithPrompt,
} from './generator.js';
import type { Project, ProjectFile, VisualTokens } from './types.js';

export const app = express();
const SESSION_COOKIE = 'elvoryn_session';

export const CSP_DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: https:",
  "connect-src 'self'",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "require-trusted-types-for 'script'",
].join('; ');

export const PREVIEW_CSP_DIRECTIVES = [
  "default-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: https:",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'self'",
].join('; ');

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use((req, res, next) => {
  const isPreviewFrame = req.path === '/preview-frame.html';
  res.setHeader('Content-Security-Policy', isPreviewFrame ? PREVIEW_CSP_DIRECTIVES : CSP_DIRECTIVES);
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('X-Frame-Options', isPreviewFrame ? 'SAMEORIGIN' : 'DENY');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
  );
  next();
});

app.use('/api', (_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});

app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

function isHttpsRequest(req: express.Request): boolean {
  return req.secure || req.headers['x-forwarded-proto'] === 'https';
}

function getSessionToken(req: express.Request): string | undefined {
  const cookieToken = req.cookies?.[SESSION_COOKIE];
  if (typeof cookieToken === 'string' && cookieToken.length > 0) return cookieToken;
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return undefined;
}

function setSessionCookie(req: express.Request, res: express.Response, token: string): void {
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttpsRequest(req),
    path: '/',
    maxAge: 1000 * 60 * 60 * 24 * 14,
  });
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'elvorynai-api', timestamp: new Date().toISOString() });
});

// Session
app.get('/api/auth/session', (req, res) => {
  const user = findUserBySessionToken(getSessionToken(req));
  if (!user) {
    res.json({ authenticated: false, user: null, projectCount: 0 });
    return;
  }
  const projects = listProjectsForUser(user.id);
  res.json({
    authenticated: true,
    user: toPublicUser(user),
    projectCount: projects.length,
  });
});

// Sign Up
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password } = req.body as {
    name?: string;
    email?: string;
    password?: string;
  };

  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanName = (name || '').trim() || cleanEmail.split('@')[0] || 'Builder';

  if (!cleanEmail || !cleanEmail.includes('@')) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (!password || password.length < 6) {
    res.status(400).json({ error: 'Password must be at least 6 characters.' });
    return;
  }

  const db = readDb();
  if (db.users.some((u) => u.email === cleanEmail)) {
    res.status(409).json({ error: 'An account with this email already exists. Please sign in.' });
    return;
  }

  const user = {
    id: createId('usr'),
    name: cleanName,
    email: cleanEmail,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  db.users.push(user);
  writeDb(db);

  const session = createSession(user.id);
  setSessionCookie(req, res, session.token);

  res.status(201).json({
    authenticated: true,
    user: toPublicUser(user),
    projectCount: 0,
  });
});

// Sign In
app.post('/api/auth/signin', (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  const cleanEmail = (email || '').trim().toLowerCase();

  if (!cleanEmail || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  const db = readDb();
  const user = db.users.find((u) => u.email === cleanEmail);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    res.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const session = createSession(user.id);
  setSessionCookie(req, res, session.token);
  const projects = listProjectsForUser(user.id);

  res.json({
    authenticated: true,
    user: toPublicUser(user),
    projectCount: projects.length,
  });
});

// Sign Out
app.post('/api/auth/signout', (req, res) => {
  deleteSession(getSessionToken(req));
  res.clearCookie(SESSION_COOKIE, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttpsRequest(req),
    path: '/',
  });
  res.json({ ok: true });
});

// List Projects
app.get('/api/projects', (req, res) => {
  const user = findUserBySessionToken(getSessionToken(req));
  if (!user) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  res.json({ projects: listProjectsForUser(user.id) });
});

// Create Project
app.post('/api/projects', (req, res) => {
  const user = findUserBySessionToken(getSessionToken(req));
  if (!user) {
    res.status(401).json({ error: 'Please sign in to create a project.' });
    return;
  }

  const { prompt, name } = req.body as { prompt?: string; name?: string };
  const cleanPrompt = (prompt || '').trim();
  if (cleanPrompt.length < 4) {
    res.status(400).json({ error: 'Please describe the application you want to build (at least 4 characters).' });
    return;
  }

  const inferred = inferProjectMeta(cleanPrompt);
  const now = new Date().toISOString();
  const project: Project = {
    id: createId('prj'),
    userId: user.id,
    name: (name || '').trim() || inferred.name,
    prompt: cleanPrompt,
    category: inferred.category,
    status: 'draft',
    files: [],
    visualTokens: {
      accentColor: '#2353E8',
      surfaceColor: '#FFFFFF',
      backgroundColor: '#F7F5F0',
      borderRadius: 14,
      headingText: (name || '').trim() || inferred.name,
      subheadingText: cleanPrompt,
    },
    messages: [
      {
        id: createId('msg'),
        role: 'user',
        content: cleanPrompt,
        timestamp: now,
      },
    ],
    createdAt: now,
    updatedAt: now,
  };

  saveProject(project);
  res.status(201).json({ project });
});

// Generate Application Code for Project
app.post('/api/projects/:id/generate', (req, res) => {
  const user = findUserBySessionToken(getSessionToken(req));
  if (!user) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }

  const project = getProjectForUser(req.params.id, user.id);
  if (!project) {
    res.status(404).json({ error: 'Project not found.' });
    return;
  }

  const promptOverride = typeof req.body?.prompt === 'string' && req.body.prompt.trim()
    ? req.body.prompt.trim()
    : project.prompt;

  const { files, visualTokens, summary } = generateApplicationFiles(
    promptOverride,
    project.name,
    project.category
  );

  const updated: Project = {
    ...project,
    prompt: promptOverride,
    status: 'ready',
    files,
    visualTokens,
    messages: [
      ...project.messages,
      {
        id: createId('msg'),
        role: 'assistant',
        content: summary,
        timestamp: new Date().toISOString(),
        changedFiles: files.map((f) => f.path),
      },
    ],
    updatedAt: new Date().toISOString(),
  };

  saveProject(updated);
  res.json({ project: updated });
});

// Refine Application via AI Prompt
app.post('/api/projects/:id/refine', (req, res) => {
  const user = findUserBySessionToken(getSessionToken(req));
  if (!user) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }

  const project = getProjectForUser(req.params.id, user.id);
  if (!project) {
    res.status(404).json({ error: 'Project not found.' });
    return;
  }

  const instruction = typeof req.body?.instruction === 'string' ? req.body.instruction.trim() : '';
  if (!instruction) {
    res.status(400).json({ error: 'Please enter a refinement instruction.' });
    return;
  }

  const result = refineProjectWithPrompt(project, instruction);
  const now = new Date().toISOString();

  const updated: Project = {
    ...project,
    files: result.files,
    visualTokens: result.visualTokens,
    messages: [
      ...project.messages,
      { id: createId('msg'), role: 'user', content: instruction, timestamp: now },
      {
        id: createId('msg'),
        role: 'assistant',
        content: result.reply,
        timestamp: new Date().toISOString(),
        changedFiles: result.changedFiles,
      },
    ],
    updatedAt: new Date().toISOString(),
  };

  saveProject(updated);
  res.json({ project: updated });
});

// Get Single Project
app.get('/api/projects/:id', (req, res) => {
  const user = findUserBySessionToken(getSessionToken(req));
  if (!user) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const project = getProjectForUser(req.params.id, user.id);
  if (!project) {
    res.status(404).json({ error: 'Project not found.' });
    return;
  }
  res.json({ project });
});

// Update Project (save edited files, visual tokens, or name)
app.patch('/api/projects/:id', (req, res) => {
  const user = findUserBySessionToken(getSessionToken(req));
  if (!user) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const project = getProjectForUser(req.params.id, user.id);
  if (!project) {
    res.status(404).json({ error: 'Project not found.' });
    return;
  }

  const { name, files, visualTokens } = req.body as {
    name?: string;
    files?: ProjectFile[];
    visualTokens?: VisualTokens;
  };

  let nextFiles = Array.isArray(files) ? files : project.files;
  let nextTokens = visualTokens ? { ...project.visualTokens, ...visualTokens } : project.visualTokens;

  if (visualTokens && !files) {
    nextFiles = applyVisualTokensToFiles(nextFiles, nextTokens);
  }

  const updated: Project = {
    ...project,
    name: typeof name === 'string' && name.trim() ? name.trim() : project.name,
    files: nextFiles,
    visualTokens: nextTokens,
    updatedAt: new Date().toISOString(),
  };

  saveProject(updated);
  res.json({ project: updated });
});

// Delete Project
app.delete('/api/projects/:id', (req, res) => {
  const user = findUserBySessionToken(getSessionToken(req));
  if (!user) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const deleted = deleteProjectForUser(req.params.id, user.id);
  if (!deleted) {
    res.status(404).json({ error: 'Project not found.' });
    return;
  }
  res.json({ ok: true });
});

// Lightweight in-memory rate limit for contact submissions (5 per 15 min per IP)
const contactRateMap = new Map<string, number[]>();
const CONTACT_WINDOW_MS = 15 * 60 * 1000;
const CONTACT_MAX_PER_WINDOW = 5;

app.post('/api/contact', (req, res) => {
  const { name, email, subject, message, website } = req.body as {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
    website?: string;
  };

  // Honeypot trap for automated spam bots
  if (typeof website === 'string' && website.trim().length > 0) {
    res.status(201).json({ ok: true, id: createId('msg'), receivedAt: new Date().toISOString() });
    return;
  }

  const clientIp = req.ip || 'unknown';
  const nowMs = Date.now();
  const recent = (contactRateMap.get(clientIp) || []).filter((ts) => nowMs - ts < CONTACT_WINDOW_MS);
  if (recent.length >= CONTACT_MAX_PER_WINDOW) {
    res.status(429).json({ error: 'Too many messages sent recently. Please wait a few minutes and try again.' });
    return;
  }

  const cleanName = (name || '').trim();
  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanSubject = (subject || '').trim();
  const cleanMessage = (message || '').trim();

  if (cleanName.length < 2 || cleanName.length > 120) {
    res.status(400).json({ error: 'Please enter your name (2–120 characters).' });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length > 200) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (cleanSubject.length < 3 || cleanSubject.length > 160) {
    res.status(400).json({ error: 'Please enter a short subject (3–160 characters).' });
    return;
  }
  if (cleanMessage.length < 10 || cleanMessage.length > 4000) {
    res.status(400).json({ error: 'Please enter a message between 10 and 4,000 characters.' });
    return;
  }

  recent.push(nowMs);
  contactRateMap.set(clientIp, recent);

  const saved = saveContactMessage({
    id: createId('cnt'),
    name: cleanName,
    email: cleanEmail,
    subject: cleanSubject,
    message: cleanMessage,
    createdAt: new Date().toISOString(),
  });

  res.status(201).json({
    ok: true,
    id: saved.id,
    receivedAt: saved.createdAt,
  });
});
