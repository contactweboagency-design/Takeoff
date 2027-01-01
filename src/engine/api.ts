import type { Exercise } from '../content/types';
import type { CallReply, CoachError, ConversationReply, Debrief, DocumentFeedback, PitchResult, SkillAssessment, SpeakingResponse, TeacherAnswer, TeacherProfile, Turn, WritingFeedback } from './coach';
import type { ProgressState } from './state';
import { reportNetwork } from './network';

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
    reportNetwork(false);
    throw new ApiError(0, 'Pas de connexion internet. Réessaie quand le réseau revient.');
  }
  reportNetwork(true);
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
  changeEmail: (token: string, password: string, email: string) =>
    call<AuthResponse>('/api/account', { method: 'POST', token, body: JSON.stringify({ action: 'email', password, email }) }),
  changePassword: (token: string, password: string, newPassword: string) =>
    call<{ ok: boolean }>('/api/account', { method: 'POST', token, body: JSON.stringify({ action: 'password', password, newPassword }) }),
  deleteAccount: (token: string, password: string) =>
    call<{ ok: boolean }>('/api/account', { method: 'POST', token, body: JSON.stringify({ action: 'delete', password }) }),
  getProgress: (token: string) => call<{ data: ProgressState | null; updatedAt: string | null }>('/api/progress', { token }),
  putProgress: (token: string, data: ProgressState) =>
    call<{ data: ProgressState; updatedAt: string; email?: string }>('/api/progress', { method: 'PUT', token, body: JSON.stringify({ data }) }),
  speaking: (token: string, b: { itemId: string; expected?: string; level?: string | null; audio?: string; mime?: string; text?: string }) =>
    call<SpeakingResponse>('/api/speaking', { method: 'POST', token, body: JSON.stringify(b) }),
  conversationReply: (token: string, b: { scenario: string; level?: string | null; history: Turn[]; audio?: string; mime?: string; text?: string }) =>
    call<ConversationReply>('/api/conversation', { method: 'POST', token, body: JSON.stringify({ ...b, action: 'reply' }) }),
  callReply: (token: string, b: { scenario: string; level?: string | null; history: Turn[]; audio: string; mime: string }) =>
    call<CallReply>('/api/conversation', { method: 'POST', token, body: JSON.stringify({ ...b, action: 'call' }) }),
  debrief: (token: string, b: { scenario: string; level?: string | null; history: Turn[] }) =>
    call<{ debrief: Debrief }>('/api/conversation', { method: 'POST', token, body: JSON.stringify({ ...b, action: 'debrief' }) }),
  correctWriting: (token: string, b: { taskId: string; text: string; level?: string | null }) =>
    call<{ feedback: WritingFeedback }>('/api/writing', { method: 'POST', token, body: JSON.stringify({ ...b, action: 'correct' }) }),
  pitch: (token: string, b: { answers: Record<string, string>; level?: string | null }) =>
    call<{ pitch: PitchResult }>('/api/writing', { method: 'POST', token, body: JSON.stringify({ ...b, action: 'pitch' }) }),
  correctDocument: (token: string, b: { kind: 'cv' | 'letter'; fields: Record<string, string>; offer?: string; country?: string; level?: string | null }) =>
    call<{ feedback: DocumentFeedback }>('/api/writing', { method: 'POST', token, body: JSON.stringify({ ...b, action: 'document' }) }),
  practice: (token: string, b: { unitIds: string[]; exerciseIds: string[]; level?: string | null }) =>
    call<{ exercises: Exercise[]; units: string[] }>('/api/practice', { method: 'POST', token, body: JSON.stringify(b) }),
  practiceMistakes: (token: string, b: { mistakes: CoachError[]; level?: string | null }) =>
    call<{ exercises: Exercise[] }>('/api/practice', { method: 'POST', token, body: JSON.stringify({ ...b, action: 'mistakes' }) }),
  ask: (token: string, b: { question: string; context?: string; hint?: boolean; history?: Turn[]; profile?: TeacherProfile }) =>
    call<{ answer: TeacherAnswer }>('/api/practice', { method: 'POST', token, body: JSON.stringify({ ...b, action: 'ask' }) }),
  transcribe: (token: string, b: { audio: string; mime: string }) =>
    call<{ transcript: string }>('/api/practice', { method: 'POST', token, body: JSON.stringify({ ...b, action: 'transcribe' }) }),
  assess: (token: string, b: { answers: { promptId: string; text: string }[] }) =>
    call<{ assessment: SkillAssessment }>('/api/practice', { method: 'POST', token, body: JSON.stringify({ ...b, action: 'assess' }) }),
  widgetKey: (token: string) => call<{ key: string }>('/api/widget', { method: 'POST', token }),
  pushConfig: () => call<{ publicKey: string | null }>('/api/push'),
  push: (token: string, b: { action: 'subscribe' | 'unsubscribe' | 'test'; subscription?: unknown; endpoint?: string; hour?: number; tz?: string; alerts?: boolean }) =>
    call<{ ok: boolean; sent?: number }>('/api/push', { method: 'POST', token, body: JSON.stringify(b) })
};
