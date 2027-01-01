import { EXERCISE_BY_ID, UNIT_BY_ID } from '../../src/content/index.js';
import type { Exercise, Unit } from '../../src/content/types.js';
import type { WritingTask } from '../../src/content/writing.js';
import { PITCH_QUESTIONS } from '../../src/content/writing.js';
import type { PitchResult, WritingFeedback } from '../../src/engine/coach.js';
import type { AiProvider, ChatMessage } from './ai.js';
import { AiError, parseModelJson } from './ai.js';
import { levelLabel } from './coach.js';
import { cleanErrors, REAL_ERRORS } from './errors.js';
import { isAccepted } from '../../src/engine/check.js';

const str = (v: unknown, max = 600) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const clampScore = (v: unknown) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 0;
};
const list = (v: unknown, max: number, len = 300) => (Array.isArray(v) ? v.map((x) => str(x, len)).filter(Boolean).slice(0, max) : []);

// ---------- Écriture ----------

export const MAX_TEXT = 2500;

const WRITING_SYSTEM = `Tu es le coach d'anglais de Luc, étudiant français en master de marketing digital qui prépare un VIE (volontariat international) dans un pays anglophone. Il t'envoie un texte écrit EN ANGLAIS (e-mail professionnel ou contenu LinkedIn) pour un exercice précis.
Corrige-le comme un bon professeur, bienveillant mais exigeant, en tutoyant Luc et en écrivant les explications EN FRANÇAIS simple :
- "score" 0-100 : justesse de la langue ET respect de la consigne, pour son niveau.
- "summary" : 2-3 phrases sur le texte (ce qui marche, ce qui manque).
- "errors" : ses vraies erreurs (8 maximum, de la plus importante à la moins importante) avec "said" (extrait exact de son texte), "better" (la correction en anglais naturel), "why" (la règle expliquée simplement en français), "kind" (grammaire|vocabulaire|ordre|oubli). Ne relève pas les choix de style acceptables.
- "tone" : une remarque en français sur le ton (formel / trop familier / trop français) et la structure attendue pour ce type de texte.
- "improved" : SON texte réécrit en anglais naturel et professionnel, en gardant ses idées et sa structure (ne rajoute pas d'informations inventées, garde les retours à la ligne).
- "tips" : 1 à 3 conseils concrets en français pour la prochaine fois.
- "encouragement" : une phrase courte et sincère en français.
${REAL_ERRORS}
Si le texte n'est pas en anglais ou n'a rien à voir avec la consigne, dis-le dans "summary" avec un score bas.
Réponds UNIQUEMENT avec un objet JSON : {"score":0,"summary":"","errors":[{"said":"","better":"","why":"","kind":""}],"tone":"","improved":"","tips":[""],"encouragement":""}`;

export function writingPrompt(task: WritingTask, text: string, level: unknown): ChatMessage[] {
  return [
    { role: 'system', content: WRITING_SYSTEM },
    {
      role: 'user',
      content: `Niveau de Luc : ${levelLabel(level)}.\nType : ${task.kind === 'email' ? 'e-mail professionnel' : 'LinkedIn'}.\nConsigne donnée à Luc (en français) : ${task.brief}\nCe qui est attendu : ${task.criteria}\n\nTexte de Luc :\n"""\n${text}\n"""`
    }
  ];
}

export function cleanWritingFeedback(raw: unknown, source?: string): WritingFeedback {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  return {
    score: clampScore(r.score),
    summary: str(r.summary, 800),
    errors: cleanErrors(r.errors, 8, { source }),
    tone: str(r.tone, 600),
    improved: str(r.improved, 4000),
    tips: list(r.tips, 3, 400),
    encouragement: str(r.encouragement, 200)
  };
}

export async function correctWriting(ai: AiProvider, task: WritingTask, text: string, level: unknown) {
  const raw = await ai.chat(writingPrompt(task, text, level), { json: true, temperature: 0.2, maxTokens: 2200 });
  return cleanWritingFeedback(parseModelJson(raw), text);
}

// ---------- Pitch ----------

const PITCH_SYSTEM = `Tu aides Luc, étudiant français en master de marketing digital, à préparer son PITCH PERSONNEL en anglais pour des entretiens de VIE (volontariat international) dans un pays anglophone.
À partir de ses réponses (souvent en français), écris un pitch à la première personne, à dire à l'oral en 40 à 60 secondes (90 à 130 mots), naturel, positif et concret, adapté à son niveau d'anglais : phrases courtes et mots courants s'il est débutant. N'invente aucun fait : utilise seulement ce qu'il a donné.
Structure : présentation → ce qu'il fait maintenant → une réussite concrète → ses points forts → pourquoi un VIE → ce qu'il cherche.
- "en" : le pitch en anglais.
- "fr" : sa traduction en français.
- "notes" : 4 à 6 tournures clés du pitch, avec "en" (l'extrait anglais) et "why" (pourquoi on le dit comme ça, en français simple, tutoiement).
Réponds UNIQUEMENT avec un objet JSON : {"en":"","fr":"","notes":[{"en":"","why":""}]}`;

export function cleanPitchAnswers(v: unknown): Record<string, string> {
  const r = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>;
  const out: Record<string, string> = {};
  for (const q of PITCH_QUESTIONS) {
    const a = str(r[q.id], 400);
    if (a) out[q.id] = a;
  }
  return out;
}

export function pitchPrompt(answers: Record<string, string>, level: unknown): ChatMessage[] {
  const lines = PITCH_QUESTIONS.filter((q) => answers[q.id]).map((q) => `- ${q.label} ${answers[q.id]}`);
  return [
    { role: 'system', content: PITCH_SYSTEM },
    { role: 'user', content: `Niveau d'anglais de Luc : ${levelLabel(level)}.\nSes réponses :\n${lines.join('\n')}` }
  ];
}

export function cleanPitch(raw: unknown): PitchResult {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const en = str(r.en, 2000);
  if (!en) throw new AiError(502, "L'IA n'a pas réussi à écrire le pitch. Réessaie.");
  const notes = Array.isArray(r.notes)
    ? r.notes
        .map((n) => (n && typeof n === 'object' ? { en: str((n as any).en, 200), why: str((n as any).why, 500) } : null))
        .filter((n): n is { en: string; why: string } => !!n && !!n.en && !!n.why)
        .slice(0, 6)
    : [];
  return { en, fr: str(r.fr, 2400), notes };
}

export async function writePitch(ai: AiProvider, answers: Record<string, string>, level: unknown) {
  const raw = await ai.chat(pitchPrompt(answers, level), { json: true, temperature: 0.5, maxTokens: 1400 });
  return cleanPitch(parseModelJson(raw));
}

// ---------- Exercices sur mesure (points faibles) ----------

export const PRACTICE_COUNT = 8;
/** On en demande un peu plus : la vérification en écarte. */
const DRAFT_COUNT = 10;
const MIN_COUNT = 4;

export const PRACTICE_SYSTEM = `Tu es professeur d'anglais pour Luc, un étudiant français (marketing digital, prépare un VIE). Tu crées des EXERCICES DE GRAMMAIRE NOUVEAUX qui ciblent ses points faibles. Contextes à privilégier : vie de bureau, marketing, réseaux sociaux, voyage, entretien d'embauche.
Règles :
- Exactement ${DRAFT_COUNT} exercices, variés, de difficulté adaptée à son niveau, qui travaillent les règles données. Ne recopie pas les phrases de ses erreurs : crée des phrases nouvelles sur les mêmes règles.
- Mélange les types :
  * "mcq" : {"type":"mcq","prompt":"phrase avec ___ ou question","options":["…","…","…"],"answer":index de la bonne option (0, 1 ou 2),"explain":"…"} — 3 options, une seule correcte, toutes différentes.
  * "fill" : {"type":"fill","sentence":"phrase avec exactement un ___","answers":["réponse", "variante acceptée"],"hint":"indice court (verbe à conjuguer…)","explain":"…"} — la réponse fait 1 à 3 mots.
  * "translate" : {"type":"translate","fr":"phrase française courte","answers":["traduction anglaise en minuscules", "autres traductions correctes en minuscules"],"explain":"…"} — donne 2 à 5 traductions correctes possibles (contractions incluses).
- "explain" : en français, tutoiement, 1-2 phrases : la règle et POURQUOI c'est cette réponse. Mets les mots clés en **gras**. Appuie-toi sur la règle donnée et n'emploie un terme de grammaire que si tu en es sûr.
- Chaque phrase doit contenir l'indice qui impose la réponse (yesterday, since 2021, right now, yet…) : une autre forme ne doit pas être possible. "yet", "already", "since" et "for" (depuis) demandent le present perfect : « She hasn't replied yet », jamais « She doesn't reply yet » ; « We've had this client since 2021 », jamais « We have this client since 2021 ».
- Travaille SEULEMENT les règles données : pas d'autre temps ni d'autre structure que Luc n'a pas encore vus. Des phrases que dirait vraiment un anglophone (« Would you like a coffee? », « launch a campaign »), pas du mot à mot depuis le français.
- Vérifie chaque réponse deux fois : une seule réponse juste par QCM, anglais irréprochable.
Réponds UNIQUEMENT avec un objet JSON : {"exercises":[…]}`;

export interface PracticeFocus {
  units: Unit[];
  mistakes: { exercise: Exercise; unit: Unit }[];
}

/** Le client n'envoie que des identifiants : le serveur retrouve les règles lui-même. */
export function cleanFocus(unitIds: unknown, exerciseIds: unknown): PracticeFocus {
  const ids = Array.isArray(unitIds) ? unitIds.filter((x): x is string => typeof x === 'string').slice(0, 3) : [];
  const exIds = Array.isArray(exerciseIds) ? exerciseIds.filter((x): x is string => typeof x === 'string').slice(0, 8) : [];
  const mistakes = exIds.map((id) => EXERCISE_BY_ID[id]).filter(Boolean);
  const units = [...new Set([...ids.map((id) => UNIT_BY_ID[id]), ...mistakes.map((m) => m.unit)].filter(Boolean))].slice(0, 3);
  return { units, mistakes: mistakes.filter((m) => units.includes(m.unit)) };
}

function describeExercise(e: Exercise): string {
  switch (e.type) {
    case 'mcq':
      return `${e.prompt} → ${e.options[e.answer]}`;
    case 'fill':
      return `${e.sentence} → ${e.answers[0]}`;
    case 'translate':
      return `« ${e.fr} » → ${e.answers[0]}`;
    case 'order':
      return `« ${e.fr} » → ${e.answer}`;
    case 'hear':
      return `À l'écoute : ${e.en} → ${e.options[e.answer]}`;
    case 'dictate':
    case 'say':
      return `À l'oral : ${e.en}`;
  }
}

export function practicePrompt(focus: PracticeFocus, level: unknown): ChatMessage[] {
  const rules = focus.units.map((u) => `## ${u.title} (${u.level})\n${u.rule.replace(/\*\*/g, '')}`).join('\n\n');
  const mistakes = focus.mistakes.length
    ? `\n\nExercices qu'il a ratés récemment (question → bonne réponse) :\n${focus.mistakes.map((m) => `- ${describeExercise(m.exercise)}`).join('\n')}`
    : '';
  return [
    { role: 'system', content: PRACTICE_SYSTEM },
    { role: 'user', content: `Niveau de Luc : ${levelLabel(level)}.\nRègles à travailler :\n${rules}${mistakes}` }
  ];
}

const lowerAnswers = (v: unknown) =>
  Array.isArray(v) ? [...new Set(v.map((a) => str(a, 200).toLowerCase().replace(/[.!?]+$/, '').trim()).filter(Boolean))].slice(0, 6) : [];

/** Garde seulement des exercices bien formés (l'IA se trompe parfois de format). */
export function cleanExercises(raw: unknown, unitId: string): Exercise[] {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const items = Array.isArray(r.exercises) ? r.exercises : [];
  const out: Exercise[] = [];
  for (const it of items) {
    if (!it || typeof it !== 'object') continue;
    const e = it as Record<string, unknown>;
    const explain = str(e.explain, 600);
    if (explain.length < 10) continue;
    const id = `ai:${unitId}#${out.length + 1}`;
    if (e.type === 'mcq') {
      const options = Array.isArray(e.options) ? e.options.map((o) => str(o, 160)).filter(Boolean) : [];
      const answer = Number(e.answer);
      const prompt = str(e.prompt, 300);
      if (!prompt || options.length < 2 || options.length > 4 || new Set(options).size !== options.length) continue;
      if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) continue;
      out.push({ id, type: 'mcq', prompt, options, answer, explain });
    } else if (e.type === 'fill') {
      const sentence = str(e.sentence, 300);
      const answers = Array.isArray(e.answers) ? e.answers.map((a) => str(a, 80)).filter(Boolean).slice(0, 5) : [];
      if (sentence.split('___').length !== 2 || !answers.length) continue;
      const hint = str(e.hint, 80);
      out.push({ id, type: 'fill', sentence: hint && !sentence.includes('(') ? `${sentence} (${hint})` : sentence, answers, explain });
    } else if (e.type === 'translate') {
      const fr = str(e.fr, 300);
      const answers = lowerAnswers(e.answers);
      if (!fr || !answers.length) continue;
      out.push({ id, type: 'translate', fr, answers, explain });
    }
    if (out.length >= DRAFT_COUNT) break;
  }
  return out;
}

export async function generatePractice(ai: AiProvider, focus: PracticeFocus, level: unknown): Promise<Exercise[]> {
  if (!focus.units.length) throw new AiError(400, 'Choisis au moins une règle à travailler.');
  const raw = await ai.chat(practicePrompt(focus, level), { json: true, temperature: 0.5, maxTokens: 3000 });
  return verifiedExercises(ai, parseModelJson(raw), focus.units[0].id);
}

// ---------- Vérification : une deuxième lecture refait les exercices sans voir les réponses ----------

const CHECK_SYSTEM = `You are a meticulous native English teacher checking exercises written by someone else for a French beginner. The author often makes mistakes, and you are not told their answers. Be severe: when in doubt, reject. Work out each exercise yourself, paying attention to time words (yet, since, yesterday, now), subject agreement and natural usage.
For each exercise return:
- "sentence": the complete English sentence with the best answer in it (for "translate": your own best translation).
- "ok": true only if a careful native speaker would really say that exact sentence, and the exercise has a clear answer. false for literal translations from French ("We have this client since 2021", "Do you like a coffee?" for an offer, "I do a campaign"), odd word choices, wrong tense for the time word, or absurd sentences.
- "solutions": ONE flat list of strings, whose content depends on the exercise type:
  - for "mcq": the exact text of EVERY option that makes a correct sentence (there may be several, or none).
  - for "fill": every correct way to fill the blank, using the hint in brackets if there is one (max 6, contracted and full forms).
  - for "translate": copy exactly, from "proposals", only the English translations that are fully correct and natural for the French sentence, then add up to 3 variants with the SAME tense and structure (British or American word, contracted or full form).
Answer ONLY with JSON: {"results":[{"n":1,"sentence":"","ok":true,"solutions":[""]}]}`;

/** Les pièges du français que l'IA laisse parfois passer, dans la phrase complète. */
const TRAPS = [
  /\b(?:have|has)(?: not)? (?:a|an|the|this|that|my|your|his|her|our|their|\d+|two|three)\b.*\b(?:since|yet)\b/i,
  /\b(?:am|is|are|do|does|don't|doesn't|live|lives|work|works)\b(?!.*\b(?:have|has|haven't|hasn't|been)\b).*\bsince (?:\d{4}|january|last|yesterday|monday)\b/i,
  /\b(?:do|does|don't|doesn't|did|didn't)\b(?!.*\b(?:have|has)\b).*\byet\b/i,
  /^do you like (?:a|an|some) /i,
  /\bi (?:have|am having) \d+ years\b/i
];

export function checkPrompt(exercises: Exercise[]): ChatMessage[] {
  const items = exercises.map((e, i) =>
    e.type === 'mcq' ? { n: i + 1, type: e.type, prompt: e.prompt, options: e.options }
    : e.type === 'fill' ? { n: i + 1, type: e.type, sentence: e.sentence }
    : e.type === 'translate' ? { n: i + 1, type: e.type, fr: e.fr, proposals: e.answers }
    : { n: i + 1, type: e.type }
  );
  return [{ role: 'system', content: CHECK_SYSTEM }, { role: 'user', content: JSON.stringify(items) }];
}

/** Garde les exercices dont la réponse est confirmée ; retire les variantes qui ne le sont pas. */
export function confirmedExercises(exercises: Exercise[], raw: unknown): Exercise[] {
  const results = (raw as { results?: unknown } | null)?.results;
  const found = new Map<number, string[]>();
  // L'IA range parfois ses réponses par type : {"mcq":["…"],"fill":[]}.
  const flat = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.values(v).flat() : v);
  const wrong = (text: string) => TRAPS.some((t) => t.test(text.replace(/’/g, "'")));
  for (const r of Array.isArray(results) ? results : []) {
    if (r && typeof r === 'object' && (r as any).ok !== false) found.set(Number((r as any).n), list(flat((r as any).solutions), 8, 200));
  }
  return exercises.flatMap((e, i): Exercise[] => {
    const ok = found.get(i + 1);
    if (!ok?.length) return [];
    if (e.type === 'mcq') return ok.length === 1 && isAccepted(ok[0], [e.options[e.answer]]) && !wrong(e.prompt.replace('___', e.options[e.answer])) ? [e] : [];
    if (e.type === 'fill' || e.type === 'translate') {
      // La première réponse est celle qu'on affiche et qu'on explique : elle doit être confirmée.
      const whole = (a: string) => (e.type === 'fill' ? e.sentence.replace('___', a) : a);
      if (!isAccepted(e.answers[0], ok) || wrong(whole(e.answers[0]))) return [];
      const others = [...e.answers.filter((a) => isAccepted(a, ok)), ...ok.map((a) => (e.type === 'translate' ? a.toLowerCase().replace(/[.!?]+$/, '') : a))];
      const answers: string[] = [];
      for (const a of others) if (!isAccepted(a, answers) && !wrong(whole(a))) answers.push(a);
      return [{ ...e, answers: answers.slice(0, 10) }];
    }
    return [];
  });
}

/** Exercices bien formés ET vérifiés. Sans vérification possible, on préfère une erreur claire. */
export async function verifiedExercises(ai: AiProvider, raw: unknown, unitId: string): Promise<Exercise[]> {
  const drafts = cleanExercises(raw, unitId);
  const failed = new AiError(502, "L'IA a raté ses exercices cette fois-ci. Réessaie.");
  if (drafts.length < MIN_COUNT) throw failed;
  const check = await ai.chat(checkPrompt(drafts), { json: true, temperature: 0, maxTokens: 1800, careful: true });
  const good = confirmedExercises(drafts, parseModelJson(check)).slice(0, PRACTICE_COUNT);
  if (good.length < MIN_COUNT) throw failed;
  return good.map((e, i) => ({ ...e, id: `ai:${unitId}#${i + 1}` }));
}
