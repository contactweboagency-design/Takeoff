import { LEVELS, UNITS } from '../content';
import type { Level } from '../content/types';
import { dueCards } from '../engine/srs';
import { estimatedLevel, isCompleted, isUnlocked, levelProgress, nextUnit, stars, streak, todayXp } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav } from '../App';

const LEVEL_NAME: Record<Level, string> = {
  A1: 'A1 · Les bases',
  A2: 'A2 · Se débrouiller',
  B1: 'B1 · Être autonome',
  B2: 'B2 · Niveau pro (VIE)'
};

export const COMING_SOON = [
  { icon: '🎧', title: 'Écoute', text: 'Comprendre des phrases lues par une voix anglaise.' },
  { icon: '🎙️', title: "Parler", text: 'Répondre au micro et recevoir une correction.' },
  { icon: '💬', title: 'Conversation IA', text: 'Jeux de rôle : recruteur, collègue, client.' },
  { icon: '✈️', title: 'Parcours VIE marketing', text: 'Vocabulaire pro, entretien, e-mails, pitch.' }
];

export function Home({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const next = nextUnit(state);
  const due = dueCards(state.srs).length;
  const xpToday = todayXp(state);
  const goal = state.settings.dailyGoal;
  const pct = Math.min(100, Math.round((xpToday / goal) * 100));
  const level = estimatedLevel(state);

  return (
    <div className="page">
      <section className="stats-row">
        <div className="stat">
          <span className="stat-icon">🔥</span>
          <span className="stat-val">{streak(state)}</span>
          <span className="stat-lbl">jours de suite</span>
        </div>
        <div className="stat">
          <div className="ring" style={{ ['--p' as string]: `${pct}` }}>
            <span>{pct}%</span>
          </div>
          <span className="stat-lbl">
            {xpToday}/{goal} XP aujourd'hui
          </span>
        </div>
        <div className="stat">
          <span className="stat-icon">🎯</span>
          <span className="stat-val">{level}</span>
          <span className="stat-lbl">niveau estimé</span>
        </div>
      </section>

      {!state.placement && (
        <section className="card hero">
          <h2>Bienvenue sur Takeoff ✈️</h2>
          <p>
            Commence par un test rapide (24 questions, 5 minutes) pour trouver ton niveau. Les unités que tu maîtrises déjà
            seront débloquées.
          </p>
          <div className="row">
            <button className="btn primary" onClick={() => nav({ name: 'placement' })}>
              Faire le test de niveau
            </button>
            <button className="btn ghost" onClick={() => nav({ name: 'unit', id: UNITS[0].id })}>
              Commencer au début
            </button>
          </div>
        </section>
      )}

      {state.placement && next && (
        <section className="card hero">
          <p className="eyebrow">Continuer · {next.level}</p>
          <h2>{next.title}</h2>
          <p className="muted">{next.subtitle}</p>
          <button className="btn primary" onClick={() => nav({ name: 'unit', id: next.id })}>
            {state.units[next.id] ? 'Reprendre' : 'Commencer'} →
          </button>
        </section>
      )}

      {due > 0 && (
        <button className="card review-cta" onClick={() => nav({ name: 'review' })}>
          <span className="big">🔁</span>
          <span>
            <strong>{due} erreur{due > 1 ? 's' : ''} à revoir</strong>
            <br />
            <span className="muted">La révision espacée t'aide à ne plus refaire les mêmes fautes.</span>
          </span>
        </button>
      )}

      {LEVELS.map((lvl) => {
        const units = UNITS.filter((u) => u.level === lvl);
        const p = levelProgress(state, lvl);
        return (
          <section key={lvl} className="level">
            <div className="level-head">
              <h3>{LEVEL_NAME[lvl]}</h3>
              <span className="muted">
                {p.done}/{p.total}
              </span>
            </div>
            <div className="units">
              {units.map((u) => {
                const unlocked = isUnlocked(state, u);
                const done = isCompleted(state, u.id);
                const st = stars(state, u.id);
                const isNext = next?.id === u.id;
                return (
                  <button
                    key={u.id}
                    className={`unit-card ${done ? 'done' : ''} ${unlocked ? '' : 'locked'} ${isNext ? 'next' : ''}`}
                    onClick={() => nav({ name: 'unit', id: u.id })}
                  >
                    <span className="unit-badge">{done ? '✓' : unlocked ? UNITS.indexOf(u) + 1 : '🔒'}</span>
                    <span className="unit-text">
                      <strong>{u.title}</strong>
                      <span className="muted">{u.subtitle}</span>
                    </span>
                    <span className="unit-stars" aria-label={`${st} étoiles`}>
                      {done ? '★'.repeat(st) + '☆'.repeat(3 - st) : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className="level">
        <div className="level-head">
          <h3>Bientôt dans Takeoff</h3>
        </div>
        <div className="soon-grid">
          {COMING_SOON.map((m) => (
            <div key={m.title} className="soon">
              <span className="big">{m.icon}</span>
              <strong>{m.title}</strong>
              <span className="muted">{m.text}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
