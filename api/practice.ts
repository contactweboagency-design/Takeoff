import { decodeAudio, getAi } from './_lib/ai.js';
import { verifyToken } from './_lib/auth.js';
import { body, handler } from './_lib/http.js';
import { askTeacher, assess, practiceFromMistakes } from './_lib/teacher.js';
import { cleanFocus, generatePractice } from './_lib/tutor.js';

/**
 * Le prof IA. Une seule route pour rester sous la limite de 12 fonctions de Vercel.
 * POST { unitIds, exerciseIds, level } → { exercises, units } : exercices nouveaux sur ses points faibles.
 * POST { action: 'mistakes', mistakes, level } → { exercises, units } : exercices tirés du carnet d'erreurs.
 * POST { action: 'ask', question, context?, history?, hint?, profile? } → { answer }
 * POST { action: 'transcribe', audio, mime } → { transcript }
 * POST { action: 'assess', answers: [{ promptId, text }] } → { assessment } : niveau A1 à C1 (écriture ou oral).
 */
export default handler(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const auth = await verifyToken(req.headers.authorization);
  if (!auth) return res.status(401).json({ error: "Connecte-toi (Profil) : c'est l'IA qui te répond." });
  const b = body(req);
  switch (b.action) {
    case 'ask':
      return res.status(200).json({ answer: await askTeacher(getAi(), b) });
    case 'transcribe':
      return res.status(200).json({ transcript: await getAi().transcribe(decodeAudio(b.audio), String(b.mime ?? 'audio/webm')) });
    case 'assess':
      return res.status(200).json({ assessment: await assess(getAi(), b.answers) });
    case 'mistakes':
      return res.status(200).json({ exercises: await practiceFromMistakes(getAi(), b.mistakes, b.level), units: [] });
    default: {
      const focus = cleanFocus(b.unitIds, b.exerciseIds);
      return res.status(200).json({ exercises: await generatePractice(getAi(), focus, b.level), units: focus.units.map((u) => u.id) });
    }
  }
});
