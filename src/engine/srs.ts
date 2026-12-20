import type { SrsCard } from './state';

const DAY = 24 * 60 * 60 * 1000;
/** Intervalle avant la prochaine révision, selon la boîte (en jours). */
export const INTERVALS = [0, 1, 3, 7, 16, 35];
export const MAX_BOX = INTERVALS.length - 1;

/**
 * Met à jour une carte après une réponse.
 * Erreur → boîte 0, à revoir tout de suite dans « Révisions ».
 * Renvoie null quand il n'y a rien à changer.
 * Bonne réponse → boîte suivante, intervalle plus long.
 * Une carte en boîte max réussie est « maîtrisée » (box = -1) : elle sort des
 * révisions, mais on la garde pour que la fusion entre appareils ne la fasse pas revenir.
 */
export function review(card: SrsCard | undefined, correct: boolean, now = Date.now()): SrsCard | null {
  if (!card) {
    // On ne crée une carte que pour les erreurs : c'est la révision des points faibles.
    if (correct) return null;
    return { box: 0, due: now, lapses: 1, correct: 0, updatedAt: now };
  }
  if (!correct) {
    return { ...card, box: 0, due: now, lapses: card.lapses + 1, updatedAt: now };
  }
  if (card.box < 0) return null;
  if (card.box >= MAX_BOX) return { ...card, box: -1, due: 0, correct: card.correct + 1, updatedAt: now };
  const box = Math.max(card.box, 0) + 1;
  return { ...card, box, due: now + INTERVALS[box] * DAY, correct: card.correct + 1, updatedAt: now };
}

export function dueCards(srs: Record<string, SrsCard>, now = Date.now()): string[] {
  return Object.entries(srs)
    .filter(([, c]) => c.box >= 0 && c.due <= now)
    .sort(([, a], [, b]) => a.due - b.due)
    .map(([id]) => id);
}

/** Cartes encore en apprentissage (pas maîtrisées). */
export function activeCards(srs: Record<string, SrsCard>): string[] {
  return Object.keys(srs).filter((id) => srs[id].box >= 0);
}

/**
 * Cartes mémoire du vocabulaire : contrairement aux erreurs, chaque mot vu crée une carte.
 * « Je savais » → boîte suivante ; « Pas encore » → boîte 0, à revoir aujourd'hui.
 */
export function reviewFlash(card: SrsCard | undefined, knew: boolean, now = Date.now()): SrsCard {
  if (!card) {
    return knew
      ? { box: 1, due: now + INTERVALS[1] * DAY, lapses: 0, correct: 1, updatedAt: now }
      : { box: 0, due: now, lapses: 1, correct: 0, updatedAt: now };
  }
  if (!knew) return { ...card, box: 0, due: now, lapses: card.lapses + 1, updatedAt: now };
  if (card.box < 0 || card.box >= MAX_BOX) return { ...card, box: -1, due: 0, correct: card.correct + 1, updatedAt: now };
  const box = card.box + 1;
  return { ...card, box, due: now + INTERVALS[box] * DAY, correct: card.correct + 1, updatedAt: now };
}
