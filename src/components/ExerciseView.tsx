import { useEffect, useMemo, useRef } from 'react';
import type { Exercise } from '../content/types';
import { gradeAnswer, isAccepted, orderTokens, shuffle, shuffledTokens } from '../engine/check';
import { isKnownWord } from '../engine/lexicon';
import { Icon } from './Icon';
import { speak } from '../engine/speech';
import { ListenButtons } from './ListenButtons';
import { Rich } from './Rich';
import { SayExercise } from './SayExercise';

export type Answer =
  | { kind: 'choice'; index: number | null }
  | { kind: 'text'; text: string }
  | { kind: 'order'; picked: number[] };

export function emptyAnswer(ex: Exercise): Answer {
  if (ex.type === 'mcq' || ex.type === 'hear') return { kind: 'choice', index: null };
  if (ex.type === 'order') return { kind: 'order', picked: [] };
  return { kind: 'text', text: '' };
}

export function hasAnswer(a: Answer): boolean {
  if (a.kind === 'choice') return a.index !== null;
  if (a.kind === 'order') return a.picked.length > 0;
  return a.text.trim().length > 0;
}

/** Ordre d'affichage des mots pour un exercice « remettre dans l'ordre ». */
export function useOrderBank(ex: Exercise): string[] {
  return useMemo(() => (ex.type === 'order' ? shuffledTokens(ex.answer) : []), [ex]);
}

/** Mélange les options ; « Les deux sont possibles » et « Aucun » restent à la fin. */
export function mixOptions(options: string[]): number[] {
  const last = (i: number) => /^(les deux|aucune?)\b/i.test(options[i]);
  const idx = shuffle(options.map((_, i) => i));
  return [...idx.filter((i) => !last(i)), ...idx.filter(last)];
}

/** Ordre d'affichage des options d'un QCM (mélangées une fois). */
export function useMcqOrder(ex: Exercise): number[] {
  return useMemo(() => {
    if (ex.type !== 'mcq' && ex.type !== 'hear') return [];
    return mixOptions(ex.options);
  }, [ex]);
}

export function evaluate(ex: Exercise, a: Answer, bank: string[]): boolean {
  switch (ex.type) {
    case 'mcq':
    case 'hear':
      return a.kind === 'choice' && a.index === ex.answer;
    case 'fill':
    case 'translate':
    case 'dictate':
      return a.kind === 'text' && gradeAnswer(a.text, ex.answers, isKnownWord) !== 'wrong';
    case 'order':
      return a.kind === 'order' && isAccepted(a.picked.map((i) => bank[i]).join(' '), [ex.answer]);
    case 'say':
      // La phrase a été reconnue (ou Luc dit l'avoir répétée) avant d'arriver ici.
      return hasAnswer(a);
  }
}

/** Exercices où la réponse s'écrit au clavier. */
export const isTyped = (ex: Exercise): ex is Extract<Exercise, { answers: string[] }> => 'answers' in ex;
/** Exercices avec du son : on peut les passer quand on ne peut pas écouter ou parler. */
export const isSound = (ex: Exercise) => ex.type === 'hear' || ex.type === 'dictate' || ex.type === 'say';

/** La question, en une ligne (liste des erreurs, prof). */
export const questionText = (ex: Exercise): string =>
  ex.type === 'mcq' ? ex.prompt : ex.type === 'fill' ? ex.sentence : ex.type === 'hear' ? `À l'écoute : « ${ex.en} »` : ex.type === 'dictate' ? `Dictée : « ${ex.fr} »` : `« ${ex.fr} »`;

/** Réponse tapée juste, mais avec une faute d'orthographe à signaler. */
export const hasSlip = (ex: Exercise, a: Answer): boolean =>
  isTyped(ex) && a.kind === 'text' && gradeAnswer(a.text, ex.answers, isKnownWord) === 'spelling';

export function correctAnswerText(ex: Exercise): string {
  switch (ex.type) {
    case 'mcq':
      // « Hers is over there. (le sien, à elle) » : l'indice en français n'est pas lu.
      return fillBlanks(ex.prompt.includes('___') ? ex.prompt.replace(/\s*\([^)]*\)\s*$/, '') : ex.prompt, ex.options[ex.answer]);
    case 'fill':
      return ex.sentence.replace('___', ex.answers[0]).replace(/\s*\([^)]*\)\s*$/, '');
    case 'translate': {
      const a = ex.answers[0];
      return capitalize(a) + (/[?!.]$/.test(a) ? '' : ex.fr.trim().endsWith('?') ? '?' : '.');
    }
    case 'order':
      return ex.answer;
    case 'hear':
      return ex.options[ex.answer];
    case 'dictate':
    case 'say':
      return ex.en;
  }
}

export function userAnswerText(ex: Exercise, a: Answer, bank: string[], mcqOrder?: number[]): string {
  if (a.kind === 'choice') return a.index === null ? '' : (ex as { options: string[] }).options[a.index];
  if (a.kind === 'order') return a.picked.map((i) => bank[i]).join(' ');
  void mcqOrder;
  return a.text;
}

/** « She ___ my manager. » + « is » → « She is my manager. » (gère « Have / eaten » et « (rien) »). */
export function fillBlanks(prompt: string, option: string): string {
  const blanks = prompt.split('___').length - 1;
  if (blanks === 0 || /[«»]|Choisis|Comment|Pluriel|Quand|Quelle/.test(prompt)) return option;
  const parts = blanks > 1 ? option.split(' / ') : [option];
  if (parts.length !== blanks) return option;
  let i = 0;
  return prompt
    .replace(/___/g, () => {
      const v = parts[i++];
      return v === '(rien)' ? '' : v;
    })
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,?!])/g, '$1')
    .replace(/^\s*(\w)/, (m) => m.toUpperCase())
    .trim();
}

function capitalize(s: string) {
  // Remet les majuscules usuelles (début de phrase, « I », jours, mois, langues, villes courantes)
  const proper = /\b(i|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|english|french|spanish|london|paris|strasbourg|lyon|dublin|berlin|canada|japan|google|instagram|facebook|tiktok|netflix|bali|vie)\b/g;
  const out = s.replace(proper, (w) => (w === 'vie' ? 'VIE' : w[0].toUpperCase() + w.slice(1)));
  return out.charAt(0).toUpperCase() + out.slice(1);
}

export const TYPE_LABEL: Record<Exercise['type'], string> = {
  mcq: 'Choisis la bonne réponse',
  fill: 'Complète la phrase',
  translate: 'Traduis en anglais',
  order: 'Traduis en remettant les mots dans l\'ordre',
  hear: 'Écoute, puis choisis le sens',
  dictate: 'Écoute, puis écris la phrase en anglais',
  say: 'Écoute, puis répète à voix haute'
};

interface Props {
  exercise: Exercise;
  answer: Answer;
  onChange: (a: Answer) => void;
  onSubmit: () => void;
  locked: boolean;
  /** Résultat après vérification, pour colorer les options. */
  result: boolean | null;
  bank: string[];
  mcqOrder: number[];
  /** Exercice « dis-le » : la phrase a été reconnue. */
  onSaid?: (heard: string) => void;
}

export function ExerciseView({ exercise: ex, answer, onChange, onSubmit, locked, result, bank, mcqOrder, onSaid }: Props) {
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!locked) inputRef.current?.focus({ preventScroll: true });
  }, [ex, locked]);

  // La phrase se lit toute seule à l'arrivée (un toucher vient de lancer l'exercice).
  useEffect(() => {
    if (ex.type === 'hear' || ex.type === 'dictate') speak(ex.en);
  }, [ex]);

  // Raccourcis clavier pour le QCM : 1, 2, 3, 4
  useEffect(() => {
    if ((ex.type !== 'mcq' && ex.type !== 'hear') || locked) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= mcqOrder.length) onChange({ kind: 'choice', index: mcqOrder[n - 1] });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ex, locked, mcqOrder, onChange]);

  const enter = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  if (ex.type === 'say') return <SayExercise exercise={ex} locked={locked} onSaid={onSaid ?? (() => {})} />;

  if (ex.type === 'mcq' || ex.type === 'hear') {
    return (
      <div className="ex">
        {ex.type === 'hear' ? (
          <ListenButtons text={ex.en} />
        ) : (
          <p className="ex-prompt">
            <Rich text={ex.prompt} />
          </p>
        )}
        <div className="options" role="radiogroup">
          {mcqOrder.map((i, pos) => {
            const selected = answer.kind === 'choice' && answer.index === i;
            let cls = 'option';
            if (selected) cls += ' selected';
            if (locked && i === ex.answer) cls += ' correct';
            if (locked && selected && result === false) cls += ' wrong';
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={selected}
                className={cls}
                disabled={locked}
                onClick={() => onChange({ kind: 'choice', index: i })}
              >
                <span className="kbd">{pos + 1}</span>
                <span className="grow">{ex.options[i]}</span>
                {locked && i === ex.answer && <Icon name="check" />}
                {locked && selected && result === false && <Icon name="cross" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (ex.type === 'fill') {
    const [before, after = ''] = ex.sentence.split('___');
    const text = answer.kind === 'text' ? answer.text : '';
    return (
      <div className="ex">
        <p className="ex-sentence">
          <span>{before}</span>
          <input
            ref={inputRef}
            className={`blank ${locked ? (result ? 'correct' : 'wrong') : ''}`}
            value={text}
            disabled={locked}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            aria-label="Ta réponse"
            style={{ width: `${Math.max(6, text.length + 2)}ch` }}
            onChange={(e) => onChange({ kind: 'text', text: e.target.value })}
            onKeyDown={enter}
          />
          <span>{after}</span>
        </p>
        {ex.hint && (
          <p className="hint">
            <Icon name="bulb" size={18} /> Indice : {ex.hint}
          </p>
        )}
      </div>
    );
  }

  if (ex.type === 'translate' || ex.type === 'dictate') {
    const text = answer.kind === 'text' ? answer.text : '';
    return (
      <div className="ex">
        {ex.type === 'dictate' ? <ListenButtons text={ex.en} /> : <p className="ex-fr">« {ex.fr} »</p>}
        <textarea
          ref={inputRef}
          className={`answer-box ${locked ? (result ? 'correct' : 'wrong') : ''}`}
          value={text}
          disabled={locked}
          rows={2}
          autoCapitalize="sentences"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          placeholder={ex.type === 'dictate' ? 'Écris ce que tu entends…' : 'Écris ta phrase en anglais…'}
          aria-label={ex.type === 'dictate' ? 'La phrase entendue' : 'Ta traduction'}
          onChange={(e) => onChange({ kind: 'text', text: e.target.value })}
          onKeyDown={enter}
        />
      </div>
    );
  }

  // order
  const picked = answer.kind === 'order' ? answer.picked : [];
  const tokens = orderTokens(ex.answer);
  return (
    <div className="ex">
      <p className="ex-fr">« {ex.fr} »</p>
      <div className={`order-line ${locked ? (result ? 'correct' : 'wrong') : ''}`} aria-label="Ta phrase">
        {picked.length === 0 && <span className="placeholder">Touche les mots dans l'ordre. Touche un mot pour le retirer.</span>}
        {picked.map((i, pos) => (
          <button
            key={`${i}-${pos}`}
            type="button"
            className="chip"
            disabled={locked}
            onClick={() => onChange({ kind: 'order', picked: picked.filter((_, p) => p !== pos) })}
          >
            {bank[i]}
          </button>
        ))}
      </div>
      <div className="bank">
        {bank.map((w, i) => (
          <button
            key={i}
            type="button"
            className={`chip ${picked.includes(i) ? 'used' : ''}`}
            disabled={locked || picked.includes(i)}
            onClick={() => onChange({ kind: 'order', picked: [...picked, i] })}
          >
            {w}
          </button>
        ))}
      </div>
      <span className="sr-only">{tokens.length} mots</span>
    </div>
  );
}
