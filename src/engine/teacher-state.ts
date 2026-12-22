import type { Cefr, Skill } from '../content/level-test';
import type { CoachError, ErrorKind } from './coach';
import type { SrsCard } from './state';

// Tout ce que « le prof » retient de Luc : tests de niveau, programme, carnet d'erreurs.
// Fusionné dans mergeStates (state.ts), donc synchronisé entre le téléphone et l'ordi.

/** Résultat d'une compétence. level null = pas encore A1. */
export interface SkillResult {
  level: Cefr | null;
  /** 0 (débutant) à 5 (C1 solide), pour les barres et la moyenne. */
  points: number;
  at: number;
  /** Bilan de l'IA (écriture et oral). */
  note?: string;
}

export interface Assessment {
  id: string;
  startedAt: number;
  /** Version des questions (0, 1, 2…). */
  form: number;
  skills: Partial<Record<Skill, SkillResult>>;
}

export interface PlanSettings {
  /** Date de départ AAAA-MM-JJ (facultative : pas encore connue). */
  departure?: string;
  /** Code pays : uk, ireland, us, canada, australia, nz, singapore, other. */
  country?: string;
  /** Minutes disponibles par jour. */
  minutes: number;
  /** Début du programme (quand la date de départ a été fixée). */
  startedAt?: number;
  updatedAt: number;
}

export type TaskKind = 'test' | 'review' | 'mistakes' | 'cards' | 'grammar' | 'vocab' | 'phrases' | 'reading' | 'listening' | 'speaking' | 'chat' | 'writing' | 'vie';

export interface PlanTask {
  /** Clé d'activité : la tâche est faite quand cette clé est dans activity[jour]. */
  key: string;
  kind: TaskKind;
  title: string;
  why: string;
  minutes: number;
  route: { name: string; id?: string };
}

export interface DayPlan {
  day: string;
  minutes: number;
  tasks: PlanTask[];
  updatedAt: number;
}

export type MistakeSource = 'oral' | 'conversation' | 'ecrit' | 'exercice' | 'prof';

export interface MistakeEntry {
  id: string;
  said: string;
  better: string;
  why: string;
  kind?: ErrorKind;
  source: MistakeSource;
  /** Première fois. */
  at: number;
  /** Nombre de fois où l'erreur a été faite. */
  count: number;
  /** Révision espacée. */
  card: SrsCard;
  updatedAt: number;
}

export interface TeacherState {
  assessments?: Record<string, Assessment>;
  plan?: PlanSettings;
  dayPlan?: DayPlan;
  /** Ce qui a été fait, par jour : { '2026-12-22': { 'unit:a1-be': 1 } } */
  activity?: Record<string, Record<string, number>>;
  mistakes?: Record<string, MistakeEntry>;
}

export const MAX_MISTAKES = 300;
const MAX_ACTIVITY_DAYS = 120;

const keys = (a?: object, b?: object) => new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})]);

/** La plus récente ; à égalité, un choix qui ne dépend pas de l'ordre des arguments. */
function latest<T>(a: T | undefined, b: T | undefined, at: (x: T) => number): T | undefined {
  if (!a || !b) return a ?? b;
  if (at(a) !== at(b)) return at(a) > at(b) ? a : b;
  return JSON.stringify(a) >= JSON.stringify(b) ? a : b;
}

/** On ne garde que les erreurs les plus récentes, pour que la sauvegarde reste légère. */
export function trimMistakes(m: Record<string, MistakeEntry>): Record<string, MistakeEntry> {
  const all = Object.values(m);
  if (all.length <= MAX_MISTAKES) return m;
  all.sort((a, b) => b.updatedAt - a.updatedAt || (a.id < b.id ? -1 : 1));
  return Object.fromEntries(all.slice(0, MAX_MISTAKES).map((x) => [x.id, x]));
}

export function mergeTeacher(a: TeacherState, b: TeacherState): TeacherState {
  const out: TeacherState = {};
  if (a.assessments || b.assessments) {
    out.assessments = {};
    for (const id of keys(a.assessments, b.assessments)) {
      const x = a.assessments?.[id];
      const y = b.assessments?.[id];
      if (!x || !y) {
        out.assessments[id] = (x ?? y)!;
        continue;
      }
      const skills: Assessment['skills'] = {};
      for (const k of keys(x.skills, y.skills) as Set<Skill>) skills[k] = latest(x.skills[k], y.skills[k], (r) => r.at);
      out.assessments[id] = { id, startedAt: Math.min(x.startedAt, y.startedAt), form: Math.min(x.form, y.form), skills };
    }
  }
  const plan = latest(a.plan, b.plan, (p) => p.updatedAt);
  if (plan) out.plan = plan;
  const dayPlan = a.dayPlan && b.dayPlan && a.dayPlan.day !== b.dayPlan.day ? (a.dayPlan.day > b.dayPlan.day ? a.dayPlan : b.dayPlan) : latest(a.dayPlan, b.dayPlan, (p) => p.updatedAt);
  if (dayPlan) out.dayPlan = dayPlan;
  if (a.activity || b.activity) {
    out.activity = {};
    for (const day of [...keys(a.activity, b.activity)].sort().slice(-MAX_ACTIVITY_DAYS)) {
      const x = a.activity?.[day];
      const y = b.activity?.[day];
      out.activity[day] = Object.fromEntries([...keys(x, y)].map((k) => [k, Math.max(x?.[k] ?? 0, y?.[k] ?? 0)]));
    }
  }
  if (a.mistakes || b.mistakes) {
    const m: Record<string, MistakeEntry> = {};
    for (const id of keys(a.mistakes, b.mistakes)) {
      const x = a.mistakes?.[id];
      const y = b.mistakes?.[id];
      const last = latest(x, y, (e) => e.updatedAt)!;
      m[id] = { ...last, at: Math.min(x?.at ?? last.at, y?.at ?? last.at), count: Math.max(x?.count ?? 1, y?.count ?? 1) };
    }
    out.mistakes = trimMistakes(m);
  }
  return out;
}

export function coerceTeacher(raw: object): TeacherState {
  const r = raw as TeacherState;
  const isObj = (v: unknown): v is object => !!v && typeof v === 'object' && !Array.isArray(v);
  return {
    ...(isObj(r.assessments) ? { assessments: Object.fromEntries(Object.entries(r.assessments).filter(([, v]) => isObj(v) && isObj(v.skills))) } : {}),
    ...(isObj(r.plan) && typeof r.plan.minutes === 'number' ? { plan: r.plan } : {}),
    ...(isObj(r.dayPlan) && Array.isArray(r.dayPlan.tasks) ? { dayPlan: r.dayPlan } : {}),
    ...(isObj(r.activity) ? { activity: r.activity } : {}),
    ...(isObj(r.mistakes) ? { mistakes: Object.fromEntries(Object.entries(r.mistakes).filter(([, v]) => isObj(v) && isObj(v.card))) } : {})
  };
}

// ---------- Carnet d'erreurs ----------

const clean = (s: string) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

/** Même faute, même identifiant : elle est comptée au lieu d'être ajoutée deux fois. */
export function mistakeId(said: string, better: string): string {
  let h = 5381;
  for (const c of `${clean(said)}>${clean(better)}`) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return `m${h.toString(36)}`;
}

/** Ajoute des erreurs au carnet. Une erreur refaite repart à zéro dans les révisions. */
export function addMistakes(m: Record<string, MistakeEntry> | undefined, errors: CoachError[], source: MistakeSource, now = Date.now()): Record<string, MistakeEntry> {
  const out = { ...m };
  for (const e of errors) {
    const said = e.said.trim();
    const better = e.better.trim();
    // Rien à retravailler si la « correction » est identique (sauf un son mal prononcé).
    if (!better || (clean(said) === clean(better) && e.kind !== 'prononciation')) continue;
    const id = mistakeId(said, better);
    const prev = out[id];
    out[id] = {
      id,
      said,
      better,
      why: e.why,
      ...(e.kind ? { kind: e.kind } : {}),
      source,
      at: prev?.at ?? now,
      count: (prev?.count ?? 0) + 1,
      card: { box: 0, due: now, lapses: (prev?.card.lapses ?? 0) + 1, correct: prev?.card.correct ?? 0, updatedAt: now },
      updatedAt: now
    };
  }
  return trimMistakes(out);
}

export const dueMistakes = (m: Record<string, MistakeEntry> | undefined, now = Date.now()): MistakeEntry[] =>
  Object.values(m ?? {})
    .filter((e) => e.card.box >= 0 && e.card.due <= now)
    .sort((a, b) => b.count - a.count || a.card.due - b.card.due);
