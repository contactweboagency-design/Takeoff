import { countQuestions, isListening, type Part, type ToeicBlock } from './build.js';
import { MOCK1 } from './mock1.js';
import { MOCK2 } from './mock2.js';
import { TRAINING } from './training.js';

export * from './build.js';
export { TRAINING };

export interface MockExam {
  id: string;
  title: string;
  subtitle: string;
  blocks: ToeicBlock[];
}

export const MOCKS: MockExam[] = [
  { id: 'mock1', title: 'Examen blanc 1', subtitle: 'Pour découvrir le format', blocks: MOCK1 },
  { id: 'mock2', title: 'Examen blanc 2', subtitle: 'Un peu plus difficile', blocks: MOCK2 }
];

/** Durées de la version courte (1 h) du TOEIC Listening & Reading, en secondes. */
export const LISTENING_SECONDS = 25 * 60;
export const READING_SECONDS = 37 * 60;

export interface PartInfo {
  title: string;
  /** Ce qu'on fait dans cette partie. */
  what: string;
  /** La stratégie, en français. */
  tips: string[];
}

export const PART_INFO: Record<Part, PartInfo> = {
  1: { title: 'Photos', what: 'Tu vois une image et tu entends quatre phrases. Une seule la décrit.', tips: ['Regarde qui fait quoi avant d’écouter.', 'Personne sur l’image ? Écarte toutes les phrases qui parlent de quelqu’un.', 'Méfie-toi des mots justes avec une action fausse.'] },
  2: { title: 'Questions et réponses', what: 'Tu entends une question et trois réponses, sans texte.', tips: ['Le premier mot décide presque tout : who, when, where, why…', 'Une réponse qui répète un mot de la question est souvent un piège.', 'La bonne réponse est parfois indirecte : « Check with Naomi ».'] },
  3: { title: 'Conversations', what: 'Une conversation, trois questions.', tips: ['Lis les questions avant d’écouter.', 'Les réponses arrivent en général dans l’ordre des questions.', '« Next » : écoute surtout la dernière réplique.'] },
  4: { title: 'Annonces et messages', what: 'Une seule personne parle, trois questions.', tips: ['Repère d’abord le lieu : aéroport, répondeur, magasin…', 'La consigne donnée au public est souvent à la fin.'] },
  5: { title: 'Phrases à compléter', what: 'De la grammaire et du vocabulaire, une phrase à la fois.', tips: ['Regarde d’abord les choix : même famille de mots ? Cherche nom, verbe, adjectif ou adverbe.', 'Vise 20 à 30 secondes par phrase pour garder du temps pour la partie 7.'] },
  6: { title: 'Textes à trous', what: 'Un court texte avec quatre trous, dont une phrase entière.', tips: ['Lis la phrase d’avant et celle d’après.', 'Pour la phrase entière, cherche le lien logique (this, both, then…).'] },
  7: { title: 'Compréhension de textes', what: 'E-mails, annonces, articles, parfois deux documents à croiser.', tips: ['Lis les questions avant le texte.', 'La bonne réponse reformule le texte avec d’autres mots.', 'Attention au mot NOT.'] }
};

export interface ToeicScore {
  listening: number;
  reading: number;
  total: number;
}

/** Note d'une section sur 495, par paliers de 5. Estimation : le barème exact d'ETS n'est pas public. */
export function sectionScore(correct: number, total: number): number {
  if (!total) return 5;
  return Math.max(5, Math.min(495, Math.round((5 + (correct / total) * 490) / 5) * 5));
}

export function scoreExam(bs: ToeicBlock[], answers: Record<string, number>): ToeicScore & { byPart: Record<Part, { ok: number; total: number }> } {
  const byPart = Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((p) => [p, { ok: 0, total: 0 }])) as Record<Part, { ok: number; total: number }>;
  for (const b of bs)
    for (const x of b.questions) {
      byPart[b.part].total++;
      if (answers[x.id] === x.answer) byPart[b.part].ok++;
    }
  const sum = (ps: Part[]) => ps.reduce((acc, p) => ({ ok: acc.ok + byPart[p].ok, total: acc.total + byPart[p].total }), { ok: 0, total: 0 });
  const l = sum([1, 2, 3, 4]);
  const r = sum([5, 6, 7]);
  const listening = sectionScore(l.ok, l.total);
  const reading = sectionScore(r.ok, r.total);
  return { listening, reading, total: listening + reading, byPart };
}

/** Niveau européen selon les seuils publiés par ETS (il faut atteindre les deux). */
const CEFR: [string, number, number][] = [['C1', 490, 455], ['B2', 400, 385], ['B1', 275, 275], ['A2', 110, 115], ['A1', 60, 60]];
export const toeicLevel = (s: ToeicScore): string => CEFR.find(([, l, r]) => s.listening >= l && s.reading >= r)?.[0] ?? 'Avant A1';

export const listeningBlocks = (bs: ToeicBlock[]) => bs.filter((b) => isListening(b.part));
export const readingBlocks = (bs: ToeicBlock[]) => bs.filter((b) => !isListening(b.part));
export { countQuestions };
