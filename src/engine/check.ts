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

export type Grade = 'exact' | 'spelling' | 'wrong';

// Contractions écrites sans apostrophe. Celles qui donnent un autre mot anglais (its, were, well, ill…)
// n'y sont pas : là, l'apostrophe change le sens.
const NO_APOSTROPHE: Record<string, string> = Object.fromEntries(
  "don't doesn't didn't isn't aren't wasn't weren't can't won't couldn't shouldn't wouldn't haven't hasn't hadn't mustn't needn't i'm i've you're you've you'll they're they've they'll we've he's she's that's what's where's there's it'll"
    .split(' ')
    .map((w) => [w.replace("'", ''), w])
);

/** Une lettre en trop, en moins, changée, ou deux lettres voisines inversées. Renvoie la position, ou -1. */
function oneSlip(typed: string, good: string): number {
  if (typed === good || Math.abs(typed.length - good.length) > 1) return -1;
  let i = 0;
  while (i < typed.length && typed[i] === good[i]) i++;
  if (typed.slice(i + 1) === good.slice(i + 1)) return i;
  if (typed.slice(i) === good.slice(i + 1)) return i;
  if (typed.slice(i + 1) === good.slice(i)) return i;
  if (typed[i] === good[i + 1] && typed[i + 1] === good[i] && typed.slice(i + 2) === good.slice(i + 2)) return i;
  return -1;
}

/**
 * Note une réponse tapée. « spelling » : la phrase est juste, à une faute d'orthographe près.
 * On reste strict sur tout ce qui peut être une faute de grammaire : mots courts, dernière lettre
 * (work / works), mots qui existent (`isWord`) et formes en -ed, -ing, -er… quand c'est elles qu'on demande.
 */
export function gradeAnswer(input: string, answers: string[], isWord: (w: string) => boolean = () => false): Grade {
  if (isAccepted(input, answers)) return 'exact';
  const fixed = input.replace(/[\u2018\u2019\u02bc`´]/g, "'").replace(/[a-z]+(?:'[a-z]+)?/gi, (w) => NO_APOSTROPHE[w.toLowerCase()] ?? w);
  if (isAccepted(fixed, answers)) return 'spelling';
  const typed = normalize(fixed).split(' ');
  const close = answers.some((a) => {
    const good = normalize(a).split(' ');
    if (good.length !== typed.length) return false;
    const diff = good.map((_, i) => i).filter((i) => good[i] !== typed[i]);
    if (diff.length !== 1) return false;
    const [g, t] = [good[diff[0]], typed[diff[0]]];
    if (g.length < 5 || !/^[a-z]+$/.test(g + t) || isWord(t)) return false;
    const at = oneSlip(t, g);
    if (at < 0 || (at >= g.length - 2 && t.at(-1) !== g.at(-1))) return false;
    // « stoped », « makeing » : quand on demande juste la forme, l'orthographe est la règle à apprendre.
    return !(good.length <= 2 && /(ed|ing|er|est|ies)$/.test(g));
  });
  return close ? 'spelling' : 'wrong';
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
