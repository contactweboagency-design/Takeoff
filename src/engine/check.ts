// Vérification des réponses tapées : on tolère la casse, la ponctuation,
// les apostrophes typographiques et les contractions (I'm = I am).

const CONTRACTIONS: [RegExp, string][] = [
  [/\bwon't\b/g, 'will not'],
  [/\bcan't\b/g, 'cannot'],
  [/\bshan't\b/g, 'shall not'],
  [/\bain't\b/g, 'is not'],
  [/n't\b/g, ' not'],
  [/\bi'm\b/g, 'i am'],
  [/'re\b/g, ' are'],
  [/'ve\b/g, ' have'],
  [/'ll\b/g, ' will'],
  [/'d\b/g, ' would'],
  [/\b(he|she|it|that|there|what|where|who|here)'s\b/g, '$1 is'],
  [/\blet's\b/g, 'let us'],
  [/\bcan not\b/g, 'cannot']
];

export function normalize(input: string): string {
  let s = input
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[\u2018\u2019\u02bc`´]/g, "'")
    .replace(/[\u201c\u201d"]/g, '')
    .replace(/[.,!?;:()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  for (const [re, rep] of CONTRACTIONS) s = s.replace(re, rep);
  // Petites variantes d'orthographe UK/US et nombres fréquents
  s = s
    .replace(/\bok\b/g, 'okay')
    .replace(/\be-mail(s?)\b/g, 'email$1')
    .replace(/\bcolour\b/g, 'color')
    .replace(/\borganis(e|ed|ing|ation)\b/g, 'organiz$1')
    .replace(/\btravell(ed|ing)\b/g, 'travel$1')
    .replace(/\blearnt\b/g, 'learned');
  return s.replace(/\s+/g, ' ').trim();
}

export function isAccepted(input: string, answers: string[]): boolean {
  const n = normalize(input);
  if (!n) return false;
  return answers.some((a) => normalize(a) === n);
}

/** Mots d'une phrase à remettre dans l'ordre (sans ponctuation finale). */
export function orderTokens(answer: string): string[] {
  return answer.replace(/[.?!]+$/, '').split(/\s+/).filter(Boolean);
}

/** Mélange déterministe si une graine est donnée (utile pour les tests). */
export function shuffle<T>(arr: T[], rand: () => number = Math.random): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Mélange les mots en s'assurant que l'ordre affiché n'est pas déjà la solution. */
export function shuffledTokens(answer: string, rand: () => number = Math.random): string[] {
  const tokens = orderTokens(answer);
  if (tokens.length < 2) return tokens;
  for (let i = 0; i < 10; i++) {
    const s = shuffle(tokens, rand);
    if (s.join(' ') !== tokens.join(' ')) return s;
  }
  return tokens.slice().reverse();
}
