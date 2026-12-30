import { describe, expect, it } from 'vitest';
import { cleanErrors } from '../api/_lib/errors';
import { cleanSpeakingFeedback } from '../api/_lib/coach';
import { mixOptions } from '../src/components/ExerciseView';
import { nextBlockLevel, startLevel } from '../src/engine/assessment';
import { gradeAnswer } from '../src/engine/check';
import { isKnownWord } from '../src/engine/lexicon';
import { emptyState } from '../src/engine/state';

const grade = (typed: string, good: string) => gradeAnswer(typed, [good], isKnownWord);

describe('réponses écrites', () => {
  it.each([
    ['I dont like coffee', "I don't like coffee"],
    ['Im tired', "I'm tired"],
    ['tomorow', 'tomorrow'],
    ['the campain was good', 'the campaign was good'],
    ['my freind is here', 'my friend is here'],
    ['I have recieved it', 'I have received it']
  ])('accepte avec une remarque : %s', (typed, good) => expect(grade(typed, good)).toBe('spelling'));

  it.each([
    ['she work here', 'she works here'],
    ['its cold', "it's cold"],
    ['we were late', "we're late"],
    ['stoped', 'stopped'],
    ['makeing', 'making'],
    ['I have receive it', 'I have received it'],
    ['two womens', 'two women'],
    ['a woman', 'a women'],
    ['I like this shoes', 'I like these shoes'],
    ['an cat', 'a cat'],
    ['tomorow I dont work', "tomorrow I don't works"]
  ])('reste une faute : %s', (typed, good) => expect(grade(typed, good)).toBe('wrong'));

  it('réponse exacte : pas de remarque', () => expect(grade("i'm tired", 'I am tired.')).toBe('exact'));
});

describe('QCM mélangés', () => {
  it('chaque réponse passe par toutes les places, sauf « Les deux… » qui reste à la fin', () => {
    const long = ['Une réponse longue qui dépasse vingt-huit caractères', 'b', 'c'];
    const first = new Set(Array.from({ length: 200 }, () => mixOptions(long)[0]));
    expect(first.size).toBe(3);
    for (let i = 0; i < 20; i++) expect(mixOptions(['was living', 'lived', 'Les deux sont possibles'])[2]).toBe(2);
  });
});

describe('test de niveau', () => {
  it('commence en A1 sans niveau connu, puis monte', () => {
    const s = emptyState();
    expect(startLevel(s, 'grammar')).toBe('A1');
    expect(nextBlockLevel({ A1: 3 }, 'A1')).toBe('A2');
    expect(nextBlockLevel({ A1: 0 }, 'A1')).toBeNull();
  });
});

describe('fausses erreurs de l’IA', () => {
  const why = 'Une raison.';
  it('écarte préférences, doublons et extraits inventés', () => {
    const errors = [
      { said: 'Hello', better: 'Hi', why, kind: 'vocabulaire' },
      { said: "I'm tired", better: 'I am tired.', why },
      { said: 'I have 24 years', better: 'I am 24', why, kind: 'grammaire' },
      { said: 'I have 24 years.', better: "I'm 24 years old", why },
      { said: 'she go to school', better: 'she goes to school', why },
      { said: '', better: 'a student', why, kind: 'oubli' }
    ];
    const out = cleanErrors(errors, 6, { source: "Hello, I'm tired. I have 24 years. I am student." });
    expect(out.map((e) => e.better)).toEqual(['I am 24', 'a student']);
  });
  it('phrase juste : le verdict redevient « parfait » si toutes les erreurs étaient fausses', () => {
    const raw = { score: 85, verdict: 'presque', errors: [{ said: 'Hello', better: 'Hi', why }] };
    expect(cleanSpeakingFeedback(raw, 'Hi there.', 'Hello there')).toMatchObject({ verdict: 'parfait', errors: [] });
    expect(cleanSpeakingFeedback({ ...raw, score: 20 }, 'Hi there.', 'Hello there').verdict).toBe('presque');
  });
});
