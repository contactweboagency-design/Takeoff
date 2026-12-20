import { A1 } from './a1';
import { A2 } from './a2';
import { B1 } from './b1';
import { B2 } from './b2';
import { A1_PLUS, A2_PLUS, B1_PLUS, B2_PLUS } from './grammar-plus';
import { VIE_UNITS } from './vie';
import type { Exercise, Unit } from './types';

/** Parcours de grammaire, dans l'ordre (les unités V2 viennent en fin de niveau). */
export const UNITS: Unit[] = [...A1, ...A1_PLUS, ...A2, ...A2_PLUS, ...B1, ...B1_PLUS, ...B2, ...B2_PLUS];

/** Parcours VIE (vocabulaire et tournures pro). Toujours ouvert, hors progression de grammaire. */
export { VIE_UNITS };

/** Toutes les unités : grammaire + VIE (pour les révisions et le mémo). */
export const ALL_UNITS: Unit[] = [...UNITS, ...VIE_UNITS];

export const UNIT_BY_ID: Record<string, Unit> = Object.fromEntries(ALL_UNITS.map((u) => [u.id, u]));

export const EXERCISE_BY_ID: Record<string, { exercise: Exercise; unit: Unit }> = Object.fromEntries(
  ALL_UNITS.flatMap((u) => u.exercises.map((e) => [e.id, { exercise: e, unit: u }]))
);

/** Les unités du même parcours que celle-ci (pour « unité suivante »). */
export const trackOf = (u: Unit): Unit[] => (u.module === 'vie' ? VIE_UNITS : UNITS);

export * from './types';
