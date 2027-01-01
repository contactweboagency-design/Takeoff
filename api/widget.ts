import { signWidgetKey, verifyToken, verifyWidgetKey } from './_lib/auth.js';
import { getDb } from './_lib/db.js';
import { handler } from './_lib/http.js';
import { localParts, validTimeZone } from './_lib/reminders.js';
import { coerceState } from '../src/engine/state.js';
import { widgetCards } from '../src/engine/widget.js';

/**
 * POST (session)            → { key } : la clé à coller dans le script du widget
 * GET  ?tz=… (clé du widget) → { cards } : ce que le widget affiche, maintenant et plus tard
 */
export default handler(async (req, res) => {
  const db = getDb();

  if (req.method === 'POST') {
    const auth = await verifyToken(req.headers.authorization);
    if (!auth || !(await db.findUserById(auth.userId))) return res.status(401).json({ error: 'Connecte-toi (Profil) pour créer ton widget.' });
    return res.status(200).json({ key: await signWidgetKey(auth.userId) });
  }
  if (req.method !== 'GET') return res.status(405).json({ error: 'Méthode non autorisée.' });

  const userId = await verifyWidgetKey(req.headers.authorization);
  if (!userId || !(await db.findUserById(userId))) return res.status(401).json({ error: 'Widget à refaire : copie le script depuis Takeoff.' });
  const now = new Date();
  const { day, midnight } = localParts(now, validTimeZone(req.query?.tz));
  const state = coerceState((await db.getProgress(userId))?.data);
  return res.status(200).json({ cards: widgetCards(state, day, midnight, now.getTime()) });
});
