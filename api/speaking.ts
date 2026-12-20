import { SPEAKING_SET_BY_ID, type SpeakingItem } from '../src/content/speaking.js';
import { exactMatch } from '../src/engine/coach.js';
import { AiError, decodeAudio, getAi } from './_lib/ai.js';
import { verifyToken } from './_lib/auth.js';
import { correctSpeaking, nothingHeard, perfectFeedback } from './_lib/coach.js';
import { body, handler } from './_lib/http.js';

export function findItem(id: unknown): SpeakingItem | null {
  if (typeof id !== 'string') return null;
  const m = /^oral:([^#]+)#(\d+)$/.exec(id);
  return (m && SPEAKING_SET_BY_ID[m[1]]?.items[Number(m[2])]) || null;
}

export function customReadItem(expected: unknown): SpeakingItem | null {
  if (typeof expected !== 'string') return null;
  const en = expected.replace(/\s+/g, ' ').trim();
  return en.length >= 3 && en.length <= 1200 ? { id: 'pitch', mode: 'read', en } : null;
}

/** POST { itemId, audio (base64), mime, level } → { transcript, feedback } */
export default handler(async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
  const auth = await verifyToken(req.headers.authorization);
  if (!auth) return res.status(401).json({ error: "Connecte-toi (Profil) pour utiliser l'oral : la correction passe par l'IA." });
  const b = body(req);
  // « pitch » : Luc lit à voix haute son propre texte (son pitch personnel).
  const item = b.itemId === 'pitch' ? customReadItem(b.expected) : findItem(b.itemId);
  if (!item) throw new AiError(400, 'Exercice inconnu.');

  const ai = getAi();
  const transcript = typeof b.text === 'string' && b.text.trim() ? b.text.trim().slice(0, 500) : await ai.transcribe(decodeAudio(b.audio), String(b.mime ?? 'audio/webm'));

  if (!transcript.replace(/[^a-z0-9]/gi, '')) return res.status(200).json({ transcript: '', feedback: nothingHeard(item.en) });
  // Réponse identique à l'attendu : inutile de dépenser un appel au modèle.
  if (exactMatch(transcript, [item.en, ...(item.accept ?? [])])) return res.status(200).json({ transcript, feedback: perfectFeedback(item.en) });

  const feedback = await correctSpeaking(ai, item, transcript, b.level);
  return res.status(200).json({ transcript, feedback });
});
