import { SCENARIO_BY_ID } from '../src/content/conversations.js';
import { AiError, decodeAudio, getAi } from './_lib/ai.js';
import { verifyToken } from './_lib/auth.js';
import { answerCall, cleanHistory, converse, debrief } from './_lib/coach.js';
import { body, handler } from './_lib/http.js';

/**
 * POST { scenario, level, history, action: 'reply', audio | text } → { transcript, reply, replyFr, feedback }
 * POST { scenario, level, history, action: 'call', audio } → { transcript, reply, replyFr, end } (appel vocal)
 * POST { scenario, level, history, action: 'debrief' } → { debrief }
 */
export default handler(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const auth = await verifyToken(req.headers.authorization);
  if (!auth) return res.status(401).json({ error: 'Connecte-toi (Profil) pour discuter avec l’IA.' });
  const b = body(req);
  const scenario = SCENARIO_BY_ID[String(b.scenario)];
  if (!scenario) throw new AiError(400, 'Scénario inconnu.');
  const history = cleanHistory(b.history, 50);
  const ai = getAi();

  if (b.action === 'debrief') {
    if (!history.some((t) => t.role === 'user')) throw new AiError(400, 'Dis au moins une phrase avant le débrief.');
    return res.status(200).json({ debrief: await debrief(ai, scenario, history, b.level) });
  }

  const transcript = typeof b.text === 'string' && b.text.trim() ? b.text.trim().slice(0, 700) : await ai.transcribe(decodeAudio(b.audio), String(b.mime ?? 'audio/webm'));
  if (!transcript.replace(/[^a-z0-9]/gi, '')) throw new AiError(422, "Je n'ai rien entendu. Rapproche-toi du micro et réessaie.");
  const turns = [...history, { role: 'user' as const, content: transcript }];
  if (b.action === 'call') return res.status(200).json({ transcript, ...(await answerCall(ai, scenario, turns, b.level)) });
  return res.status(200).json({ transcript, ...(await converse(ai, scenario, turns, b.level)) });
});
