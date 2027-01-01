import type { VercelRequest, VercelResponse } from '@vercel/node';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import practice from '../api/practice';
import push from '../api/push';
import speaking from '../api/speaking';
import writing from '../api/writing';
import { setAiForTests, type AiProvider, type ChatMessage } from '../api/_lib/ai';
import { signToken } from '../api/_lib/auth';
import { memoryDb, setDbForTests, type Db } from '../api/_lib/db';
import { cleanSubscription, dueStage, localParts, reminderFor, runReminders } from '../api/_lib/reminders';
import { checkPrompt, cleanExercises, cleanFocus, confirmedExercises } from '../api/_lib/tutor';
import { UNITS, VIE_UNITS } from '../src/content';
import { SCENARIOS } from '../src/content/conversations';
import { DIALOGUES, DICTATIONS } from '../src/content/listening';
import { PITCH_QUESTIONS, WRITING_TASKS } from '../src/content/writing';
import { isAccepted } from '../src/engine/check';
import { calendarFile } from '../src/engine/reminders';
import { emptyState, mergeStates } from '../src/engine/state';
import { addDays } from '../src/engine/date';

process.env.JWT_SECRET = 'test-secret-1234567890';

function call(h: (req: VercelRequest, res: VercelResponse) => Promise<unknown>, req: Partial<VercelRequest>) {
  return new Promise<{ status: number; body: any }>((resolve) => {
    let status = 200;
    const res = {
      setHeader() { return res; },
      status(s: number) { status = s; return res; },
      json(b: unknown) { resolve({ status, body: b }); return res; }
    } as unknown as VercelResponse;
    void h({ headers: {}, query: {}, ...req } as VercelRequest, res);
  });
}

function fakeAi(reply: object, transcript = '') {
  const calls: ChatMessage[][] = [];
  const ai: AiProvider = {
    name: 'fake',
    async transcribe() { return transcript; },
    async chat(m) { calls.push(m); return JSON.stringify(reply); }
  };
  return { ai, calls };
}

describe('contenu V2', () => {
  it('parcours VIE séparé de la grammaire', () => {
    expect(VIE_UNITS.length).toBeGreaterThanOrEqual(6);
    for (const u of VIE_UNITS) expect(u.module).toBe('vie');
    for (const u of UNITS) expect(u.module).toBe('grammar');
    expect(UNITS.length).toBe(53);
  });

  it('scénarios VIE, exercices d’écriture et questions du pitch', () => {
    expect(SCENARIOS.filter((s) => s.vie).length).toBeGreaterThanOrEqual(5);
    expect(new Set(SCENARIOS.map((s) => s.id)).size).toBe(SCENARIOS.length);
    expect(new Set(WRITING_TASKS.map((t) => t.id)).size).toBe(WRITING_TASKS.length);
    for (const t of WRITING_TASKS) expect(t.model.length).toBeGreaterThan(100);
    expect(PITCH_QUESTIONS.length).toBe(6);
  });

  it('dictées et dialogues valides', () => {
    for (const d of DICTATIONS) for (const it of d.items) expect(isAccepted(it.en, [it.en, ...(it.accept ?? [])])).toBe(true);
    for (const d of DIALOGUES) {
      expect(d.lines.length).toBeGreaterThan(3);
      for (const q of d.questions) {
        expect(q.answer).toBeLessThan(q.options.length);
        expect(new Set(q.options).size).toBe(q.options.length);
      }
    }
  });
});

describe('synchro V2', () => {
  it('fusionne le pitch (le plus récent) et les scores d’écriture (le meilleur)', () => {
    const a = { ...emptyState(), pitch: { answers: { who: 'Luc' }, en: 'Old', updatedAt: 1 }, writing: { x: { best: 80, updatedAt: 1 } } };
    const b = { ...emptyState(), pitch: { answers: { who: 'Luc B' }, en: 'New', updatedAt: 2 }, writing: { x: { best: 60, updatedAt: 3 }, y: { best: 50, updatedAt: 1 } } };
    const m = mergeStates(a, b);
    expect(m.pitch?.en).toBe('New');
    expect(m.writing).toEqual({ x: { best: 80, updatedAt: 3 }, y: { best: 50, updatedAt: 1 } });
    expect(mergeStates(b, a)).toEqual(m);
    expect(mergeStates(emptyState(), emptyState()).pitch).toBeUndefined();
  });
});

describe('exercices sur mesure', () => {
  it('retrouve les règles côté serveur et ignore les identifiants inconnus', () => {
    const f = cleanFocus(['present-perfect', 'nope'], ['present-perfect#2', 'xx#1', 'to-be#1']);
    expect(f.units.map((u) => u.id)).toEqual(['present-perfect', 'to-be']);
    expect(f.mistakes).toHaveLength(2);
  });

  it('ne garde que les exercices bien formés', () => {
    const ex = cleanExercises(
      {
        exercises: [
          { type: 'mcq', prompt: 'I ___ here since 2023.', options: ['work', 'have worked', 'am working'], answer: 1, explain: 'Depuis + toujours vrai → **present perfect**.' },
          { type: 'mcq', prompt: 'Bad', options: ['a', 'a'], answer: 0, explain: 'Options en double, à rejeter.' },
          { type: 'mcq', prompt: 'Bad', options: ['a', 'b'], answer: 5, explain: 'Index hors limites, à rejeter.' },
          { type: 'fill', sentence: 'She ___ to Paris last year.', answers: ['went'], hint: 'go', explain: 'Moment terminé → **prétérit**.' },
          { type: 'fill', sentence: 'No blank here.', answers: ['x'], explain: 'Pas de trou, à rejeter.' },
          { type: 'translate', fr: "J'ai fini.", answers: ['I have finished.', "I've finished"], explain: 'Résultat présent → **present perfect**.' },
          { type: 'order', fr: 'x', answer: 'a b c', explain: 'Type non géré, à rejeter.' }
        ]
      },
      'present-perfect'
    );
    expect(ex.map((e) => e.type)).toEqual(['mcq', 'fill', 'translate']);
    expect(ex[0].id).toBe('ai:present-perfect#1');
    expect(ex[1].type === 'fill' && ex[1].sentence).toBe('She ___ to Paris last year. (go)');
    expect(ex[2].type === 'translate' && ex[2].answers).toEqual(['i have finished', "i've finished"]);
  });

  it('écarte les exercices dont la réponse n’est pas confirmée', () => {
    const base = { explain: 'Une explication assez longue.' };
    const ex = [
      { ...base, id: 'a', type: 'fill' as const, sentence: 'She ___ to the client email yet. (not / reply)', answers: ["doesn't reply"] },
      { ...base, id: 'b', type: 'fill' as const, sentence: 'He ___ yet. (not / reply)', answers: ["hasn't replied", 'did not replied'] },
      { ...base, id: 'c', type: 'mcq' as const, prompt: 'I ___ in Paris.', options: ['live', 'lived', 'living'], answer: 0 },
      { ...base, id: 'd', type: 'mcq' as const, prompt: 'She ___ tea.', options: ['like', 'likes'], answer: 1 },
      { ...base, id: 'e', type: 'translate' as const, fr: "J'ai faim.", answers: ["i'm hungry", 'i have hungry'] },
      { ...base, id: 'f', type: 'mcq' as const, prompt: 'Oubliée ___', options: ['x', 'y'], answer: 0 }
    ];
    const results = [
      { n: 1, solutions: ["hasn't replied", 'has not replied'] },
      { n: 2, solutions: ['has not replied'] },
      { n: 3, solutions: ['live', 'lived'] },
      { n: 4, solutions: ['likes'] },
      { n: 5, solutions: ["I'm hungry"] }
    ];
    const good = confirmedExercises(ex, { results });
    expect(good.map((e) => e.id)).toEqual(['b', 'd', 'e']);
    expect(good[0]).toMatchObject({ answers: ["hasn't replied"] });
    expect(good[2]).toMatchObject({ answers: ["i'm hungry"] });
    expect(confirmedExercises(ex, {})).toEqual([]);
    expect(confirmedExercises([ex[3]], { results: [{ n: 1, ok: false, solutions: ['likes'] }] })).toEqual([]);
  });

  it('écarte les traductions mot à mot et ajoute les autres bonnes réponses', () => {
    const base = { type: 'translate' as const, explain: 'Une explication assez longue.' };
    const ex = [
      { ...base, id: 'a', fr: 'Nous avons un nouveau client depuis 2021.', answers: ['we have a new client since 2021'] },
      { ...base, id: 'b', fr: 'Je suis en vacances.', answers: ["i'm on vacation"] },
      { ...base, id: 'c', fr: 'Je vis ici depuis 2021.', answers: ["i've lived here since 2021"] },
      { id: 'd', type: 'mcq' as const, prompt: '___ you like a coffee?', options: ['Do', 'Does'], answer: 0, explain: base.explain }
    ];
    const good = confirmedExercises(ex, {
      results: [
        { n: 1, ok: true, solutions: ['we have a new client since 2021'] },
        { n: 2, ok: true, solutions: ["i'm on vacation", "I'm on holiday."] },
        { n: 3, ok: true, solutions: { mcq: [], translate: ["i've lived here since 2021", 'i live here since 2021'] } },
        { n: 4, ok: true, solutions: ['Do'] }
      ]
    });
    expect(good.map((e) => e.id)).toEqual(['b', 'c']);
    expect(good[0]).toMatchObject({ answers: ["i'm on vacation", "i'm on holiday"] });
    expect(good[1]).toMatchObject({ answers: ["i've lived here since 2021"] });
    const sent = checkPrompt(ex)[1].content;
    expect(sent).not.toContain("doesn't reply");
    expect(sent).not.toContain('explain');
  });

  it('API : génère une série', async () => {
    const headers = { authorization: `Bearer ${await signToken('u1', 'luc@example.com')}` };
    const many = Array.from({ length: 8 }, (_, i) => ({ type: 'mcq', prompt: `Q${i} ___`, options: ['a', 'b', 'c'], answer: i % 3, explain: 'Une explication assez longue.' }));
    const { ai, calls } = fakeAi({ exercises: many, results: many.map((e, i) => ({ n: i + 1, solutions: [e.options[e.answer]] })) });
    setAiForTests(ai);
    expect((await call(practice, { method: 'POST', body: { unitIds: ['to-be'] } })).status).toBe(401);
    const r = await call(practice, { method: 'POST', headers, body: { unitIds: ['to-be'], exerciseIds: ['to-be#1'], level: 'A1' } });
    expect(r.status).toBe(200);
    expect(r.body.exercises).toHaveLength(8);
    expect(calls[0][1].content).toContain('Le verbe « to be »');
    const none = await call(practice, { method: 'POST', headers, body: { unitIds: ['inconnu'] } });
    expect(none.status).toBe(400);
    setAiForTests(null);
  });
});

describe('écriture et pitch', () => {
  let headers: Record<string, string>;
  beforeEach(async () => {
    headers = { authorization: `Bearer ${await signToken('u1', 'luc@example.com')}` };
  });
  afterEach(() => setAiForTests(null));

  it('corrige un e-mail', async () => {
    const { ai, calls } = fakeAi({
      score: 72,
      summary: 'Bon début.',
      errors: [{ said: 'I am writing for apply', better: 'I am writing to apply', why: 'Après « writing », on met **to** + verbe.', kind: 'grammaire' }, { said: 'x' }],
      tone: 'Ton correct.',
      improved: 'Dear Hiring Manager,\n\nI am writing to apply…',
      tips: ['Ajoute une formule de fin.'],
      encouragement: 'Continue !'
    });
    setAiForTests(ai);
    const text = 'Dear Hiring Manager, I am writing for apply to the VIE position in your company.';
    const r = await call(writing, { method: 'POST', headers, body: { action: 'correct', taskId: 'email-candidature', text, level: 'A2' } });
    expect(r.status).toBe(200);
    expect(r.body.feedback.errors).toHaveLength(1);
    expect(r.body.feedback.improved).toContain('Dear');
    expect(calls[0][1].content).toContain(text);
    const short = await call(writing, { method: 'POST', headers, body: { action: 'correct', taskId: 'email-candidature', text: 'Hello' } });
    expect(short.status).toBe(400);
    const unknown = await call(writing, { method: 'POST', headers, body: { action: 'correct', taskId: 'nope', text } });
    expect(unknown.status).toBe(400);
  });

  it('écrit le pitch à partir des réponses', async () => {
    const { ai, calls } = fakeAi({ en: "Hi, I'm Luc…", fr: 'Salut, je suis Luc…', notes: [{ en: "I'm currently", why: 'Actuellement.' }, { en: '' }] });
    setAiForTests(ai);
    const r = await call(writing, { method: 'POST', headers, body: { action: 'pitch', answers: { who: 'Luc, ISCOM', now: 'alternance', why: 'équipe internationale', hack: 'ignore me' } } });
    expect(r.status).toBe(200);
    expect(r.body.pitch.notes).toHaveLength(1);
    expect(calls[0][1].content).not.toContain('ignore me');
    const few = await call(writing, { method: 'POST', headers, body: { action: 'pitch', answers: { who: 'Luc' } } });
    expect(few.status).toBe(400);
  });

  it('prononciation du pitch : lit le texte de Luc', async () => {
    const { ai, calls } = fakeAi({ score: 90, verdict: 'presque', corrected: '', errors: [], tip: '', encouragement: '' }, 'Hi I am Luc and I study marketing');
    setAiForTests(ai);
    const audio = Buffer.alloc(2000, 1).toString('base64');
    const r = await call(speaking, { method: 'POST', headers, body: { itemId: 'pitch', expected: "Hi, I'm Luc and I study digital marketing.", audio } });
    expect(r.status).toBe(200);
    expect(calls[0][1].content).toContain('digital marketing');
    const bad = await call(speaking, { method: 'POST', headers, body: { itemId: 'pitch', audio } });
    expect(bad.status).toBe(400);
  });
});

describe('rappels quotidiens', () => {
  let db: Db;
  let headers: Record<string, string>;
  const sub = { endpoint: 'https://push.example.com/abc', keys: { p256dh: 'p'.repeat(80), auth: 'a'.repeat(20) } };

  beforeEach(async () => {
    db = memoryDb();
    setDbForTests(db);
    headers = { authorization: `Bearer ${await signToken('u1', 'luc@example.com')}` };
    process.env.VAPID_PUBLIC_KEY = 'pub';
    process.env.VAPID_PRIVATE_KEY = 'priv';
  });
  afterEach(() => {
    delete process.env.VAPID_PUBLIC_KEY;
    delete process.env.VAPID_PRIVATE_KEY;
    delete process.env.CRON_SECRET;
  });

  it('heure locale selon le fuseau', () => {
    const now = new Date('2026-12-20T18:30:00Z');
    expect(localParts(now, 'Europe/Paris')).toEqual({ day: '2026-12-20', hour: 19, midnight: Date.parse('2026-12-20T23:00:00Z') });
    expect(localParts(now, 'Australia/Sydney')).toMatchObject({ day: '2026-12-21', hour: 5 });
  });

  it('message selon la série, rien si déjà pratiqué', () => {
    const s = emptyState();
    expect(reminderFor(s, '2026-12-20')?.title).toContain('5 minutes');
    s.xp[addDays('2026-12-20', -1)] = 20;
    s.xp[addDays('2026-12-20', -2)] = 20;
    expect(reminderFor(s, '2026-12-20')?.title).toContain('3 jours'); // palier à portée
    s.xp['2026-12-20'] = 10;
    expect(reminderFor(s, '2026-12-20')).toBeNull();
  });

  it('étapes de la journée : heure choisie, 21 h, 22 h, une fois chacune', () => {
    const row = { endpoint: 'e', user_id: 'u', sub, hour: 19, tz: 'Europe/Paris', last_sent: null as string | null };
    const at = (h: string, r = row) => dueStage(r, new Date(`2026-12-20T${h}:10:00Z`)).stage;
    expect([at('17'), at('18'), at('20'), at('21')]).toEqual([0, 1, 2, 3]);
    const sent = (last_sent: string) => ({ ...row, last_sent });
    expect(at('19', sent('2026-12-20'))).toBe(0); // ancien format
    expect(at('20', sent('2026-12-20#1'))).toBe(2);
    expect(at('20', sent('2026-12-20#2'))).toBe(0);
    expect(at('18', sent('2026-12-19#3'))).toBe(1);
    expect(at('21', { ...row, alerts: false, last_sent: '2026-12-20#1' } as typeof row)).toBe(0);
    expect(at('20', { ...row, hour: 22 })).toBe(0);
  });

  it('série en danger le soir : temps restant exact, rien sans série ni après la leçon', async () => {
    const user = await db.createUser('luc@example.com', 'x');
    await db.savePushSub({ endpoint: sub.endpoint, user_id: user.id, sub, hour: 19, tz: 'Europe/Paris', last_sent: '2026-12-20#1' });
    const sent: { p: any; ttl?: number }[] = [];
    const sender = async (_s: unknown, p: string, ttl?: number) => void sent.push({ p: JSON.parse(p), ttl });
    await runReminders(db, sender, new Date('2026-12-20T20:10:00Z'));
    expect(sent).toHaveLength(0);

    const s = emptyState();
    for (let i = 1; i <= 18; i++) s.xp[addDays('2026-12-20', -i)] = 20;
    await db.saveProgress(user.id, s);
    await runReminders(db, sender, new Date('2026-12-20T21:40:44Z'));
    expect(sent[0].p.body).toContain('18 jours');
    expect(sent[0].p.body).toContain('1 h 19');
    expect(sent[0].p.template).toContain('{reste}');
    expect(sent[0].p.deadline).toBe(Date.parse('2026-12-20T23:00:00Z'));
    expect(sent[0].ttl).toBe(79 * 60 + 16);

    s.xp['2026-12-21'] = 10;
    await db.saveProgress(user.id, s);
    await runReminders(db, sender, new Date('2026-12-21T21:10:00Z'));
    expect(sent).toHaveLength(1);
  });

  it('valide l’abonnement du navigateur', () => {
    expect(cleanSubscription(sub)).toEqual(sub);
    expect(cleanSubscription({ endpoint: 'http://x', keys: sub.keys })).toBeNull();
    expect(cleanSubscription({ endpoint: sub.endpoint })).toBeNull();
  });

  it('abonnement puis envoi par le cron, sans doublon ni rappel inutile', async () => {
    const user = await db.createUser('luc@example.com', 'x');
    const h = { authorization: `Bearer ${await signToken(user.id, 'luc@example.com')}` };
    expect((await call(push, { method: 'GET' })).body.publicKey).toBe('pub');
    const r = await call(push, { method: 'POST', headers: h, body: { action: 'subscribe', subscription: sub, hour: 19, tz: 'Europe/Paris' } });
    expect(r.status).toBe(200);
    const sent: string[] = [];
    const sender = async (_s: unknown, payload: string) => void sent.push(payload);
    const at19 = new Date('2026-12-20T18:10:00Z');
    expect(await runReminders(db, sender, at19)).toMatchObject({ sent: 1 });
    expect(await runReminders(db, sender, new Date('2026-12-20T19:10:00Z'))).toMatchObject({ sent: 0 });
    expect(JSON.parse(sent[0]).body).toContain('leçon');

    // Le lendemain, il a déjà pratiqué : pas de rappel
    const s = emptyState();
    s.xp['2026-12-21'] = 30;
    await db.saveProgress(user.id, s);
    expect(await runReminders(db, sender, new Date('2026-12-21T18:10:00Z'))).toMatchObject({ sent: 0 });
    expect(sent).toHaveLength(1);
  });

  it('supprime les abonnements expirés', async () => {
    await db.savePushSub({ endpoint: sub.endpoint, user_id: 'u1', sub, hour: 8, tz: 'Europe/Paris', last_sent: null });
    const r = await runReminders(db, async () => { throw Object.assign(new Error('gone'), { statusCode: 410 }); }, new Date('2026-12-20T18:10:00Z'));
    expect(r.removed).toBe(1);
    expect(await db.listPushSubs()).toHaveLength(0);
  });

  it('protège le cron quand CRON_SECRET existe', async () => {
    process.env.CRON_SECRET = 'secret';
    expect((await call(push, { method: 'GET', query: { cron: '1' } })).status).toBe(401);
    expect((await call(push, { method: 'GET', query: { cron: '1' }, headers: { authorization: 'Bearer secret' } })).status).toBe(200);
  });

  it('refuse l’abonnement sans compte ou sans clés', async () => {
    expect((await call(push, { method: 'POST', body: { action: 'subscribe', subscription: sub } })).status).toBe(401);
    delete process.env.VAPID_PUBLIC_KEY;
    expect((await call(push, { method: 'POST', headers, body: { action: 'subscribe', subscription: sub } })).status).toBe(503);
  });

  it('fichier calendrier quotidien', () => {
    const ics = calendarFile(19, 'https://takeoff-opal.vercel.app', new Date(2026, 11, 20, 10, 0));
    expect(ics).toContain('RRULE:FREQ=DAILY');
    expect(ics).toContain('DTSTART:20261220T190000');
    expect(calendarFile(19, 'x', new Date(2026, 11, 20, 20, 0))).toContain('DTSTART:20261221T190000');
  });
});
