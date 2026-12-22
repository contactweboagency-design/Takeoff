import { levelText, overall, skillLevels } from './assessment.js';
import { LEVELS, UNIT_BY_ID, UNITS, type Level, type Unit } from '../content/index.js';
import { CHECKPOINT_PASS, checkpointKey } from '../content/checkpoints.js';
import { addDays, dayKey } from './date.js';
import type { ProgressState } from './state';

export const PASS_SCORE = 80;

export function totalXp(s: ProgressState): number {
  return Object.values(s.xp).reduce((a, b) => a + b, 0);
}

export function todayXp(s: ProgressState, today = dayKey()): number {
  return s.xp[today] ?? 0;
}

/** Nombre de jours consécutifs avec de l'XP, jusqu'à aujourd'hui (ou hier si rien aujourd'hui). */
export function streak(s: ProgressState, today = dayKey()): number {
  let day = (s.xp[today] ?? 0) > 0 ? today : addDays(today, -1);
  let n = 0;
  while ((s.xp[day] ?? 0) > 0) {
    n++;
    day = addDays(day, -1);
  }
  return n;
}

export function isCompleted(s: ProgressState, unitId: string): boolean {
  return (s.units[unitId]?.best ?? 0) >= PASS_SCORE;
}

/** Étoiles 0-3 selon le meilleur score. */
export function stars(s: ProgressState, unitId: string): number {
  const best = s.units[unitId]?.best ?? 0;
  if (best >= 100) return 3;
  if (best >= 90) return 2;
  if (best >= PASS_SCORE) return 1;
  return 0;
}

/**
 * Une unité est ouverte si : c'est la première, ou l'unité précédente est réussie,
 * ou le bilan du niveau précédent est réussi (pour la première unité d'un niveau),
 * ou son niveau est inférieur ou égal au niveau obtenu au test, ou elle a déjà été tentée.
 */
export function isUnlocked(s: ProgressState, unit: Unit): boolean {
  const idx = UNITS.findIndex((u) => u.id === unit.id);
  if (idx <= 0) return true;
  if (s.units[unit.id]) return true;
  if (isCompleted(s, UNITS[idx - 1].id)) return true;
  if (isFirstOfLevel(unit) && checkpointPassed(s, LEVELS[LEVELS.indexOf(unit.level) - 1])) return true;
  const placed = s.placement?.level;
  if (placed) {
    const max = LEVELS.indexOf(placed);
    // Le test ouvre les niveaux atteints + le niveau suivant
    if (LEVELS.indexOf(unit.level) <= max + 1 && isFirstOfLevel(unit)) return true;
    if (LEVELS.indexOf(unit.level) <= max) return true;
  }
  return false;
}

export const checkpointPassed = (s: ProgressState, level: Level): boolean => (s.games?.[checkpointKey(level)]?.best ?? 0) >= CHECKPOINT_PASS;

function isFirstOfLevel(unit: Unit): boolean {
  return UNITS.find((u) => u.level === unit.level)?.id === unit.id;
}

/** Prochaine unité recommandée : la première ouverte et pas encore réussie. */
export function nextUnit(s: ProgressState): Unit | undefined {
  return UNITS.find((u) => isUnlocked(s, u) && !isCompleted(s, u.id));
}

/**
 * Niveau estimé : le plus haut niveau dont toutes les unités sont réussies,
 * ou le niveau du test s'il est plus haut.
 */
export function estimatedLevel(s: ProgressState): Level | 'Débutant' {
  let reached: Level | null = null;
  for (const l of LEVELS) {
    const units = UNITS.filter((u) => u.level === l);
    if (units.every((u) => isCompleted(s, u.id))) reached = l;
    else break;
  }
  const placed = s.placement?.level ?? null;
  const best = [reached, placed].filter((x): x is Level => !!x).sort((a, b) => LEVELS.indexOf(b) - LEVELS.indexOf(a))[0];
  return best ?? 'Débutant';
}

/** Niveau affiché sur le profil : celui du test complet s'il est fait, sinon l'estimation. */
export function levelName(s: ProgressState): string {
  const tested = overall(skillLevels(s));
  return tested ? levelText(tested.level) : estimatedLevel(s);
}

export function levelProgress(s: ProgressState, level: Level): { done: number; total: number } {
  const units = UNITS.filter((u) => u.level === level);
  return { done: units.filter((u) => isCompleted(s, u.id)).length, total: units.length };
}

export function accuracy(s: ProgressState): number | null {
  let ok = 0;
  let total = 0;
  for (const a of Object.values(s.answers)) {
    ok += a.ok;
    total += a.total;
  }
  return total ? Math.round((ok / total) * 100) : null;
}

/** Les unités avec le plus d'erreurs encore à revoir. */
export function weakUnits(s: ProgressState, limit = 3): { unit: Unit; count: number }[] {
  const counts: Record<string, number> = {};
  for (const [id, card] of Object.entries(s.srs)) {
    if (card.box < 0) continue;
    const unitId = id.split('#')[0];
    counts[unitId] = (counts[unitId] ?? 0) + 1;
  }
  return Object.entries(counts)
    .map(([id, count]) => ({ unit: UNIT_BY_ID[id], count }))
    .filter((x) => x.unit)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

/** XP des 7 derniers jours (pour le petit graphique). */
export function lastDays(s: ProgressState, n = 7, today = dayKey()): { day: string; xp: number }[] {
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    const day = addDays(today, -i);
    out.push({ day, xp: s.xp[day] ?? 0 });
  }
  return out;
}
