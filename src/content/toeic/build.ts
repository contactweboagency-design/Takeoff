import type { SceneId } from './scenes.js';

/**
 * Préparation au TOEIC Listening & Reading. Toutes les questions sont originales,
 * écrites pour Takeoff dans le format des 7 parties (aucune annale).
 */
export type Part = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export const PARTS: Part[] = [1, 2, 3, 4, 5, 6, 7];
export const isListening = (p: Part) => p <= 4;

export interface ToeicLine {
  who: 'A' | 'B';
  /** Affiché dans la transcription : Woman, Man, Announcement… */
  name: string;
  en: string;
}

export interface ToeicDoc {
  /** Type de document, en français : e-mail, annonce, avis… */
  kind: string;
  title?: string;
  /** Paragraphes. Dans la partie 6, les trous sont notés [1], [2]… */
  body: string[];
}

export interface ToeicQuestion {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  /** Explication en français. */
  explain: string;
  /** Unité de grammaire à revoir. */
  unitId?: string;
}

/** Un bloc = un support (image, audio ou texte) et ses questions. */
export interface ToeicBlock {
  id: string;
  part: Part;
  scene?: SceneId;
  lines?: ToeicLine[];
  docs?: ToeicDoc[];
  questions: ToeicQuestion[];
}

/** Ce que la voix lit : l'audio du bloc, puis les choix quand ils ne sont pas écrits (parties 1 et 2). */
export function toeicSpoken(b: ToeicBlock): ToeicLine[] {
  const choices: ToeicLine[] = b.part <= 2 ? b.questions[0].options.map((o, i) => ({ who: 'B', name: 'ABCD'[i], en: `${'ABCD'[i]}. ${o}` })) : [];
  return [...(b.lines ?? []), ...choices];
}

type Q = Omit<ToeicQuestion, 'id'>;
type BlockDraft = Omit<ToeicBlock, 'id' | 'questions'> & { questions: Q[] };

/** Question : la bonne réponse d'abord, puis les mauvaises. L'ordre affiché est mélangé une fois pour toutes. */
export const q = (prompt: string, right: string, wrong: string[], explain: string, unitId?: string): Q => ({
  prompt, options: [right, ...wrong], answer: 0, explain, ...(unitId ? { unitId } : {})
});

export const photo = (scene: SceneId, right: string, wrong: string[], explain: string): BlockDraft => ({
  part: 1, scene, questions: [q('Quelle phrase décrit l’image ?', right, wrong, explain)]
});
export const reply = (en: string, right: string, wrong: [string, string], explain: string): BlockDraft => ({
  part: 2, lines: [{ who: 'A', name: 'Question', en }], questions: [q('Quelle est la meilleure réponse ?', right, wrong, explain)]
});
/** Conversation : « W: … » et « M: … », une réplique par ligne. */
export const talk = (script: string, questions: Q[]): BlockDraft => ({
  part: 3,
  lines: script.trim().split('\n').map((l) => {
    const [, w, en] = l.trim().match(/^([WM]): (.+)$/)!;
    return { who: w === 'W' ? 'A' : 'B', name: w === 'W' ? 'Woman' : 'Man', en } as ToeicLine;
  }),
  questions
});
/** Annonce ou message : un seul locuteur, une phrase par ligne. */
export const speech = (name: string, script: string, questions: Q[], who: 'A' | 'B' = 'A'): BlockDraft => ({
  part: 4, lines: script.trim().split('\n').map((en) => ({ who, name, en: en.trim() })), questions
});
export const gap = (prompt: string, right: string, wrong: string[], explain: string, unitId?: string): BlockDraft => ({
  part: 5, questions: [q(prompt, right, wrong, explain, unitId)]
});
export const cloze = (doc: ToeicDoc, questions: Q[]): BlockDraft => ({ part: 6, docs: [doc], questions });
export const read = (docs: ToeicDoc[], questions: Q[]): BlockDraft => ({ part: 7, docs, questions });

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  h ^= h >>> 15;
  return Math.imul(h, 2246822519) >>> 0;
}

/** Met la bonne réponse à la place `at`. */
function place(x: Q, id: string, at: number): ToeicQuestion {
  const [right, ...wrong] = x.options;
  return { ...x, id, options: [...wrong.slice(0, at), right, ...wrong.slice(at)], answer: at };
}

/**
 * Numérote un ensemble et répartit les bonnes réponses : imprévisibles, toujours identiques
 * d'une visite à l'autre, et aussi souvent en A qu'en B, C ou D (répondre toujours B ne paie pas).
 */
export function blocks(setId: string, drafts: BlockDraft[]): ToeicBlock[] {
  const bags: Record<string, number[]> = {};
  return drafts.map((b, i) => {
    const id = `${setId}:${i + 1}`;
    const questions = b.questions.map((x, j) => {
      const qid = `${id}.${j + 1}`;
      const key = `${b.part}/${x.options.length}`;
      if (!bags[key]?.length) bags[key] = x.options.map((_, k) => k);
      const [at] = bags[key].splice(hash(qid) % bags[key].length, 1);
      return place(x, qid, at);
    });
    return { ...b, id, questions };
  });
}

export const countQuestions = (bs: ToeicBlock[]) => bs.reduce((n, b) => n + b.questions.length, 0);
