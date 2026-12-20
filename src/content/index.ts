import { A1 } from './a1';
import { A2 } from './a2';
import { B1 } from './b1';
import { B2 } from './b2';
import type { Exercise, Unit } from './types';

export const UNITS: Unit[] = [...A1, ...A2, ...B1, ...B2];

export const UNIT_BY_ID: Record<string, Unit> = Object.fromEntries(UNITS.map((u) => [u.id, u]));

export const EXERCISE_BY_ID: Record<string, { exercise: Exercise; unit: Unit }> = Object.fromEntries(
  UNITS.flatMap((u) => u.exercises.map((e) => [e.id, { exercise: e, unit: u }]))
);

export * from './types';
