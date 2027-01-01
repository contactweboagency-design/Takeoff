import { neon } from '@neondatabase/serverless';

/**
 * Accès base de données. En production : Postgres Neon (DATABASE_URL, ajouté
 * automatiquement par l'intégration Neon de Vercel). Les tables sont créées
 * au premier appel : rien à faire à la main.
 */
export interface UserRow {
  id: string;
  email: string;
  password_hash: string;
}

export interface Db {
  findUser(email: string): Promise<UserRow | null>;
  findUserById(id: string): Promise<UserRow | null>;
  createUser(email: string, passwordHash: string): Promise<UserRow>;
  updateEmail(id: string, email: string): Promise<void>;
  updatePassword(id: string, passwordHash: string): Promise<void>;
  /** Supprime le compte, sa sauvegarde et ses rappels (ON DELETE CASCADE). */
  deleteUser(id: string): Promise<void>;
  getProgress(userId: string): Promise<{ data: unknown; updated_at: string } | null>;
  saveProgress(userId: string, data: unknown): Promise<{ updated_at: string }>;
  savePushSub(sub: PushSubRow): Promise<void>;
  deletePushSub(endpoint: string, userId?: string): Promise<void>;
  listPushSubs(): Promise<PushSubRow[]>;
  markPushSent(endpoint: string, day: string): Promise<void>;
}

/** Un appareil abonné aux rappels (une ligne par navigateur / téléphone). */
export interface PushSubRow {
  endpoint: string;
  user_id: string;
  /** L'abonnement complet renvoyé par le navigateur (endpoint + clés). */
  sub: { endpoint: string; keys: { p256dh: string; auth: string } };
  /** Heure locale du rappel (0-23). */
  hour: number;
  /** Fuseau horaire de l'appareil, ex. Europe/Paris. */
  tz: string;
  /** Alertes du soir quand la série est en danger (true par défaut). */
  alerts?: boolean;
  /** Dernier envoi : jour local et étape, AAAA-MM-JJ#1 à #3 (voir reminders.ts). */
  last_sent: string | null;
}

let ready: Promise<void> | null = null;

function neonDb(url: string): Db {
  const sql = neon(url);
  const init = () =>
    (ready ??= (async () => {
      await sql`CREATE TABLE IF NOT EXISTS users (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        email text UNIQUE NOT NULL,
        password_hash text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now()
      )`;
      await sql`CREATE TABLE IF NOT EXISTS progress (
        user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
        data jsonb NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT now()
      )`;
      await sql`CREATE TABLE IF NOT EXISTS push_subs (
        endpoint text PRIMARY KEY,
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        sub jsonb NOT NULL,
        hour int NOT NULL DEFAULT 19,
        tz text NOT NULL DEFAULT 'Europe/Paris',
        last_sent text,
        created_at timestamptz NOT NULL DEFAULT now()
      )`;
      await sql`ALTER TABLE push_subs ADD COLUMN IF NOT EXISTS alerts boolean NOT NULL DEFAULT true`;
    })().catch((e) => {
      ready = null;
      throw e;
    }));
  return {
    async findUser(email) {
      await init();
      const rows = (await sql`SELECT id, email, password_hash FROM users WHERE email = ${email}`) as UserRow[];
      return rows[0] ?? null;
    },
    async findUserById(id) {
      await init();
      const rows = (await sql`SELECT id, email, password_hash FROM users WHERE id = ${id}`) as UserRow[];
      return rows[0] ?? null;
    },
    async updateEmail(id, email) {
      await init();
      await sql`UPDATE users SET email = ${email} WHERE id = ${id}`;
    },
    async updatePassword(id, passwordHash) {
      await init();
      await sql`UPDATE users SET password_hash = ${passwordHash} WHERE id = ${id}`;
    },
    async deleteUser(id) {
      await init();
      await sql`DELETE FROM users WHERE id = ${id}`;
    },
    async createUser(email, passwordHash) {
      await init();
      const rows = (await sql`INSERT INTO users (email, password_hash) VALUES (${email}, ${passwordHash})
        RETURNING id, email, password_hash`) as UserRow[];
      return rows[0];
    },
    async getProgress(userId) {
      await init();
      const rows = (await sql`SELECT data, updated_at FROM progress WHERE user_id = ${userId}`) as {
        data: unknown;
        updated_at: string;
      }[];
      return rows[0] ?? null;
    },
    async saveProgress(userId, data) {
      await init();
      const rows = (await sql`INSERT INTO progress (user_id, data, updated_at)
        VALUES (${userId}, ${JSON.stringify(data)}::jsonb, now())
        ON CONFLICT (user_id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()
        RETURNING updated_at`) as { updated_at: string }[];
      return rows[0];
    },
    async savePushSub(p) {
      await init();
      await sql`INSERT INTO push_subs (endpoint, user_id, sub, hour, tz, alerts)
        VALUES (${p.endpoint}, ${p.user_id}, ${JSON.stringify(p.sub)}::jsonb, ${p.hour}, ${p.tz}, ${p.alerts !== false})
        ON CONFLICT (endpoint) DO UPDATE SET user_id = EXCLUDED.user_id, sub = EXCLUDED.sub, hour = EXCLUDED.hour, tz = EXCLUDED.tz, alerts = EXCLUDED.alerts`;
    },
    async deletePushSub(endpoint, userId) {
      await init();
      if (userId) await sql`DELETE FROM push_subs WHERE endpoint = ${endpoint} AND user_id = ${userId}`;
      else await sql`DELETE FROM push_subs WHERE endpoint = ${endpoint}`;
    },
    async listPushSubs() {
      await init();
      return (await sql`SELECT endpoint, user_id, sub, hour, tz, alerts, last_sent FROM push_subs`) as PushSubRow[];
    },
    async markPushSent(endpoint, day) {
      await init();
      await sql`UPDATE push_subs SET last_sent = ${day} WHERE endpoint = ${endpoint}`;
    }
  };
}

/** Base en mémoire, pour les tests. */
export function memoryDb(): Db {
  const users = new Map<string, UserRow>();
  const progress = new Map<string, { data: unknown; updated_at: string }>();
  const subs = new Map<string, PushSubRow>();
  let n = 0;
  return {
    async findUser(email) {
      return users.get(email) ?? null;
    },
    async findUserById(id) {
      return [...users.values()].find((u) => u.id === id) ?? null;
    },
    async updateEmail(id, email) {
      const user = [...users.values()].find((u) => u.id === id);
      if (!user) return;
      if (users.has(email) && users.get(email) !== user) throw Object.assign(new Error('duplicate'), { code: '23505' });
      users.delete(user.email);
      users.set(email, { ...user, email });
    },
    async updatePassword(id, password_hash) {
      const user = [...users.values()].find((u) => u.id === id);
      if (user) users.set(user.email, { ...user, password_hash });
    },
    async deleteUser(id) {
      for (const u of users.values()) if (u.id === id) users.delete(u.email);
      progress.delete(id);
      for (const s of subs.values()) if (s.user_id === id) subs.delete(s.endpoint);
    },
    async createUser(email, password_hash) {
      if (users.has(email)) throw Object.assign(new Error('duplicate'), { code: '23505' });
      const row = { id: `u${++n}`, email, password_hash };
      users.set(email, row);
      return row;
    },
    async getProgress(userId) {
      return progress.get(userId) ?? null;
    },
    async saveProgress(userId, data) {
      const row = { data: JSON.parse(JSON.stringify(data)), updated_at: new Date().toISOString() };
      progress.set(userId, row);
      return { updated_at: row.updated_at };
    },
    async savePushSub(p) {
      const prev = subs.get(p.endpoint);
      subs.set(p.endpoint, { ...p, last_sent: prev?.last_sent ?? p.last_sent ?? null });
    },
    async deletePushSub(endpoint, userId) {
      if (!userId || subs.get(endpoint)?.user_id === userId) subs.delete(endpoint);
    },
    async listPushSubs() {
      return [...subs.values()].map((s) => ({ ...s }));
    },
    async markPushSent(endpoint, day) {
      const s = subs.get(endpoint);
      if (s) s.last_sent = day;
    }
  };
}

/** DATABASE_URL, ou sa variante préfixée par l'intégration Vercel (ex. STORAGE_DATABASE_URL). */
export function databaseUrl(env: Record<string, string | undefined> = process.env): string | undefined {
  if (env.DATABASE_URL) return env.DATABASE_URL;
  if (env.POSTGRES_URL) return env.POSTGRES_URL;
  const key = Object.keys(env).find((k) => /(^|_)DATABASE_URL$/.test(k) && env[k]) ?? Object.keys(env).find((k) => /(^|_)POSTGRES_URL$/.test(k) && env[k]);
  return key ? env[key] : undefined;
}

let db: Db | null = null;
export function getDb(): Db {
  if (db) return db;
  const url = databaseUrl();
  if (!url) throw new Error('DATABASE_URL manquante : ajoute une base Neon au projet Vercel.');
  db = neonDb(url);
  return db;
}

export function setDbForTests(d: Db) {
  db = d;
}
