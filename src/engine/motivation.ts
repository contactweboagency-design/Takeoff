import { addDays, dayKey } from './date.js';
import type { ProgressState, WeekTargets } from './state';
import { overall, skillLevels } from './assessment.js';
import { PASS_SCORE, totalXp } from './stats.js';
import { kindOfKey } from './plan.js';
import type { Assessment, TaskKind } from './teacher-state';

// Statistiques, objectifs de la semaine et badges : tout est calculé à partir de la progression
// déjà enregistrée. Seuls les objectifs choisis (settings.week) et les badges gagnés (badges) sont stockés.

// ---------- Semaine (du lundi au dimanche) ----------

/** 0 = lundi … 6 = dimanche. */
const weekday = (day: string) => (new Date(`${day}T12:00:00`).getDay() + 6) % 7;
export const weekStart = (day = dayKey()) => addDays(day, -weekday(day));
export const weekDays = (start: string) => Array.from({ length: 7 }, (_, i) => addDays(start, i));

export type GoalId = 'days' | 'lessons' | 'speak' | 'review';
export const GOALS: { id: GoalId; label: string; unit: [string, string]; max: number }[] = [
  { id: 'days', label: "T'entraîner", unit: ['jour', 'jours'], max: 7 },
  { id: 'lessons', label: 'Finir des leçons', unit: ['leçon', 'leçons'], max: 30 },
  { id: 'speak', label: 'Parler anglais', unit: ['séance', 'séances'], max: 20 },
  { id: 'review', label: 'Réviser', unit: ['révision', 'révisions'], max: 20 }
];
export const DEFAULT_TARGETS: WeekTargets = { days: 5, lessons: 4, speak: 2, review: 3 };
export const weekTargets = (s: ProgressState): WeekTargets => ({ ...DEFAULT_TARGETS, ...s.settings.week });

/** Objectif auquel compte une clé d'activité (voir logActivity). */
function goalOfKey(key: string): GoalId | null {
  switch (key.split(':')[0]) {
    case 'unit':
    case 'dictation':
    case 'dialogue':
    case 'write':
    case 'podcast':
    case 'bilan':
    case 'valise':
    case 'toeic':
      return 'lessons';
    case 'oral':
    case 'chat':
      return 'speak';
    case 'review':
    case 'mistakes':
    case 'cards':
      return 'review';
    default:
      return null;
  }
}

export interface WeekStats {
  start: string;
  days: { day: string; xp: number }[];
  xp: number;
  answers: { ok: number; total: number };
  goals: Record<GoalId, number>;
}

export function weekStats(s: ProgressState, start: string): WeekStats {
  const out: WeekStats = { start, days: [], xp: 0, answers: { ok: 0, total: 0 }, goals: { days: 0, lessons: 0, speak: 0, review: 0 } };
  for (const day of weekDays(start)) {
    const xp = s.xp[day] ?? 0;
    const activity = Object.entries(s.activity?.[day] ?? {});
    out.days.push({ day, xp });
    out.xp += xp;
    out.answers.ok += s.answers[day]?.ok ?? 0;
    out.answers.total += s.answers[day]?.total ?? 0;
    if (xp > 0 || activity.length) out.goals.days++;
    for (const [key, n] of activity) {
      const g = goalOfKey(key);
      if (g) out.goals[g] += n;
    }
  }
  return out;
}

export const weekWon = (s: ProgressState, w: WeekStats) => {
  const t = weekTargets(s);
  return GOALS.every((g) => w.goals[g.id] >= t[g.id]);
};

/** Premier jour avec une activité. */
export const firstDay = (s: ProgressState): string | null =>
  [...Object.keys(s.xp).filter((d) => s.xp[d] > 0), ...Object.keys(s.activity ?? {})].sort()[0] ?? null;

/** Semaines où tous les objectifs ont été tenus. */
function weeksWon(s: ProgressState): number {
  const weeks = new Set(Object.keys(s.activity ?? {}).map((d) => weekStart(d)));
  return [...weeks].filter((w) => weekWon(s, weekStats(s, w))).length;
}

// ---------- Séries, régularité, répartition ----------

export function bestStreak(s: ProgressState): number {
  let best = 0;
  let run = 0;
  let prev = '';
  for (const day of Object.keys(s.xp).filter((d) => s.xp[d] > 0).sort()) {
    run = prev && addDays(prev, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    prev = day;
  }
  return best;
}

export function bestDay(s: ProgressState): { day: string; xp: number } | null {
  return Object.entries(s.xp).reduce<{ day: string; xp: number } | null>((b, [day, xp]) => (xp > (b?.xp ?? 0) ? { day, xp } : b), null);
}

/** Intensité d'une journée, de 0 (rien) à 4 (deux fois l'objectif ou plus). */
export function intensity(xp: number, goal: number): number {
  if (xp <= 0) return 0;
  const r = xp / goal;
  return r < 0.5 ? 1 : r < 1 ? 2 : r < 2 ? 3 : 4;
}

export interface CalendarDay {
  day: string;
  xp: number;
  level: number;
  future: boolean;
}

/** Calendrier : une colonne par semaine, la plus récente à droite. */
export function calendar(s: ProgressState, weeks: number, today = dayKey()): CalendarDay[][] {
  const last = weekStart(today);
  return Array.from({ length: weeks }, (_, i) =>
    weekDays(addDays(last, -7 * (weeks - 1 - i))).map((day) => {
      const xp = s.xp[day] ?? 0;
      return { day, xp, level: intensity(xp, s.settings.dailyGoal), future: day > today };
    })
  );
}

/** Ce que Luc a travaillé ces n derniers jours, du plus au moins fréquent. */
export function activityByKind(s: ProgressState, n = 28, today = dayKey()): { kind: TaskKind; count: number }[] {
  const counts = new Map<TaskKind, number>();
  for (let i = 0; i < n; i++) {
    for (const [key, c] of Object.entries(s.activity?.[addDays(today, -i)] ?? {})) {
      const kind = kindOfKey(key);
      if (kind) counts.set(kind, (counts.get(kind) ?? 0) + c);
    }
  }
  return [...counts].map(([kind, count]) => ({ kind, count })).sort((a, b) => b.count - a.count);
}

// ---------- Badges ----------

export interface BadgeFamily {
  id: string;
  title: string;
  icon: 'flame' | 'bolt' | 'learn' | 'mic' | 'star' | 'review' | 'cards' | 'timer' | 'target' | 'trophy' | 'plane' | 'game';
  /** Paliers, du plus facile au plus dur. */
  tiers: number[];
  /** Ce qu'il faut faire pour le palier n. */
  goal: (n: number) => string;
  value: (s: ProgressState) => number;
}

const passed = (s: ProgressState) => Object.values(s.units).filter((u) => u.best >= PASS_SCORE).length;
const countActivity = (s: ProgressState, goal: GoalId) =>
  Object.values(s.activity ?? {}).reduce((n, day) => n + Object.entries(day).reduce((m, [k, c]) => m + (goalOfKey(k) === goal ? c : 0), 0), 0);
const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;
const LEVEL_NAME = ['', 'A1', 'A2', 'B1', 'B2', 'C1'];

export const BADGES: BadgeFamily[] = [
  { id: 'streak', title: 'Série', icon: 'flame', tiers: [3, 7, 14, 30, 100], goal: (n) => `${n} jours de suite`, value: bestStreak },
  { id: 'week', title: 'Semaine parfaite', icon: 'target', tiers: [1, 4, 12], goal: (n) => `Tous les objectifs tenus ${plural(n, 'semaine', 'semaines')}`, value: weeksWon },
  { id: 'xp', title: 'Énergie', icon: 'bolt', tiers: [500, 2000, 5000, 10000, 25000], goal: (n) => `${n.toLocaleString('fr-FR')} XP au total`, value: totalXp },
  { id: 'lessons', title: 'Leçons', icon: 'learn', tiers: [1, 10, 25, 50, 100], goal: (n) => plural(n, 'leçon réussie', 'leçons réussies'), value: passed },
  { id: 'perfect', title: 'Sans faute', icon: 'star', tiers: [1, 5, 20], goal: (n) => `${plural(n, 'leçon', 'leçons')} à 100 %`, value: (s) => Object.values(s.units).filter((u) => u.best >= 100).length },
  { id: 'speak', title: 'Bavard', icon: 'mic', tiers: [1, 10, 30, 75], goal: (n) => `${plural(n, 'séance', 'séances')} à l'oral`, value: (s) => countActivity(s, 'speak') },
  { id: 'fixed', title: 'Erreurs réparées', icon: 'review', tiers: [5, 25, 100], goal: (n) => `${n} erreurs acquises en révision`, value: (s) => [...Object.values(s.srs), ...Object.values(s.mistakes ?? {}).map((m) => m.card)].filter((c) => c.box < 0).length },
  { id: 'words', title: 'Mémoire', icon: 'cards', tiers: [25, 100, 250, 500], goal: (n) => `${n} mots bien retenus`, value: (s) => Object.values(s.flash ?? {}).filter((c) => !c.off && (c.box < 0 || c.box >= 3)).length },
  { id: 'daily', title: 'Défi du jour', icon: 'timer', tiers: [1, 7, 30], goal: (n) => plural(n, 'défi du jour', 'défis du jour'), value: (s) => Object.keys(s.daily ?? {}).length },
  { id: 'level', title: 'Niveau', icon: 'trophy', tiers: [1, 2, 3, 4, 5], goal: (n) => `Niveau ${LEVEL_NAME[n]} au test`, value: levelReached },
  {
    id: 'vie',
    title: 'Cap sur le VIE',
    icon: 'plane',
    tiers: [1, 2, 3, 4],
    goal: (n) => `${plural(n, 'étape', 'étapes')} sur 4 : pitch, CV corrigé, lettre corrigée, candidature envoyée`,
    value: (s) => [s.pitch?.en, s.documents?.cv?.feedback, s.documents?.letter?.feedback, Object.values(s.applications ?? {}).some((a) => !a.deleted && a.status !== 'todo')].filter(Boolean).length
  }
];

/** Meilleur niveau global mesuré par un test complet (6 compétences). */
function levelReached(s: ProgressState): number {
  const complete = Object.values(s.assessments ?? {}).filter((a: Assessment) => Object.keys(a.skills).length >= 6);
  return complete.reduce((best, a) => Math.max(best, Math.floor(overall(skillLevels({ ...s, assessments: { [a.id]: a } }))?.points ?? 0)), 0);
}

export const badgeId = (family: string, tier: number) => `${family}:${tier}`;

/** Tous les paliers atteints en ce moment. */
export function reachedBadges(s: ProgressState): string[] {
  return BADGES.flatMap((b) => {
    const v = b.value(s);
    return b.tiers.filter((t) => v >= t).map((t) => badgeId(b.id, t));
  });
}

export interface BadgeView {
  family: BadgeFamily;
  value: number;
  /** Paliers gagnés (un badge gagné n'est jamais repris). */
  won: number;
  next: number | null;
}

export function badgeViews(s: ProgressState): BadgeView[] {
  return BADGES.map((family) => {
    const value = family.value(s);
    const won = family.tiers.filter((t) => value >= t || s.badges?.[badgeId(family.id, t)]).length;
    return { family, value, won, next: family.tiers[won] ?? null };
  });
}

export function badgeInfo(id: string): { title: string; text: string; icon: BadgeFamily['icon'] } | null {
  const [fam, tier] = id.split(':');
  const f = BADGES.find((b) => b.id === fam);
  return f ? { title: f.title, text: f.goal(Number(tier)), icon: f.icon } : null;
}
