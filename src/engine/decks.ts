import { EXERCISE_BY_ID, UNITS, UNIT_BY_ID } from '../content';
import { unitWords } from '../content/build';
import { PODCASTS } from '../content/podcasts';
import { READINGS } from '../content/reading';
import { LIBRARY_UNITS, trackOfUnit } from '../content/library';
import { LEVELS, type Exercise, type Unit, type Word } from '../content/types';
import { isNewCard } from './srs';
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

/** La phrase du texte où le mot apparaît : on retient mieux un mot avec son contexte. */
function sentenceWith(paragraphs: string[], word: string): string | undefined {
  const re = new RegExp(`(?<![\\p{L}'’])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "['’]")}(?![\\p{L}'’])`, 'iu');
  return paragraphs
    .flatMap((p) => p.split(/\n+|(?<=[.!?…]["”’]?)\s+/))
    .map((s) => s.trim())
    .find((s) => re.test(s) && s.length <= 160);
}

/** Mots qu'on peut garder en lisant ou en écoutant. Ils n'entrent dans les cartes que si Luc les garde. */
const KEEPABLE: Deck['cards'] = [
  ...READINGS.flatMap((r) =>
    Object.entries(r.glossary).map(([en, g]) => {
      const ex = sentenceWith(r.paragraphs, en);
      return { id: `lu:${r.id}@${en}`, word: { en, fr: g.fr, ...(g.note ? { note: g.note } : {}), ...(ex && ex.toLowerCase() !== en.toLowerCase() ? { ex } : {}) } };
    })
  ),
  ...PODCASTS.flatMap((p) => p.words.map((word, i) => ({ id: `pod:${p.id}@${i}`, word })))
];
const CARD_BY_ID = Object.fromEntries([...ALL_CARDS, ...KEEPABLE].map((c) => [c.id, c]));

export const KEPT = 'kept';
/** Le paquet des mots gardés dans les histoires et les podcasts. */
export const keptDeck = (flash: Record<string, SrsCard> | undefined): Deck => ({
  id: KEPT,
  title: 'Mes mots gardés',
  group: '',
  cards: KEEPABLE.filter((c) => flash?.[c.id] && !flash[c.id].off)
});

export const cardById = (id: string) => CARD_BY_ID[id];

export function deckStats(deck: Deck, flash: Record<string, SrsCard> | undefined, now = Date.now()) {
  let due = 0;
  let fresh = 0;
  let learned = 0;
  for (const c of deck.cards) {
    const card = flash?.[c.id];
    if (!card || isNewCard(card)) fresh++;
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

/** Au plus 20 cartes par séance de révision : mieux vaut deux petites séances qu'une longue. */
export const DUE_MAX = 20;

/** La séance d'un paquet : d'abord les cartes dues, puis jusqu'à `newMax` nouvelles cartes (même celles prévues pour demain). */
export function deckSession(deck: Deck | null, flash: Record<string, SrsCard> | undefined, newMax = 8, now = Date.now()): string[] {
  const all = dueFlashIds(flash, now);
  if (!deck) return all.slice(0, DUE_MAX);
  const mine = new Set(deck.cards.map((c) => c.id));
  const due = all.filter((id) => mine.has(id));
  const fresh = deck.cards.filter((c) => isNewCard(flash?.[c.id]) && !due.includes(c.id)).slice(0, newMax).map((c) => c.id);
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
    .filter((e): e is Exercise => !!e && !e.id.startsWith('ai:') && e.type !== 'hear' && e.type !== 'dictate');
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
