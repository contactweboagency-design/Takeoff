import { CEFR, OPEN_PROMPT_BY_ID, SKILL_LABEL, SKILLS, type Cefr, type OpenPrompt } from '../../src/content/level-test.js';
import type { Exercise } from '../../src/content/types.js';
import type { CoachError, ErrorKind, SkillAssessment, TeacherAnswer, Turn } from '../../src/engine/coach.js';
import type { AiProvider, ChatMessage } from './ai.js';
import { AiError, parseModelJson } from './ai.js';
import { cleanHistory, levelLabel } from './coach.js';
import { cleanExercises, PRACTICE_SYSTEM } from './tutor.js';

const KINDS: ErrorKind[] = ['grammaire', 'vocabulaire', 'ordre', 'oubli', 'prononciation'];
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {});

function cleanErrors(v: unknown, max: number): CoachError[] {
  if (!Array.isArray(v)) return [];
  return v
    .map((e) => {
      const r = obj(e);
      const kind = KINDS.includes(r.kind as ErrorKind) ? (r.kind as ErrorKind) : undefined;
      return { said: str(r.said, 200), better: str(r.better, 200), why: str(r.why, 500), ...(kind ? { kind } : {}) };
    })
    .filter((e) => e.better && e.why)
    .slice(0, max);
}

// ---------- Prof IA : « pourquoi on dit ça ? » ----------

const TEACHER_SYSTEM = `Tu es le professeur d'anglais particulier de Luc, étudiant français en marketing digital qui prépare un VIE dans un pays anglophone. Tu le connais (voir son profil) et tu adaptes tes explications à son niveau.
Règles :
- Réponds EN FRANÇAIS, en le tutoyant, simplement : la réponse directe d'abord, puis le POURQUOI. 120 mots maximum. Pas de jargon sans l'expliquer.
- Compare avec le français quand ça aide à comprendre.
- Mets les mots anglais importants en **gras**. Pas de titres, pas de listes à puces, pas de tableaux.
- "examples" : 0 à 3 exemples anglais courts et naturels avec leur traduction.
- Si sa question contient une phrase qu'il a écrite EN ANGLAIS avec une vraie erreur, donne "correction" {"said","better","why","kind"} ; sinon null. Ne corrige pas une phrase qu'il cite de l'exercice.
- Si la question n'est pas liée à l'anglais, à la vie à l'étranger ou à son VIE, ramène-le gentiment à l'anglais.
- Si tu n'es pas sûr, ou si l'usage varie selon les pays, dis-le. N'invente jamais une règle.
Réponds UNIQUEMENT avec un objet JSON : {"reply":"","examples":[{"en":"","fr":""}],"correction":null}`;

const HINT_RULE = `IMPORTANT : Luc n'a PAS encore répondu à l'exercice. Ne donne jamais la réponse, même s'il la demande : donne un indice ou rappelle la règle pour qu'il la trouve seul.`;

export function profileText(raw: unknown): string {
  const p = obj(raw);
  const skills = obj(p.skills);
  const lines = [`Niveau de grammaire : ${levelLabel(p.level)}.`];
  const known = SKILLS.filter((k) => CEFR.includes(skills[k] as Cefr));
  if (known.length) lines.push(`Niveaux par compétence : ${known.map((k) => `${SKILL_LABEL[k]} ${skills[k] as string}`).join(', ')}.`);
  const country = str(p.country, 40);
  if (country) lines.push(`Pays visé : ${country}.`);
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(p.departure))) lines.push(`Départ prévu : ${String(p.departure)}.`);
  const mistakes = cleanErrors(p.mistakes, 6);
  if (mistakes.length) lines.push(`Ses erreurs fréquentes : ${mistakes.map((m) => `« ${m.said} » au lieu de « ${m.better} »`).join(' ; ')}.`);
  return lines.join('\n');
}

export function askPrompt(b: Record<string, unknown>): ChatMessage[] {
  const question = str(b.question, 600);
  if (question.length < 2) throw new AiError(400, 'Écris ta question.');
  const context = str(b.context, 1800);
  const history: Turn[] = cleanHistory(b.history).slice(-8);
  return [
    {
      role: 'system',
      content: [TEACHER_SYSTEM, b.hint === true ? HINT_RULE : '', `Profil de Luc :\n${profileText(b.profile)}`, context ? `Ce que Luc a sous les yeux :\n"""\n${context}\n"""` : ''].filter(Boolean).join('\n\n')
    },
    ...history,
    { role: 'user', content: question }
  ];
}

export function cleanAnswer(raw: unknown): TeacherAnswer {
  const r = obj(raw);
  const reply = str(r.reply, 1800);
  if (!reply) throw new AiError(502, "Le prof n'a pas réussi à répondre. Réessaie.");
  const examples = Array.isArray(r.examples)
    ? r.examples.map((e) => ({ en: str(obj(e).en, 200), fr: str(obj(e).fr, 200) })).filter((e) => e.en).slice(0, 3)
    : [];
  return { reply, examples, correction: cleanErrors([r.correction], 1)[0] ?? null };
}

export async function askTeacher(ai: AiProvider, b: Record<string, unknown>): Promise<TeacherAnswer> {
  return cleanAnswer(parseModelJson(await ai.chat(askPrompt(b), { json: true, temperature: 0.3, maxTokens: 900 })));
}

// ---------- Test de niveau : écriture et oral ----------

const ASSESS_SYSTEM = `Tu es examinateur d'anglais. Tu évalues la production d'un étudiant français, Luc, sur l'échelle européenne (CECRL).
Repères :
- "A0" : mots isolés, presque rien de compréhensible, ou pas d'anglais.
- "A1" : phrases très simples et apprises, beaucoup d'erreurs de base.
- "A2" : phrases simples reliées par and/but/because, sujets familiers, erreurs de base fréquentes mais on comprend.
- "B1" : texte suivi, raconte et justifie simplement, temps du passé et du futur globalement maîtrisés.
- "B2" : clair et détaillé, arguments, phrases complexes, erreurs rares qui ne gênent pas.
- "C1" : fluide, nuancé, vocabulaire large et précis, presque sans erreur.
Règles :
- Sois juste et honnête, sans surévaluer : juge ce qui est produit, pas l'effort. Une réponse très courte ne peut pas dépasser A2.
- Pour l'ORAL, tu reçois une transcription automatique : ignore la ponctuation et les majuscules, et ne juge pas l'accent (tu ne l'entends pas).
- "solid" : true si le niveau est bien installé, false s'il est tout juste atteint.
- "note" : 2 phrases en français (tutoiement) : ce qui va, et LA chose à travailler pour passer au niveau suivant.
- "errors" : ses 5 erreurs les plus utiles à corriger au maximum : "said" (ses mots exacts), "better" (anglais naturel), "why" (la règle, simplement, en français), "kind" (grammaire|vocabulaire|ordre|oubli). Pas d'erreur inventée.
Réponds UNIQUEMENT avec un objet JSON : {"level":"A0|A1|A2|B1|B2|C1","solid":false,"note":"","errors":[{"said":"","better":"","why":"","kind":""}]}`;

export function cleanOpenAnswers(raw: unknown): { prompt: OpenPrompt; text: string }[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(0, 2)
    .map((a) => ({ prompt: OPEN_PROMPT_BY_ID[String(obj(a).promptId)], text: str(obj(a).text, 2500) }))
    .filter((a) => a.prompt && a.text);
}

export function cleanAssessment(raw: unknown): SkillAssessment {
  const r = obj(raw);
  if (r.level !== 'A0' && !CEFR.includes(r.level as Cefr)) throw new AiError(502, "L'IA n'a pas réussi à évaluer ta réponse. Réessaie.");
  return { level: r.level === 'A0' ? null : (r.level as Cefr), solid: r.solid === true, note: str(r.note, 600), errors: cleanErrors(r.errors, 5) };
}

export async function assess(ai: AiProvider, rawAnswers: unknown): Promise<SkillAssessment> {
  const answers = cleanOpenAnswers(rawAnswers);
  if (!answers.length) throw new AiError(400, 'Réponds à la question avant de demander ton niveau.');
  const kind = answers[0].prompt.skill === 'speaking' ? 'ORAL (transcription automatique)' : 'ÉCRIT';
  const text = answers.map((a) => `Question : ${a.prompt.en}\nRéponse de Luc :\n"""\n${a.text}\n"""`).join('\n\n');
  const raw = await ai.chat(
    [
      { role: 'system', content: ASSESS_SYSTEM },
      { role: 'user', content: `Production : ${kind}\n\n${text}` }
    ],
    { json: true, temperature: 0.1, maxTokens: 1200 }
  );
  return cleanAssessment(parseModelJson(raw));
}

// ---------- Nouveaux exercices à partir du carnet d'erreurs ----------

export async function practiceFromMistakes(ai: AiProvider, rawMistakes: unknown, level: unknown): Promise<Exercise[]> {
  const mistakes = cleanErrors(rawMistakes, 8);
  if (!mistakes.length) throw new AiError(400, "Ton carnet d'erreurs est vide pour le moment.");
  const list = mistakes.map((m) => `- « ${m.said} » → « ${m.better} » (${m.why})`).join('\n');
  const raw = await ai.chat(
    [
      { role: 'system', content: PRACTICE_SYSTEM },
      { role: 'user', content: `Niveau de Luc : ${levelLabel(level)}.\nVoici ses erreurs récentes, à l'oral et à l'écrit. Trouve la règle derrière chacune et fais-la travailler :\n${list}` }
    ],
    { json: true, temperature: 0.7, maxTokens: 2600 }
  );
  const exercises = cleanExercises(parseModelJson(raw), 'carnet');
  if (exercises.length < 4) throw new AiError(502, "L'IA a raté ses exercices cette fois-ci. Réessaie.");
  return exercises;
}
