import { useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { addDays, dayKey } from '../engine/date';
import { DAILY_SECONDS, DAILY_SIZE, dailyExercises, dailyStreak } from '../engine/decks';
import { getSnapshot, recordDaily, useStore } from '../engine/store';
import type { Nav } from '../App';
import { Results } from './Results';
import { Session, type SessionResult } from './Session';

export function Daily({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const today = dayKey();
  const [phase, setPhase] = useState<'intro' | 'play' | 'results'>('intro');
  const [deadline, setDeadline] = useState(0);
  const [result, setResult] = useState<SessionResult | null>(null);
  // Les mêmes questions toute la journée, sur tous les appareils.
  const exercises = useMemo(() => dailyExercises(getSnapshot().state, today), [today]);
  const done = state.daily?.[today];
  const streak = dailyStreak(state, today, addDays);

  if (phase === 'play') {
    return (
      <Session
        exercises={exercises}
        mode="unit"
        title="Défi du jour"
        deadline={deadline}
        onQuit={() => setPhase('intro')}
        onFinish={(r) => {
          recordDaily(r.correct, r.total);
          setResult(r);
          setPhase('results');
        }}
      />
    );
  }

  if (phase === 'results' && result) {
    const left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
    return (
      <Results
        result={result}
        title="Défi du jour"
        hideScoreVerdict
        lead={left > 0 ? `Terminé avec ${Math.floor(left / 60)} min ${left % 60} s d'avance. Reviens demain pour un nouveau défi !` : 'Temps écoulé ! Les questions sans réponse comptent comme ratées. Reviens demain pour un nouveau défi.'}
        actions={[
          { label: 'Retenter (même défi)', onClick: () => { setDeadline(Date.now() + DAILY_SECONDS * 1000); setPhase('play'); } },
          { label: 'Autres jeux', primary: true, onClick: () => nav({ name: 'space', id: 'games' }) },
          { label: "Retour à l'accueil", onClick: () => nav({ name: 'home' }) }
        ]}
      />
    );
  }

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'space', id: 'games' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="pill-stat" title="Défis de suite">
          <Icon name="flame" size={22} /> {streak}
        </span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Défi du jour<span className="hl">.</span>
        </h1>
        <p className="lead">
          {DAILY_SIZE} questions mélangées en 5 minutes : grammaire, vocabulaire, phrases clés. On pioche surtout dans ce que tu as déjà vu, et dans tes erreurs à revoir.
        </p>
      </div>
      <section className="card dark">
        <span className="tag" style={{ alignSelf: 'flex-start' }}>
          <Icon name="timer" size={16} /> 5:00
        </span>
        <h2>{done ? `Fait : ${done.score}/${done.total}` : 'Prêt ?'}</h2>
        <p className="muted">
          {done
            ? 'Tu peux le refaire pour améliorer ton score. Ton meilleur essai du jour est gardé.'
            : 'Le chrono démarre quand tu appuies. Les erreurs reviennent à la fin, comme d’habitude.'}
        </p>
        <button className="btn signature wide" disabled={!exercises.length} onClick={() => { setDeadline(Date.now() + DAILY_SECONDS * 1000); setPhase('play'); }}>
          {done ? 'Retenter le défi' : 'Lancer le défi'}
        </button>
      </section>
      <section className="card soft">
        <div className="row">
          <Icon name="flame" size={22} />
          <strong>
            {streak ? `${streak} jour${streak > 1 ? 's' : ''} de suite` : 'Commence ta série'}
          </strong>
        </div>
        <p className="small muted">Un défi par jour suffit pour garder le rythme. Un nouveau défi t'attend chaque matin.</p>
      </section>
    </div>
  );
}
