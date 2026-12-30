import type { Level } from '../../src/content/types.js';
import type { Scenario } from '../../src/content/conversations.js';
import type { SpeakingItem } from '../../src/content/speaking.js';
import type { CallReply, ConversationReply, Debrief, SpeakingFeedback, Turn } from '../../src/engine/coach.js';
import type { AiProvider, ChatMessage } from './ai.js';
import { parseModelJson } from './ai.js';
import { cleanErrors, REAL_ERRORS } from './errors.js';

const LEVEL_FR: Record<Level, string> = { A1: 'débutant (A1)', A2: 'élémentaire (A2)', B1: 'intermédiaire (B1)', B2: 'avancé (B2)', C1: 'autonome (C1)' };

const str = (v: unknown, max = 600) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const clampScore = (v: unknown) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 0;
};

export function levelLabel(level: unknown): string {
  return LEVEL_FR[level as Level] ?? 'débutant à élémentaire (A1-A2)';
}

// ---------- Exercices oraux ----------

const SPEAKING_SYSTEM = `Tu es le coach d'anglais de Luc, un étudiant français en master de communication et marketing digital, qui prépare un VIE dans un pays anglophone. Son anglais est faible : il comprend avec le contexte mais a du mal à s'exprimer.
Tu reçois la TRANSCRIPTION automatique (Whisper) de ce qu'il a dit à voix haute, et la phrase attendue.
Ta mission : le corriger et lui EXPLIQUER ses erreurs EN FRANÇAIS, simplement, comme un bon prof : la règle et le pourquoi, en une ou deux phrases courtes par erreur.
Règles :
- Ignore la ponctuation, les majuscules, les contractions (I'm = I am) et les nombres écrits en chiffres ou en lettres.
- Accepte toute formulation anglaise correcte et naturelle qui garde le sens, même différente de la phrase attendue.
- Si un mot transcrit ressemble à un mot attendu par le son (ex. "sheep" au lieu de "ship", "tree" au lieu de "three"), c'est sûrement un souci de PRONONCIATION : type "prononciation", et explique comment le prononcer avec des repères français.
- Ne relève que les vraies erreurs (6 maximum), de la plus importante à la moins importante.
- Si l'exercice est de LIRE et qu'il a dit un autre mot, correct lui aussi, ne le compte pas comme une faute : signale-le seulement dans "tip".
- "said" et "better" sont des extraits courts en anglais ; "why" est en français.
- Le score (0-100) reflète la justesse et la compréhension : 100 = parfait, 80-99 = petites erreurs, moins de 60 = phrase incompréhensible ou très fausse.
- verdict : "parfait" (aucune erreur), "presque" (petites erreurs), "a_revoir" (erreurs importantes ou rien à voir).
- "corrected" : la meilleure version anglaise de ce qu'il voulait dire (la phrase attendue si elle convient).
- "tip" : un conseil concret en français pour progresser sur cette phrase. "encouragement" : une phrase courte et sincère en français, tutoiement.
${REAL_ERRORS}
Réponds UNIQUEMENT avec un objet JSON :
{"score":0,"verdict":"parfait|presque|a_revoir","corrected":"","errors":[{"said":"","better":"","why":"","kind":"grammaire|vocabulaire|ordre|oubli|prononciation"}],"tip":"","encouragement":""}`;

export function speakingPrompt(item: Pick<SpeakingItem, 'mode' | 'en' | 'fr' | 'accept'>, transcript: string, level: unknown): ChatMessage[] {
  const task =
    item.mode === 'read'
      ? `Exercice : LIRE à voix haute la phrase anglaise suivante.\nPhrase à lire : "${item.en}"\n(Ici on évalue surtout la prononciation et les mots oubliés ou ajoutés.)`
      : `Exercice : TRADUIRE à l'oral en anglais la phrase française suivante.\nPhrase française : "${item.fr}"\nRéponse attendue : "${item.en}"${item.accept?.length ? `\nAutres réponses acceptées : ${item.accept.map((a) => `"${a}"`).join(', ')}` : ''}`;
  return [
    { role: 'system', content: SPEAKING_SYSTEM },
    { role: 'user', content: `Niveau de Luc : ${levelLabel(level)}.\n${task}\nTranscription de ce que Luc a dit : "${transcript}"` }
  ];
}

export function perfectFeedback(expected: string): SpeakingFeedback {
  return { score: 100, verdict: 'parfait', corrected: expected, errors: [], tip: 'Répète-la encore une fois un peu plus vite, pour gagner en fluidité.', encouragement: 'Parfait, rien à corriger !' };
}

export function nothingHeard(expected: string): SpeakingFeedback {
  return {
    score: 0,
    verdict: 'a_revoir',
    corrected: expected,
    errors: [],
    tip: "Je n'ai rien entendu. Parle près du micro, assez fort, et attends d'avoir fini ta phrase avant d'arrêter l'enregistrement.",
    encouragement: 'On réessaie ?'
  };
}

export function cleanSpeakingFeedback(raw: unknown, expected: string, transcript?: string): SpeakingFeedback {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const errors = cleanErrors(r.errors, 6, { source: transcript, saidMax: 200 });
  // Toutes ses « erreurs » étaient fausses : la phrase était donc bonne.
  const cleared = !errors.length && Array.isArray(r.errors) && r.errors.length > 0 && clampScore(r.score) >= 60;
  let score = clampScore(r.score);
  let verdict: SpeakingFeedback['verdict'] = r.verdict === 'parfait' || r.verdict === 'presque' || r.verdict === 'a_revoir' ? r.verdict : score >= 95 ? 'parfait' : score >= 70 ? 'presque' : 'a_revoir';
  if (cleared) verdict = 'parfait';
  if (verdict === 'parfait' && errors.length) verdict = 'presque';
  if (verdict === 'parfait') score = Math.max(score, 95);
  return {
    score,
    verdict,
    corrected: str(r.corrected, 300) || expected,
    errors,
    tip: str(r.tip, 400),
    encouragement: str(r.encouragement, 200)
  };
}

export async function correctSpeaking(ai: AiProvider, item: Pick<SpeakingItem, 'mode' | 'en' | 'fr' | 'accept'>, transcript: string, level: unknown) {
  const raw = await ai.chat(speakingPrompt(item, transcript, level), { json: true, temperature: 0.2 });
  return cleanSpeakingFeedback(parseModelJson(raw), item.en, transcript);
}

// ---------- Conversation ----------

function conversationSystem(s: Scenario, level: unknown): string {
  return `${s.role}
The learner is Luc, a French master's student in digital marketing and communication. His English level is ${levelLabel(level)}: adapt to it. Use short, simple, natural sentences (max 2-3 sentences, under 45 words), common words, and end with ONE question so he has to answer. Stay in character, never switch to French in "reply". If his answer is unclear, kindly ask him to rephrase.
His messages are automatic speech transcriptions: ignore punctuation and small transcription glitches.
After each of his messages, decide if there is ONE important error worth correcting (grammar, wrong word, French structure). If yes, give it in "feedback" with "said" (his words), "better" (natural English) and "why" (a short explanation IN FRENCH, tutoiement). If his sentence is fine or the error is tiny, "feedback" is null. NEVER correct something that is already correct English: a synonym, a more elegant wording, UK/US variants or a fact about him are not errors. When in doubt, "feedback" is null.
"reply_fr" is the French translation of your reply.
Answer ONLY with JSON: {"reply":"","reply_fr":"","feedback":null}`;
}

export function conversationPrompt(s: Scenario, history: Turn[], level: unknown): ChatMessage[] {
  return [{ role: 'system', content: conversationSystem(s, level) }, { role: 'assistant', content: s.opening }, ...history];
}

export function cleanReply(raw: unknown, source?: string): Omit<ConversationReply, 'transcript'> {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const reply = str(r.reply, 600);
  return { reply: reply || 'Sorry, could you say that again?', replyFr: str(r.reply_fr ?? r.replyFr, 700), feedback: cleanErrors([r.feedback], 1, { source, saidMax: 200 })[0] ?? null };
}

export async function converse(ai: AiProvider, s: Scenario, history: Turn[], level: unknown) {
  const raw = await ai.chat(conversationPrompt(s, history, level), { json: true, temperature: 0.6, maxTokens: 500 });
  return cleanReply(parseModelJson(raw), history.filter((t) => t.role === 'user').at(-1)?.content);
}

// ---------- Appel vocal ----------

/** Au-delà, l'IA conclut l'appel : les offres gratuites limitent le nombre de requêtes par jour. */
export const CALL_WRAP_UP_TURNS = 18;

export function callPrompt(s: Scenario, history: Turn[], level: unknown): ChatMessage[] {
  const userTurns = history.filter((t) => t.role === 'user').length;
  const system = `${s.role}
This is a live PHONE CALL: everything you write in "reply" is read aloud. Talk like a real person on the phone: 1 or 2 short sentences, under 30 words, contractions, no lists, no emojis, no abbreviations. React to what was just said, then ask ONE simple question to keep the call going.
The learner is a French master's student in digital marketing whose English level is ${levelLabel(level)}: use words suited to that level. Stay in character and always speak English in "reply". Never correct mistakes during the call (a debrief comes after). If the meaning is unclear, ask them to repeat or offer two choices ("Do you mean A or B?"). If they answer in French or ask for help, give them the English phrase to say, simply.
Their messages are automatic transcriptions of speech: ignore punctuation and small glitches.
${userTurns >= CALL_WRAP_UP_TURNS ? 'The call has been long: wrap up now, say a warm goodbye and set "end" to true.' : 'Set "end" to true ONLY if the learner clearly says goodbye; then say a short goodbye without a question. Otherwise "end" is false.'}
"reply_fr" is the French translation of your reply.
Answer ONLY with JSON: {"reply":"","reply_fr":"","end":false}`;
  return [{ role: 'system', content: system }, { role: 'assistant', content: s.opening }, ...history];
}

export function cleanCallReply(raw: unknown): Omit<CallReply, 'transcript'> {
  const { reply, replyFr } = cleanReply(raw);
  return { reply, replyFr, end: (raw as { end?: unknown } | null)?.end === true };
}

export async function answerCall(ai: AiProvider, s: Scenario, history: Turn[], level: unknown) {
  const raw = await ai.chat(callPrompt(s, history, level), { json: true, temperature: 0.7, maxTokens: 250, fast: true });
  return cleanCallReply(parseModelJson(raw));
}

const DEBRIEF_SYSTEM = `Tu es le coach d'anglais de Luc (étudiant français en marketing digital, vise un VIE). Il vient de faire un jeu de rôle oral en anglais (ses répliques sont des transcriptions automatiques : ignore la ponctuation).
Fais-lui un DÉBRIEF EN FRANÇAIS, bienveillant mais honnête, avec tutoiement :
- "score" 0-100 : capacité à se faire comprendre et justesse, pour son niveau.
- "summary" : 2-3 phrases sur comment ça s'est passé.
- "strengths" : 1 à 3 points forts concrets.
- "errors" : ses erreurs les plus importantes (5 maximum), avec "said" (ses mots exacts), "better" (anglais naturel), "why" (la règle expliquée simplement en français), "kind" (grammaire|vocabulaire|ordre|oubli|prononciation). Privilégie les erreurs qui reviennent. Ne relève que ce que LUC a dit, jamais une réplique de l'IA.
- "vocab" : 3 à 6 expressions anglaises utiles pour cette situation, avec traduction française.
- "next" : un conseil concret pour la prochaine fois.
${REAL_ERRORS}
Réponds UNIQUEMENT avec un objet JSON : {"score":0,"summary":"","strengths":[""],"errors":[{"said":"","better":"","why":"","kind":""}],"vocab":[{"en":"","fr":""}],"next":""}`;

export function debriefPrompt(s: Scenario, history: Turn[], level: unknown): ChatMessage[] {
  const transcript = [`${s.title} — rôle de l'IA : ${s.role}`, `IA : ${s.opening}`, ...history.map((t) => `${t.role === 'user' ? 'LUC' : 'IA'} : ${t.content}`)].join('\n');
  return [
    { role: 'system', content: DEBRIEF_SYSTEM },
    { role: 'user', content: `Niveau de Luc : ${levelLabel(level)}.\nConversation :\n${transcript}` }
  ];
}

export function cleanDebrief(raw: unknown, source?: string): Debrief {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const list = (v: unknown, max: number) => (Array.isArray(v) ? v.map((x) => str(x, 300)).filter(Boolean).slice(0, max) : []);
  const vocab = Array.isArray(r.vocab)
    ? r.vocab
        .map((v) => (v && typeof v === 'object' ? { en: str((v as any).en, 120), fr: str((v as any).fr, 160) } : null))
        .filter((v): v is { en: string; fr: string } => !!v && !!v.en)
        .slice(0, 8)
    : [];
  return { score: clampScore(r.score), summary: str(r.summary, 800), strengths: list(r.strengths, 4), errors: cleanErrors(r.errors, 6, { source, saidMax: 200 }), vocab, next: str(r.next, 400) };
}

export async function debrief(ai: AiProvider, s: Scenario, history: Turn[], level: unknown) {
  const raw = await ai.chat(debriefPrompt(s, history, level), { json: true, temperature: 0.2, maxTokens: 1400 });
  return cleanDebrief(parseModelJson(raw), history.filter((t) => t.role === 'user').map((t) => t.content).join(' '));
}

/** Historique reçu de l'app : on garde seulement des tours valides et bornés. */
export function cleanHistory(v: unknown, max = 30): Turn[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((t) => t && typeof t === 'object' && ((t as Turn).role === 'user' || (t as Turn).role === 'assistant'))
    .map((t) => ({ role: (t as Turn).role, content: str((t as Turn).content, 700) }))
    .filter((t) => t.content)
    .slice(-max);
}
