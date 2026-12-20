import { LEVELS, UNITS } from '../content';
import type { Level } from '../content/types';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { UnitCard } from '../components/UnitCard';
import { dueCards } from '../engine/srs';
import { dueFlashIds } from '../engine/decks';
import { dayKey } from '../engine/date';
import { isCompleted, isUnlocked, levelProgress, nextUnit, stars, streak, todayXp, totalXp } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav } from '../App';

const LEVEL_NAME: Record<Level, string> = {
  A1: 'Les bases',
  A2: 'Se débrouiller',
  B1: 'Être autonome',
  B2: 'Niveau pro (VIE)'
};

function greeting(email?: string) {
  const name = email?.split('@')[0].split(/[._-]/)[0];
  return name && name.length > 1 && name.length < 14 ? `Salut ${name[0].toUpperCase()}${name.slice(1)}, on décolle ?` : 'Salut, on décolle ?';
}

export function Home({ nav }: { nav: Nav }) {
  const { state, auth } = useStore();
  const next = nextUnit(state);
  const due = dueCards(state.srs).length;
  const xpToday = todayXp(state);
  const goal = state.settings.dailyGoal;
  const dueFlash = dueFlashIds(state.flash).length;
  const challenge = state.daily?.[dayKey()];

  return (
    <div className="page">
      <header className="home-head">
        <Logo size={30} />
        <div className="pills">
          <span className="pill-stat" title="Jours de suite">
            <Icon name="flame" size={22} /> {streak(state)}
          </span>
          <span className="pill-stat" title={`${xpToday}/${goal} XP aujourd'hui`}>
            <Icon name="bolt" size={22} /> {totalXp(state)}
          </span>
        </div>
      </header>

      <h2 style={{ marginTop: 4 }}>{greeting(auth?.email)}</h2>

      {!state.placement && (
        <section className="card dark">
          <span className="tag" style={{ alignSelf: 'flex-start' }}>5 minutes</span>
          <h2>Trouve ton niveau</h2>
          <p className="muted">24 questions de A1 à B2. Les unités que tu maîtrises déjà seront ouvertes.</p>
          <button className="btn signature wide" onClick={() => nav({ name: 'placement' })}>
            Faire le test de niveau
          </button>
          <button className="link-btn" style={{ color: 'var(--on-dark)' }} onClick={() => nav({ name: 'unit', id: UNITS[0].id })}>
            Commencer au tout début
          </button>
        </section>
      )}

      {state.placement && next && (
        <section className="card dark">
          <span className="tag" style={{ alignSelf: 'flex-start' }}>
            {next.level} · Unité {UNITS.indexOf(next) + 1}
          </span>
          <h2>{next.title}</h2>
          <p className="muted">{next.subtitle}</p>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <div className="bar">
              <div className="bar-fill" style={{ width: `${Math.min(100, Math.round((xpToday / goal) * 100))}%` }} />
            </div>
            <span className="eyebrow" style={{ color: 'var(--on-dark)' }}>
              {xpToday}/{goal} XP
            </span>
          </div>
          <button className="btn signature wide" onClick={() => nav({ name: 'unit', id: next.id })}>
            {state.units[next.id] ? 'Reprendre la leçon' : 'Commencer la leçon'}
          </button>
        </section>
      )}

      {due > 0 && (
        <button className="card quick" onClick={() => nav({ name: 'review' })}>
          <span className="tile">
            <Icon name="review" size={28} />
          </span>
          <span className="grow">
            <strong>
              {due} erreur{due > 1 ? 's' : ''} à revoir
            </strong>
            <span className="muted small">Quelques minutes, avant qu'elles s'installent</span>
          </span>
          <Icon name="arrow-right" size={22} />
        </button>
      )}

      <button className="card quick" onClick={() => nav({ name: 'daily' })}>
        <span className="tile" style={{ background: 'var(--amber)' }}>
          <Icon name="timer" size={28} />
        </span>
        <span className="grow">
          <strong>Défi du jour</strong>
          <span className="muted small">{challenge ? `Fait : ${challenge.score}/${challenge.total}. Tu peux battre ton score !` : '5 minutes, 15 questions mélangées'}</span>
        </span>
        {challenge ? <span className="tag soft">✓</span> : <Icon name="arrow-right" size={22} />}
      </button>

      {dueFlash > 0 && (
        <button className="card quick" onClick={() => nav({ name: 'deck', id: 'due' })}>
          <span className="tile" style={{ background: 'var(--amber)' }}>
            <Icon name="cards" size={28} />
          </span>
          <span className="grow">
            <strong>
              {dueFlash} carte{dueFlash > 1 ? 's' : ''} mémoire à revoir
            </strong>
            <span className="muted small">Ton vocabulaire, juste avant de l'oublier</span>
          </span>
          <Icon name="arrow-right" size={22} />
        </button>
      )}

      <button className="card quick" onClick={() => nav({ name: 'library' })}>
        <span className="tile" style={{ background: 'var(--lime)' }}>
          <Icon name="book" size={28} />
        </span>
        <span className="grow">
          <strong>Explorer</strong>
          <span className="muted small">Vocabulaire, phrases clés, prononciation, histoires, culture pro, jeux</span>
        </span>
        <Icon name="arrow-right" size={22} />
      </button>

      <button className="card quick" onClick={() => nav({ name: 'vie' })}>
        <span className="tile" style={{ background: 'var(--vermillon)', color: '#fff' }}>
          <Icon name="plane" size={28} />
        </span>
        <span className="grow">
          <strong>Parcours VIE</strong>
          <span className="muted small">Vocabulaire marketing, pitch, entretiens, e-mails, LinkedIn</span>
        </span>
        <Icon name="arrow-right" size={22} />
      </button>

      <button className="card quick" onClick={() => nav({ name: 'practice' })}>
        <span className="tile" style={{ background: 'var(--blue)', color: '#fff' }}>
          <Icon name="target" size={28} />
        </span>
        <span className="grow">
          <strong>Exercices sur mesure</strong>
          <span className="muted small">L'IA cible tes points faibles</span>
        </span>
        <Icon name="arrow-right" size={22} />
      </button>

      <button className="card quick" onClick={() => nav({ name: 'listen' })}>
        <span className="tile">
          <Icon name="headphones" size={28} />
        </span>
        <span className="grow">
          <strong>Écoute</strong>
          <span className="muted small">Dictées et mini-dialogues</span>
        </span>
        <Icon name="arrow-right" size={22} />
      </button>

      <button className="card quick" onClick={() => nav({ name: 'speak' })}>
        <span className="tile" style={{ background: 'var(--amber)' }}>
          <Icon name="mic" size={28} />
        </span>
        <span className="grow">
          <strong>Entraîne-toi à parler</strong>
          <span className="muted small">L'IA t'écoute et t'explique tes erreurs</span>
        </span>
        <Icon name="arrow-right" size={22} />
      </button>

      {LEVELS.map((lvl) => {
        const units = UNITS.filter((u) => u.level === lvl);
        const p = levelProgress(state, lvl);
        return (
          <section key={lvl} className="stack">
            <div className="level-head">
              <h3>
                {lvl} · {LEVEL_NAME[lvl]}
              </h3>
              <span className="tag outline">
                {p.done}/{p.total}
              </span>
            </div>
            <div className="units">
              {units.map((u) => (
                <UnitCard
                  key={u.id}
                  unit={u}
                  index={UNITS.indexOf(u) + 1}
                  done={isCompleted(state, u.id)}
                  next={next?.id === u.id}
                  locked={!isUnlocked(state, u)}
                  stars={stars(state, u.id)}
                  best={state.units[u.id]?.best}
                  onClick={() => nav({ name: 'unit', id: u.id })}
                />
              ))}
            </div>
          </section>
        );
      })}

    </div>
  );
}
