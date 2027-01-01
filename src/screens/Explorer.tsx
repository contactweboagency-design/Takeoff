import { UNITS, VIE_UNITS } from '../content';
import { Icon, type IconName } from '../components/Icon';
import { dayKey } from '../engine/date';
import { dueFlashIds } from '../engine/decks';
import { isCompleted } from '../engine/stats';
import { useStore } from '../engine/store';
import { dueMistakes } from '../engine/teacher-state';
import type { Nav, Route } from '../App';

interface Row {
  label: string;
  icon: IconName;
  route: Route;
  /** Seulement quand il y a quelque chose à savoir. */
  hint?: string;
}

/** Tout ce qui n'est pas la prochaine leçon, rangé en trois groupes. */
export function Explorer({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const cards = dueFlashIds(state.flash).length;
  const book = dueMistakes(state.mistakes).length;
  const today = state.daily?.[dayKey()];
  const progress = (units: { id: string }[]) => {
    const n = units.filter((u) => isCompleted(state, u.id)).length;
    return n ? `${n}/${units.length}` : undefined;
  };
  const groups: { title: string; color: string; rows: Row[] }[] = [
    {
      title: 'Apprendre',
      color: 'var(--berry)',
      rows: [
        { label: 'Grammaire', icon: 'learn', route: { name: 'grammar' }, hint: progress(UNITS) },
        { label: 'Vocabulaire', icon: 'book', route: { name: 'space', id: 'vocab' }, hint: cards ? `${cards} carte${cards > 1 ? 's' : ''} à revoir` : undefined },
        { label: 'Phrases clés', icon: 'chat', route: { name: 'space', id: 'phrases' } },
        { label: 'Mémo des règles', icon: 'memo', route: { name: 'memo' } }
      ]
    },
    {
      title: 'Pratiquer',
      color: 'var(--sun)',
      rows: [
        { label: 'Défi du jour', icon: 'timer', route: { name: 'daily' }, hint: today ? `Fait, ${today.score}/${today.total}` : '5 min' },
        { label: 'Lire et écouter', icon: 'headphones', route: { name: 'space', id: 'read' } },
        { label: 'Jeux et défis', icon: 'game', route: { name: 'space', id: 'games' } },
        { label: 'Mon prof', icon: 'target', route: { name: 'coach', id: 'plan' }, hint: book ? `${book} faute${book > 1 ? 's' : ''} à revoir` : 'Programme du jour' }
      ]
    },
    {
      title: 'Partir',
      color: 'var(--mint)',
      rows: [
        { label: "Vie à l'étranger", icon: 'globe', route: { name: 'space', id: 'abroad' } },
        { label: 'Parcours VIE', icon: 'plane', route: { name: 'vie' }, hint: progress(VIE_UNITS) }
      ]
    }
  ];
  return (
    <div className="page">
      <h1>Explorer</h1>
      {groups.map((g) => (
        <section key={g.title} className="stack" style={{ gap: 8 }}>
          <h2 className="section-title">{g.title}</h2>
          <div className="rows">
            {g.rows.map((r) => (
              <button key={r.label} onClick={() => nav(r.route)}>
                <span className="rows-icon" style={{ background: g.color }}>
                  <Icon name={r.icon} size={22} className="plain" />
                </span>
                <strong>{r.label}</strong>
                {r.hint && <span className="muted small">{r.hint}</span>}
                <Chevron />
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const Chevron = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chevron">
    <path d="m9 5 7 7-7 7" />
  </svg>
);
