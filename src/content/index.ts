import { A1 } from './a1';
import { A2 } from './a2';
import { B1 } from './b1';
import { B2 } from './b2';
import { A1_PLUS, A2_PLUS, B1_PLUS, B2_PLUS } from './grammar-plus';
import { VIE_UNITS } from './vie';
import { LIBRARY_UNITS, trackOfUnit } from './library';
import { READING_UNITS } from './reading';
import type { Exercise, Unit } from './types';

/** Parcours de grammaire, dans l'ordre (les unités V2 viennent en fin de niveau). */
export const UNITS: Unit[] = [...A1, ...A1_PLUS, ...A2, ...A2_PLUS, ...B1, ...B1_PLUS, ...B2, ...B2_PLUS];

/** Parcours VIE (vocabulaire et tournures pro). Toujours ouvert, hors progression de grammaire. */
export { VIE_UNITS };

/** Toutes les unités avec une leçon : grammaire + VIE + bibliothèque (pour les révisions et le mémo). */
export const ALL_UNITS: Unit[] = [...UNITS, ...VIE_UNITS, ...LIBRARY_UNITS];

/** Avec les questions des lectures (mini-histoires, anglais du web), qui n'ont pas de leçon. */
const EVERY_UNIT: Unit[] = [...ALL_UNITS, ...READING_UNITS];

export const UNIT_BY_ID: Record<string, Unit> = Object.fromEntries(EVERY_UNIT.map((u) => [u.id, u]));

export const EXERCISE_BY_ID: Record<string, { exercise: Exercise; unit: Unit }> = Object.fromEntries(
  EVERY_UNIT.flatMap((u) => u.exercises.map((e) => [e.id, { exercise: e, unit: u }]))
);

/** Les unités du même parcours que celle-ci (pour « unité suivante »). */
export const trackOf = (u: Unit): Unit[] => (u.module === 'vie' ? VIE_UNITS : u.module === 'library' ? (trackOfUnit(u.id)?.units ?? [u]) : UNITS);

export * from './types';
