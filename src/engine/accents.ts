// Accents anglais : choix de la voix du navigateur la plus proche.
// Les voix disponibles dépendent de l'appareil. Sur iPhone et Mac, les quatre accents
// sont installés d'origine (Daniel, Samantha, Moira, Karen).

export type Accent = 'gb' | 'us' | 'ie' | 'au';
/** « mix » : un accent différent selon la phrase, pour habituer l'oreille. */
export type AccentChoice = Accent | 'mix';

export const ACCENTS: Accent[] = ['gb', 'us', 'ie', 'au'];

export const ACCENT_INFO: Record<Accent, { label: string; short: string; lang: string; place: string }> = {
  gb: { label: 'Britannique', short: 'UK', lang: 'en-GB', place: 'Londres' },
  us: { label: 'Américain', short: 'US', lang: 'en-US', place: 'New York' },
  ie: { label: 'Irlandais', short: 'IE', lang: 'en-IE', place: 'Dublin' },
  au: { label: 'Australien', short: 'AU', lang: 'en-AU', place: 'Sydney' }
};

export const isAccentChoice = (v: unknown): v is AccentChoice => v === 'mix' || ACCENTS.includes(v as Accent);

export interface VoiceLike {
  name: string;
  lang: string;
}

const langOf = (v: VoiceLike) => v.lang.toLowerCase().replace('_', '-');

/** Voix « gadget » ou robotiques d'Apple : à ne jamais choisir automatiquement. */
const NOVELTY = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
const GOOD = /natural|premium|enhanced|neural|google/i;
/** Voix correctes installées d'origine (Apple, Windows). */
const KNOWN = /daniel|kate|serena|martha|arthur|samantha|alex|ava|allison|nicky|aaron|moira|karen|catherine|gordon|lee|hazel|george|susan|zira|david|mark/i;

export function hasAccent(voices: VoiceLike[], accent: Accent): boolean {
  const lang = ACCENT_INFO[accent].lang.toLowerCase();
  return voices.some((v) => langOf(v).startsWith(lang));
}

/** Meilleure voix pour un accent ; `skip` évite de reprendre la même voix dans un dialogue. */
export function voiceForAccent<V extends VoiceLike>(voices: V[], accent: Accent, skip?: string): V | undefined {
  const lang = ACCENT_INFO[accent].lang.toLowerCase();
  const list = voices.filter((v) => langOf(v).startsWith(lang) && !NOVELTY.test(v.name));
  const rank = (v: V) => (v.name === skip ? 10 : 0) + (GOOD.test(v.name) ? 0 : KNOWN.test(v.name) ? 1 : 2);
  return [...list].sort((a, b) => rank(a) - rank(b))[0];
}

/** « mix » : toujours le même accent pour une même phrase, pour pouvoir la réécouter à l'identique. */
export function resolveAccent(choice: AccentChoice | undefined, text: string): Accent | undefined {
  if (choice !== 'mix') return choice;
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return ACCENTS[h % ACCENTS.length];
}
