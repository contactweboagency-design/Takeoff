import { describe, expect, it } from 'vitest';
import { ALL_UNITS as UNITS } from "../src/content";
import { PLACEMENT } from '../src/content/placement';
import { isAccepted, orderTokens } from '../src/engine/check';

describe('contenu', () => {
  it('a des identifiants uniques', () => {
    const ids = [...UNITS.flatMap((u) => u.exercises.map((e) => e.id)), ...PLACEMENT.map((p) => p.id)];
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(UNITS.map((u) => u.id)).size).toBe(UNITS.length);
  });

  it('a au moins 8 exercices par unité, tous expliqués', () => {
    for (const u of UNITS) {
      expect(u.exercises.length, u.id).toBeGreaterThanOrEqual(8);
      expect(u.lesson.length, u.id).toBeGreaterThan(0);
      for (const e of u.exercises) expect(e.explain.length, e.id).toBeGreaterThan(15);
    }
  });

  for (const u of UNITS) {
    for (const e of u.exercises) {
      it(`exercice valide : ${e.id}`, () => {
        switch (e.type) {
          case 'mcq':
            expect(e.answer).toBeGreaterThanOrEqual(0);
            expect(e.answer).toBeLessThan(e.options.length);
            expect(new Set(e.options).size).toBe(e.options.length);
            break;
          case 'fill':
            expect(e.sentence.split('___').length - 1).toBe(1);
            expect(e.answers.length).toBeGreaterThan(0);
            for (const a of e.answers) expect(isAccepted(a, e.answers)).toBe(true);
            break;
          case 'translate':
            expect(e.answers.length).toBeGreaterThan(0);
            for (const a of e.answers) expect(a).toBe(a.toLowerCase());
            break;
          case 'order':
            expect(orderTokens(e.answer).length).toBeGreaterThan(2);
            expect(isAccepted(orderTokens(e.answer).join(' '), [e.answer])).toBe(true);
            break;
        }
      });
    }
  }

  it('le test de niveau a 6 questions par niveau', () => {
    for (const l of ['A1', 'A2', 'B1', 'B2']) expect(PLACEMENT.filter((p) => p.level === l)).toHaveLength(6);
  });
});
