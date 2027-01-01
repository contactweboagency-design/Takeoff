import { UNIT_BY_ID, VIE_UNITS } from '../content/index.js';
import { SCENARIOS } from '../content/conversations.js';
import { CEFR, type Cefr, type Skill } from '../content/level-test.js';
import { TRACK_BY_ID, TRACKS } from '../content/library.js';
import { DIALOGUES, DICTATIONS } from '../content/listening.js';
import { PODCASTS } from '../content/podcasts.js';
import { READINGS } from '../content/reading.js';
import { SPEAKING_SETS } from '../content/speaking.js';
import { WRITING_TASKS } from '../content/writing.js';
import type { Unit } from '../content/types';
import { lastAssessment, missingSkills, overall, skillLevels, testDue, weakestSkill } from './assessment.js';
import { addDays, dayKey } from './date.js';
import { dueCards } from './srs.js';
import type { ProgressState } from './state';
import { isCompleted, nextUnit } from './stats.js';
import { dueMistakes, type DayPlan, type PlanTask, type TaskKind } from './teacher-state.js';

// Le programme du jour : calculé sur l'appareil (pas d'appel à l'IA), à partir du niveau par compétence,
// de ce qui a été fait ces 7 derniers jours, des révisions dues, de la date de départ et du temps disponible.

export const MINUTES = [10, 20, 30, 45, 60];
export const DEFAULT_MINUTES = 20;

export const COUNTRIES: { id: string; label: string }[] = [
  { id: 'uk', label: 'Royaume-Uni' },
  { id: 'ireland', label: 'Irlande' },
  { id: 'us', label: 'États-Unis' },
  { id: 'canada', label: 'Canada' },
  { id: 'australia', label: 'Australie' },
  { id: 'nz', label: 'Nouvelle-Zélande' },
  { id: 'singapore', label: 'Singapour' },
  { id: 'malta', label: 'Malte' },
  { id: 'other', label: 'Autre pays' }
];
export const countryLabel = (id?: string) => COUNTRIES.find((c) => c.id === id)?.label;

const DAY = 86_400_000;
const toTime = (day: string) => new Date(`${day}T12:00:00`).getTime();
export const daysBetween = (a: string, b: string) => Math.round((toTime(b) - toTime(a)) / DAY);

// ---------- Étapes jusqu'au départ ----------

export type PhaseId = 'bases' | 'work' | 'ready';
export const PHASES: Record<PhaseId, { title: string; text: string }> = {
  bases: { title: 'Des bases solides', text: 'Grammaire, mots de tous les jours, premières phrases à l’oral.' },
  work: { title: "L'anglais du travail", text: 'Écoute, conversations, e-mails, vocabulaire marketing.' },
  ready: { title: 'Prêt à partir', text: 'Entretiens, vie sur place, codes du pays, aisance à l’oral.' }
};

/** Les trois étapes avec leurs dates, quand la date de départ est connue. */
export function phaseDates(s: ProgressState, today = dayKey()): { id: PhaseId; from: string; to: string }[] | null {
  const dep = s.plan?.departure;
  if (!dep || dep <= today) return null;
  const start = s.plan?.startedAt ? dayKey(new Date(s.plan.startedAt)) : today;
  const total = Math.max(3, daysBetween(start, dep));
  const ready = Math.min(60, Math.round(total * 0.3));
  const bases = Math.round((total - ready) * 0.45);
  const b = addDays(start, bases);
  const r = addDays(dep, -ready);
  return [
    { id: 'bases', from: start, to: b },
    { id: 'work', from: b, to: r },
    { id: 'ready', from: r, to: dep }
  ];
}

export function currentPhase(s: ProgressState, today = dayKey()): PhaseId {
  const dates = phaseDates(s, today);
  if (dates) return dates.find((p) => today < p.to)?.id ?? 'ready';
  if (s.plan?.departure && s.plan.departure <= today) return 'ready';
  const p = overall(skillLevels(s))?.points ?? (s.placement?.level ? CEFR.indexOf(s.placement.level as Cefr) + 1 : 0);
  return p < 3 ? 'bases' : p < 4 ? 'work' : 'ready';
}

/**
 * Heures de travail cumulées pour atteindre A1…C1 (milieu des fourchettes publiées par Cambridge English :
 * A2 180-200 h, B1 350-400 h, B2 500-600 h, C1 700-800 h ; A1 estimé). C'est un ordre de grandeur.
 */
const HOURS = [0, 95, 190, 375, 550, 750];
const hoursFor = (p: number) => {
  const i = Math.min(4, Math.floor(p));
  return HOURS[i] + (HOURS[i + 1] - HOURS[i]) * (Math.min(5, p) - i);
};
const pointsFor = (h: number) => {
  for (let i = 0; i < 5; i++) if (h < HOURS[i + 1]) return i + (h - HOURS[i]) / (HOURS[i + 1] - HOURS[i]);
  return 5;
};

export function projection(s: ProgressState, today = dayKey()) {
  const dep = s.plan?.departure;
  const now = overall(skillLevels(s));
  if (!dep || !now || dep <= today) return null;
  const days = daysBetween(today, dep);
  const minutes = s.plan?.minutes ?? DEFAULT_MINUTES;
  const hours = Math.round((days * minutes) / 60);
  const at = pointsFor(hoursFor(now.points) + hours);
  const missing = Math.max(0, HOURS[4] - hoursFor(now.points));
  return { days, hours, level: CEFR[Math.floor(at) - 1] ?? null, minutesForB2: Math.ceil((missing * 60) / days / 5) * 5 };
}

// ---------- Activité ----------

/** Type d'activité d'une clé (« unit:a1-be » → grammar…). */
export function kindOfKey(key: string): TaskKind | null {
  const [head, id] = [key.split(':')[0], key.slice(key.indexOf(':') + 1)];
  switch (head) {
    case 'unit': {
      const u = UNIT_BY_ID[id];
      if (!u) return null;
      if (u.module === 'vie') return 'vie';
      if (u.module === 'reading') return 'reading';
      if (u.module !== 'library') return 'grammar';
      const g = TRACKS.find((t) => t.units.includes(u))?.group;
      return g === 'phrases' ? 'phrases' : g === 'life' ? 'vie' : 'vocab';
    }
    case 'dictation':
    case 'dialogue':
    case 'podcast':
      return 'listening';
    case 'bilan':
    case 'valise':
      return 'grammar';
    case 'toeic':
      return /^part[1-4]$/.test(id) ? 'listening' : 'reading';
    case 'oral':
      return 'speaking';
    case 'chat':
      return 'chat';
    case 'write':
      return 'writing';
    case 'review':
    case 'mistakes':
    case 'cards':
    case 'test':
      return head;
    default:
      return null;
  }
}

export const isDone = (s: ProgressState, task: PlanTask, day: string) => (s.activity?.[day]?.[task.key] ?? 0) > 0;

function recentKinds(s: ProgressState, today: string): Partial<Record<TaskKind, number>> {
  const out: Partial<Record<TaskKind, number>> = {};
  for (let i = 0; i < 7; i++) {
    for (const [k, n] of Object.entries(s.activity?.[addDays(today, -i)] ?? {})) {
      const kind = kindOfKey(k);
      if (kind) out[kind] = (out[kind] ?? 0) + n;
    }
  }
  return out;
}

function timesDone(s: ProgressState): Record<string, number> {
  const out: Record<string, number> = {};
  for (const day of Object.values(s.activity ?? {})) for (const [k, n] of Object.entries(day)) out[k] = (out[k] ?? 0) + n;
  return out;
}

// ---------- Choix des activités ----------

const WEIGHT: Record<PhaseId, Partial<Record<TaskKind, number>>> = {
  bases: { grammar: 6, vocab: 3, phrases: 2.2, speaking: 3, listening: 2.4, reading: 1.6, chat: 1.4, writing: 0.6, vie: 0.8 },
  work: { grammar: 4, vocab: 2, phrases: 2.1, speaking: 2.6, listening: 3, reading: 1.8, chat: 3.2, writing: 2, vie: 2.8 },
  ready: { grammar: 2.4, vocab: 1.4, phrases: 2.6, speaking: 3, listening: 3.1, reading: 1.2, chat: 4, writing: 2, vie: 3.4 }
};
const MIN: Partial<Record<TaskKind, number>> = { grammar: 10, vocab: 7, phrases: 7, reading: 7, listening: 6, speaking: 7, chat: 8, writing: 12, vie: 8 };
const SKILL_OF: Partial<Record<TaskKind, Skill>> = { grammar: 'grammar', vocab: 'vocab', phrases: 'vocab', reading: 'reading', listening: 'listening', speaking: 'speaking', chat: 'speaking', writing: 'writing' };
export const NEEDS_AI: TaskKind[] = ['speaking', 'chat', 'writing'];
const WHY: Partial<Record<TaskKind, string>> = {
  grammar: 'La suite de ton parcours',
  vocab: 'Des mots nouveaux pour t’exprimer',
  phrases: 'Des phrases prêtes à réutiliser',
  reading: 'Lire un peu chaque semaine',
  listening: 'Habituer ton oreille',
  speaking: 'Parler à voix haute, corrigé par l’IA',
  chat: 'Une vraie conversation avec l’IA',
  writing: 'Écrire, puis comprendre tes fautes',
  vie: 'Préparer ton départ'
};

interface Option {
  key: string;
  title: string;
  level?: string;
  route: PlanTask['route'];
}

const unitOption = (u: Unit): Option => ({ key: `unit:${u.id}`, title: u.title, level: u.level, route: { name: 'unit', id: u.id } });
const undone = (s: ProgressState, units: Unit[]) => units.filter((u) => !isCompleted(s, u.id));

/** Tant que les bases ne sont pas là, les pronoms passent avant la grammaire et avant les autres mots. */
const pronounsFirst = (s: ProgressState, phase: PhaseId) => (phase === 'bases' ? undone(s, TRACK_BY_ID.pronouns.units) : []);

function options(s: ProgressState, kind: TaskKind, phase: PhaseId): Option[] {
  const tracks = (g: string) => undone(s, TRACKS.filter((t) => t.group === g).flatMap((t) => t.units));
  switch (kind) {
    case 'grammar': {
      const u = nextUnit(s);
      return u ? [unitOption(u)] : [];
    }
    case 'vocab': {
      // Dans l'ordre, quel que soit leur niveau.
      const first = pronounsFirst(s, phase);
      return first.length ? first.map((u) => ({ ...unitOption(u), level: undefined })) : tracks('vocab').map(unitOption);
    }
    case 'phrases':
      return tracks('phrases').map(unitOption);
    case 'vie': {
      const country = s.plan?.country;
      // Un seul pays intéresse Luc : le sien, s'il est choisi.
      const life = tracks('life').filter((u) => !u.id.startsWith('cult-') || u.id === `cult-${country}` || (!country && u.id === 'cult-choose'));
      return (phase === 'ready' ? [...life, ...undone(s, VIE_UNITS)] : [...undone(s, VIE_UNITS), ...life]).map(unitOption);
    }
    case 'reading':
      // Une histoire se lit dans l'ordre : on ne propose un épisode que si les précédents sont lus.
      return READINGS.filter((r, i) => !r.serial || !READINGS.slice(0, i).some((x) => x.serial === r.serial && !isCompleted(s, x.unit.id))).map((r) => ({ key: `unit:${r.unit.id}`, title: r.title, level: r.level, route: { name: 'read', id: r.id } }));
    case 'listening':
      return [
        ...DICTATIONS.map((d) => ({ key: `dictation:${d.id}`, title: `Dictée : ${d.title}`, level: d.level, route: { name: 'dictation', id: d.id } })),
        ...DIALOGUES.map((d) => ({ key: `dialogue:${d.id}`, title: `Dialogue : ${d.title}`, level: d.level, route: { name: 'dialogue', id: d.id } })),
        ...PODCASTS.map((p) => ({ key: `podcast:${p.id}`, title: `Podcast : ${p.title}`, level: p.level, route: { name: 'podcast', id: p.id } }))
      ];
    case 'speaking':
      return SPEAKING_SETS.map((x) => ({ key: `oral:${x.id}`, title: x.title, level: x.level, route: { name: 'oral', id: x.id } }));
    case 'chat':
      return SCENARIOS.map((x) => ({ key: `chat:${x.id}`, title: x.title, level: x.minLevel, route: { name: 'chat', id: x.id } }));
    case 'writing':
      return WRITING_TASKS.map((x) => ({ key: `write:${x.id}`, title: x.title, level: x.level, route: { name: 'write', id: x.id } }));
    default:
      return [];
  }
}

/** Le contenu le moins vu, puis le plus proche de son niveau (juste un peu au-dessus). */
function best(list: Option[], target: number, done: Record<string, number>, taken: Set<string>): Option | undefined {
  const fit = (o: Option) => {
    const d = CEFR.indexOf((o.level ?? 'A1') as Cefr) + 1 - target;
    return d > 0 ? d * 1.5 : -d;
  };
  return list
    .filter((o) => !taken.has(o.key))
    .map((o, i) => ({ o, i, score: (done[o.key] ?? 0) * 3 + fit(o) }))
    .sort((a, b) => a.score - b.score || a.i - b.i)[0]?.o;
}

function pick(s: ProgressState, today: string, chosen: PlanTask[], room: number, ai: boolean): PlanTask | null {
  const phase = currentPhase(s, today);
  const skills = skillLevels(s);
  const avg = overall(skills)?.points;
  const recent = recentKinds(s, today);
  const done = timesDone(s);
  const taken = new Set(chosen.map((t) => t.key));
  const base = avg ?? (s.placement?.level ? CEFR.indexOf(s.placement.level as Cefr) + 1 : 1);
  const weak = weakestSkill(s);
  const pronouns = pronounsFirst(s, phase).length > 0;

  const ranked = (Object.keys(WEIGHT[phase]) as TaskKind[])
    .filter((k) => (ai || !NEEDS_AI.includes(k)) && MIN[k]! <= room)
    .map((k, i) => {
      const r = SKILL_OF[k] && skills[SKILL_OF[k]!];
      const need = 1 + (r && avg !== undefined ? Math.max(0, avg - r.points) * 0.6 : 0);
      const plannedOpen = chosen.filter((t) => t.kind === k && !isDone(s, t, today)).length;
      return { k, i, score: ((k === 'vocab' && pronouns ? WEIGHT[phase].grammar! + 1 : WEIGHT[phase][k]!) * need) / (1 + 1.5 * ((recent[k] ?? 0) + plannedOpen * 2)) };
    })
    .sort((a, b) => b.score - a.score || a.i - b.i);

  for (const { k } of ranked) {
    const skill = SKILL_OF[k];
    const target = Math.min(5, Math.floor((skill && skills[skill]?.points) ?? base) + 1);
    const o = best(options(s, k, phase), target, done, taken);
    if (!o) continue;
    return { key: o.key, kind: k, title: o.title, why: k === 'vocab' && pronouns ? 'À savoir avant la grammaire' : skill && skill === weak ? 'Ton point à renforcer' : WHY[k]!, minutes: MIN[k]!, route: o.route };
  }
  return null;
}

/** Révisions dues : elles passent avant le nouveau, sans prendre toute la séance. */
function reviews(s: ProgressState, minutes: number, dueFlash: number, now: number): PlanTask[] {
  const srs = dueCards(s.srs, now).length;
  const mistakes = dueMistakes(s.mistakes, now).length;
  const list: (PlanTask & { n: number })[] = [
    { n: mistakes, key: 'mistakes', kind: 'mistakes', title: 'Ton carnet d’erreurs', why: `${mistakes} phrase${mistakes > 1 ? 's' : ''} à corriger`, minutes: Math.min(5, 1 + Math.ceil(mistakes / 3)), route: { name: 'drill' } },
    { n: srs, key: 'review', kind: 'review', title: 'Exercices ratés', why: `${srs} question${srs > 1 ? 's' : ''} à revoir`, minutes: Math.min(5, 1 + Math.ceil(srs / 4)), route: { name: 'review' } },
    { n: dueFlash, key: 'cards', kind: 'cards', title: 'Cartes mémoire', why: `${dueFlash} mot${dueFlash > 1 ? 's' : ''} à revoir`, minutes: Math.min(4, 1 + Math.ceil(dueFlash / 8)), route: { name: 'deck', id: 'due' } }
  ];
  const max = minutes <= 10 ? 1 : minutes <= 20 ? 2 : 3;
  return list
    .filter((t) => t.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, max)
    .map(({ n: _n, ...t }) => t);
}

const maxTasks = (minutes: number) => (minutes <= 10 ? 2 : minutes <= 20 ? 3 : minutes <= 30 ? 4 : minutes <= 45 ? 5 : 6);

export interface PlanOptions {
  minutes: number;
  /** Compte connecté : les activités corrigées par l'IA sont possibles. */
  ai: boolean;
  /** Cartes mémoire à revoir. */
  dueFlash: number;
  now?: number;
}

/** Construit le programme du jour. Les tâches déjà faites aujourd'hui sont gardées. */
export function buildDayPlan(s: ProgressState, opts: PlanOptions): DayPlan {
  const now = opts.now ?? Date.now();
  const today = dayKey(new Date(now));
  const { minutes, ai, dueFlash } = opts;
  const tasks: PlanTask[] = s.dayPlan?.day === today ? s.dayPlan.tasks.filter((t) => isDone(s, t, today)) : [];
  const has = (key: string) => tasks.some((t) => t.key === key);
  const spent = () => tasks.reduce((n, t) => n + t.minutes, 0);
  const add = (t: PlanTask) => {
    if (!has(t.key) && tasks.length < maxTasks(minutes)) tasks.push(t);
  };

  const last = lastAssessment(s);
  const open = !!last && now - last.startedAt < 7 * DAY && missingSkills(last).some((k) => ai || (k !== 'writing' && k !== 'speaking'));
  if (testDue(s, now) || open) add({ key: 'test', kind: 'test', title: last && open ? 'Finir ton test de niveau' : last ? 'Ton test du mois' : 'Ton test de niveau', why: 'Pour régler ton programme sur ton vrai niveau', minutes: 10, route: { name: 'placement' } });
  for (const t of reviews(s, minutes, dueFlash, now)) if (!tasks.length || spent() + t.minutes <= minutes) add(t);
  while (tasks.length < maxTasks(minutes)) {
    const t = pick(s, today, tasks, minutes - spent() + 3, ai);
    if (!t) break;
    add(t);
  }
  return { day: today, minutes, tasks, updatedAt: now };
}

/** « J'ai encore du temps » : une activité de plus. */
export function addTask(s: ProgressState, plan: DayPlan, ai: boolean, now = Date.now()): DayPlan {
  const t = pick(s, plan.day, plan.tasks, 60, ai);
  return t ? { ...plan, tasks: [...plan.tasks, t], updatedAt: now } : plan;
}

/** Remplace une activité par une autre (pas envie, pas possible de parler maintenant…). */
export function swapTask(s: ProgressState, plan: DayPlan, key: string, ai: boolean, now = Date.now()): DayPlan {
  const old = plan.tasks.find((t) => t.key === key);
  if (!old) return plan;
  // On évite le même type d'activité : il compte comme déjà très présent.
  const t = pick({ ...s, activity: { ...s.activity, [plan.day]: { ...s.activity?.[plan.day], [key]: 4 } } }, plan.day, plan.tasks, Math.max(12, old.minutes), ai);
  return t ? { ...plan, tasks: plan.tasks.map((x) => (x.key === key ? t : x)), updatedAt: now } : plan;
}

