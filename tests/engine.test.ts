import { describe, expect, it } from 'vitest';
import { placementLevel } from '../src/content/placement';
import { isAccepted, normalize, shuffledTokens } from '../src/engine/check';
import { addDays } from '../src/engine/date';
import { dueCards, review } from '../src/engine/srs';
import { emptyState, mergeStates } from '../src/engine/state';
import { estimatedLevel, isUnlocked, streak } from '../src/engine/stats';
import { UNITS } from '../src/content';

describe('vérification des réponses', () => {
  it('ignore casse, ponctuation et apostrophes typographiques', () => {
    expect(isAccepted('  She’s tired! ', ["she's tired"])).toBe(true);
  });
  it('accepte les contractions dans les deux sens', () => {
    expect(isAccepted('I am not late', ["i'm not late"])).toBe(true);
    expect(isAccepted("we aren't late", ['we are not late'])).toBe(true);
    expect(isAccepted("I can't swim", ['i cannot swim'])).toBe(true);
    expect(isAccepted("She won't come", ['she will not come'])).toBe(true);
  });
  it('refuse une vraie faute de grammaire', () => {
    expect(isAccepted('he work here', ['he works here'])).toBe(false);
    expect(isAccepted("he doesn't works", ["he doesn't work"])).toBe(false);
  });
  it('refuse une réponse vide', () => {
    expect(isAccepted('   ', [''])).toBe(false);
  });
  it('normalise e-mail → email', () => {
    expect(normalize('Send an e-mail')).toBe('send an email');
  });
  it("ne propose jamais les mots déjà dans l'ordre", () => {
    let i = 0;
    const fake = () => [0.99, 0.99, 0.99, 0.99][i++ % 4];
    expect(shuffledTokens('Is your boss nice?', fake).join(' ')).not.toBe('Is your boss nice');
  });
});

describe('révision espacée', () => {
  const now = 1_000_000_000_000;
  it('crée une carte seulement pour une erreur', () => {
    expect(review(undefined, true, now)).toBeNull();
    const c = review(undefined, false, now)!;
    expect(c.box).toBe(0);
    expect(dueCards({ x: c }, now)).toEqual(['x']);
  });
  it("espace les révisions puis marque la carte comme maîtrisée", () => {
    let c = review(undefined, false, now)!;
    for (let i = 0; i < 5; i++) c = review(c, true, now)!;
    expect(c.box).toBe(5);
    c = review(c, true, now)!;
    expect(c.box).toBe(-1);
    expect(dueCards({ x: c }, now + 1e12)).toEqual([]);
    expect(review(c, true, now)).toBeNull();
  });
  it('renvoie la carte au début après une erreur', () => {
    let c = review(undefined, false, now)!;
    c = review(c, true, now)!;
    c = review(c, false, now)!;
    expect(c.box).toBe(0);
    expect(c.lapses).toBe(2);
  });
});

describe('fusion des sauvegardes', () => {
  const a = emptyState();
  a.units.x = { best: 60, attempts: 1, updatedAt: 1 };
  a.xp['2026-12-19'] = 30;
  a.srs['x#1'] = { box: 1, due: 5, lapses: 1, correct: 1, updatedAt: 10 };
  const b = emptyState();
  b.units.x = { best: 90, attempts: 2, completedAt: 5, updatedAt: 5 };
  b.xp['2026-12-20'] = 40;
  b.srs['x#1'] = { box: -1, due: 0, lapses: 1, correct: 6, updatedAt: 20 };

  it('garde le meilleur de chaque appareil', () => {
    const m = mergeStates(a, b);
    expect(m.units.x.best).toBe(90);
    expect(m.units.x.completedAt).toBe(5);
    expect(m.xp).toEqual({ '2026-12-19': 30, '2026-12-20': 40 });
    expect(m.srs['x#1'].box).toBe(-1);
  });
  it('est commutative et idempotente', () => {
    expect(mergeStates(a, b)).toEqual(mergeStates(b, a));
    const m = mergeStates(a, b);
    expect(mergeStates(m, m)).toEqual(m);
  });
});

describe('progression', () => {
  it('compte la série de jours', () => {
    const s = emptyState();
    const today = '2026-12-20';
    s.xp[today] = 10;
    s.xp[addDays(today, -1)] = 10;
    s.xp[addDays(today, -2)] = 10;
    s.xp[addDays(today, -4)] = 10;
    expect(streak(s, today)).toBe(3);
    delete s.xp[today];
    expect(streak(s, today)).toBe(2);
  });
  it('calcule le niveau du test', () => {
    expect(placementLevel({ A1: 6, A2: 5, B1: 2, B2: 4, C1: 0 })).toBe('A2');
    expect(placementLevel({ A1: 3, A2: 6, B1: 6, B2: 6, C1: 0 })).toBeNull();
  });
  it('débloque les unités selon le test', () => {
    const s = emptyState();
    expect(isUnlocked(s, UNITS[0])).toBe(true);
    expect(isUnlocked(s, UNITS[1])).toBe(false);
    s.placement = { level: 'A1', score: 8, at: 1 };
    const firstA2 = UNITS.find((u) => u.level === 'A2')!;
    const secondA2 = UNITS.filter((u) => u.level === 'A2')[1];
    expect(isUnlocked(s, UNITS[3])).toBe(true);
    expect(isUnlocked(s, firstA2)).toBe(true);
    expect(isUnlocked(s, secondA2)).toBe(false);
    expect(estimatedLevel(s)).toBe('A1');
  });
});

import { fillBlanks } from '../src/components/ExerciseView';
describe('affichage de la bonne réponse', () => {
  it('remplit les trous du QCM', () => {
    expect(fillBlanks('She ___ my manager.', 'is')).toBe('She is my manager.');
    expect(fillBlanks('___ you ever ___ sushi?', 'Have / eaten')).toBe('Have you ever eaten sushi?');
    expect(fillBlanks('I love ___ music.', '(rien)')).toBe('I love music.');
    expect(fillBlanks('Pluriel de « box » :', 'boxes')).toBe('boxes');
  });
});
