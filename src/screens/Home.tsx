import { UNITS, VIE_UNITS } from '../content';
import { TRACKS } from '../content/library';
import { Icon, type IconName } from '../components/Icon';
import { Logo } from '../components/Logo';
import { dueFlashIds } from '../engine/decks';
import { dayKey } from '../engine/date';
import { dueCards } from '../engine/srs';
import { isCompleted, nextUnit, streak, todayXp, totalXp } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav, Route } from '../App';
import { LEVEL_NAME } from './Grammar';

function greeting(email?: string) {
  const name = email?.split('@')[0].split(/[._-]/)[0];
  return name && name.length > 1 && name.length < 14 ? `Salut ${name[0].toUpperCase()}${name.slice(1)}, on décolle ?` : 'Salut, on décolle ?';
}

interface SpaceTile {
  title: string;
  hint: string;
  icon: IconName;
  color: string;
  route: Route;
}

const dark = (c: string) => c === 'var(--blue)' || c === 'var(--vermillon)';

export function Home({ nav }: { nav: Nav }) {
  const { state, auth } = useStore();
  const next = nextUnit(state);
  const due = dueCards(state.srs).length;
  const dueFlash = dueFlashIds(state.flash).length;
  const xpToday = todayXp(state);
  const goal = state.settings.dailyGoal;
  const challenge = state.daily?.[dayKey()];
  const doneIn = (ids: string[]) => ids.filter((id) => isCompleted(state, id)).length;
  const libDone = (group: string) => {
    const units = TRACKS.filter((t) => t.group === group).flatMap((t) => t.units);
    return `${doneIn(units.map((u) => u.id))}/${units.length} leçons`;
  };

  const spaces: SpaceTile[] = [
    { title: 'Grammaire', hint: `${doneIn(UNITS.map((u) => u.id))}/${UNITS.length} unités`, icon: 'learn', color: 'var(--vermillon)', route: { name: 'grammar' } },
    { title: 'Vocabulaire', hint: dueFlash ? `${dueFlash} cartes à revoir` : libDone('vocab'), icon: 'book', color: 'var(--lime)', route: { name: 'space', id: 'vocab' } },
    { title: 'Phrases clés', hint: libDone('phrases'), icon: 'chat', color: 'var(--amber)', route: { name: 'space', id: 'phrases' } },
    { title: 'Lire et écouter', hint: 'Histoires, podcasts, TOEIC', icon: 'headphones', color: 'var(--blue)', route: { name: 'space', id: 'read' } },
    { title: "Vie à l'étranger", hint: 'Situations, culture pro', icon: 'globe', color: 'var(--lime)', route: { name: 'space', id: 'abroad' } },
    { title: 'Parcours VIE', hint: `${doneIn(VIE_UNITS.map((u) => u.id))}/${VIE_UNITS.length} · pitch, entretiens`, icon: 'plane', color: 'var(--vermillon)', route: { name: 'vie' } },
    { title: 'Jeux et défis', hint: 'Défi du jour, mots associés', icon: 'game', color: 'var(--amber)', route: { name: 'space', id: 'games' } },
    { title: 'Sur mesure', hint: "L'IA cible tes points faibles", icon: 'target', color: 'var(--blue)', route: { name: 'practice' } }
  ];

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

      {!state.placement ? (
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
      ) : (
        next && (
          <section className="card dark">
            <span className="tag" style={{ alignSelf: 'flex-start' }}>
              Grammaire · {next.level} {LEVEL_NAME[next.level]} · Unité {UNITS.indexOf(next) + 1}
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
              {state.units[next.id] ? 'Reprendre la leçon' : 'Continuer'}
            </button>
          </section>
        )
      )}

      <h3 className="section-title">Aujourd'hui</h3>
      <div className="today">
        <button className={`today-item ${challenge ? '' : 'hot'}`} onClick={() => nav({ name: 'daily' })}>
          <Icon name={challenge ? 'check' : 'timer'} size={26} />
          <span className="grow">
            <strong>Défi du jour</strong>
            <span className="small muted">{challenge ? `${challenge.score}/${challenge.total}` : '5 min'}</span>
          </span>
        </button>
        <button className={`today-item ${due ? 'hot' : ''}`} onClick={() => nav({ name: 'review' })}>
          <Icon name="review" size={26} />
          <span className="grow">
            <strong>Erreurs</strong>
            <span className="small muted">{due ? `${due} à revoir` : 'À jour'}</span>
          </span>
        </button>
        <button className={`today-item ${dueFlash ? 'hot' : ''}`} onClick={() => nav(dueFlash ? { name: 'deck', id: 'due' } : { name: 'cards' })}>
          <Icon name="cards" size={26} />
          <span className="grow">
            <strong>Cartes</strong>
            <span className="small muted">{dueFlash ? `${dueFlash} à revoir` : 'Nouveaux mots'}</span>
          </span>
        </button>
      </div>

      <h3 className="section-title">Tes espaces</h3>
      <div className="space-grid">
        {spaces.map((s) => (
          <button key={s.title} className="space-tile" onClick={() => nav(s.route)}>
            <span className="tile" style={{ background: s.color, color: dark(s.color) ? '#fff' : undefined }}>
              <Icon name={s.icon} size={26} />
            </span>
            <strong>{s.title}</strong>
            <span className="small muted">{s.hint}</span>
          </button>
        ))}
      </div>

      <p className="small muted" style={{ textAlign: 'center' }}>
        Pour parler avec l'IA, va dans l'onglet <b>Parler</b>. Toutes les règles sont dans <b>Mémo</b>.
      </p>
    </div>
  );
}

