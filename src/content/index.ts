import { A1 } from './a1.js';
import { A2 } from './a2.js';
import { B1 } from './b1.js';
import { B2 } from './b2.js';
import { BEFORE } from './before.js';
import { A1_PLUS, A2_PLUS, B1_PLUS, B2_PLUS } from './grammar-plus.js';
import { C1 } from './c1.js';
import { CHECKPOINTS } from './checkpoints.js';
import { EXTRA } from './grammar-extra.js';
import { B1_NEXT, B2_NEXT } from './grammar-next.js';
import { VIE_UNITS } from './vie.js';
import { LIBRARY_UNITS, trackOfUnit } from './library.js';
import { READING_UNITS } from './reading.js';
import { soundBank } from './sound.js';
import type { Exercise, Unit } from './types';

/** Parcours de grammaire, dans l'ordre (les unités V2 viennent en fin de niveau). */
export const UNITS: Unit[] = [...A1, ...A1_PLUS, ...A2, ...A2_PLUS, ...B1, ...B1_PLUS, ...B1_NEXT, ...B2, ...B2_PLUS, ...B2_NEXT, ...C1].map((u) => ({
  ...u,
  ...(BEFORE[u.id] && { before: BEFORE[u.id] }),
  ...(EXTRA[u.id] && { more: EXTRA[u.id].map((d, i) => ({ ...d, id: `${u.id}#x${i + 1}` }) as Exercise) })
}));

/** Parcours VIE (vocabulaire et tournures pro). Toujours ouvert, hors progression de grammaire. */
export { VIE_UNITS };

/** Toutes les unités avec une leçon : grammaire + VIE + bibliothèque (pour les révisions et le mémo). */
export const ALL_UNITS: Unit[] = [...UNITS, ...VIE_UNITS, ...LIBRARY_UNITS];

/** Avec les questions des lectures (mini-histoires, anglais du web), qui n'ont pas de leçon. */
const EVERY_UNIT: Unit[] = [...ALL_UNITS, ...READING_UNITS];

export const UNIT_BY_ID: Record<string, Unit> = Object.fromEntries(EVERY_UNIT.map((u) => [u.id, u]));

export const EXERCISE_BY_ID: Record<string, { exercise: Exercise; unit: Unit }> = Object.fromEntries([
  ...EVERY_UNIT.flatMap((u) => [...u.exercises, ...(u.more ?? [])].map((e) => [e.id, { exercise: e, unit: u }])),
  // Les phrases à écouter, fabriquées à partir des leçons.
  ...ALL_UNITS.flatMap((u) => soundBank(u).map((e) => [e.id, { exercise: e, unit: u }])),
  // Les questions des bilans se révisent aussi, rattachées à leur leçon.
  ...Object.values(CHECKPOINTS).flatMap((qs) => qs.map((c) => [c.exercise.id, { exercise: c.exercise, unit: UNIT_BY_ID[c.unitId] }]))
]);

/** Les unités du même parcours que celle-ci (pour « unité suivante »). */
export const trackOf = (u: Unit): Unit[] => (u.module === 'vie' ? VIE_UNITS : u.module === 'library' ? (trackOfUnit(u.id)?.units ?? [u]) : UNITS);

export * from './types.js';
