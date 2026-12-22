import type { VercelRequest, VercelResponse } from '@vercel/node';
import { afterEach, describe, expect, it } from 'vitest';
import writing from '../api/writing';
import { setAiForTests, type ChatMessage } from '../api/_lib/ai';
import { signToken } from '../api/_lib/auth';
import { COUNTRIES, FIXED_ALLOWANCE, sortCountries, topAllowance, vieDeadlines } from '../src/content/countries';
import { FOLLOW_UP_DAYS, isDue, listApplications, withStatus } from '../src/engine/applications';
import { coerceState, emptyState, mergeStates, type Application } from '../src/engine/state';
import { addDays } from '../src/engine/date';

process.env.JWT_SECRET = 'test-secret-1234567890';

const app = (p: Partial<Application>): Application => ({ id: 'a', company: 'X', role: '', country: 'ireland', url: '', notes: '', status: 'todo', nextDate: '', updatedAt: 1, ...p });

async function post(body: object) {
  const headers = { authorization: `Bearer ${await signToken('u1', 'luc@example.com')}` };
  return new Promise<{ status: number; body: any }>((resolve) => {
    let status = 200;
    const res = {
      setHeader() { return res; },
      status(s: number) { status = s; return res; },
      json(b: unknown) { resolve({ status, body: b }); return res; }
    } as unknown as VercelResponse;
    void writing({ method: 'POST', headers, query: {}, body } as unknown as VercelRequest, res);
  });
}

describe('comparateur de pays', () => {
  it('chaque pays a des montants plausibles et une source officielle ou datée', () => {
    for (const c of COUNTRIES) {
      expect(c.sources.length).toBeGreaterThan(0);
      expect(c.sources.every((s) => s.url.startsWith('https://'))).toBe(true);
      for (const a of c.allowance) expect(a.eur).toBeGreaterThan(FIXED_ALLOWANCE);
    }
  });
  it('classe par indemnité, durée et visa', () => {
    expect(sortCountries('money')[0].id).toBe('us');
    expect(sortCountries('visa')[0].id).toBe('ireland');
    expect(sortCountries('time')[0].id).toBe('ireland');
    expect(sortCountries('time').at(-1)!.unsure).toBe(true); // durée à confirmer : en dernier
    const m = sortCountries('money').map(topAllowance);
    expect(m).toEqual([...m].sort((a, b) => b - a));
  });
  it('dates limites selon la naissance', () => {
    expect(vieDeadlines('2003-05-14')).toEqual({ applyBefore: '2031-05-14', leaveBy: '2032-05-14' });
    expect(vieDeadlines('')).toBeNull();
  });
});

describe('suivi des candidatures', () => {
  it("programme la relance à l'envoi", () => {
    const sent = withStatus(app({}), 'sent', '2026-12-22');
    expect(sent.sentDate).toBe('2026-12-22');
    expect(sent.nextDate).toBe(addDays('2026-12-22', FOLLOW_UP_DAYS));
    expect(isDue(sent, '2026-12-25')).toBe(false);
    expect(isDue(sent, '2027-01-01')).toBe(true);
    expect(isDue({ ...sent, status: 'closed' }, '2027-01-05')).toBe(false);
  });
  it('fusionne deux appareils sans ressusciter une suppression', () => {
    const phone = { ...emptyState(), applications: { a: app({ deleted: true, updatedAt: 5 }), b: app({ id: 'b' }) } };
    const mac = { ...emptyState(), applications: { a: app({ updatedAt: 3 }), c: app({ id: 'c', nextDate: '2026-12-23' }) }, documents: { cv: { fields: { title: 'T' }, updatedAt: 2 } } };
    const m = mergeStates(phone, mac);
    expect(m).toEqual(mergeStates(mac, phone));
    expect(listApplications(m).map((x) => x.id)).toEqual(['c', 'b']);
    expect(coerceState(JSON.parse(JSON.stringify(m)))).toEqual(JSON.parse(JSON.stringify(m)));
  });
});

describe('correction du CV et de la lettre', () => {
  afterEach(() => setAiForTests(null));
  const profile = 'I am a student in digital marketing and I work since two years in an agency where I manage the social networks of clients.';

  it('un seul appel IA, sans coordonnées, et seules les rubriques envoyées reviennent', async () => {
    const calls: ChatMessage[][] = [];
    setAiForTests({
      name: 'fake',
      async transcribe() { return ''; },
      async chat(m) {
        calls.push(m);
        return JSON.stringify({ score: 140, summary: 'Ok', errors: [{ said: 'I work since two years', better: 'I have worked for two years', why: 'Durée = for', kind: 'grammaire' }], advice: ['Ajoute un chiffre'], keywords: ['SEO'], improved: { profile: 'Better', invented: 'Non' } });
      }
    });
    const r = await post({ action: 'document', kind: 'cv', country: 'uk', fields: { profile, email: 'secret@example.com' } });
    expect(r.status).toBe(200);
    expect(r.body.feedback.improved).toEqual({ profile: 'Better' });
    expect(r.body.feedback.score).toBe(100);
    expect(r.body.feedback.keywords).toEqual([]); // pas d'offre fournie
    expect(calls).toHaveLength(1);
    expect(JSON.stringify(calls)).not.toContain('secret@example.com');
    expect(calls[0][1].content).toContain('Royaume-Uni');
  });
  it('refuse un document vide, trop long ou inconnu', async () => {
    expect((await post({ action: 'document', kind: 'cv', fields: { profile: 'Hello' } })).status).toBe(400);
    expect((await post({ action: 'document', kind: 'cv', fields: { profile: 'word '.repeat(300) } })).status).toBe(413);
    expect((await post({ action: 'document', kind: 'letter', fields: { job: profile } })).status).toBe(400);
    expect((await post({ action: 'document', kind: 'x', fields: {} })).status).toBe(400);
  });
});
