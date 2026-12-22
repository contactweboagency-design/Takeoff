import { WRITING_TASK_BY_ID } from '../src/content/writing.js';
import { AiError, getAi } from './_lib/ai.js';
import { verifyToken } from './_lib/auth.js';
import { cleanDocumentInput, correctDocument } from './_lib/documents.js';
import { body, handler } from './_lib/http.js';
import { cleanPitchAnswers, correctWriting, MAX_TEXT, writePitch } from './_lib/tutor.js';

/**
 * POST { action: 'correct', taskId, text, level } → { feedback }
 * POST { action: 'pitch', answers, level } → { pitch }
 * POST { action: 'document', kind: 'cv' | 'letter', fields, offer?, country?, level } → { feedback }
 */
export default handler(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const auth = await verifyToken(req.headers.authorization);
  if (!auth) return res.status(401).json({ error: "Connecte-toi (Profil) : la correction passe par l'IA." });
  const b = body(req);

  if (b.action === 'pitch') {
    const answers = cleanPitchAnswers(b.answers);
    if (Object.keys(answers).length < 3) throw new AiError(400, 'Réponds au moins à 3 questions pour que je puisse écrire ton pitch.');
    return res.status(200).json({ pitch: await writePitch(getAi(), answers, b.level) });
  }

  if (b.action === 'document') {
    const input = cleanDocumentInput(b);
    return res.status(200).json({ feedback: await correctDocument(getAi(), input, b.level) });
  }

  const task = WRITING_TASK_BY_ID[String(b.taskId)];
  if (!task) throw new AiError(400, 'Exercice inconnu.');
  const text = typeof b.text === 'string' ? b.text.trim() : '';
  if (text.split(/\s+/).filter(Boolean).length < 8) throw new AiError(400, 'Écris au moins quelques phrases avant de demander une correction.');
  if (text.length > MAX_TEXT) throw new AiError(413, `Texte trop long (${MAX_TEXT} caractères maximum).`);
  return res.status(200).json({ feedback: await correctWriting(getAi(), task, text, b.level) });
});
