import { useMemo, useState } from 'react';
import { EXERCISE_BY_ID } from '../content';
import { activeCards, dueCards } from '../engine/srs';
import { weakUnits } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav } from '../App';
import { Results } from './Results';
import { Session, type SessionResult } from './Session';

const SESSION_SIZE = 15;

function when(ts: number): string {
  const diff = ts - Date.now();
  const days = Math.ceil(diff / 86_400_000);
  if (days <= 1) return 'demain';
  return `dans ${days} jours`;
}

export function Review({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const [phase, setPhase] = useState<'intro' | 'session' | 'done'>('intro');
  const [result, setResult] = useState<SessionResult | null>(null);
  const due = dueCards(state.srs).filter((id) => EXERCISE_BY_ID[id]);
  const learning = activeCards(state.srs).filter((id) => EXERCISE_BY_ID[id]);
  const mastered = Object.values(state.srs).filter((c) => c.box < 0).length;
  const weak = weakUnits(state);
  const nextDue = learning.map((id) => state.srs[id].due).filter((d) => d > Date.now()).sort((a, b) => a - b)[0];

  // On fige la liste au lancement de la séance
  const [batch, setBatch] = useState<string[]>([]);
  const exercises = useMemo(() => batch.map((id) => EXERCISE_BY_ID[id].exercise), [batch]);

  if (phase === 'session' && exercises.length) {
    return (
      <Session
        exercises={exercises}
        mode="review"
        title="Révisions"
        onQuit={() => setPhase('intro')}
        onFinish={(r) => {
          setResult(r);
          setPhase('done');
        }}
      />
    );
  }

  if (phase === 'done' && result) {
    return (
      <Results
        result={result}
        title="Révision terminée"
        hideScoreVerdict
        actions={[
          ...(due.length ? [{ label: `Continuer (${due.length})`, primary: true, onClick: () => { setBatch(due.slice(0, SESSION_SIZE)); setPhase('session'); } }] : []),
          { label: "Retour à l'accueil", onClick: () => nav({ name: 'home' }) }
        ]}
      />
    );
  }

  return (
    <div className="page">
      <h1>Réviser</h1>
      <p className="muted lead">
        Chaque erreur devient une carte de révision. Bien répondue, elle revient de plus en plus tard (1, 3, 7, 16 puis 35
        jours) jusqu'à être maîtrisée. Ratée, elle repart au début.
      </p>
      <section className="stats-row">
        <div className="stat"><span className="stat-val">{due.length}</span><span className="stat-lbl">à revoir maintenant</span></div>
        <div className="stat"><span className="stat-val">{learning.length}</span><span className="stat-lbl">en apprentissage</span></div>
        <div className="stat"><span className="stat-val">{mastered}</span><span className="stat-lbl">maîtrisées</span></div>
      </section>
      {due.length > 0 ? (
        <button className="btn primary wide" onClick={() => { setBatch(due.slice(0, SESSION_SIZE)); setPhase('session'); }}>
          Lancer la révision ({Math.min(due.length, SESSION_SIZE)} questions)
        </button>
      ) : (
        <div className="card">
          <p>
            <strong>Rien à revoir pour l'instant 🎉</strong>
          </p>
          <p className="muted">
            {nextDue ? `Prochaine révision ${when(nextDue)}.` : 'Fais des exercices : tes erreurs apparaîtront ici.'}
          </p>
        </div>
      )}
      {weak.length > 0 && (
        <section className="level">
          <div className="level-head"><h3>Tes points faibles</h3></div>
          {weak.map(({ unit, count }) => (
            <button key={unit.id} className="unit-card" onClick={() => nav({ name: 'unit', id: unit.id })}>
              <span className="unit-badge">{count}</span>
              <span className="unit-text">
                <strong>{unit.title}</strong>
                <span className="muted">{count} erreur{count > 1 ? 's' : ''} en cours · relire la leçon</span>
              </span>
            </button>
          ))}
        </section>
      )}
    </div>
  );
}
