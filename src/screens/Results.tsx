import { correctAnswerText, questionText } from '../components/ExerciseView';
import { AskButton, exerciseContext } from '../components/Teacher';
import { Icon } from '../components/Icon';
import { Confetti, CountUp } from '../components/Celebrations';
import { Rich } from '../components/Rich';
import { streak } from '../engine/stats';
import { useStore } from '../engine/store';
import type { SessionResult } from './Session';

interface Action {
  label: string;
  onClick: () => void;
  primary?: boolean;
}

export function Results({
  result,
  title,
  passMessage,
  actions,
  hideScoreVerdict,
  lead,
  noReview,
  heading,
  note
}: {
  result: SessionResult;
  title: string;
  passMessage?: string;
  actions: Action[];
  hideScoreVerdict?: boolean;
  /** Remplace le texte sous le titre. */
  lead?: string;
  /** Les erreurs ne vont pas dans les révisions (exercices générés). */
  noReview?: boolean;
  /** Remplace le grand titre. */
  heading?: string;
  /** Bonne nouvelle sous la note (mots ajoutés aux cartes). */
  note?: string;
}) {
  const { state } = useStore();
  const score = Math.round((result.correct / Math.max(1, result.total)) * 100);
  const passed = score >= 80;
  const win = hideScoreVerdict || passed;
  return (
    <div className="page results">
      {passed && <Confetti />}
      <div className={`trophy ${win ? '' : 'soft'}`}>
        <Icon name={win ? 'trophy' : 'target'} size={64} />
      </div>
      <h1>{heading ?? (hideScoreVerdict ? title : passed ? 'Unité réussie !' : 'Encore un effort !')}</h1>
      <p className="lead" style={{ maxWidth: 340 }}>
        {lead ?? (hideScoreVerdict
          ? 'Les cartes bien répondues reviendront plus tard. Les autres, très vite.'
          : passed
            ? passMessage
            : `Il faut 80 % pour valider « ${title} ». Relis la règle et retente : tes erreurs sont aussi dans Réviser.`)}
      </p>
      <p className="score-big">
        <CountUp value={score} />
        <span>&nbsp;%</span>
      </p>
      <div className="stat-grid">
        <div className="card">
          <Icon name="bolt" size={22} />
          <span className="stat-val">+{result.xp}</span>
          <span className="stat-lbl">XP gagnés</span>
        </div>
        <div className="card">
          <Icon name="check" size={22} />
          <span className="stat-val">
            {result.correct}/{result.total}
          </span>
          <span className="stat-lbl">du premier coup</span>
        </div>
        <div className="card">
          <Icon name="flame" size={22} />
          <span className="stat-val">{streak(state)} j</span>
          <span className="stat-lbl">de suite</span>
        </div>
      </div>
      {note && (
        <div className="card soft" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: '12px 14px' }}>
          <Icon name="cards" size={22} />
          <span className="small" style={{ textAlign: 'left' }}>{note}</span>
        </div>
      )}
      {result.mistakes.length > 0 && !noReview && (
        <div className="card error" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: '12px 14px' }}>
          <Icon name="review" size={22} />
          <span className="small" style={{ textAlign: 'left' }}>
            {result.mistakes.length} erreur{result.mistakes.length > 1 ? 's' : ''} ajoutée{result.mistakes.length > 1 ? 's' : ''} à tes
            révisions. Elles reviendront au bon moment.
          </span>
        </div>
      )}

      <div className="stack" style={{ width: '100%', gap: 10, marginTop: 6 }}>
        {actions.map((a, i) => (
          <button key={a.label} className={`btn wide ${a.primary ? 'signature' : i === actions.length - 1 ? '' : ''}`} onClick={a.onClick}>
            {a.label}
          </button>
        ))}
      </div>

      {result.mistakes.length > 0 && (
        <section className="mistakes">
          <h3>Tes erreurs, expliquées</h3>
          {result.mistakes.map(({ exercise, given }) => (
            <div key={exercise.id} className="card soft">
              <p className="muted small">
                {questionText(exercise)}
              </p>
              <p className="bad">✗ {given || '(pas de réponse)'}</p>
              <p className="good">✓ {correctAnswerText(exercise)}</p>
              <div className="fb-box" style={{ background: 'var(--paper)' }}>
                <span className="fb-label">
                  <Icon name="bulb" size={18} /> Pourquoi ?
                </span>
                <Rich text={exercise.explain} />
              </div>
              <AskButton context={exerciseContext(exercise, given, false)} />
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
