import { describe, expect, it } from 'vitest';
import { ALL_UNITS, EXERCISE_BY_ID, UNIT_BY_ID } from '../src/content';
import { soundBank, soundLines, withSound } from '../src/content/sound';
import { evaluate } from '../src/components/ExerciseView';
import { saidWell, saidWords } from '../src/engine/coach';
import { cardById, DECKS, deckSession, deckStats, dueFlashIds, DUE_MAX, keptDeck, seeded } from '../src/engine/decks';
import { enrollCards, isNewCard, NEW_PER_DAY, reviewFlash, waitingCard } from '../src/engine/srs';
import { emptyState, mergeStates, type SrsCard } from '../src/engine/state';
import { READINGS } from '../src/content/reading';
import { VOICE_CLIPS } from '../src/content/voiceClips';
import { clipId } from '../src/engine/voiceLines';

const DAY = 86_400_000;

describe('exercices à écouter et à dire', () => {
  it('presque toutes les leçons en ont, et chaque phrase a sa voix enregistrée', () => {
    const without = ALL_UNITS.filter((u) => soundLines(u).length < 3).map((u) => u.id);
    expect(without.length, without.join(' ')).toBeLessThan(ALL_UNITS.length * 0.1);
    const have = new Set(VOICE_CLIPS.match(/.{11}/g));
    const missing = ALL_UNITS.flatMap(soundLines).filter((l) => !have.has(clipId('h', l.en)));
    expect(missing.map((l) => l.en)).toEqual([]);
  });

  it('les questions sont justes, sans choix en double, et se retrouvent en révision', () => {
    for (const u of ALL_UNITS) for (const e of soundBank(u)) {
      expect(EXERCISE_BY_ID[e.id].unit.id).toBe(u.id);
      if (e.type === 'hear') expect(new Set(e.options).size, e.id).toBe(e.options.length);
      if (e.type === 'dictate') expect(evaluate(e, { kind: 'text', text: e.en.toLowerCase() }, []), e.en).toBe(true);
    }
  });

  it('ajoute quatre phrases différentes sans toucher aux exercices de la leçon', () => {
    const u = UNIT_BY_ID['to-be'];
    const s = withSound(u, u.exercises, seeded('x'));
    expect(s.filter((e) => u.exercises.includes(e))).toEqual(u.exercises);
    const sound = s.filter((e) => !u.exercises.includes(e));
    expect(sound.map((e) => e.type)).toEqual(['hear', 'say', 'hear', 'dictate']);
    expect(new Set(sound.map((e) => 'en' in e && e.en)).size).toBe(4);
    expect(u.exercises.includes(s[0]) && s.at(-1) === u.exercises.at(-1)).toBe(true);
  });

  it('reconnaît une phrase bien répétée, et montre les mots manqués', () => {
    expect(saidWell('I am ready', "I'm ready.")).toBe(true);
    expect(saidWell('The meeting is at 10.', 'The meeting is at ten.')).toBe(true);
    expect(saidWell("She's late", 'She is late.')).toBe(true);
    expect(saidWell('She late', 'She is late.')).toBe(false);
    expect(saidWords('She late', 'She is late.')).toEqual([{ text: 'She', ok: true }, { text: 'is', ok: false }, { text: 'late.', ok: true }]);
    expect(saidWell('My boss is very nice today', 'My boss is very kind today.')).toBe(true);
    expect(saidWell('', 'She is late.')).toBe(false);
  });
});

describe('mots des leçons et mots gardés', () => {
  const now = new Date('2027-01-01T20:00:00').getTime();

  it('étale les mots : 10 demain matin, la suite après', () => {
    const ids = Array.from({ length: 13 }, (_, i) => `x@${i}`);
    const known: SrsCard = { box: 3, due: 1, lapses: 0, correct: 3, updatedAt: 1 };
    const { flash, added } = enrollCards({ 'x@0': known }, ids, now);
    expect(added).toBe(12);
    expect(flash['x@0']).toBe(known);
    const due = (at: number) => Object.entries(flash).filter(([id, c]) => id !== 'x@0' && c.due <= at).length;
    expect([due(now), due(now + DAY / 2), due(now + 2 * DAY)]).toEqual([0, NEW_PER_DAY, 12]);
    expect(enrollCards(flash, ids, now).added).toBe(0);
  });

  it('ouvrir le paquet avant demain montre quand même les mots', () => {
    const deck = DECKS.find((d) => d.cards.length > 12)!;
    const { flash } = enrollCards(undefined, deck.cards.map((c) => c.id), now);
    expect(deckSession(deck, flash, 8, now)).toHaveLength(8);
    expect(deckStats(deck, flash, now).fresh).toBe(deck.cards.length);
    expect(deckSession(null, flash, 8, now + 30 * DAY).length).toBe(Math.min(DUE_MAX, deck.cards.length));
  });

  it('garde un mot d’une histoire avec sa phrase, et le retire pour de bon', () => {
    const r = READINGS[0];
    const id = `lu:${r.id}@${Object.keys(r.glossary)[0]}`;
    expect(cardById(id).word.ex).toBeTruthy();
    const flash = { [id]: waitingCard(1, now) };
    expect(keptDeck(flash).cards.map((c) => c.id)).toEqual([id]);
    expect(dueFlashIds(flash, now + DAY)).toEqual([id]);
    const off = { [id]: { ...flash[id], box: -1, due: 0, off: true as const, updatedAt: now + 1 } };
    const merged = mergeStates({ ...emptyState(), flash }, { ...emptyState(), flash: off }).flash!;
    expect(keptDeck(merged).cards).toEqual([]);
    expect(dueFlashIds(merged, now + DAY)).toEqual([]);
    expect(isNewCard(merged[id])).toBe(true);
    expect(reviewFlash(merged[id], true, now)).toMatchObject({ box: 1, correct: 1 });
    expect(reviewFlash(merged[id], true, now).off).toBeUndefined();
  });

  it('chaque mot des histoires peut être gardé', () => {
    for (const r of READINGS) for (const k of Object.keys(r.glossary)) expect(cardById(`lu:${r.id}@${k}`), k).toBeDefined();
  });
});
