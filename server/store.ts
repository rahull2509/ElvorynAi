import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import type {
  ContactMessage,
  DatabaseSchema,
  Project,
  PublicUser,
  SessionRecord,
  User,
} from './types.js';

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), 'elvorynai-data')
  : path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

const DEFAULT_DB: DatabaseSchema = {
  users: [],
  sessions: [],
  projects: [],
  contactMessages: [],
};

function ensureDbFile(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
  }
}

export function readDb(): DatabaseSchema {
  ensureDbFile();
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      contactMessages: Array.isArray(parsed.contactMessages) ? parsed.contactMessages : [],
    };
  } catch {
    return { ...DEFAULT_DB };
  }
}

export function writeDb(db: DatabaseSchema): void {
  ensureDbFile();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, originalHash] = stored.split(':');
  if (!salt || !originalHash) return false;
  const candidate = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(candidate, 'hex'), Buffer.from(originalHash, 'hex'));
}

export function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };
}

export function createId(prefix: string): string {
  return `${prefix}_${crypto.randomBytes(6).toString('hex')}`;
}

export function createSession(userId: string): SessionRecord {
  const db = readDb();
  const token = crypto.randomBytes(24).toString('hex');
  const session: SessionRecord = {
    token,
    userId,
    createdAt: new Date().toISOString(),
  };
  db.sessions.push(session);
  writeDb(db);
  return session;
}

export function findUserBySessionToken(token: string | undefined): User | null {
  if (!token) return null;
  const db = readDb();
  const session = db.sessions.find((s) => s.token === token);
  if (!session) return null;
  return db.users.find((u) => u.id === session.userId) ?? null;
}

export function deleteSession(token: string | undefined): void {
  if (!token) return;
  const db = readDb();
  db.sessions = db.sessions.filter((s) => s.token !== token);
  writeDb(db);
}

export function listProjectsForUser(userId: string): Project[] {
  const db = readDb();
  return db.projects
    .filter((p) => p.userId === userId)
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

export function getProjectForUser(projectId: string, userId: string): Project | null {
  const db = readDb();
  return db.projects.find((p) => p.id === projectId && p.userId === userId) ?? null;
}

export function saveProject(project: Project): Project {
  const db = readDb();
  const idx = db.projects.findIndex((p) => p.id === project.id);
  if (idx >= 0) {
    db.projects[idx] = project;
  } else {
    db.projects.push(project);
  }
  writeDb(db);
  return project;
}

export function deleteProjectForUser(projectId: string, userId: string): boolean {
  const db = readDb();
  const before = db.projects.length;
  db.projects = db.projects.filter((p) => !(p.id === projectId && p.userId === userId));
  if (db.projects.length === before) return false;
  writeDb(db);
  return true;
}

export function saveContactMessage(msg: ContactMessage): ContactMessage {
  const db = readDb();
  db.contactMessages.push(msg);
  writeDb(db);
  return msg;
}
