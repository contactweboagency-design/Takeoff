import { correctAnswerText } from '../components/ExerciseView';
import { Rich } from '../components/Rich';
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
  hideScoreVerdict
}: {
  result: SessionResult;
  title: string;
  passMessage?: string;
  actions: Action[];
  hideScoreVerdict?: boolean;
}) {
  const score = Math.round((result.correct / Math.max(1, result.total)) * 100);
  const passed = score >= 80;
  return (
    <div className="page results">
      <div className="score-circle" style={{ ['--p' as string]: `${score}` }}>
        <span>{score}%</span>
      </div>
      <h1>{hideScoreVerdict ? title : passed ? 'Unité réussie !' : 'Continue, tu progresses !'}</h1>
      {!hideScoreVerdict && (
        <p className="muted">
          {title} · {result.correct}/{result.total} bonnes réponses du premier coup · +{result.xp} XP
        </p>
      )}
      {!hideScoreVerdict && passed && passMessage && <p className="pill ok">{passMessage}</p>}
      {!hideScoreVerdict && !passed && (
        <p className="pill warn">Il faut 80 % pour valider l'unité. Relis la règle et retente : tes erreurs sont aussi dans « Réviser ».</p>
      )}

      <div className="row wrap center">
        {actions.map((a) => (
          <button key={a.label} className={`btn ${a.primary ? 'primary' : ''}`} onClick={a.onClick}>
            {a.label}
          </button>
        ))}
      </div>

      {result.mistakes.length > 0 && (
        <section className="mistakes">
          <h2>Tes erreurs, expliquées</h2>
          {result.mistakes.map(({ exercise, given }) => (
            <div key={exercise.id} className="card mistake">
              <p className="muted small">
                {exercise.type === 'mcq'
                  ? exercise.prompt
                  : exercise.type === 'fill'
                    ? exercise.sentence
                    : `« ${exercise.fr} »`}
              </p>
              <p>
                <span className="bad">✗ {given || '(pas de réponse)'}</span>
              </p>
              <p>
                <span className="good">✓ {correctAnswerText(exercise)}</span>
              </p>
              <p className="small">
                <Rich text={exercise.explain} />
              </p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
