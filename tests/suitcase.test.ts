import { describe, expect, it } from 'vitest';
import { OBJECTS } from '../src/art/objects';
import { UNIT_BY_ID, UNITS } from '../src/content/index';
import { CONTROL_PASS, CONTROL_PER_ITEM, controlKey, ITEM_BY_UNIT, SUITCASES } from '../src/content/suitcases';
import { addDays, dayKey } from '../src/engine/date';
import { weekStats } from '../src/engine/motivation';
import { emptyState, type ProgressState } from '../src/engine/state';
import { buildControl, currentSuitcase, isNapping, nextItem, stickersWon, suitcaseView } from '../src/engine/suitcase';

const state = (p: Partial<ProgressState>): ProgressState => ({ ...emptyState(), ...p });
const passed = (...ids: string[]) => Object.fromEntries(ids.map((id) => [id, { best: 90, attempts: 1, lastAt: 1 }])) as unknown as ProgressState['units'];
const won = (id: string, best = CONTROL_PASS) => ({ [controlKey(id)]: { best, updatedAt: 1 } }) as unknown as ProgressState['games'];
const dublin = SUITCASES[0];

describe('valises', () => {
  it('chaque leçon du parcours est un objet, une seule fois et dans l’ordre', () => {
    expect(SUITCASES.flatMap((c) => c.items.map((i) => i.unit))).toEqual(UNITS.map((u) => u.id));
  });

  it('chaque objet a son dessin, et aucun dessin ne sert deux fois', () => {
    const names = SUITCASES.flatMap((c) => c.items.map((i) => i.object));
    expect(names.filter((n) => !(n in OBJECTS))).toEqual([]);
    expect(new Set(names).size).toBe(names.length);
  });

  it('une leçon réussie range l’objet, une erreur à revoir le froisse, une erreur pour plus tard non', () => {
    const [a, b] = dublin.items.map((i) => i.unit);
    const ex = (u: string) => UNIT_BY_ID[u].exercises[0].id;
    const card = (due: number) => ({ box: 0, due, reps: 1, lapses: 1, updatedAt: 1 });
    const s = state({ units: passed(a, b), srs: { [ex(a)]: card(10), [ex(b)]: card(9_999) } as unknown as ProgressState['srs'] });
    const v = suitcaseView(s, dublin, 100);
    expect(v.items.slice(0, 3).map((i) => i.state)).toEqual(['creased', 'packed', 'missing']);
    expect(v.packed).toBe(2);
    expect(nextItem(v)?.unit).toBe(dublin.items[2].unit);
  });

  it('pleine ne suffit pas : il faut réussir le contrôle pour changer de valise', () => {
    const units = passed(...dublin.items.map((i) => i.unit));
    const full = currentSuitcase(state({ units }));
    expect([full.suitcase.id, full.full, full.departed]).toEqual(['1', true, false]);
    expect(currentSuitcase(state({ units, games: won('1', CONTROL_PASS - 1) })).suitcase.id).toBe('1');
    const s = state({ units, games: won('1') });
    expect(currentSuitcase(s).suitcase.id).toBe('2');
    expect(stickersWon(s)).toEqual([dublin.code]);
  });

  it('après la dernière ville, on reste sur la dernière valise', () => {
    const games = Object.assign({}, ...SUITCASES.map((c) => won(c.id)));
    expect(currentSuitcase(state({ games })).suitcase.id).toBe(SUITCASES[SUITCASES.length - 1].id);
  });

  it('le contrôle interroge chaque objet, sans doublon', () => {
    for (const c of SUITCASES) {
      const q = buildControl(c);
      expect(q).toHaveLength(c.items.length * CONTROL_PER_ITEM);
      expect(new Set(q.map((x) => x.exercise.id)).size).toBe(q.length);
      for (const i of c.items) expect(q.filter((x) => x.unitId === i.unit)).toHaveLength(CONTROL_PER_ITEM);
    }
  });

  it('Bagou dort après trois jours sans leçon, jamais pour un nouveau', () => {
    const today = dayKey();
    expect(isNapping(emptyState())).toBe(false);
    expect(isNapping(state({ xp: { [addDays(today, -2)]: 10 } }))).toBe(false);
    expect(isNapping(state({ xp: { [addDays(today, -3)]: 10 } }))).toBe(true);
  });

  it('chaque objet mène à sa leçon, et le contrôle compte comme une leçon de la semaine', () => {
    expect(ITEM_BY_UNIT[dublin.items[0].unit].suitcase.id).toBe('1');
    const s = state({ activity: { '2026-12-21': { [controlKey('1')]: 1 } } });
    expect(weekStats(s, '2026-12-21').goals).toMatchObject({ lessons: 1 });
  });
});
