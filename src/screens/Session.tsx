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
  isSound,
  isTyped,
  TYPE_LABEL,
  useMcqOrder,
  useOrderBank,
  userAnswerText,
  type Answer
} from '../components/ExerciseView';
import { AskButton, exerciseContext, exerciseHint } from '../components/Teacher';
import { Bagou, Obj } from '../components/Bagou';
import { Icon } from '../components/Icon';
import { Zip } from '../components/Zip';
import type { ObjectName } from '../art/objects';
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
  /** Remplace l'étiquette « Bilan » d'une épreuve. */
  tag?: string;
  /** L'objet à gagner avec cette leçon. */
  object?: ObjectName;
}

const PRAISE = ['Bravo !', 'Exact !', 'Parfait !', 'Bien joué !', 'Excellent !', 'Yes!'];

export function Session({ exercises, mode, title, tag, object, onQuit, onFinish, deadline }: Props) {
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
  // « Je ne peux pas écouter / parler maintenant » : ces exercices sortent de la séance et de la note.
  const [skipped, setSkipped] = useState<string[]>([]);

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
    if (ex.type !== 'say' && result === null && hasAnswer(answer)) settle(evaluate(ex, answer, bank), userAnswerText(ex, answer, bank));
  };

  const settle = (ok: boolean, given: string) => {
    const first = firstTry[ex.id] === undefined;
    if (silent) {
      if (!ok) missed.current.push({ exercise: ex, given });
      setFirstTry((f) => ({ ...f, [ex.id]: ok }));
      // Pas de correction pendant le test : on passe directement à la suite.
      advance(ok, true);
      return;
    }
    setResult(ok);
    setWasFirst(first);
    setLastGiven(given);
    if (first) {
      setPrevCard(getSnapshot().state.srs[ex.id]);
      setOverridden(false);
      setFirstTry((f) => ({ ...f, [ex.id]: ok }));
      if (mode === 'practice' || mode === 'quiz' || ex.type === 'say') recordPractice(ok, ok ? 10 : 0);
      else recordAnswer(ex.id, ok);
      if (ok) setXp((x) => x + 10);
      else {
        setMistakes((m) => [...m, { exercise: ex, given }]);
        // On repose la question à la fin de la séance pour ancrer la correction.
        setQueue((q) => [...q, ex]);
      }
    }
  };

  /** Dire une phrase entraîne, mais ne compte pas dans la note : la transcription n'est pas assez fiable pour ça. */
  const scored = (out: string[]) => exercises.filter((e) => e.type !== 'say' && !out.includes(e.id));

  const skipSound = () => {
    const gone = (e: Exercise) => (ex.type === 'say' ? e.type === 'say' : e.type === 'hear' || e.type === 'dictate');
    const out = [...skipped, ...exercises.filter((e) => gone(e) && firstTry[e.id] === undefined).map((e) => e.id)];
    const rest = queue.filter((e, i) => i < pos || !gone(e));
    setSkipped(out);
    if (rest.length > pos) {
      setQueue(rest);
      setAnswer(emptyAnswer(rest[pos]));
      return;
    }
    const list = scored(out);
    if (!list.length) return onQuit();
    onFinish({ total: list.length, correct: list.filter((e) => firstTry[e.id]).length, firstTry, mistakes, xp });
  };

  const advance = (lastOk: boolean | null = result, _placement = false) => {
    const nextPos = pos + 1;
    if (nextPos >= queue.length) {
      const ft = silent && lastOk !== null ? { ...firstTry, [ex.id]: lastOk } : firstTry;
      const list = scored(skipped);
      const correct = list.filter((e) => ft[e.id]).length;
      onFinish({ total: list.length, correct, firstTry: ft, mistakes: mode === 'exam' ? missed.current : mistakes, xp });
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
  const typed = isTyped(ex);
  const answerText = correctAnswerText(ex);
  const slip = result === true && !overridden && hasSlip(ex, answer);

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn bare" onClick={onQuit} aria-label="Quitter">
          <Icon name="close" size={26} />
        </button>
        <Zip value={progress} />
        {left !== null ? (
          <span className={`session-count timer ${left <= 30 ? 'hurry' : ''}`} aria-label={`Temps restant ${left} secondes`}>
            {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
          </span>
        ) : (
          <span className="session-count">
            {Math.min(pos + 1, queue.length)}/{queue.length}
          </span>
        )}
        {object && <Obj name={object} size={36} />}
      </header>

      <main className="session-body">
        <div className="session-tags">
          <span className={`tag ${silent ? 'ink' : 'blue'}`}>{mode === 'placement' ? 'Test de niveau' : mode === 'exam' ? (tag ?? 'Bilan') : TYPE_TAG[ex.type]}</span>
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
          onSaid={(heard) => settle(true, heard)}
        />
      </main>

      {result === null ? (
        <footer className="session-foot">
          {(ex.type === 'mcq' || ex.type === 'hear') && <p className="kbd-hint">Astuce : appuie sur 1, 2, 3 ou 4, puis Entrée.</p>}
          {ex.type === 'say' ? (
            <button className="btn wide" onClick={() => settle(true, '')}>
              Je l'ai dite, continuer
            </button>
          ) : (
            <button className="btn ink wide" disabled={!hasAnswer(answer)} onClick={check}>
              Valider
            </button>
          )}
          {isSound(ex) && (
            <button className="link-btn" style={{ alignSelf: 'center' }} onClick={skipSound}>
              {ex.type === 'say' ? 'Je ne peux pas parler maintenant' : 'Je ne peux pas écouter maintenant'}
            </button>
          )}
          {!silent && !deadline && !isSound(ex) && <AskButton key={ex.id} label="Un indice ?" context={exerciseHint(ex)} />}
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
                  <Bagou size={72} mood="fier" /> {overridden ? 'OK, on la compte juste.' : slip ? "C'est bon !" : praise}
                </p>
                {(ex.type === 'hear' || ex.type === 'dictate') && <p className="small">{ex.type === 'hear' ? answerText : ex.fr}</p>}
                {slip && <p className="small">Attention à l'orthographe : tu as écrit « {lastGiven} ». Voici la bonne écriture :</p>}
                <p className="fb-answer">
                  <span className="grow">{ex.type === 'hear' ? ex.en : answerText}</span> {ex.type === 'hear' ? <SpeakButton text={ex.en} /> : !looksFrench(answerText) && <SpeakButton text={answerText} />}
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
                  <Bagou size={72} mood="froisse" /> Pas tout à fait
                </p>
                {lastGiven && <p className="small muted">Ta réponse : <s>{lastGiven}</s></p>}
                <p className="fb-answer">
                  <span className="grow">
                    {ex.type === 'hear' ? 'La phrase : ' : 'Bonne réponse : '}<b>{ex.type === 'hear' ? ex.en : answerText}</b>
                  </span>
                  {(ex.type === 'hear' || !looksFrench(answerText)) && <SpeakButton text={ex.type === 'hear' ? ex.en : answerText} />}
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
  order: "Remets dans l'ordre",
  hear: 'Écoute',
  dictate: 'Dictée',
  say: 'À voix haute'
};
