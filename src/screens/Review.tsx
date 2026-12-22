import { useMemo, useState } from 'react';
import { EXERCISE_BY_ID } from '../content';
import { activeCards, dueCards, INTERVALS } from '../engine/srs';
import { weakUnits } from '../engine/stats';
import { logActivity, useStore } from '../engine/store';
import { Icon } from '../components/Icon';
import { dueMistakes } from '../engine/teacher-state';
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
          logActivity('review');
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

  const launch = () => {
    setBatch(due.slice(0, SESSION_SIZE));
    setPhase('session');
  };
  // Cartes par boîte de Leitner : 0 = à revoir tout de suite … 5 = dans 35 jours
  const boxes = INTERVALS.map((_, b) => learning.filter((id) => state.srs[id].box === b).length);
  const maxBox = Math.max(1, ...boxes);
  const BOX_COLORS = ['var(--vermillon)', 'var(--amber)', 'var(--amber)', 'var(--lime)', 'var(--lime)', 'var(--ink)'];
  const minutes = Math.max(1, Math.round(Math.min(due.length, SESSION_SIZE) * 0.25));

  return (
    <div className="page">
      <div className="stack" style={{ gap: 6 }}>
        <h1>Réviser</h1>
        <p className="lead">Tes erreurs reviennent pile quand tu allais les oublier.</p>
      </div>

      <section className="card dark due-hero">
        <div className="row" style={{ flexWrap: 'nowrap', gap: 14 }}>
          <span className="count">{due.length}</span>
          <span className="stack" style={{ gap: 0 }}>
            <h3>{due.length > 1 ? 'cartes prêtes' : due.length === 1 ? 'carte prête' : 'Rien à revoir pour l\'instant'}</h3>
            <span className="muted small">
              {due.length > 0
                ? `environ ${minutes} minute${minutes > 1 ? 's' : ''}`
                : nextDue
                  ? `Prochaine révision ${when(nextDue)}.`
                  : 'Fais des exercices : tes erreurs arriveront ici.'}
            </span>
          </span>
        </div>
        {due.length > 0 && (
          <button className="btn signature wide" onClick={launch}>
            Lancer la révision
          </button>
        )}
      </section>

      <section className="stack">
        <h3 style={{ marginTop: 6 }}>Ta mémoire, boîte par boîte</h3>
        <div className="boxes" role="img" aria-label="Cartes par délai de révision">
          {boxes.map((n, b) => (
            <div key={b} className="box-col">
              <span>{n}</span>
              <div className="box-bar" style={{ height: `${Math.max(8, (n / maxBox) * 120)}px`, background: BOX_COLORS[b] }} />
              <span className="eyebrow">{b === 0 ? 'Auj.' : `${INTERVALS[b]} j`}</span>
            </div>
          ))}
        </div>
        <p className="muted small">
          {mastered} notion{mastered > 1 ? 's' : ''} acquise{mastered > 1 ? 's' : ''} au total · bien répondue, une carte passe à la boîte suivante.
        </p>
      </section>

      <button className="card quick" onClick={() => nav({ name: 'coach', id: 'mistakes' })}>
        <span className="tile"><Icon name="warning" size={26} /></span>
        <span className="grow">
          <strong>Carnet d'erreurs</strong>
          <span className="muted small">{dueMistakes(state.mistakes).length ? `À retravailler, à l'oral et à l'écrit : ${dueMistakes(state.mistakes).length}` : "Tes fautes à l'oral et à l'écrit"}</span>
        </span>
        <Icon name="arrow-right" size={22} />
      </button>

      {weak.length > 0 && (
        <section className="stack">
          <h3 style={{ marginTop: 6 }}>Tes points faibles</h3>
          {weak.map(({ unit, count }) => (
            <button key={unit.id} className="memo-item" onClick={() => nav({ name: 'unit', id: unit.id })}>
              <strong>{unit.title}</strong>
              <span className="tag outline">
                {count} erreur{count > 1 ? 's' : ''}
              </span>
            </button>
          ))}
        </section>
      )}
    </div>
  );
}
