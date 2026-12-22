import { coerceState, mergeStates } from '../src/engine/state.js';
import { verifyToken } from './_lib/auth.js';
import { getDb } from './_lib/db.js';
import { body, handler } from './_lib/http.js';

const MAX_BYTES = 2_000_000;

export default handler(async (req, res) => {
  const auth = await verifyToken(req.headers.authorization);
  if (!auth) return res.status(401).json({ error: 'Non connecté.' });
  const db = getDb();
  // Compte supprimé depuis un autre appareil : la session ne vaut plus rien.
  const user = await db.findUserById(auth.userId);
  if (!user) return res.status(401).json({ error: "Ce compte n'existe plus." });

  if (req.method === 'GET') {
    const row = await db.getProgress(auth.userId);
    return res.status(200).json({ data: row ? coerceState(row.data) : null, updatedAt: row?.updated_at ?? null });
  }

  if (req.method === 'PUT') {
    const incoming = body(req).data;
    if (!incoming || JSON.stringify(incoming).length > MAX_BYTES) {
      return res.status(400).json({ error: 'Sauvegarde invalide.' });
    }
    // Le serveur fusionne : un appareil ne peut jamais effacer la progression d'un autre.
    const existing = await db.getProgress(auth.userId);
    const merged = existing ? mergeStates(coerceState(existing.data), coerceState(incoming)) : coerceState(incoming);
    const saved = await db.saveProgress(auth.userId, merged);
    return res.status(200).json({ data: merged, updatedAt: saved.updated_at, email: user.email });
  }

  return res.status(405).json({ error: 'Méthode non autorisée.' });
});
