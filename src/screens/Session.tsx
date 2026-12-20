import { useEffect, useMemo, useState } from 'react';
import { UNIT_BY_ID } from '../content';
import type { Exercise } from '../content/types';
import {
  correctAnswerText,
  emptyAnswer,
  evaluate,
  ExerciseView,
  hasAnswer,
  TYPE_LABEL,
  useMcqOrder,
  useOrderBank,
  userAnswerText,
  type Answer
} from '../components/ExerciseView';
import { Rich } from '../components/Rich';
import { SpeakButton } from '../components/SpeakButton';
import { getSnapshot, overrideAsCorrect, recordAnswer } from '../engine/store';

export type SessionMode = 'unit' | 'review' | 'placement';

export interface Mistake {
  exercise: Exercise;
  given: string;
}

export interface SessionResult {
  total: number;
  correct: number;
  /** Réponses au premier essai, par exercice. */
  firstTry: Record<string, boolean>;
  mistakes: Mistake[];
  xp: number;
}

interface Props {
  exercises: Exercise[];
  mode: SessionMode;
  title: string;
  onQuit: () => void;
  onFinish: (r: SessionResult) => void;
}

const PRAISE = ['Bravo !', 'Exact !', 'Parfait !', 'Bien joué !', 'Excellent !', 'Yes!'];

export function Session({ exercises, mode, title, onQuit, onFinish }: Props) {
  const [queue, setQueue] = useState<Exercise[]>(exercises);
  const [pos, setPos] = useState(0);
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({});
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [xp, setXp] = useState(0);
  const [answer, setAnswer] = useState<Answer>(() => emptyAnswer(exercises[0]));
  const [result, setResult] = useState<boolean | null>(null);
  const [prevCard, setPrevCard] = useState<ReturnType<typeof getSnapshot>['state']['srs'][string] | undefined>();
  const [overridden, setOverridden] = useState(false);
  const [wasFirst, setWasFirst] = useState(false);
  const [lastGiven, setLastGiven] = useState('');

  const ex = queue[pos];
  const bank = useOrderBank(ex);
  const mcqOrder = useMcqOrder(ex);
  const isRetry = pos >= exercises.length;
  const unit = UNIT_BY_ID[ex.id.split('#')[0]];
  const praise = useMemo(() => PRAISE[Math.floor(Math.random() * PRAISE.length)], [pos]);

  const check = () => {
    if (result !== null || !hasAnswer(answer)) return;
    const ok = evaluate(ex, answer, bank);
    const first = firstTry[ex.id] === undefined;
    if (mode === 'placement') {
      setFirstTry((f) => ({ ...f, [ex.id]: ok }));
      // Pas de correction pendant le test : on passe directement à la suite.
      advance(ok, true);
      return;
    }
    setResult(ok);
    setWasFirst(first);
    setLastGiven(userAnswerText(ex, answer, bank));
    if (first) {
      setPrevCard(getSnapshot().state.srs[ex.id]);
      setOverridden(false);
      setFirstTry((f) => ({ ...f, [ex.id]: ok }));
      recordAnswer(ex.id, ok);
      if (ok) setXp((x) => x + 10);
      else {
        setMistakes((m) => [...m, { exercise: ex, given: userAnswerText(ex, answer, bank) }]);
        // On repose la question à la fin de la séance pour ancrer la correction.
        setQueue((q) => [...q, ex]);
      }
    }
  };

  const advance = (lastOk: boolean | null = result, _placement = false) => {
    const nextPos = pos + 1;
    if (nextPos >= queue.length) {
      const ft = mode === 'placement' && lastOk !== null ? { ...firstTry, [ex.id]: lastOk } : firstTry;
      const correct = exercises.filter((e) => ft[e.id]).length;
      onFinish({ total: exercises.length, correct, firstTry: ft, mistakes, xp });
      return;
    }
    setPos(nextPos);
    setAnswer(emptyAnswer(queue[nextPos]));
    setResult(null);
  };

  const accept = () => {
    // « J'avais bon » : faute de frappe ou variante non prévue.
    overrideAsCorrect(ex.id, prevCard);
    setOverridden(true);
    setResult(true);
    setXp((x) => x + 10);
    setFirstTry((f) => ({ ...f, [ex.id]: true }));
    setMistakes((m) => m.filter((x) => x.exercise.id !== ex.id));
    setQueue((q) => {
      const lastIdx = q.lastIndexOf(ex);
      return lastIdx > pos ? q.filter((_, i) => i !== lastIdx) : q;
    });
  };

  // Entrée = vérifier / continuer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter') return;
      const tag = (e.target as HTMLElement).tagName;
      if (result !== null) {
        e.preventDefault();
        advance();
      } else if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        check();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const progress = Math.round((Math.min(pos, queue.length) / queue.length) * 100);
  const typed = ex.type === 'fill' || ex.type === 'translate';

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn" onClick={onQuit} aria-label="Quitter">
          ✕
        </button>
        <div className="bar" aria-label={`Progression ${progress}%`}>
          <div className="bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="session-count">
          {Math.min(pos + 1, queue.length)}/{queue.length}
        </span>
      </header>

      <main className="session-body">
        <p className="eyebrow">
          {mode === 'placement' ? 'Test de niveau' : mode === 'review' ? `Révision · ${unit?.title ?? ''}` : title}
          {isRetry && mode !== 'placement' && <span className="pill warn">On réessaie</span>}
        </p>
        <h2 className="ex-title">{TYPE_LABEL[ex.type]}</h2>
        <ExerciseView
          key={`${ex.id}-${pos}`}
          exercise={ex}
          answer={answer}
          onChange={setAnswer}
          onSubmit={check}
          locked={result !== null}
          result={result}
          bank={bank}
          mcqOrder={mcqOrder}
        />
        {mode === 'placement' && (
          <button className="link-btn" onClick={() => { setFirstTry((f) => ({ ...f, [ex.id]: false })); advance(false, true); }}>
            Je ne sais pas
          </button>
        )}
      </main>

      {result === null ? (
        <footer className="session-foot">
          <button className="btn primary wide" disabled={!hasAnswer(answer)} onClick={check}>
            Vérifier
          </button>
        </footer>
      ) : (
        <footer className={`feedback ${result ? 'ok' : 'ko'}`} role="status" aria-live="polite">
          <div className="feedback-inner">
            {result ? (
              <>
                <p className="fb-title">✓ {overridden ? 'OK, on compte ta réponse comme juste.' : praise}</p>
                <p className="fb-answer">
                  {correctAnswerText(ex)} <SpeakButton text={correctAnswerText(ex)} />
                </p>
                <details className="fb-why">
                  <summary>Pourquoi ?</summary>
                  <Rich text={ex.explain} />
                </details>
              </>
            ) : (
              <>
                <p className="fb-title">✗ Pas tout à fait</p>
                {lastGiven && <p className="small">Ta réponse : <s>{lastGiven}</s></p>}
                <p className="fb-label">Bonne réponse :</p>
                <p className="fb-answer">
                  {correctAnswerText(ex)} <SpeakButton text={correctAnswerText(ex)} />
                </p>
                <div className="fb-why open">
                  <p className="fb-label">Pourquoi ?</p>
                  <Rich text={ex.explain} />
                </div>
                {unit && (
                  <div className="fb-rule">
                    <p className="fb-label">La règle · {unit.title}</p>
                    <Rich text={unit.rule} />
                  </div>
                )}
                {typed && wasFirst && !overridden && (
                  <button className="link-btn" onClick={accept}>
                    J'avais bon (faute de frappe ou autre formulation)
                  </button>
                )}
              </>
            )}
            <button className="btn wide" onClick={() => advance()} autoFocus>
              Continuer
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
