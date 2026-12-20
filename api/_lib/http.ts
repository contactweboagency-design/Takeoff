import type { VercelRequest, VercelResponse } from '@vercel/node';

export type Handler = (req: VercelRequest, res: VercelResponse) => Promise<unknown>;

/** Enveloppe commune : JSON, pas de cache, erreurs propres. */
export function handler(fn: Handler): Handler {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      await fn(req, res);
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: (e as Error).message || 'Erreur serveur.' });
    }
  };
}

export function body(req: VercelRequest): Record<string, unknown> {
  if (req.body && typeof req.body === 'object') return req.body as Record<string, unknown>;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return {};
}
