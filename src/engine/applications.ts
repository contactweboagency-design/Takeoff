import { addDays, dayKey } from './date';
import type { Application, ApplicationStatus, DocumentState, ProgressState } from './state';
import { update } from './store';

export const STATUS: { id: ApplicationStatus; label: string; color: string }[] = [
  { id: 'todo', label: 'À envoyer', color: 'var(--paper-2)' },
  { id: 'sent', label: 'Envoyée', color: 'var(--amber)' },
  { id: 'interview', label: 'Entretien', color: 'var(--lime)' },
  { id: 'offer', label: 'Offre reçue', color: 'var(--success-bg)' },
  { id: 'closed', label: 'Refusée ou abandonnée', color: 'var(--error-bg)' }
];
export const STATUS_BY_ID = Object.fromEntries(STATUS.map((s) => [s.id, s])) as Record<ApplicationStatus, (typeof STATUS)[number]>;

/** Délai conseillé avant de relancer une entreprise. */
export const FOLLOW_UP_DAYS = 10;

const isOpen = (a: Application) => a.status !== 'closed' && a.status !== 'offer';

/** Candidatures visibles : la prochaine action d'abord, puis les plus récentes. */
export function listApplications(s: ProgressState): Application[] {
  return Object.values(s.applications ?? {})
    .filter((a) => !a.deleted)
    .sort((a, b) => Number(isOpen(b)) - Number(isOpen(a)) || (a.nextDate || '9999').localeCompare(b.nextDate || '9999') || b.updatedAt - a.updatedAt);
}

export const isDue = (a: Application, today = dayKey()) => isOpen(a) && !!a.nextDate && a.nextDate <= today;

/** Ce qu'il faut faire à la prochaine date, selon l'étape. */
export function nextLabel(a: Application): string {
  return a.status === 'todo' ? 'Envoyer' : a.status === 'sent' ? 'Relancer' : a.status === 'interview' ? 'Entretien' : 'Répondre';
}

/** Changer d'étape : à l'envoi, on note la date et on programme la relance. */
export function withStatus(a: Application, status: ApplicationStatus, today = dayKey()): Application {
  if (status === a.status) return a;
  if (status === 'sent') return { ...a, status, sentDate: a.sentDate || today, nextDate: addDays(today, FOLLOW_UP_DAYS) };
  return { ...a, status, nextDate: '' };
}

export function newApplication(): Application {
  return { id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`, company: '', role: '', country: '', url: '', notes: '', status: 'todo', nextDate: '', updatedAt: 0 };
}

export function saveApplication(a: Application) {
  update((s) => ({ ...s, applications: { ...s.applications, [a.id]: { ...a, updatedAt: Date.now() } } }));
}

/** On garde une trace vide de la suppression, sinon l'autre appareil la ferait revenir. */
export function deleteApplication(id: string) {
  update((s) => ({ ...s, applications: { ...s.applications, [id]: { ...newApplication(), id, deleted: true, updatedAt: Date.now() } } }));
}

export function saveDocument(kind: 'cv' | 'letter', patch: Partial<Omit<DocumentState, 'updatedAt'>>) {
  update((s) => ({ ...s, documents: { ...s.documents, [kind]: { fields: {}, ...s.documents?.[kind], ...patch, updatedAt: Date.now() } } }));
}

export function saveContact(values: Record<string, string>) {
  update((s) => ({ ...s, documents: { ...s.documents, contact: { values, updatedAt: Date.now() } } }));
}
