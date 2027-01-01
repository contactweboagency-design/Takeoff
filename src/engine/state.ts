import type { Level } from '../content/types';
import { coerceTeacher, mergeTeacher, type TeacherState } from './teacher-state.js';
import { coerceProfile, type UserProfile } from './profile.js';
import type { AccentChoice } from './accents';
import type { DocumentFeedback } from './coach';

/** Progression d'une unité. */
export interface UnitProgress {
  /** Meilleur score, en pourcentage (0-100). */
  best: number;
  attempts: number;
  completedAt?: number;
  updatedAt: number;
}

/** Carte de révision espacée (système de Leitner). */
export interface SrsCard {
  /** Boîte 0-5 : plus elle est haute, plus la révision est espacée. */
  box: number;
  /** Prochaine révision (timestamp ms). */
  due: number;
  lapses: number;
  correct: number;
  updatedAt: number;
  /** Mot retiré des cartes mémoire (gardé pour que la synchro ne le fasse pas revenir). */
  off?: true;
}

export interface Settings {
  dailyGoal: number;
  tts: boolean;
  voice?: string;
  /** Accent des voix (sans effet si une voix précise est choisie). */
  accent?: AccentChoice;
  /** Objectifs de la semaine choisis par Luc. */
  week?: WeekTargets;
  updatedAt: number;
}

/** Combien de fois par semaine : jours, leçons, séances d'oral, révisions. */
export interface WeekTargets {
  days: number;
  lessons: number;
  speak: number;
  review: number;
}

/** Le pitch personnel (parcours VIE) : réponses aux questions + texte généré. */
export interface PitchState {
  answers: Record<string, string>;
  en?: string;
  fr?: string;
  notes?: { en: string; why: string }[];
  updatedAt: number;
}

/** CV ou lettre en anglais : le texte par rubrique et la dernière correction. */
export interface DocumentState {
  fields: Record<string, string>;
  /** Offre visée (collée par Luc) et pays, pour adapter la correction. */
  offer?: string;
  country?: string;
  feedback?: DocumentFeedback;
  updatedAt: number;
}

export type ApplicationStatus = 'todo' | 'sent' | 'interview' | 'offer' | 'closed';

export interface Application {
  id: string;
  company: string;
  role: string;
  country: string;
  url: string;
  notes: string;
  status: ApplicationStatus;
  /** Prochaine action, AAAA-MM-JJ (vide = rien de prévu). */
  nextDate: string;
  sentDate?: string;
  deleted?: boolean;
  updatedAt: number;
}

export interface ProgressState extends TeacherState {
  schema: 1;
  units: Record<string, UnitProgress>;
  srs: Record<string, SrsCard>;
  /** XP gagnés par jour : { '2026-12-20': 120 } */
  xp: Record<string, number>;
  /** Réponses par jour : bonnes / total, pour les statistiques. */
  answers: Record<string, { ok: number; total: number }>;
  placement?: { level: Level | null; score: number; at: number };
  settings: Settings;
  /** Prénom, photo, couleur (écran « Mon profil »). */
  profile?: UserProfile;
  pitch?: PitchState;
  /** Meilleur score par exercice d'écriture (parcours VIE). */
  writing?: Record<string, { best: number; updatedAt: number }>;
  /** Cartes mémoire du vocabulaire (clé : id de l'unité @ position du mot). */
  flash?: Record<string, SrsCard>;
  /** Meilleurs scores des jeux (mots associés, prononciation…). */
  games?: Record<string, BestScore>;
  /** Défi du jour, par date AAAA-MM-JJ. */
  daily?: Record<string, { score: number; total: number; updatedAt: number }>;
  documents?: { cv?: DocumentState; letter?: DocumentState; contact?: { values: Record<string, string>; updatedAt: number } };
  applications?: Record<string, Application>;
  /** Badges gagnés (« famille:palier ») et date du premier gain. Jamais retirés. */
  badges?: Record<string, number>;
}

export interface BestScore {
  best: number;
  updatedAt: number;
}

function mergeBest<T extends BestScore>(a?: Record<string, T>, b?: Record<string, T>): Record<string, T> | undefined {
  if (!a && !b) return undefined;
  const out: Record<string, T> = {};
  for (const id of new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})])) {
    const x = a?.[id];
    const y = b?.[id];
    out[id] = !x ? y! : !y ? x : x.best === y.best ? (y.updatedAt > x.updatedAt ? y : x) : x.best > y.best ? x : y;
  }
  return out;
}

export function emptyState(): ProgressState {
  return {
    schema: 1,
    units: {},
    srs: {},
    xp: {},
    answers: {},
    settings: { dailyGoal: 50, tts: true, updatedAt: 0 }
  };
}

const pickLatest = <T extends { updatedAt: number }>(a?: T, b?: T): T | undefined => {
  if (!a) return b;
  if (!b) return a;
  return b.updatedAt > a.updatedAt ? b : a;
};

/**
 * Fusion de deux sauvegardes (téléphone + ordi). Commutative et idempotente :
 * on garde le meilleur score, la carte de révision la plus récente,
 * et le maximum d'XP de chaque jour. Ainsi, aucune progression n'est perdue.
 */
export function mergeStates(a: ProgressState, b: ProgressState): ProgressState {
  const out = emptyState();
  const unitIds = new Set([...Object.keys(a.units), ...Object.keys(b.units)]);
  for (const id of unitIds) {
    const x = a.units[id];
    const y = b.units[id];
    if (!x || !y) {
      out.units[id] = (x ?? y)!;
      continue;
    }
    const completed = [x.completedAt, y.completedAt].filter((v): v is number => typeof v === 'number');
    out.units[id] = {
      best: Math.max(x.best, y.best),
      attempts: Math.max(x.attempts, y.attempts),
      completedAt: completed.length ? Math.min(...completed) : undefined,
      updatedAt: Math.max(x.updatedAt, y.updatedAt)
    };
    if (out.units[id].completedAt === undefined) delete out.units[id].completedAt;
  }
  const cardIds = new Set([...Object.keys(a.srs), ...Object.keys(b.srs)]);
  for (const id of cardIds) out.srs[id] = pickLatest(a.srs[id], b.srs[id])!;
  for (const d of new Set([...Object.keys(a.xp), ...Object.keys(b.xp)])) {
    out.xp[d] = Math.max(a.xp[d] ?? 0, b.xp[d] ?? 0);
  }
  for (const d of new Set([...Object.keys(a.answers), ...Object.keys(b.answers)])) {
    const x = a.answers[d];
    const y = b.answers[d];
    out.answers[d] = !x ? y : !y ? x : x.total >= y.total ? x : y;
  }
  if (a.placement || b.placement) {
    const pa = a.placement;
    const pb = b.placement;
    out.placement = !pa ? pb : !pb ? pa : pb.at > pa.at ? pb : pa;
  }
  out.settings = pickLatest(a.settings, b.settings) ?? out.settings;
  const profile = pickLatest(a.profile, b.profile);
  if (profile) out.profile = profile;
  const pitch = pickLatest(a.pitch, b.pitch);
  if (pitch) out.pitch = pitch;
  if (a.writing || b.writing) {
    const w: Record<string, { best: number; updatedAt: number }> = {};
    for (const id of new Set([...Object.keys(a.writing ?? {}), ...Object.keys(b.writing ?? {})])) {
      const x = a.writing?.[id];
      const y = b.writing?.[id];
      w[id] = !x ? y! : !y ? x : { best: Math.max(x.best, y.best), updatedAt: Math.max(x.updatedAt, y.updatedAt) };
    }
    out.writing = w;
  }
  if (a.flash || b.flash) {
    const f: Record<string, SrsCard> = {};
    for (const id of new Set([...Object.keys(a.flash ?? {}), ...Object.keys(b.flash ?? {})])) f[id] = pickLatest(a.flash?.[id], b.flash?.[id])!;
    out.flash = f;
  }
  const games = mergeBest(a.games, b.games);
  if (games) out.games = games;
  if (a.daily || b.daily) {
    const d: NonNullable<ProgressState['daily']> = {};
    for (const k of new Set([...Object.keys(a.daily ?? {}), ...Object.keys(b.daily ?? {})])) {
      const x = a.daily?.[k];
      const y = b.daily?.[k];
      d[k] = !x ? y! : !y ? x : y.score > x.score || (y.score === x.score && y.updatedAt > x.updatedAt) ? y : x;
    }
    out.daily = d;
  }
  if (a.documents || b.documents) {
    const docs: NonNullable<ProgressState['documents']> = {};
    const cv = pickLatest(a.documents?.cv, b.documents?.cv);
    const letter = pickLatest(a.documents?.letter, b.documents?.letter);
    const contact = pickLatest(a.documents?.contact, b.documents?.contact);
    if (cv) docs.cv = cv;
    if (letter) docs.letter = letter;
    if (contact) docs.contact = contact;
    out.documents = docs;
  }
  if (a.applications || b.applications) {
    const apps: Record<string, Application> = {};
    for (const id of new Set([...Object.keys(a.applications ?? {}), ...Object.keys(b.applications ?? {})])) apps[id] = pickLatest(a.applications?.[id], b.applications?.[id])!;
    out.applications = apps;
  }
  if (a.badges || b.badges) {
    const badges: Record<string, number> = { ...a.badges };
    for (const [id, at] of Object.entries(b.badges ?? {})) badges[id] = Math.min(at, badges[id] ?? at);
    out.badges = badges;
  }
  return { ...out, ...mergeTeacher(a, b) };
}

/** Vérifie grossièrement qu'un objet reçu ressemble à une sauvegarde. */
export function coerceState(raw: unknown): ProgressState {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<ProgressState>;
  const profile = coerceProfile(r.profile);
  const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, never>) : {});
  return {
    schema: 1,
    units: obj(r.units),
    srs: obj(r.srs),
    xp: obj(r.xp),
    answers: obj(r.answers),
    placement: r.placement && typeof r.placement === 'object' ? r.placement : undefined,
    settings: { ...base.settings, ...obj(r.settings) },
    ...(profile ? { profile } : {}),
    ...(r.pitch && typeof r.pitch === 'object' && typeof (r.pitch as PitchState).updatedAt === 'number'
      ? { pitch: { ...(r.pitch as PitchState), answers: obj((r.pitch as PitchState).answers) } }
      : {}),
    ...(r.writing && typeof r.writing === 'object' ? { writing: obj(r.writing) } : {}),
    ...(r.flash && typeof r.flash === 'object' ? { flash: obj(r.flash) } : {}),
    ...(r.games && typeof r.games === 'object' ? { games: obj(r.games) } : {}),
    ...(r.daily && typeof r.daily === 'object' ? { daily: obj(r.daily) } : {}),
    ...coerceTeacher(r),
    ...(r.documents && typeof r.documents === 'object' ? { documents: obj(r.documents) } : {}),
    ...(r.applications && typeof r.applications === 'object' ? { applications: obj(r.applications) } : {}),
    ...(r.badges && typeof r.badges === 'object' ? { badges: obj(r.badges) } : {})
  };
}
