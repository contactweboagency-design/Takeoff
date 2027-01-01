import { describe, expect, it } from 'vitest';
import { findItem } from '../api/speaking';
import { ALL_UNITS, EXERCISE_BY_ID, trackOf, UNIT_BY_ID, UNITS } from '../src/content';
import { unitWords } from '../src/content/build';
import { CORE_UNITS } from '../src/content/core';
import { SCENARIO_BY_ID } from '../src/content/conversations';
import { BEFORE } from '../src/content/before';
import { LIBRARY_UNITS, TRACKS, trackOfUnit } from '../src/content/library';
import { PRON_SETS, SOUNDS } from '../src/content/pronunciation';
import { READINGS } from '../src/content/reading';
import { SPEAKING_SET_BY_ID } from '../src/content/speaking';
import { isAccepted } from '../src/engine/check';
import { ALL_CARDS, dailyExercises, dailyStreak, deckSession, DECK_BY_ID, DECKS, dueFlashIds, seeded, DAILY_SIZE } from '../src/engine/decks';
import { addDays } from '../src/engine/date';
import { reviewFlash } from '../src/engine/srs';
import { coerceState, emptyState, mergeStates } from '../src/engine/state';
import { tokenize } from '../src/screens/Reader';

describe('bibliothèque', () => {
  it('a 12 parcours, toutes les unités rangées et ouvertes à la révision', () => {
    expect(TRACKS).toHaveLength(12);
    for (const u of LIBRARY_UNITS) {
      expect(u.module).toBe('library');
      expect(ALL_UNITS).toContain(u);
      expect(trackOfUnit(u.id)).toBeDefined();
      expect(trackOf(u)).toContain(u);
    }
  });

  it('chaque unité de vocabulaire a des mots complets', () => {
    const vocab = LIBRARY_UNITS.filter((u) => unitWords(u).length);
    expect(vocab.length).toBeGreaterThanOrEqual(20);
    for (const u of vocab) for (const w of unitWords(u)) expect(w.en && w.fr, `${u.id} ${w.en}`).toBeTruthy();
  });

  it('les exercices générés varient la place de la bonne réponse', () => {
    const positions = new Set(LIBRARY_UNITS.flatMap((u) => u.exercises).filter((e) => e.type === 'mcq').map((e) => (e.type === 'mcq' ? e.answer : -1)));
    expect(positions.size).toBeGreaterThan(1);
    for (const e of LIBRARY_UNITS.flatMap((u) => u.exercises)) if (e.type === 'fill') expect(isAccepted(e.answers[0], e.answers)).toBe(true);
  });

  it('les situations ont leur jeu de rôle IA', () => {
    for (const id of ['restaurant', 'medecin', 'banque', 'appartement']) expect(SCENARIO_BY_ID[id]).toBeDefined();
  });
});

describe('lectures', () => {
  it('ont des questions valides, rangées comme des unités', () => {
    for (const r of READINGS) {
      expect(r.unit.exercises.length, r.id).toBeGreaterThanOrEqual(5);
      expect(UNIT_BY_ID[r.unit.id]).toBe(r.unit);
      for (const e of r.unit.exercises) {
        expect(EXERCISE_BY_ID[e.id]).toBeDefined();
        if (e.type === 'mcq') {
          expect(e.answer).toBeLessThan(e.options.length);
          expect(new Set(e.options).size).toBe(e.options.length);
        }
      }
    }
    expect(READINGS.filter((r) => r.kind === 'story').length).toBeGreaterThanOrEqual(6);
    expect(READINGS.filter((r) => r.kind === 'web').length).toBeGreaterThanOrEqual(6);
  });

  for (const r of READINGS) {
    it(`chaque mot du glossaire apparaît dans le texte : ${r.id}`, () => {
      const found = new Set(r.paragraphs.flatMap((p) => tokenize(p, r.glossary).filter((t) => t.key).map((t) => t.key)));
      for (const k of Object.keys(r.glossary)) expect(found.has(k), k).toBe(true);
    });
  }

  it('découpe en gardant le texte intact', () => {
    const parts = tokenize('Luc lands in Dublin. The bus stop is near.', { lands: { fr: 'atterrit' }, 'bus stop': { fr: 'arrêt' }, bus: { fr: 'bus' } });
    expect(parts.map((p) => p.text).join('')).toBe('Luc lands in Dublin. The bus stop is near.');
    expect(parts.filter((p) => p.key).map((p) => p.key)).toEqual(['lands', 'bus stop']);
  });
});

describe('prononciation', () => {
  it('chaque son a des paires traduites et une série orale reconnue par le serveur', () => {
    for (const s of SOUNDS) {
      for (const [a, b] of s.pairs) {
        expect(s.meanings[a], a).toBeTruthy();
        expect(s.meanings[b], b).toBeTruthy();
      }
      expect(SPEAKING_SET_BY_ID[`pron-${s.id}`]).toBeDefined();
    }
    const item = PRON_SETS[0].items[0];
    expect(findItem(item.id)?.en).toBe(item.en);
  });
});

describe('les mots les plus utiles', () => {
  it('dix mots par unité, avec un exemple qui contient le mot, sans répéter un autre parcours', () => {
    const bare = (en: string) => en.toLowerCase().replace(/^(an?|the) /, '');
    const mine = new Set(CORE_UNITS.map((u) => u.id));
    const others = new Set(DECKS.filter((d) => d.group !== 'Mots à connaître avant la grammaire' && !mine.has(d.id)).flatMap((d) => d.cards.map((c) => bare(c.word.en))));
    const all = CORE_UNITS.flatMap(unitWords);
    expect(new Set(all.map((w) => bare(w.en))).size).toBe(all.length);
    expect(all.filter((w) => others.has(bare(w.en))).map((w) => w.en)).toEqual([]);
    for (const u of CORE_UNITS) {
      const words = unitWords(u);
      expect(words).toHaveLength(10);
      expect(new Set(words.map((w) => w.fr)).size, u.id).toBe(10);
      for (const w of words) expect(w.ex!.toLowerCase(), w.en).toContain(bare(w.en).replace(/^to (?=.)/, ''));
    }
  });
});

describe('cartes mémoire', () => {
  it('chaque carte a un identifiant unique', () => {
    expect(new Set(ALL_CARDS.map((c) => c.id)).size).toBe(ALL_CARDS.length);
    expect(DECKS.length).toBeGreaterThanOrEqual(20);
  });

  it('suit la révision espacée', () => {
    const now = 1_000_000;
    const a = reviewFlash(undefined, true, now);
    expect(a.box).toBe(1);
    expect(a.due).toBeGreaterThan(now);
    const b = reviewFlash(a, false, now);
    expect(b.box).toBe(0);
    expect(b.due).toBe(now);
    const c = reviewFlash(undefined, false, now);
    expect(c.box).toBe(0);
  });

  it('propose les cartes dues puis de nouveaux mots', () => {
    const deck = DECKS[0];
    const now = Date.now();
    const flash = { [deck.cards[0].id]: { box: 0, due: now - 1, lapses: 1, correct: 0, updatedAt: now } };
    const session = deckSession(deck, flash, 3, now);
    expect(session[0]).toBe(deck.cards[0].id);
    expect(session).toHaveLength(4);
    expect(dueFlashIds(flash, now)).toEqual([deck.cards[0].id]);
  });
});

describe('sauvegarde des nouveautés', () => {
  it('fusionne cartes, jeux et défis sans rien perdre, dans les deux sens', () => {
    const a = { ...emptyState(), flash: { 'x@0': { box: 1, due: 5, lapses: 0, correct: 1, updatedAt: 10 } }, games: { 'match:all': { best: 12, updatedAt: 1 } }, daily: { '2026-12-20': { score: 9, total: 15, updatedAt: 1 } } };
    const b = { ...emptyState(), flash: { 'x@0': { box: 2, due: 9, lapses: 0, correct: 2, updatedAt: 20 } }, games: { 'match:all': { best: 8, updatedAt: 5 } }, daily: { '2026-12-20': { score: 12, total: 15, updatedAt: 2 } } };
    const ab = mergeStates(a, b);
    expect(ab).toEqual(mergeStates(b, a));
    expect(ab.flash!['x@0'].box).toBe(2);
    expect(ab.games!['match:all'].best).toBe(12);
    expect(ab.daily!['2026-12-20'].score).toBe(12);
    expect(coerceState(JSON.parse(JSON.stringify(ab)))).toEqual(ab);
  });
});

describe('défi du jour', () => {
  it('donne les mêmes 15 questions toute la journée, différentes le lendemain', () => {
    const s = emptyState();
    const d1 = dailyExercises(s, '2026-12-20').map((e) => e.id);
    expect(d1).toHaveLength(DAILY_SIZE);
    expect(new Set(d1).size).toBe(DAILY_SIZE);
    expect(dailyExercises(s, '2026-12-20').map((e) => e.id)).toEqual(d1);
    expect(dailyExercises(s, '2026-12-21').map((e) => e.id)).not.toEqual(d1);
  });

  it('débutant complet : seulement des QCM des premières leçons, puis seulement du déjà-vu', () => {
    const s = emptyState();
    const units = new Set<string>();
    for (const day of ['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31']) for (const e of dailyExercises(s, day)) {
      const u = EXERCISE_BY_ID[e.id].unit;
      units.add(u.id);
      expect(e.type).toBe('mcq');
      expect(u.level).toBe('A1');
    }
    expect(units.size).toBeLessThanOrEqual(5);
    const seen = ['voc-food', 'voc-days'];
    for (const id of seen) s.units[id] = { best: 90, attempts: 1, completedAt: 1, updatedAt: 1 } as never;
    for (const e of dailyExercises(s, '2026-12-30')) expect(seen).toContain(EXERCISE_BY_ID[e.id].unit.id);
  });

  it('pioche dans les erreurs à revoir', () => {
    const s = emptyState();
    const id = LIBRARY_UNITS[0].exercises[0].id;
    s.srs[id] = { box: 0, due: 0, lapses: 1, correct: 0, updatedAt: 1 };
    expect(dailyExercises(s, '2026-12-20').map((e) => e.id)).toContain(id);
  });

  it('compte les jours de suite', () => {
    const s = { ...emptyState(), daily: { '2026-12-19': { score: 1, total: 15, updatedAt: 1 }, '2026-12-20': { score: 1, total: 15, updatedAt: 1 } } };
    expect(dailyStreak(s, '2026-12-20', addDays)).toBe(2);
    expect(dailyStreak(s, '2026-12-21', addDays)).toBe(2);
    expect(dailyStreak(s, '2026-12-23', addDays)).toBe(0);
  });

  it('le hasard est reproductible', () => {
    expect(seeded('a')()).toBe(seeded('a')());
  });
});

describe('pronoms et mots avant la grammaire', () => {
  it('les pronoms sont le premier parcours', () => {
    expect(TRACKS[0].id).toBe('pronouns');
  });

  it('chaque leçon de grammaire A1 et A2 a ses mots, sans doublon', () => {
    for (const u of UNITS.filter((x) => x.level === 'A1' || x.level === 'A2')) {
      expect(u.before?.length, u.id).toBeGreaterThanOrEqual(8);
      expect(new Set(u.before!.map((w) => w.en)).size, u.id).toBe(u.before!.length);
      expect(DECK_BY_ID[u.id]?.cards.length, u.id).toBe(u.before!.length);
    }
    for (const id of Object.keys(BEFORE)) expect(UNIT_BY_ID[id], id).toBeDefined();
  });

  it('les phrases à trous n’ont pas de parenthèses imbriquées', () => {
    for (const e of LIBRARY_UNITS.flatMap((u) => u.exercises)) if (e.type === 'fill') expect(e.sentence, e.id).not.toMatch(/\([^)]*\(/);
  });
});
