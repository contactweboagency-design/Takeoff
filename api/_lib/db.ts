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
  createUser(email: string, passwordHash: string): Promise<UserRow>;
  getProgress(userId: string): Promise<{ data: unknown; updated_at: string } | null>;
  saveProgress(userId: string, data: unknown): Promise<{ updated_at: string }>;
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
    }
  };
}

/** Base en mémoire, pour les tests. */
export function memoryDb(): Db {
  const users = new Map<string, UserRow>();
  const progress = new Map<string, { data: unknown; updated_at: string }>();
  let n = 0;
  return {
    async findUser(email) {
      return users.get(email) ?? null;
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
