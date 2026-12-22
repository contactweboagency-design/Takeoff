import type { VercelRequest, VercelResponse } from '@vercel/node';
import { beforeEach, describe, expect, it } from 'vitest';
import login from '../api/auth/login';
import register from '../api/auth/register';
import account from '../api/account';
import progress from '../api/progress';
import { memoryDb, setDbForTests } from '../api/_lib/db';
import { emptyState } from '../src/engine/state';

process.env.JWT_SECRET = 'test-secret-1234567890';

function call(h: (req: VercelRequest, res: VercelResponse) => Promise<unknown>, req: Partial<VercelRequest>) {
  return new Promise<{ status: number; body: any }>((resolve) => {
    let status = 200;
    const res = {
      setHeader() { return res; },
      status(s: number) { status = s; return res; },
      json(b: unknown) { resolve({ status, body: b }); return res; }
    } as unknown as VercelResponse;
    void h({ headers: {}, ...req } as VercelRequest, res);
  });
}

describe('API', () => {
  beforeEach(() => {
    setDbForTests(memoryDb());
    delete process.env.SIGNUP_CODE;
  });

  it('inscription, connexion, synchro fusionnée', async () => {
    const r = await call(register, { method: 'POST', body: { email: 'Luc@Example.com', password: 'motdepasse' } });
    expect(r.status).toBe(201);
    expect(r.body.email).toBe('luc@example.com');

    const dup = await call(register, { method: 'POST', body: { email: 'luc@example.com', password: 'motdepasse' } });
    expect(dup.status).toBe(409);

    const bad = await call(login, { method: 'POST', body: { email: 'luc@example.com', password: 'faux-mot-de-passe' } });
    expect(bad.status).toBe(401);

    const ok = await call(login, { method: 'POST', body: { email: 'luc@example.com', password: 'motdepasse' } });
    expect(ok.status).toBe(200);
    const headers = { authorization: `Bearer ${ok.body.token}` };

    const empty = await call(progress, { method: 'GET', headers });
    expect(empty.body.data).toBeNull();

    const phone = emptyState();
    phone.xp['2026-12-20'] = 50;
    phone.units['to-be'] = { best: 100, attempts: 1, completedAt: 1, updatedAt: 1 };
    await call(progress, { method: 'PUT', headers, body: { data: phone } });

    const mac = emptyState();
    mac.xp['2026-12-19'] = 20;
    const merged = await call(progress, { method: 'PUT', headers, body: { data: mac } });
    expect(merged.status).toBe(200);
    expect(merged.body.data.xp).toEqual({ '2026-12-19': 20, '2026-12-20': 50 });
    expect(merged.body.data.units['to-be'].best).toBe(100);
  });

  it('compte : change l’e-mail et le mot de passe, seulement avec le mot de passe actuel', async () => {
    const { body: me } = await call(register, { method: 'POST', body: { email: 'contact@example.com', password: 'motdepasse' } });
    await call(register, { method: 'POST', body: { email: 'pris@example.com', password: 'motdepasse' } });
    const headers = { authorization: `Bearer ${me.token}` };
    const post = (body: object) => call(account, { method: 'POST', headers, body });

    expect((await post({ action: 'email', password: 'faux', email: 'luc@example.com' })).status).toBe(403);
    expect((await post({ action: 'email', password: 'motdepasse', email: 'pris@example.com' })).status).toBe(409);
    expect((await post({ action: 'email', password: 'motdepasse', email: 'non' })).status).toBe(400);
    const changed = await post({ action: 'email', password: 'motdepasse', email: 'Luc@example.com' });
    expect(changed.body.email).toBe('luc@example.com');

    // Un autre appareil, avec l'ancien jeton, apprend le nouvel e-mail et garde la sauvegarde.
    const sync = await call(progress, { method: 'PUT', headers, body: { data: emptyState() } });
    expect(sync.body.email).toBe('luc@example.com');

    expect((await post({ action: 'password', password: 'motdepasse', newPassword: 'court' })).status).toBe(400);
    expect((await post({ action: 'password', password: 'motdepasse', newPassword: 'nouveau-mdp' })).status).toBe(200);
    const log = (email: string, password: string) => call(login, { method: 'POST', body: { email, password } });
    expect((await log('contact@example.com', 'nouveau-mdp')).status).toBe(401);
    expect((await log('luc@example.com', 'motdepasse')).status).toBe(401);
    expect((await log('luc@example.com', 'nouveau-mdp')).status).toBe(200);
  });

  it('compte : la suppression efface tout et ferme les sessions', async () => {
    const { body: me } = await call(register, { method: 'POST', body: { email: 'luc@example.com', password: 'motdepasse' } });
    const headers = { authorization: `Bearer ${me.token}` };
    await call(progress, { method: 'PUT', headers, body: { data: emptyState() } });
    expect((await call(account, { method: 'POST', headers, body: { action: 'delete', password: 'faux' } })).status).toBe(403);
    expect((await call(account, { method: 'POST', headers, body: { action: 'delete', password: 'motdepasse' } })).status).toBe(200);
    expect((await call(progress, { method: 'GET', headers })).status).toBe(401);
    expect((await call(progress, { method: 'PUT', headers, body: { data: emptyState() } })).status).toBe(401);
    expect((await call(login, { method: 'POST', body: { email: 'luc@example.com', password: 'motdepasse' } })).status).toBe(401);
    expect((await call(account, { method: 'POST', body: { action: 'delete', password: 'motdepasse' } })).status).toBe(401);
  });

  it('refuse sans jeton', async () => {
    const r = await call(progress, { method: 'GET' });
    expect(r.status).toBe(401);
  });

  it("exige le code d'invitation s'il est configuré", async () => {
    process.env.SIGNUP_CODE = 'takeoff';
    const r = await call(register, { method: 'POST', body: { email: 'a@b.co', password: '12345678' } });
    expect(r.status).toBe(403);
    const r2 = await call(register, { method: 'POST', body: { email: 'a@b.co', password: '12345678', inviteCode: 'takeoff' } });
    expect(r2.status).toBe(201);
  });

  it('valide e-mail et mot de passe', async () => {
    expect((await call(register, { method: 'POST', body: { email: 'pas-un-email', password: '12345678' } })).status).toBe(400);
    expect((await call(register, { method: 'POST', body: { email: 'a@b.co', password: '123' } })).status).toBe(400);
  });
});

import { databaseUrl } from '../api/_lib/db';
describe('variable de base de données', () => {
  it('trouve aussi la variante préfixée', () => {
    expect(databaseUrl({ STORAGE_DATABASE_URL: 'postgres://x' })).toBe('postgres://x');
    expect(databaseUrl({ DATABASE_URL: 'a', STORAGE_DATABASE_URL: 'b' })).toBe('a');
    expect(databaseUrl({})).toBeUndefined();
  });
});
