import { useEffect, useMemo, useRef, useState } from 'react';
import { EXERCISE_BY_ID, UNIT_BY_ID } from '../content';
import type { Exercise } from '../content/types';
import {
  correctAnswerText,
  emptyAnswer,
  evaluate,
  ExerciseView,
  hasAnswer,
  hasSlip,
  TYPE_LABEL,
  useMcqOrder,
  useOrderBank,
  userAnswerText,
  type Answer
} from '../components/ExerciseView';
import { AskButton, exerciseContext, exerciseHint } from '../components/Teacher';
import { Icon } from '../components/Icon';
import { Rich } from '../components/Rich';
import { SpeakButton } from '../components/SpeakButton';
import { looksFrench } from '../engine/voiceLines';
import { getSnapshot, overrideAsCorrect, recordAnswer, recordPractice } from '../engine/store';

/**
 * « practice » : exercices générés par l'IA (pas de carte de révision).
 * « quiz » : questions sur un texte (pas de carte de révision, elles n'ont pas de sens sans le texte).
 * « exam » : bilan de niveau, sans correction pendant l'épreuve.
 */
export type SessionMode = 'unit' | 'review' | 'placement' | 'practice' | 'quiz' | 'exam';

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
  /** Contre-la-montre : heure de fin (ms). À l'heure, la séance s'arrête avec les réponses données. */
  deadline?: number;
}

const PRAISE = ['Bravo !', 'Exact !', 'Parfait !', 'Bien joué !', 'Excellent !', 'Yes!'];

export function Session({ exercises, mode, title, onQuit, onFinish, deadline }: Props) {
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

  // Sans correction en cours de route : la liste des erreurs est remise à la fin.
  const silent = mode === 'placement' || mode === 'exam';
  const missed = useRef<Mistake[]>([]);

  const ex = queue[pos];
  const bank = useOrderBank(ex);
  const mcqOrder = useMcqOrder(ex);
  const isRetry = pos >= exercises.length;
  const unit = UNIT_BY_ID[ex.id.replace(/^ai:/, '').split('#')[0]] ?? EXERCISE_BY_ID[ex.id]?.unit;
  const praise = useMemo(() => PRAISE[Math.floor(Math.random() * PRAISE.length)], [pos]);
  const [now, setNow] = useState(() => Date.now());
  const left = deadline ? Math.max(0, Math.ceil((deadline - now) / 1000)) : null;

  useEffect(() => {
    if (!deadline) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [deadline]);

  useEffect(() => {
    if (left !== 0) return;
    // Temps écoulé : les questions sans réponse comptent comme non réussies.
    const correct = exercises.filter((e) => firstTry[e.id]).length;
    onFinish({ total: exercises.length, correct, firstTry, mistakes, xp });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left === 0]);

  const check = () => {
    if (result !== null || !hasAnswer(answer)) return;
    const ok = evaluate(ex, answer, bank);
    const first = firstTry[ex.id] === undefined;
    if (silent) {
      if (!ok) missed.current.push({ exercise: ex, given: userAnswerText(ex, answer, bank) });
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
      if (mode === 'practice' || mode === 'quiz') recordPractice(ok, ok ? 10 : 0);
      else recordAnswer(ex.id, ok);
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
      const ft = silent && lastOk !== null ? { ...firstTry, [ex.id]: lastOk } : firstTry;
      const correct = exercises.filter((e) => ft[e.id]).length;
      onFinish({ total: exercises.length, correct, firstTry: ft, mistakes: mode === 'exam' ? missed.current : mistakes, xp });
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
  const answerText = correctAnswerText(ex);
  const slip = result === true && !overridden && hasSlip(ex, answer);

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn bare" onClick={onQuit} aria-label="Quitter">
          <Icon name="close" size={26} />
        </button>
        <div className="bar" aria-label={`Progression ${progress}%`}>
          <div className="bar-fill" style={{ width: `${progress}%` }} />
        </div>
        {left !== null ? (
          <span className={`session-count timer ${left <= 30 ? 'hurry' : ''}`} aria-label={`Temps restant ${left} secondes`}>
            {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
          </span>
        ) : (
          <span className="session-count">
            {Math.min(pos + 1, queue.length)}/{queue.length}
          </span>
        )}
      </header>

      <main className="session-body">
        <div className="session-tags">
          <span className={`tag ${silent ? 'ink' : 'blue'}`}>{mode === 'placement' ? 'Test de niveau' : mode === 'exam' ? 'Bilan' : TYPE_TAG[ex.type]}</span>
          {mode === 'placement' && 'level' in ex && <span className="tag outline">{(ex as { level: string }).level}</span>}
          {mode === 'exam' && <span className="tag outline">{title}</span>}
          {!silent && (unit || title) && <span className="tag outline">{mode === 'review' ? `Révision · ${unit?.title ?? ''}` : mode === 'practice' ? `Sur mesure · ${unit?.title ?? title}` : title}</span>}
          {isRetry && mode !== 'placement' && <span className="tag">On réessaie</span>}
        </div>
        <p className="muted">{silent && pos === 0 ? 'Pas de correction pendant le test : réponds au feeling.' : TYPE_LABEL[ex.type]}</p>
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
      </main>

      {result === null ? (
        <footer className="session-foot">
          {ex.type === 'mcq' && <p className="kbd-hint">Astuce : appuie sur 1, 2, 3 ou 4, puis Entrée.</p>}
          <button className="btn ink wide" disabled={!hasAnswer(answer)} onClick={check}>
            Valider
          </button>
          {!silent && !deadline && <AskButton key={ex.id} label="Un indice ?" context={exerciseHint(ex)} />}
          {silent && (
            <button className="btn wide" onClick={() => { missed.current.push({ exercise: ex, given: '' }); setFirstTry((f) => ({ ...f, [ex.id]: false })); advance(false, true); }}>
              Je ne sais pas
            </button>
          )}
        </footer>
      ) : (
        <footer className={`feedback ${result ? 'ok' : 'ko'}`} role="status" aria-live="polite">
          <div className="feedback-inner">
            {result ? (
              <>
                <p className="fb-title">
                  <Icon name="check" size={30} /> {overridden ? 'OK, on la compte juste.' : slip ? "C'est bon !" : praise}
                </p>
                {slip && <p className="small">Attention à l'orthographe : tu as écrit « {lastGiven} ». Voici la bonne écriture :</p>}
                <p className="fb-answer">
                  <span className="grow">{answerText}</span> {!looksFrench(answerText) && <SpeakButton text={answerText} />}
                </p>
                <details className="fb-why">
                  <summary>Pourquoi ?</summary>
                  <div className="fb-box" style={{ marginTop: 8 }}>
                    <Rich text={ex.explain} />
                  </div>
                </details>
              </>
            ) : (
              <>
                <p className="fb-title">
                  <Icon name="cross" size={30} /> Pas tout à fait
                </p>
                {lastGiven && <p className="small muted">Ta réponse : <s>{lastGiven}</s></p>}
                <p className="fb-answer">
                  <span className="grow">
                    Bonne réponse : <b>{answerText}</b>
                  </span>
                  {!looksFrench(answerText) && <SpeakButton text={answerText} />}
                </p>
                <div className="fb-box">
                  <span className="fb-label">
                    <Icon name="bulb" size={18} /> Pourquoi ?
                  </span>
                  <Rich text={ex.explain} />
                </div>
                {unit && (
                  <details className="fb-why">
                    <summary>Revoir la règle · {unit.title}</summary>
                    <div className="fb-box" style={{ marginTop: 8 }}>
                      <Rich text={unit.rule} />
                    </div>
                  </details>
                )}
              </>
            )}
            {!deadline && <AskButton context={exerciseContext(ex, lastGiven, result)} />}
            <div className="fb-actions">
              {!result && typed && wasFirst && !overridden && (
                <button className="link-btn" onClick={accept} title="Faute de frappe ou autre formulation correcte">
                  J'avais bon
                </button>
              )}
              <button className="btn ink" onClick={() => advance()} autoFocus>
                Continuer
              </button>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

const TYPE_TAG: Record<Exercise['type'], string> = {
  mcq: 'QCM',
  fill: 'À compléter',
  translate: 'Traduction',
  order: "Remets dans l'ordre"
};
