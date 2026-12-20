import { getAi } from './_lib/ai.js';
import { verifyToken } from './_lib/auth.js';
import { body, handler } from './_lib/http.js';
import { cleanFocus, generatePractice } from './_lib/tutor.js';

/** POST { unitIds, exerciseIds, level } → { exercises } : exercices nouveaux sur ses points faibles. */
export default handler(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const auth = await verifyToken(req.headers.authorization);
  if (!auth) return res.status(401).json({ error: "Connecte-toi (Profil) : les exercices sur mesure sont créés par l'IA." });
  const b = body(req);
  const focus = cleanFocus(b.unitIds, b.exerciseIds);
  return res.status(200).json({ exercises: await generatePractice(getAi(), focus, b.level), units: focus.units.map((u) => u.id) });
});
