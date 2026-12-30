import { ALL_UNITS } from '../content';

let words: Set<string> | null = null;

/**
 * Vrai si ce mot apparaît dans les leçons ou les exercices, y compris dans les mauvaises réponses
 * des QCM (« goed ») : ce n'est donc pas une simple faute de frappe.
 */
export function isKnownWord(w: string): boolean {
  words ??= new Set([...(JSON.stringify(ALL_UNITS).toLowerCase().match(/[a-z]+/g) ?? []), ...EXTRA]);
  return words.has(w);
}

/** Paires d'une lettre qui changent le sens ou le temps, même si l'app ne les enseigne pas encore. */
const EXTRA: string[] = 'drank drunk began begun swam swum sang sung rang rung shrank shrunk become became chose choose loose lose quite quiet woman women affect effect advise advice desert dessert price prize'.split(' ');
