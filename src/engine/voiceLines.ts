import type { Accent } from './accents.js';

// Voix enregistrées : les phrases fixes de l'app sont lues par une voix naturelle, fabriquée
// à l'avance (scripts/voice) et servie en MP3. Ce fichier est partagé par l'app et par le
// script : il décide quelle voix lit quoi, et sous quel nom le fichier est rangé.

/** Les voix : américaines (h, m) et britanniques (e, g). La lettre commence le nom du fichier. */
export type VoiceId = 'h' | 'm' | 'e' | 'g';
/** Voix utilisée quand aucun accent n'est choisi : la plus naturelle des quatre. */
export const MAIN_VOICE: VoiceId = 'h';

/** Prénoms et rôles masculins des dialogues ; sinon, A est une femme et B un homme. */
const MEN = new Set(['Omar', 'Finn', 'Graham', 'Luc', 'Mark', 'George', 'Man']);
const WOMEN = new Set(['Kate', 'Priya', 'Emma', 'Sarah', 'Rachel', 'Ashley', 'Niamh', 'Matilda', 'Woman']);

export interface SpokenLine {
  who: 'A' | 'B';
  en: string;
  name?: string;
}

export const isMan = (l: SpokenLine) => (l.name && MEN.has(l.name) ? true : l.name && WOMEN.has(l.name) ? false : l.who === 'B');

/** Voix d'une phrase seule. Pas d'enregistrement en irlandais ni en australien : voix de l'appareil. */
export const voiceFor = (accent?: Accent): VoiceId | null => (!accent ? MAIN_VOICE : accent === 'gb' ? 'e' : accent === 'us' ? 'h' : null);

/** Voix d'une réplique de dialogue. */
export function voiceForLine(l: SpokenLine, accent?: Accent): VoiceId | null {
  if (accent === 'ie' || accent === 'au') return null;
  if (accent === 'gb') return isMan(l) ? 'g' : 'e';
  return isMan(l) ? 'm' : 'h';
}

/**
 * Texte tel qu'il est lu : sans gras, sans emoji, sans les indices entre parenthèses
 * (« He watches (watch) Netflix ») ni les symboles qu'une voix lirait mal.
 */
export const cleanText = (t: string) =>
  t
    .replace(/\*\*/g, '')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|♻/gu, '')
    .replace(/\s+[/|→]\s+/g, ', ')
    .replace(/[→#]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:?!])/g, '$1')
    .replace(/^[\s,]+/, '')
    .trim();

/** Réponse en français (question de compréhension, sens d'un mot) : rien à faire lire en anglais. */
export function looksFrench(text: string): boolean {
  const t = cleanText(text).replace(/(?<!\p{L})(café|résumé|fiancée?|cliché|décor)s?(?!\p{L})/giu, '');
  return (
    /[éèêàâîôûùçœ]/i.test(t) ||
    /(^|[\s'’])(des|est|un|une|la|le|les|pour|avec|dans|vous|nous|je|tu|il|elle|mon|sa|du|de|aux?|qui|que|quoi|sont|pas|mais|donc|ensuite|merci|chercher|revenir|comprendre|exiger|aborder|faire|actuellement|britannique|australie|salut|deux|trois|mois|vendredi|professionnel)(?=[\s,.!?'’]|$)/i.test(t) ||
    /(^|\s)(d|l|qu|c|s|j)['’](?=\p{L})/iu.test(t) ||
    /^(en|on|ton|son) (?!the\b|a\b|my\b|time\b)/i.test(t)
  );
}

function fnv(s: string, seed: number): number {
  let h = seed;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  h ^= h >>> 15;
  return Math.imul(h, 2246822519) >>> 0;
}

/** Nom du fichier : la voix, puis une empreinte du texte. Changer le texte change le nom. */
export function clipId(voice: VoiceId, text: string): string {
  const t = cleanText(text);
  return voice + fnv(t, 2166136261).toString(36).padStart(7, '0') + (fnv(t, 84696351) % 46656).toString(36).padStart(3, '0');
}
