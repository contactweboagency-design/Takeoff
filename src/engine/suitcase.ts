import { CONTROL_PASS, CONTROL_PER_ITEM, controlKey, SUITCASES, type Suitcase, type SuitcaseItem } from '../content/suitcases.js';
import { EXERCISE_BY_ID, UNIT_BY_ID } from '../content/index.js';
import type { CheckpointQuestion } from '../content/checkpoints.js';
import { addDays, dayKey } from './date.js';
import type { ProgressState } from './state';
import { isCompleted, todayXp } from './stats.js';

// La valise est calculée à partir de la progression : leçon réussie = objet rangé, erreur à revoir = objet froissé.
// Seul le résultat du contrôle est enregistré (state.games['valise:1']).

export type ItemState = 'missing' | 'packed' | 'creased';

/** Unités qui ont des erreurs à revoir maintenant. */
export function creasedUnits(s: ProgressState, now = Date.now()): Set<string> {
  return new Set(
    Object.entries(s.srs)
      .filter(([, c]) => c.box >= 0 && c.due <= now)
      .flatMap(([id]) => EXERCISE_BY_ID[id]?.unit.id ?? [])
  );
}

export interface SuitcaseView {
  suitcase: Suitcase;
  items: { item: SuitcaseItem; state: ItemState }[];
  packed: number;
  /** Tous les objets sont dedans : on peut passer le contrôle. */
  full: boolean;
  /** Contrôle réussi : la ville est atteinte. */
  departed: boolean;
  best?: number;
}

export function suitcaseView(s: ProgressState, suitcase: Suitcase, now = Date.now()): SuitcaseView {
  const creased = creasedUnits(s, now);
  const items = suitcase.items.map((item) => ({
    item,
    state: (!isCompleted(s, item.unit) ? 'missing' : creased.has(item.unit) ? 'creased' : 'packed') as ItemState
  }));
  const packed = items.filter((i) => i.state !== 'missing').length;
  const best = s.games?.[controlKey(suitcase.id)]?.best;
  return { suitcase, items, packed, full: packed === items.length, departed: (best ?? 0) >= CONTROL_PASS, best };
}

/** La valise en cours : la première dont le contrôle n'est pas réussi. Après la dernière, on reste sur elle. */
export function currentSuitcase(s: ProgressState, now = Date.now()): SuitcaseView {
  return suitcaseView(s, SUITCASES.find((c) => (s.games?.[controlKey(c.id)]?.best ?? 0) < CONTROL_PASS) ?? SUITCASES[SUITCASES.length - 1], now);
}

export const nextItem = (v: SuitcaseView): SuitcaseItem | undefined => v.items.find((i) => i.state === 'missing')?.item;

/** Autocollants des villes atteintes. */
export const stickersWon = (s: ProgressState): string[] => SUITCASES.filter((c) => (s.games?.[controlKey(c.id)]?.best ?? 0) >= CONTROL_PASS).map((c) => c.code);

/** Jours sans leçon avant que Bagou s'endorme. */
export const NAP_AFTER = 3;
export function isNapping(s: ProgressState, today = dayKey()): boolean {
  if (!Object.values(s.xp).some((n) => n > 0)) return false;
  for (let i = 0; i < NAP_AFTER; i++) if (todayXp(s, addDays(today, -i)) > 0) return false;
  return true;
}

export const upper = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
export const isPlural = (name: string) => name.startsWith('les ');

/** Le contrôle : des exercices tirés au hasard dans les leçons de la valise, autant pour chaque objet. */
export function buildControl(suitcase: Suitcase, rnd: () => number = Math.random): CheckpointQuestion[] {
  const shuffle = <T,>(xs: T[]): T[] => {
    const a = [...xs];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  return shuffle(
    suitcase.items.flatMap(({ unit }) => {
      const u = UNIT_BY_ID[unit];
      return shuffle([...u.exercises, ...(u.more ?? [])]).slice(0, CONTROL_PER_ITEM).map((exercise) => ({ exercise, unitId: unit }));
    })
  );
}
