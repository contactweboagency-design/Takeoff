import { useState } from 'react';
import { UNIT_BY_ID, UNITS } from '../content';
import { Rich } from '../components/Rich';
import { SpeakButton } from '../components/SpeakButton';
import { isUnlocked, stars } from '../engine/stats';
import { recordUnitResult, useStore } from '../engine/store';
import type { Nav } from '../App';
import { Results } from './Results';
import { Session, type SessionResult } from './Session';

export function UnitScreen({ id, nav, startPractice }: { id: string; nav: Nav; startPractice?: boolean }) {
  const unit = UNIT_BY_ID[id];
  const { state } = useStore();
  const [phase, setPhase] = useState<'lesson' | 'practice' | 'results'>(startPractice ? 'practice' : 'lesson');
  const [result, setResult] = useState<SessionResult | null>(null);
  const [run, setRun] = useState(0);

  if (!unit) return <div className="page"><p>Unité introuvable.</p></div>;
  const unlocked = isUnlocked(state, unit);
  const idx = UNITS.indexOf(unit);
  const nextUnit = UNITS[idx + 1];
  const progress = state.units[unit.id];

  if (phase === 'practice') {
    return (
      <Session
        key={run}
        exercises={unit.exercises}
        mode="unit"
        title={unit.title}
        onQuit={() => setPhase('lesson')}
        onFinish={(r) => {
          const score = Math.round((r.correct / r.total) * 100);
          recordUnitResult(unit.id, score);
          setResult(r);
          setPhase('results');
        }}
      />
    );
  }

  if (phase === 'results' && result) {
    return (
      <Results
        result={result}
        title={unit.title}
        passMessage={nextUnit ? `Unité suivante débloquée : ${nextUnit.title}` : 'Tu as terminé tout le parcours de grammaire !'}
        actions={[
          ...(result.correct / result.total >= 0.8 && nextUnit
            ? [{ label: `Unité suivante →`, primary: true, onClick: () => nav({ name: 'unit', id: nextUnit.id }) }]
            : []),
          { label: 'Recommencer', onClick: () => { setRun((r) => r + 1); setPhase('practice'); } },
          { label: 'Relire la leçon', onClick: () => setPhase('lesson') },
          { label: "Retour à l'accueil", onClick: () => nav({ name: 'home' }) }
        ]}
      />
    );
  }

  return (
    <div className="page lesson">
      <button className="back" onClick={() => nav({ name: 'home' })}>
        ← Parcours
      </button>
      <p className="eyebrow">
        Unité {idx + 1} · {unit.level}
      </p>
      <h1>{unit.title}</h1>
      <p className="muted lead">{unit.subtitle}</p>
      {progress && (
        <p className="pill">
          Meilleur score : {progress.best}% {'★'.repeat(stars(state, unit.id))}
        </p>
      )}

      {!unlocked && (
        <div className="card warn-box">
          🔒 Cette unité s'ouvre quand tu réussis la précédente (80 % minimum). Tu peux quand même lire la leçon, ou passer le
          test de niveau pour débloquer directement ton niveau.
        </div>
      )}

      <div className="card rule-box">
        <p className="fb-label">L'essentiel</p>
        <Rich text={unit.rule} />
      </div>

      {unit.lesson.map((sec, i) => (
        <section key={i} className="lesson-section">
          {sec.title && <h2>{sec.title}</h2>}
          <p>
            <Rich text={sec.text} />
          </p>
          {sec.examples && (
            <ul className="examples">
              {sec.examples.map((ex, j) => (
                <li key={j}>
                  <span className="en">
                    {ex.en} <SpeakButton text={ex.en} />
                  </span>
                  <span className="fr">{ex.fr}</span>
                </li>
              ))}
            </ul>
          )}
          {sec.trap && (
            <div className="trap">
              <strong>⚠️ Piège pour les francophones</strong>
              <p>
                <Rich text={sec.trap} />
              </p>
            </div>
          )}
        </section>
      ))}

      <div className="sticky-cta">
        <button className="btn primary wide" disabled={!unlocked} onClick={() => setPhase('practice')}>
          S'entraîner · {unit.exercises.length} exercices
        </button>
      </div>
    </div>
  );
}
