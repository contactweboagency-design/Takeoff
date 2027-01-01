import type { VercelRequest, VercelResponse } from '@vercel/node';
import { afterEach, describe, expect, it } from 'vitest';
import practice from '../api/practice';
import { setAiForTests, type ChatMessage } from '../api/_lib/ai';
import { signToken } from '../api/_lib/auth';
import { CEFR, OPEN_PROMPT_BY_ID, QUIZ_BANK, questionBlock, type QuizSkill } from '../src/content/level-test';
import { nextBlockLevel, overall, quizResult, skillLevels, testDue, type BlockScores } from '../src/engine/assessment';
import { dayKey } from '../src/engine/date';
import { addTask, buildDayPlan, currentPhase, kindOfKey, phaseDates, projection, swapTask } from '../src/engine/plan';
import { coerceState, emptyState, mergeStates, type ProgressState } from '../src/engine/state';
import { addMistakes, dueMistakes, MAX_MISTAKES } from '../src/engine/teacher-state';

process.env.JWT_SECRET = 'test-secret-1234567890';
const NOW = new Date('2026-12-22T12:00:00').getTime();
const DAY = 86_400_000;
const today = dayKey(new Date(NOW));
const tested = (over: Partial<Record<string, number>> = {}, at = NOW - DAY): ProgressState => {
  const skills = Object.fromEntries(['grammar', 'vocab', 'reading', 'listening', 'writing', 'speaking'].map((k) => {
    const points = over[k] ?? 2;
    return [k, { level: CEFR[Math.floor(points) - 1] ?? null, points, at }];
  }));
  return { ...emptyState(), placement: { level: 'A2', score: 20, at }, assessments: { t1: { id: 't1', startedAt: at, form: 0, skills } } };
};

describe('banque du test de niveau', () => {
  it('chaque bloc a 3 questions valides, à tous les niveaux', () => {
    const ids = new Set<string>();
    for (const skill of Object.keys(QUIZ_BANK) as QuizSkill[]) for (const l of CEFR) {
      const bank = QUIZ_BANK[skill][l];
      expect(bank.length % 3, `${skill} ${l}`).toBe(0);
      expect(bank.length).toBeGreaterThanOrEqual(6);
      for (const q of bank) {
        expect(ids.has(q.id)).toBe(false);
        ids.add(q.id);
        expect(new Set(q.options).size, q.id).toBe(4);
        expect(q.explain.length).toBeGreaterThan(10);
        if (skill === 'reading') expect(q.text).toBeTruthy();
        if (skill === 'listening') expect(q.audio).toBeTruthy();
      }
      expect(questionBlock(skill, l, 7)).toHaveLength(3);
      expect(questionBlock(skill, l, 0)[0].id).not.toBe(questionBlock(skill, l, 1)[0].id);
    }
  });
});

describe('test adaptatif', () => {
  const simulate = (real: number, start: (typeof CEFR)[number]) => {
    const scores: BlockScores = {};
    let l = nextBlockLevel(scores, start);
    let blocks = 0;
    while (l) {
      scores[l] = CEFR.indexOf(l) < real ? 3 : 0;
      blocks++;
      l = nextBlockLevel(scores, start);
    }
    return { level: quizResult(scores).level, blocks };
  };
  it('retrouve le vrai niveau, quel que soit le départ', () => {
    for (let real = 0; real <= 5; real++) for (const start of CEFR) {
      const r = simulate(real, start);
      expect(r.level).toBe(real === 0 ? null : CEFR[real - 1]);
      expect(r.blocks).toBeLessThanOrEqual(5);
    }
  });
  it('est dû sans test, puis tous les 30 jours', () => {
    expect(testDue(emptyState(), NOW)).toBe(true);
    expect(testDue(tested(), NOW)).toBe(false);
    expect(testDue(tested({}, NOW - 31 * DAY), NOW)).toBe(true);
  });
  it('calcule le niveau global', () => {
    expect(overall(skillLevels(tested()))?.level).toBe('A2');
    expect(overall({})).toBeNull();
  });
});

describe('programme du jour', () => {
  const opts = { minutes: 20, ai: true, dueFlash: 0, now: NOW };
  it('tient dans le temps disponible et grandit avec lui', () => {
    let before = 0;
    for (const minutes of [10, 20, 30, 45, 60]) {
      const p = buildDayPlan(tested(), { ...opts, minutes });
      const total = p.tasks.reduce((n, t) => n + t.minutes, 0);
      expect(total).toBeLessThanOrEqual(minutes + 3);
      expect(total).toBeGreaterThanOrEqual(before);
      expect(new Set(p.tasks.map((t) => t.key)).size).toBe(p.tasks.length);
      before = total;
    }
  });
  it('chaque clé de tâche est reconnue comme une activité', () => {
    for (const t of buildDayPlan(tested(), { ...opts, minutes: 60 }).tasks) expect(kindOfKey(t.key), t.key).toBe(t.kind);
  });
  it('propose le test quand il est dû, et pas d’IA sans compte', () => {
    const p = buildDayPlan(emptyState(), { ...opts, minutes: 60, ai: false });
    expect(p.tasks[0].kind).toBe('test');
    expect(p.tasks.some((t) => ['speaking', 'chat', 'writing'].includes(t.kind))).toBe(false);
  });
  it('insiste sur la compétence faible', () => {
    const p = buildDayPlan(tested({ listening: 0, grammar: 4, vocab: 4, reading: 4, writing: 4, speaking: 4 }), opts);
    expect(p.tasks.some((t) => t.kind === 'listening')).toBe(true);
  });
  it('garde ce qui est fait quand on change de durée, et varie sur la semaine', () => {
    let s = tested();
    const kinds = new Set<string>();
    for (let d = 0; d < 7; d++) {
      const now = NOW + d * DAY;
      const day = dayKey(new Date(now));
      const p = buildDayPlan(s, { ...opts, now });
      p.tasks.forEach((t) => kinds.add(t.kind));
      s = { ...s, dayPlan: p, activity: { ...s.activity, [day]: Object.fromEntries(p.tasks.map((t) => [t.key, 1])) } };
    }
    expect(kinds.size).toBeGreaterThanOrEqual(5);
    const first = buildDayPlan(tested(), { ...opts, minutes: 30 });
    const half = { ...tested(), dayPlan: first, activity: { [today]: { [first.tasks[0].key]: 1 } } };
    expect(buildDayPlan(half, { ...opts, minutes: 60 }).tasks[0].key).toBe(first.tasks[0].key);
  });
  it('remplace et ajoute une activité', () => {
    const s = tested();
    const p = buildDayPlan(s, opts);
    const key = p.tasks[0].key;
    const swapped = swapTask({ ...s, dayPlan: p }, p, key, true, NOW);
    expect(swapped.tasks).toHaveLength(p.tasks.length);
    expect(swapped.tasks.map((t) => t.key)).not.toContain(key);
    expect(addTask(s, p, true, NOW).tasks).toHaveLength(p.tasks.length + 1);
  });
  it('découpe le temps jusqu’au départ', () => {
    const s: ProgressState = { ...tested(), plan: { minutes: 30, departure: '2027-09-01', startedAt: NOW, updatedAt: NOW } };
    const d = phaseDates(s, today)!;
    expect([d[0].from, d[2].to]).toEqual([today, '2027-09-01']);
    expect(d[0].to).toBe(d[1].from);
    expect(currentPhase(s, today)).toBe('bases');
    expect(currentPhase(s, '2027-08-15')).toBe('ready');
    const pr = projection(s, today)!;
    expect(pr.hours).toBeGreaterThan(100);
    expect(pr.minutesForB2).toBeGreaterThan(30);
    expect(phaseDates({ ...s, plan: { ...s.plan!, departure: '2026-01-01' } }, today)).toBeNull();
  });
});

describe("carnet d'erreurs", () => {
  const err = { said: 'I am agree', better: 'I agree', why: 'agree est un verbe.', kind: 'grammaire' as const };
  it('compte la même faute une seule fois et la refait passer', () => {
    let m = addMistakes(undefined, [err], 'oral', NOW);
    m = addMistakes(m, [{ ...err, said: 'I am agree.' }], 'ecrit', NOW + 1000);
    expect(Object.values(m)).toHaveLength(1);
    expect(Object.values(m)[0]).toMatchObject({ count: 2, source: 'ecrit', at: NOW });
    expect(dueMistakes(m, NOW + 2000)).toHaveLength(1);
  });
  it('ignore une correction identique et limite la taille', () => {
    expect(addMistakes(undefined, [{ said: 'Hello!', better: 'hello', why: 'x' }], 'oral')).toEqual({});
    const many = Array.from({ length: MAX_MISTAKES + 20 }, (_, i) => ({ said: `a${i}`, better: `b${i}`, why: 'x' }));
    expect(Object.keys(addMistakes(undefined, many, 'oral'))).toHaveLength(MAX_MISTAKES);
  });
});

describe('synchro du prof', () => {
  const a: ProgressState = { ...tested(), mistakes: addMistakes(undefined, [{ said: 'x', better: 'y', why: 'z' }], 'oral', NOW), activity: { [today]: { review: 1 } }, plan: { minutes: 20, updatedAt: 1 } };
  const b: ProgressState = { ...tested({ grammar: 3 }, NOW), mistakes: addMistakes(undefined, [{ said: 'x', better: 'y', why: 'z' }], 'ecrit', NOW + 5), activity: { [today]: { cards: 2 } }, plan: { minutes: 45, updatedAt: 2 } };
  it('fusion commutative, idempotente, sans perte', () => {
    const m = mergeStates(a, b);
    expect(m).toEqual(mergeStates(b, a));
    expect(mergeStates(m, m)).toEqual(m);
    expect(m.activity![today]).toEqual({ review: 1, cards: 2 });
    expect(m.plan!.minutes).toBe(45);
    expect(m.assessments!.t1.skills.grammar!.points).toBe(3);
    expect(coerceState(JSON.parse(JSON.stringify(m)))).toEqual(JSON.parse(JSON.stringify(m)));
  });
  it('accepte une ancienne sauvegarde et des données abîmées', () => {
    expect(coerceState({ units: {} }).assessments).toBeUndefined();
    expect(coerceState({ mistakes: { a: null }, dayPlan: 3, plan: 'x' })).toMatchObject({ mistakes: {} });
  });
});

describe('route du prof', () => {
  afterEach(() => setAiForTests(null));
  const call = async (body: object, reply: object, auth = true) => {
    const calls: ChatMessage[][] = [];
    setAiForTests({ name: 'fake', transcribe: async () => 'hello there', chat: async (m) => (calls.push(m), JSON.stringify(reply)) });
    const token = await signToken('u1', 'a@b.fr');
    const r = await new Promise<{ status: number; body: any }>((resolve) => {
      let status = 200;
      const res = { setHeader: () => res, status: (s: number) => ((status = s), res), json: (b: unknown) => (resolve({ status, body: b }), res) } as unknown as VercelResponse;
      void practice({ method: 'POST', headers: auth ? { authorization: `Bearer ${token}` } : {}, body } as unknown as VercelRequest, res);
    });
    return { ...r, calls };
  };
  it('exige un compte', async () => {
    expect((await call({ action: 'ask', question: 'Pourquoi ?' }, {}, false)).status).toBe(401);
  });
  it('répond avec le contexte et le profil, sans donner la réponse avant l’essai', async () => {
    const r = await call(
      { action: 'ask', question: 'Pourquoi ?', context: 'Exercice en cours : She ___', hint: true, profile: { level: 'A2', skills: { listening: 'A1', hack: 'x' }, country: 'Irlande' } },
      { reply: 'Parce que **she** prend un s.', examples: [{ en: 'She works.', fr: 'Elle travaille.' }], correction: null }
    );
    expect(r.body.answer).toEqual({ reply: 'Parce que **she** prend un s.', examples: [{ en: 'She works.', fr: 'Elle travaille.' }], correction: null });
    const sys = r.calls[0][0].content;
    expect(sys).toContain('Écoute A1');
    expect(sys).toContain('Irlande');
    expect(sys).toContain("PAS encore répondu");
  });
  it('évalue l’écriture et refuse un niveau inconnu', async () => {
    const answers = [{ promptId: 'writing-1', text: 'Hello Emma, I am Luc.' }];
    expect(OPEN_PROMPT_BY_ID['writing-1']).toBeTruthy();
    expect((await call({ action: 'assess', answers }, { level: 'A2', solid: true, note: 'Bien.', errors: [] })).body.assessment).toEqual({ level: 'A2', solid: true, note: 'Bien.', errors: [] });
    expect((await call({ action: 'assess', answers }, { level: 'Z9' })).status).toBe(502);
    expect((await call({ action: 'assess', answers: [{ promptId: 'nope', text: 'x' }] }, {})).status).toBe(400);
  });
  it('crée des exercices depuis le carnet', async () => {
    const ex = { type: 'fill', sentence: 'I ___ with you.', answers: ['agree'], explain: 'agree est un verbe, pas un adjectif.' };
    const r = await call({ action: 'mistakes', mistakes: [{ said: 'I am agree', better: 'I agree', why: 'verbe' }] }, { exercises: [ex, ex, ex, ex], results: [1, 2, 3, 4].map((n) => ({ n, solutions: ['agree'] })) });
    expect(r.body.exercises).toHaveLength(4);
    expect((await call({ action: 'mistakes', mistakes: [] }, {})).status).toBe(400);
  });
});

describe('pronoms avant la grammaire', () => {
  it('le programme d’un débutant commence par les pronoms, dans l’ordre', () => {
    const at = new Date('2027-01-04T10:00:00').getTime();
    const s = { ...emptyState(), placement: { level: 'A1' as const, score: 0, at } } as ProgressState;
    const keys = (st: ProgressState) => buildDayPlan(st, { minutes: 30, ai: false, dueFlash: 0, now: at }).tasks.map((t) => t.key).filter((k) => k.startsWith('unit:'));
    expect(keys(s)[0]).toBe('unit:pro-subject');
    expect(keys(s)).toContain('unit:to-be');
    expect(keys({ ...s, units: { 'pro-subject': { best: 90, attempts: 1, updatedAt: at } as never } })[0]).toBe('unit:pro-object');
  });
});
