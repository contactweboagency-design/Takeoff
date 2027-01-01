import { EXERCISE_BY_ID, UNITS, UNIT_BY_ID } from '../content';
import { unitWords } from '../content/build';
import { LIBRARY_UNITS, trackOfUnit } from '../content/library';
import { LEVELS, type Exercise, type Unit, type Word } from '../content/types';
import type { ProgressState, SrsCard } from './state';

/** Un paquet de cartes mémoire = les mots d'une unité de la bibliothèque, ou ceux à connaître avant une leçon de grammaire. */
export interface Deck {
  id: string;
  title: string;
  group: string;
  cards: { id: string; word: Word }[];
}

const deck = (u: Unit, group: string, words: Word[]): Deck => ({
  id: u.id,
  title: u.title,
  group,
  cards: words.map((word, i) => ({ id: `${u.id}@${i}`, word }))
});

export const DECKS: Deck[] = [
  ...LIBRARY_UNITS.map((u) => deck(u, trackOfUnit(u.id)?.title ?? '', unitWords(u))),
  ...UNITS.filter((u) => u.before).map((u) => deck(u, 'Mots à connaître avant la grammaire', u.before!))
].filter((d) => d.cards.length >= 4);

export const DECK_BY_ID: Record<string, Deck> = Object.fromEntries(DECKS.map((d) => [d.id, d]));
export const ALL_CARDS = DECKS.flatMap((d) => d.cards);
const CARD_BY_ID = Object.fromEntries(ALL_CARDS.map((c) => [c.id, c]));

export const cardById = (id: string) => CARD_BY_ID[id];

export function deckStats(deck: Deck, flash: Record<string, SrsCard> | undefined, now = Date.now()) {
  let due = 0;
  let fresh = 0;
  let learned = 0;
  for (const c of deck.cards) {
    const card = flash?.[c.id];
    if (!card) fresh++;
    else if (card.box < 0 || card.box >= 3) learned++;
    if (card && card.box >= 0 && card.due <= now) due++;
  }
  return { due, fresh, learned, total: deck.cards.length };
}

/** Cartes dues dans toute la bibliothèque. */
export function dueFlashIds(flash: Record<string, SrsCard> | undefined, now = Date.now()): string[] {
  return Object.entries(flash ?? {})
    .filter(([id, c]) => c.box >= 0 && c.due <= now && CARD_BY_ID[id])
    .sort(([, a], [, b]) => a.due - b.due)
    .map(([id]) => id);
}

/** La séance d'un paquet : d'abord les cartes dues, puis jusqu'à `newMax` nouvelles cartes. */
export function deckSession(deck: Deck | null, flash: Record<string, SrsCard> | undefined, newMax = 8, now = Date.now()): string[] {
  const due = dueFlashIds(flash, now).filter((id) => !deck || id.startsWith(`${deck.id}@`));
  const fresh = deck ? deck.cards.filter((c) => !flash?.[c.id]).slice(0, newMax).map((c) => c.id) : [];
  return [...due, ...fresh];
}

// ---------- Hasard reproductible (même défi sur le téléphone et l'ordi) ----------

export function seeded(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWith<T>(xs: T[], rnd: () => number): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const DAILY_SIZE = 15;
export const DAILY_SECONDS = 5 * 60;

/** Les toutes premières leçons, pour compléter le défi d'un débutant. */
const STARTERS = [...UNITS.filter((u) => u.level === 'A1').slice(0, 3), ...LIBRARY_UNITS.filter((u) => u.level === 'A1').slice(0, 2)];

/**
 * Défi du jour : 15 questions mélangées, les mêmes toute la journée.
 * On pioche dans ce que Luc a déjà vu (unités commencées, erreurs à revoir). On complète avec la
 * bibliothèque et la grammaire de son niveau ; tant qu'aucun niveau n'est validé, seulement avec
 * des QCM des premières leçons : on ne demande pas d'écrire ce qu'on n'a jamais appris.
 */
export function dailyExercises(state: ProgressState, day: string): Exercise[] {
  const rnd = seeded(`daily:${day}`);
  const seen = Object.keys(state.units)
    .map((id) => UNIT_BY_ID[id])
    // Les questions de compréhension n'ont pas de sens sans leur texte.
    .filter((u) => u && u.module !== 'reading');
  const errors = Object.keys(state.srs)
    .filter((id) => state.srs[id].box >= 0)
    .map((id) => EXERCISE_BY_ID[id]?.exercise)
    .filter((e): e is Exercise => !!e && !e.id.startsWith('ai:'));
  const level = state.placement?.level;
  const order: string[] = LEVELS;
  const fill = level
    ? shuffleWith([...UNITS, ...LIBRARY_UNITS].filter((u) => order.indexOf(u.level) <= order.indexOf(level)).flatMap((u) => u.exercises), rnd)
    : shuffleWith(STARTERS.flatMap((u) => u.exercises).filter((e) => e.type === 'mcq'), rnd);
  const pool = (units: typeof seen) => shuffleWith(units.flatMap((u) => u.exercises), rnd);
  const picked: Exercise[] = [];
  const add = (xs: Exercise[], max: number) => {
    for (const e of xs) {
      if (picked.length >= max) break;
      if (!picked.some((p) => p.id === e.id)) picked.push(e);
    }
  };
  add(shuffleWith(errors, rnd), 4);
  add(pool(seen), level ? 10 : DAILY_SIZE);
  add(fill, DAILY_SIZE);
  return shuffleWith(picked, rnd).slice(0, DAILY_SIZE);
}

/** Jours consécutifs avec un défi terminé. */
export function dailyStreak(state: ProgressState, today: string, addDays: (d: string, n: number) => string): number {
  let day = state.daily?.[today] ? today : addDays(today, -1);
  let n = 0;
  while (state.daily?.[day]) {
    n++;
    day = addDays(day, -1);
  }
  return n;
}
