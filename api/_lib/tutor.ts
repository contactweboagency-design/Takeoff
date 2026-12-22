import { EXERCISE_BY_ID, UNIT_BY_ID } from '../../src/content/index.js';
import type { Exercise, Unit } from '../../src/content/types.js';
import type { WritingTask } from '../../src/content/writing.js';
import { PITCH_QUESTIONS } from '../../src/content/writing.js';
import type { CoachError, ErrorKind, PitchResult, WritingFeedback } from '../../src/engine/coach.js';
import type { AiProvider, ChatMessage } from './ai.js';
import { AiError, parseModelJson } from './ai.js';
import { levelLabel } from './coach.js';

const KINDS: ErrorKind[] = ['grammaire', 'vocabulaire', 'ordre', 'oubli', 'prononciation'];
const str = (v: unknown, max = 600) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const clampScore = (v: unknown) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 0;
};
const list = (v: unknown, max: number, len = 300) => (Array.isArray(v) ? v.map((x) => str(x, len)).filter(Boolean).slice(0, max) : []);

export function cleanError(e: unknown): CoachError | null {
  if (!e || typeof e !== 'object') return null;
  const r = e as Record<string, unknown>;
  const better = str(r.better, 300);
  const why = str(r.why, 500);
  if (!better || !why) return null;
  const kind = KINDS.includes(r.kind as ErrorKind) ? (r.kind as ErrorKind) : undefined;
  return { said: str(r.said, 300), better, why, ...(kind ? { kind } : {}) };
}

// ---------- Écriture ----------

export const MAX_TEXT = 2500;

const WRITING_SYSTEM = `Tu es le coach d'anglais de Luc, étudiant français en master de marketing digital qui prépare un VIE (volontariat international) dans un pays anglophone. Il t'envoie un texte écrit EN ANGLAIS (e-mail professionnel ou contenu LinkedIn) pour un exercice précis.
Corrige-le comme un bon professeur, bienveillant mais exigeant, en tutoyant Luc et en écrivant les explications EN FRANÇAIS simple :
- "score" 0-100 : justesse de la langue ET respect de la consigne, pour son niveau.
- "summary" : 2-3 phrases sur le texte (ce qui marche, ce qui manque).
- "errors" : ses vraies erreurs (8 maximum, de la plus importante à la moins importante) avec "said" (extrait exact de son texte), "better" (la correction en anglais naturel), "why" (la règle expliquée simplement en français), "kind" (grammaire|vocabulaire|ordre|oubli). Ne relève pas les choix de style acceptables. Pas d'erreur inventée.
- "tone" : une remarque en français sur le ton (formel / trop familier / trop français) et la structure attendue pour ce type de texte.
- "improved" : SON texte réécrit en anglais naturel et professionnel, en gardant ses idées et sa structure (ne rajoute pas d'informations inventées, garde les retours à la ligne).
- "tips" : 1 à 3 conseils concrets en français pour la prochaine fois.
- "encouragement" : une phrase courte et sincère en français.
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

export function cleanWritingFeedback(raw: unknown): WritingFeedback {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  return {
    score: clampScore(r.score),
    summary: str(r.summary, 800),
    errors: Array.isArray(r.errors) ? r.errors.map(cleanError).filter((x): x is CoachError => !!x).slice(0, 8) : [],
    tone: str(r.tone, 600),
    improved: str(r.improved, 4000),
    tips: list(r.tips, 3, 400),
    encouragement: str(r.encouragement, 200)
  };
}

export async function correctWriting(ai: AiProvider, task: WritingTask, text: string, level: unknown) {
  const raw = await ai.chat(writingPrompt(task, text, level), { json: true, temperature: 0.2, maxTokens: 2200 });
  return cleanWritingFeedback(parseModelJson(raw));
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

export const PRACTICE_SYSTEM = `Tu es professeur d'anglais pour Luc, un étudiant français (marketing digital, prépare un VIE). Tu crées des EXERCICES DE GRAMMAIRE NOUVEAUX qui ciblent ses points faibles. Contextes à privilégier : vie de bureau, marketing, réseaux sociaux, voyage, entretien d'embauche.
Règles :
- Exactement ${PRACTICE_COUNT} exercices, variés, de difficulté adaptée à son niveau, qui travaillent les règles données. Ne recopie pas les phrases de ses erreurs : crée des phrases nouvelles sur les mêmes règles.
- Mélange les types :
  * "mcq" : {"type":"mcq","prompt":"phrase avec ___ ou question","options":["…","…","…"],"answer":index de la bonne option (0, 1 ou 2),"explain":"…"} — 3 options, une seule correcte, toutes différentes.
  * "fill" : {"type":"fill","sentence":"phrase avec exactement un ___","answers":["réponse", "variante acceptée"],"hint":"indice court (verbe à conjuguer…)","explain":"…"} — la réponse fait 1 à 3 mots.
  * "translate" : {"type":"translate","fr":"phrase française courte","answers":["traduction anglaise en minuscules", "autres traductions correctes en minuscules"],"explain":"…"} — donne 2 à 5 traductions correctes possibles (contractions incluses).
- "explain" : en français, tutoiement, 1-2 phrases : la règle et POURQUOI c'est cette réponse. Mets les mots clés en **gras**.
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
    if (out.length >= PRACTICE_COUNT) break;
  }
  return out;
}

export async function generatePractice(ai: AiProvider, focus: PracticeFocus, level: unknown): Promise<Exercise[]> {
  if (!focus.units.length) throw new AiError(400, 'Choisis au moins une règle à travailler.');
  const raw = await ai.chat(practicePrompt(focus, level), { json: true, temperature: 0.7, maxTokens: 2600 });
  const exercises = cleanExercises(parseModelJson(raw), focus.units[0].id);
  if (exercises.length < 4) throw new AiError(502, "L'IA a raté ses exercices cette fois-ci. Réessaie.");
  return exercises;
}
