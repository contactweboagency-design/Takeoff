import { describe, expect, it } from 'vitest';
import { EXERCISE_BY_ID, LEVELS, UNIT_BY_ID, UNITS } from '../src/content';
import { buildCheckpoint, CHECKPOINT_SIZE, checkpointKey, CHECKPOINTS } from '../src/content/checkpoints';
import { EXTRA } from '../src/content/grammar-extra';
import { PODCASTS } from '../src/content/podcasts';
import { SERIALS } from '../src/content/serials';
import { countQuestions, listeningBlocks, MOCKS, PARTS, readingBlocks, scoreExam, sectionScore, toeicLevel, TRAINING, type Part } from '../src/content/toeic';
import { SCENES } from '../src/content/toeic/scenes';
import type { Exercise } from '../src/content/types';
import { isAccepted, orderTokens } from '../src/engine/check';
import { dailyExercises, seeded } from '../src/engine/decks';
import { emptyState } from '../src/engine/state';
import { buildDayPlan, kindOfKey } from '../src/engine/plan';
import { isUnlocked } from '../src/engine/stats';

function checkExercise(e: Exercise) {
  expect(e.explain.length, e.id).toBeGreaterThan(15);
  if (e.type === 'mcq') {
    expect(e.options[e.answer], e.id).toBeTruthy();
    expect(new Set(e.options).size, e.id).toBe(e.options.length);
  } else if (e.type === 'fill') {
    expect(e.sentence.split('___'), e.id).toHaveLength(2);
    for (const a of e.answers) expect(isAccepted(a, e.answers), e.id).toBe(true);
  } else if (e.type === 'translate') {
    for (const a of e.answers) expect(a, e.id).toBe(a.toLowerCase());
  } else if (e.type === 'order') expect(orderTokens(e.answer).length, e.id).toBeGreaterThan(2);
}

describe('grammaire V3', () => {
  it('va jusqu’au C1, dans l’ordre des niveaux', () => {
    expect(UNITS.filter((u) => u.level === 'C1').length).toBeGreaterThanOrEqual(10);
    const order = UNITS.map((u) => LEVELS.indexOf(u.level));
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it('la série 2 est rattachée à une vraie leçon et se révise', () => {
    for (const id of Object.keys(EXTRA)) {
      expect(UNIT_BY_ID[id], id).toBeDefined();
      expect(UNIT_BY_ID[id].more, id).toHaveLength(EXTRA[id].length);
    }
    for (const u of UNITS) for (const e of u.more ?? []) {
      checkExercise(e);
      expect(EXERCISE_BY_ID[e.id].unit.id).toBe(u.id);
    }
  });
});

describe('bilans', () => {
  for (const l of LEVELS) {
    it(`${l} : questions valides, tirage complet et sans doublon`, () => {
      for (const q of CHECKPOINTS[l]) {
        checkExercise(q.exercise);
        expect(UNIT_BY_ID[q.unitId]?.level, q.exercise.id).toBe(q.exercise.id === 'bilan-B2#11' ? 'B1' : l);
        expect(EXERCISE_BY_ID[q.exercise.id]).toBeDefined();
      }
      const units = UNITS.filter((u) => u.level === l);
      const drawn = buildCheckpoint(l, units, seeded(l)).map((q) => q.exercise.id);
      expect(drawn).toHaveLength(CHECKPOINT_SIZE);
      expect(new Set(drawn).size).toBe(CHECKPOINT_SIZE);
    });
  }

  it('réussir un bilan ouvre le niveau suivant, pas plus', () => {
    const s = emptyState();
    const a2 = UNITS.filter((u) => u.level === 'A2');
    expect(isUnlocked(s, a2[0])).toBe(false);
    s.games = { [checkpointKey('A1')]: { best: 79, updatedAt: 1 } };
    expect(isUnlocked(s, a2[0])).toBe(false);
    s.games = { [checkpointKey('A1')]: { best: 80, updatedAt: 1 } };
    expect(isUnlocked(s, a2[0])).toBe(true);
    expect(isUnlocked(s, a2[1])).toBe(false);
  });
});

describe('histoires et podcasts', () => {
  it('chaque série a 6 épisodes numérotés', () => {
    for (const s of SERIALS) {
      expect(s.episodes).toHaveLength(6);
      s.episodes.forEach((e, i) => {
        expect(e.title.startsWith(`${i + 1}. `)).toBe(true);
        expect(e.serial).toBe(s.id);
      });
    }
  });

  it('les podcasts couvrent tous les niveaux, avec des questions valides', () => {
    expect(new Set(PODCASTS.map((p) => p.id)).size).toBe(PODCASTS.length);
    expect(new Set(PODCASTS.map((p) => p.level))).toEqual(new Set(LEVELS));
    for (const p of PODCASTS) {
      expect(p.lines.length, p.id).toBeGreaterThanOrEqual(10);
      expect(p.questions.length, p.id).toBeGreaterThanOrEqual(4);
      for (const l of p.lines) expect(l.en && l.fr).toBeTruthy();
      for (const q of p.questions) {
        expect(q.options[q.answer], q.prompt).toBeTruthy();
        expect(new Set(q.options).size).toBe(q.options.length);
      }
    }
  });

  it('le défi du jour ne pose pas de question de compréhension sans son texte', () => {
    const s = emptyState();
    for (const e of SERIALS[0].episodes) s.units[e.unit.id] = { best: 100, attempts: 1, updatedAt: 1 };
    expect(dailyExercises(s, '2026-12-22').some((e) => e.id.startsWith('read-'))).toBe(false);
  });
});

describe('programme du jour', () => {
  it('compte podcasts, bilans et TOEIC dans l’activité', () => {
    expect(kindOfKey(`podcast:${PODCASTS[0].id}`)).toBe('listening');
    expect(kindOfKey(checkpointKey('A1'))).toBe('grammar');
    expect(kindOfKey('toeic:part2')).toBe('listening');
    expect(kindOfKey('toeic:mock1')).toBe('reading');
  });

  it('ne propose jamais un épisode avant le précédent', () => {
    const later = new Set(SERIALS.flatMap((x) => x.episodes.slice(1).map((e) => `unit:${e.unit.id}`)));
    for (const level of LEVELS) {
      const s = { ...emptyState(), placement: { level, score: 50, at: 1 } };
      for (let day = 1; day <= 20; day++) {
        const now = new Date(2027, 0, day, 12).getTime();
        const plan = buildDayPlan(s, { minutes: 60, ai: false, dueFlash: 0, now });
        expect(plan.tasks.filter((t) => later.has(t.key))).toEqual([]);
        s.activity = { ...s.activity, [plan.day]: Object.fromEntries(plan.tasks.map((t) => [t.key, 1])) };
      }
    }
  });
});

describe('TOEIC', () => {
  const all = [TRAINING, ...MOCKS.map((m) => m.blocks)].flat();

  it('chaque question a une bonne réponse, une explication et un identifiant unique', () => {
    const ids = all.flatMap((b) => b.questions.map((q) => q.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const b of all) {
      if (b.part === 1) expect(SCENES[b.scene!]).toBeTruthy();
      if (b.part === 2 || b.part === 3 || b.part === 4) expect(b.lines!.length).toBeGreaterThan(0);
      for (const q of b.questions) {
        expect(q.options, q.id).toHaveLength(b.part === 2 ? 3 : 4);
        expect(new Set(q.options).size, q.id).toBe(q.options.length);
        expect(q.explain.length, q.id).toBeGreaterThan(20);
        if (q.unitId) expect(UNIT_BY_ID[q.unitId], q.unitId).toBeDefined();
        if (b.part === 5) expect(q.prompt.split('___'), q.id).toHaveLength(2);
      }
    }
  });

  it('aucune question ne revient d’un ensemble à l’autre', () => {
    const audio = all.map((b) => JSON.stringify(b.lines ?? b.docs ?? b.scene ?? b.questions[0].prompt));
    expect(new Set(audio).size).toBe(audio.length);
  });

  it('les examens blancs ont le format de la version courte : 45 + 45', () => {
    const format: Record<Part, number> = { 1: 3, 2: 12, 3: 18, 4: 12, 5: 15, 6: 8, 7: 22 };
    for (const m of MOCKS) {
      expect(countQuestions(listeningBlocks(m.blocks))).toBe(45);
      expect(countQuestions(readingBlocks(m.blocks))).toBe(45);
      for (const p of PARTS) expect(countQuestions(m.blocks.filter((b) => b.part === p)), `${m.id} partie ${p}`).toBe(format[p]);
      expect(m.blocks.map((b) => b.part)).toEqual([...m.blocks.map((b) => b.part)].sort());
    }
  });

  it('répondre toujours la même lettre ne rapporte presque rien', () => {
    for (const m of MOCKS) {
      for (const p of PARTS) {
        const answers = m.blocks.filter((b) => b.part === p).flatMap((b) => b.questions.map((q) => q.answer));
        const size = p === 2 ? 3 : 4;
        for (let i = 0; i < size; i++) expect(answers.filter((a) => a === i).length).toBeLessThanOrEqual(Math.ceil(answers.length / size));
      }
    }
  });

  it('calcule la note et le niveau', () => {
    expect(sectionScore(0, 45)).toBe(5);
    expect(sectionScore(45, 45)).toBe(495);
    const blocks = MOCKS[0].blocks;
    const right = Object.fromEntries(blocks.flatMap((b) => b.questions.map((q) => [q.id, q.answer])));
    expect(scoreExam(blocks, right).total).toBe(990);
    expect(toeicLevel(scoreExam(blocks, right))).toBe('C1');
    expect(scoreExam(blocks, {}).total).toBe(10);
    expect(toeicLevel({ listening: 450, reading: 300, total: 750 })).toBe('B1');
  });
});
