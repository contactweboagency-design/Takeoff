import { readFileSync } from 'node:fs';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { beforeEach, describe, expect, it } from 'vitest';
import widget from '../api/widget';
import progress from '../api/progress';
import { signToken, signWidgetKey } from '../api/_lib/auth';
import { memoryDb, setDbForTests, type Db } from '../api/_lib/db';
import { addDays } from '../src/engine/date';
import { emptyState } from '../src/engine/state';
import { widgetCards } from '../src/engine/widget';

process.env.JWT_SECRET = 'test-secret-1234567890';
const DAY = '2026-12-20';
const MIDNIGHT = Date.parse('2026-12-20T23:00:00Z'); // minuit à Paris
const at = (h: number) => MIDNIGHT - (24 - h) * 3_600_000;
const withStreak = (n: number, from = 1) => {
  const s = emptyState();
  for (let i = 0; i < n; i++) s.xp[addDays(DAY, -from - i)] = 20;
  return s;
};

function call(h: (req: VercelRequest, res: VercelResponse) => Promise<unknown>, method: string, bearer?: string) {
  return new Promise<{ status: number; body: any }>((resolve) => {
    let status = 200;
    const res = { setHeader: () => res, status: (s: number) => ((status = s), res), json: (body: unknown) => (resolve({ status, body }), res) } as unknown as VercelResponse;
    void h({ method, query: { tz: 'Europe/Paris' }, headers: bearer ? { authorization: `Bearer ${bearer}` } : {} } as unknown as VercelRequest, res);
  });
}

describe('cartes du widget', () => {
  it('l’humeur suit l’heure, avec un compte à rebours le soir', () => {
    const s = withStreak(18);
    const mood = (h: number) => widgetCards(s, DAY, MIDNIGHT, at(h))[0];
    expect(mood(10)).toMatchObject({ mood: 'calm', streak: 18 });
    expect(mood(10).deadline).toBeUndefined();
    expect(mood(19)).toMatchObject({ mood: 'worried', deadline: MIDNIGHT });
    expect(mood(22.5)).toMatchObject({ mood: 'panic', deadline: MIDNIGHT });
  });

  it('leçon faite : plus d’urgence, et la suite est prévue pour demain', () => {
    const s = withStreak(3);
    s.xp[DAY] = 50;
    const cards = widgetCards(s, DAY, MIDNIGHT, at(22));
    expect(cards[0]).toMatchObject({ mood: 'happy', streak: 4 });
    expect(cards.slice(1).map((c) => c.mood)).toEqual(['calm', 'worried', 'panic']);
    expect(cards[3].deadline).toBe(MIDNIGHT + 24 * 3_600_000);
  });

  it('série perdue à minuit, puis débutant', () => {
    expect(widgetCards(withStreak(5), DAY, MIDNIGHT, at(22))[1]).toMatchObject({ mood: 'idle', from: MIDNIGHT, text: "Ta série de 5 jours s'est arrêtée" });
    expect(widgetCards(emptyState(), DAY, MIDNIGHT, at(22))[0]).toMatchObject({ mood: 'idle', streak: 0 });
  });
});

describe('clé du widget', () => {
  let db: Db;
  beforeEach(() => setDbForTests((db = memoryDb())));

  it('lit la série, et rien d’autre', async () => {
    const user = await db.createUser('a@example.com', 'x');
    const session = await signToken(user.id, user.email);
    const { key } = (await call(widget, 'POST', session)).body;
    const r = await call(widget, 'GET', key);
    expect(r.status).toBe(200);
    expect(r.body.cards.length).toBeGreaterThan(0);
    expect((await call(progress, 'GET', key)).status).toBe(401);
    expect((await call(widget, 'POST', key)).status).toBe(401);
    expect((await call(widget, 'GET', session)).status).toBe(401);
    expect((await call(widget, 'GET')).status).toBe(401);
    await db.deleteUser(user.id);
    expect((await call(widget, 'GET', key)).status).toBe(401);
    expect((await call(widget, 'GET', await signWidgetKey('inconnu'))).status).toBe(401);
  });
});

describe('script Scriptable', () => {
  const code = readFileSync('src/widget/scriptable.js', 'utf8');
  // Scriptable n'existe que sur iPhone : on vérifie ici que le script se déroule et ce qu'il écrit.
  async function run(family: string | null, reply: { status: number; body: unknown } | null, files = new Map<string, string>()) {
    const texts: string[] = [];
    const dates: Date[] = [];
    const node = (): any => ({
      addText: (t: string) => (texts.push(t), {}),
      addDate: (d: Date) => (dates.push(d), { applyTimerStyle() {} }),
      addImage: () => ({}),
      addStack: node,
      addSpacer() {},
      centerAlignContent() {},
      layoutVertically() {},
      setPadding() {},
      presentMedium: async () => undefined
    });
    let shown: any = null;
    const g: Record<string, unknown> = {
      FileManager: { local: () => ({ joinPath: (a: string, b: string) => `${a}/${b}`, cacheDirectory: () => 'c', fileExists: (p: string) => files.has(p), createDirectory() {}, writeString: (p: string, v: string) => files.set(p, v), readString: (p: string) => files.get(p), writeImage: (p: string) => files.set(p, 'img'), readImage: () => ({}) }) },
      Request: class {
        response = { statusCode: reply?.status };
        async loadJSON() { if (!reply) throw new Error('offline'); return reply.body; }
        async loadImage() { return {}; }
      },
      Font: { boldRoundedSystemFont: () => ({}), mediumSystemFont: () => ({}) },
      Color: Object.assign(class {}, { white: () => ({}) }),
      LinearGradient: class {},
      Size: class {},
      SFSymbol: { named: () => ({ image: {} }) },
      ListWidget: function () { return node(); },
      config: { widgetFamily: family, runsInWidget: !!family },
      Script: { setWidget: (w: unknown) => (shown = w), complete() {} }
    };
    const AsyncFunction = (async () => undefined).constructor as new (...a: string[]) => (...a: unknown[]) => Promise<void>;
    await new AsyncFunction(...Object.keys(g), code)(...Object.values(g));
    return { texts, dates, shown, files };
  }

  it('dessine chaque format, puis marche sans réseau avec la dernière réponse', async () => {
    const now = Date.now();
    const midnight = now + 3_600_000;
    const cards = widgetCards(withStreak(18), DAY, midnight, now);
    const reply = { status: 200, body: { cards } };
    for (const f of ['small', 'medium', 'large', 'accessoryRectangular', 'accessoryCircular', 'accessoryInline']) {
      const r = await run(f, reply);
      expect(r.texts.join(' ')).toContain('18');
      expect(r.shown.refreshAfterDate.getTime()).toBeGreaterThan(now);
      if (['small', 'medium', 'accessoryRectangular'].includes(f)) expect(r.dates[0].getTime()).toBe(midnight);
    }
    const online = await run('small', reply);
    expect((await run('small', null, online.files)).texts).toContain('18');
    expect((await run('small', { status: 500, body: { error: 'x' } }, online.files)).texts).toContain('18');
    expect((await run('small', { status: 401, body: { error: 'Widget à refaire' } }, online.files)).texts).toContain('Widget à refaire');
    expect((await run(null, null)).texts).toContain('Pas de réseau pour le moment');
  });
});
