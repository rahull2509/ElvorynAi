import type { Project, ProjectFile, SessionResponse, VisualTokens } from '../types/app';

async function apiRequest<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      typeof data?.error === 'string'
        ? data.error
        : `Request failed with status ${response.status}`;
    throw new Error(message);
  }
  return data as T;
}

export const api = {
  getSession: () => apiRequest<SessionResponse>('/api/auth/session'),

  signUp: (payload: { name: string; email: string; password: string }) =>
    apiRequest<SessionResponse>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  signIn: (payload: { email: string; password: string }) =>
    apiRequest<SessionResponse>('/api/auth/signin', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  signOut: () =>
    apiRequest<{ ok: boolean }>('/api/auth/signout', {
      method: 'POST',
    }),

  listProjects: () => apiRequest<{ projects: Project[] }>('/api/projects'),

  createProject: (prompt: string, name?: string) =>
    apiRequest<{ project: Project }>('/api/projects', {
      method: 'POST',
      body: JSON.stringify({ prompt, name }),
    }),

  generateProject: (projectId: string, prompt?: string) =>
    apiRequest<{ project: Project }>(`/api/projects/${projectId}/generate`, {
      method: 'POST',
      body: JSON.stringify({ prompt }),
    }),

  refineProject: (projectId: string, instruction: string) =>
    apiRequest<{ project: Project }>(`/api/projects/${projectId}/refine`, {
      method: 'POST',
      body: JSON.stringify({ instruction }),
    }),

  getProject: (projectId: string) =>
    apiRequest<{ project: Project }>(`/api/projects/${projectId}`),

  updateProject: (
    projectId: string,
    payload: { name?: string; files?: ProjectFile[]; visualTokens?: VisualTokens }
  ) =>
    apiRequest<{ project: Project }>(`/api/projects/${projectId}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  deleteProject: (projectId: string) =>
    apiRequest<{ ok: boolean }>(`/api/projects/${projectId}`, {
      method: 'DELETE',
    }),

  submitContact: (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
    website?: string;
  }) =>
    apiRequest<{ ok: boolean; id: string; receivedAt: string }>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
