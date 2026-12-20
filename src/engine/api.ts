import type { ProgressState } from './state';

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function call<T>(path: string, init: RequestInit & { token?: string } = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (init.token) headers.Authorization = `Bearer ${init.token}`;
  let res: Response;
  try {
    res = await fetch(path, { ...init, headers });
  } catch {
    throw new ApiError(0, 'Pas de connexion internet.');
  }
  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = null;
  }
  if (!res.ok) {
    const msg = (body as { error?: string } | null)?.error ?? `Erreur serveur (${res.status}).`;
    throw new ApiError(res.status, msg);
  }
  return body as T;
}

export interface AuthResponse {
  token: string;
  email: string;
}

export const api = {
  register: (email: string, password: string, inviteCode?: string) =>
    call<AuthResponse>('/api/auth/register', { method: 'POST', body: JSON.stringify({ email, password, inviteCode }) }),
  login: (email: string, password: string) =>
    call<AuthResponse>('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  getProgress: (token: string) => call<{ data: ProgressState | null; updatedAt: string | null }>('/api/progress', { token }),
  putProgress: (token: string, data: ProgressState) =>
    call<{ data: ProgressState; updatedAt: string }>('/api/progress', { method: 'PUT', token, body: JSON.stringify({ data }) })
};
