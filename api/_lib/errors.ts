import type { CoachError, ErrorKind } from '../../src/engine/coach.js';
import { normalizeSpeech } from '../../src/engine/coach.js';

// Tri des « erreurs » renvoyées par l'IA. Elle en invente parfois : on ne garde que celles qui
// tiennent debout avant de les montrer à Luc et de les ranger dans son carnet.

const KINDS: ErrorKind[] = ['grammaire', 'vocabulaire', 'ordre', 'oubli', 'prononciation'];
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/** Mots que l'on peut échanger sans faute : les remplacer n'est qu'une préférence. */
const SAME: [RegExp, string][] = [
  [/\b(hello|hey|hiya)\b/g, 'hi'],
  [/\bgoodbye\b/g, 'bye'],
  [/\bthanks\b/g, 'thank you'],
  [/\b(okay|ok)\b/g, 'ok'],
  [/\btelevision\b/g, 'tv'],
  [/\b(colou?r)/g, 'color'],
  [/\b(favou?rite)/g, 'favorite'],
  [/\bcentre\b/g, 'center'],
  [/\btravell/g, 'travel'],
  [/\borganis/g, 'organiz']
];
const canon = (s: string) => SAME.reduce((t, [re, to]) => t.replace(re, to), normalizeSpeech(s));

/** Consigne commune à toutes les corrections (en français, placée dans la consigne du modèle). */
export const REAL_ERRORS = `AVANT DE RÉPONDRE, relis chaque erreur de ta liste et SUPPRIME-LA si l'une de ces phrases est vraie :
- ce qu'il a dit est déjà correct en anglais, et ta version est seulement plus élégante, plus formelle ou un synonyme ("Hello" et "Hi", "I like" et "I enjoy") ;
- tu corriges un FAIT et pas la langue (sa ville, son prénom, son âge, son travail) ;
- "said" n'est pas dans ce qu'il a dit, ou "said" et "better" veulent dire la même chose sans faute ;
- la même faute est déjà dans la liste (une seule entrée par faute).
Une liste vide est une bonne réponse quand il n'y a pas de faute.`;

export interface CleanOptions {
  /** Ce que Luc a vraiment dit ou écrit : une « erreur » qu'on n'y retrouve pas est inventée. */
  source?: string;
  saidMax?: number;
}

export function cleanErrors(v: unknown, max: number, { source, saidMax = 300 }: CleanOptions = {}): CoachError[] {
  if (!Array.isArray(v)) return [];
  const words = source === undefined ? null : new Set(normalizeSpeech(source).split(' '));
  const seen = new Set<string>();
  const out: CoachError[] = [];
  for (const e of v) {
    if (!e || typeof e !== 'object') continue;
    const r = e as Record<string, unknown>;
    const [said, better, why] = [str(r.said, saidMax), str(r.better, saidMax), str(r.why, 500)];
    if (!better || !why) continue;
    const key = canon(said);
    // Rien à corriger : même phrase, à la ponctuation, aux contractions ou à un synonyme près.
    if (key && key === canon(better)) continue;
    if (key && seen.has(key)) continue;
    if (words && key) {
      const mine = normalizeSpeech(said).split(' ');
      if (mine.filter((w) => words.has(w)).length * 2 < mine.length) continue;
    }
    if (key) seen.add(key);
    const kind = KINDS.includes(r.kind as ErrorKind) ? (r.kind as ErrorKind) : undefined;
    out.push({ said, better, why, ...(kind ? { kind } : {}) });
    if (out.length >= max) break;
  }
  return out;
}
