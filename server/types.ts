export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface SessionRecord {
  token: string;
  userId: string;
  createdAt: string;
}

export interface ProjectFile {
  path: string;
  language: 'html' | 'css' | 'javascript' | 'json';
  content: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  changedFiles?: string[];
}

export interface VisualTokens {
  accentColor: string;
  surfaceColor: string;
  backgroundColor: string;
  borderRadius: number;
  headingText: string;
  subheadingText: string;
}

export type ProjectCategory =
  | 'SaaS Applications'
  | 'Dashboards'
  | 'Ecommerce'
  | 'AI Applications'
  | 'Project Management'
  | 'CRM'
  | 'Portfolios'
  | 'Websites'
  | 'Admin Panels'
  | 'Internal Tools';

export interface Project {
  id: string;
  userId: string;
  name: string;
  prompt: string;
  category: ProjectCategory;
  status: 'draft' | 'generating' | 'ready';
  files: ProjectFile[];
  visualTokens: VisualTokens;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface DatabaseSchema {
  users: User[];
  sessions: SessionRecord[];
  projects: Project[];
  contactMessages: ContactMessage[];
}
