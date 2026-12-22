import { UNITS, VIE_UNITS } from '../content';
import { TRACKS } from '../content/library';
import { Icon, type IconName } from '../components/Icon';
import { Logo } from '../components/Logo';
import { dueFlashIds } from '../engine/decks';
import { dayKey } from '../engine/date';
import { dueCards } from '../engine/srs';
import { useOnline } from '../engine/network';
import { isDone, NEEDS_AI } from '../engine/plan';
import { dueMistakes } from '../engine/teacher-state';
import { isCompleted, streak, todayXp, totalXp } from '../engine/stats';
import { greeting, profileOf } from '../engine/profile';
import { useStore } from '../engine/store';
import type { Nav, Route } from '../App';
import { TASK_ICON, taskRoute, useDayPlan } from './Coach';

interface SpaceTile {
  title: string;
  hint: string;
  icon: IconName;
  color: string;
  route: Route;
}

const dark = (c: string) => c === 'var(--blue)' || c === 'var(--vermillon)';

export function Home({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const { name } = profileOf(state);
  const plan = useDayPlan();
  const today = dayKey();
  const planDone = plan?.tasks.filter((t) => isDone(state, t, today)).length ?? 0;
  const online = useOnline();
  const todo = plan?.tasks.filter((t) => !isDone(state, t, today)) ?? [];
  // Hors ligne, on propose d'abord ce qui marche sans l'IA.
  const task = online ? todo[0] : (todo.find((t) => !NEEDS_AI.includes(t.kind)) ?? todo[0]);
  const dueBook = dueMistakes(state.mistakes).length;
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
    { title: 'Mon prof', hint: dueBook ? `${dueBook} faute${dueBook > 1 ? 's' : ''} à retravailler` : 'Programme, niveau, carnet', icon: 'target', color: 'var(--blue)', route: { name: 'coach', id: 'plan' } }
  ];

  return (
    <div className="page">
      <header className="home-head">
        <Logo size={30} />
        <div className="pills">
          <button className={`pill-stat ${xpToday > 0 ? 'lit' : ''}`} title="Jours de suite" aria-label={`${streak(state)} jours de suite, voir mes statistiques`} onClick={() => nav({ name: 'stats' })}>
            <Icon name="flame" size={22} /> {streak(state)}
          </button>
          <button className="pill-stat" title={`${xpToday}/${goal} XP aujourd'hui`} aria-label={`${totalXp(state)} XP, voir mes statistiques`} onClick={() => nav({ name: 'stats' })}>
            <Icon name="bolt" size={22} /> {totalXp(state)}
          </button>
        </div>
      </header>

      <h2 style={{ marginTop: 4 }}>{greeting(name)}</h2>
      {!name && (
        <button className="link-btn ink" style={{ alignSelf: 'flex-start', padding: 0 }} onClick={() => nav({ name: 'me' })}>
          Ajoute ton prénom et ta photo
        </button>
      )}

      {!state.placement && !state.assessments ? (
        <section className="card dark">
          <span className="tag" style={{ alignSelf: 'flex-start' }}>20 minutes, en plusieurs fois</span>
          <h2>Trouve ton niveau</h2>
          <p className="muted">Une note de A1 à C1 en grammaire, vocabulaire, lecture, écoute, écriture et oral. Ton programme se règle dessus.</p>
          <button className="btn signature wide" onClick={() => nav({ name: 'placement' })}>
            Faire le test de niveau
          </button>
          <button className="link-btn" style={{ color: 'var(--on-dark)' }} onClick={() => nav({ name: 'unit', id: UNITS[0].id })}>
            Commencer au tout début
          </button>
        </section>
      ) : (
        plan && (
          <section className="card dark">
            <span className="tag" style={{ alignSelf: 'flex-start' }}>{task ? `Ton programme · ${plan.minutes} min` : 'Programme terminé'}</span>
            {task ? (
              <>
                <h2>{task.title}</h2>
                <p className="muted">{TASK_ICON[task.kind].label} · {task.minutes} min · {task.why}</p>
              </>
            ) : (
              <>
                <h2>C'est fait pour aujourd'hui !</h2>
                <p className="muted">Reviens demain, ou continue avec l'espace de ton choix.</p>
              </>
            )}
            <div className="row" style={{ flexWrap: 'nowrap' }}>
              <div className="bar" role="img" aria-label={`${planDone} activités faites sur ${plan.tasks.length}`}>
                <div className="bar-fill" style={{ width: `${Math.round((planDone / Math.max(1, plan.tasks.length)) * 100)}%` }} />
              </div>
              <span className="eyebrow" style={{ color: 'var(--on-dark)' }}>{planDone}/{plan.tasks.length}</span>
            </div>
            {task && (
              <button className="btn signature wide" onClick={() => nav(taskRoute(task))}>{planDone ? 'Continuer' : 'Commencer'}</button>
            )}
            <button className="link-btn" style={{ color: 'var(--on-dark)' }} onClick={() => nav({ name: 'coach', id: 'plan' })}>Voir et régler mon programme</button>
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

