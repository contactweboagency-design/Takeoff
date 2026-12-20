import { TRACKS, type Track } from '../content/library';
import { READINGS } from '../content/reading';
import { SOUNDS } from '../content/pronunciation';
import { Icon, type IconName } from '../components/Icon';
import { dueFlashIds, ALL_CARDS } from '../engine/decks';
import { dayKey } from '../engine/date';
import { isCompleted } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav, Route } from '../App';

interface Tile {
  key: string;
  title: string;
  subtitle: string;
  icon: IconName;
  color: string;
  route: Route;
  badge?: string;
}

const dark = (c: string) => c === 'var(--blue)' || c === 'var(--vermillon)' || c === 'var(--ink)';

function TileButton({ t, nav }: { t: Tile; nav: Nav }) {
  return (
    <button className="card quick" onClick={() => nav(t.route)}>
      <span className="tile" style={{ background: t.color, color: dark(t.color) ? '#fff' : undefined }}>
        <Icon name={t.icon} size={28} />
      </span>
      <span className="grow">
        <strong>{t.title}</strong>
        <span className="muted small">{t.subtitle}</span>
      </span>
      {t.badge ? <span className="tag soft">{t.badge}</span> : <Icon name="arrow-right" size={22} />}
    </button>
  );
}

export function Library({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const trackTile = (tr: Track): Tile => {
    const done = tr.units.filter((u) => isCompleted(state, u.id)).length;
    return { key: tr.id, title: tr.title, subtitle: tr.subtitle, icon: tr.icon as IconName, color: tr.color, route: { name: 'track', id: tr.id }, badge: done ? `${done}/${tr.units.length}` : undefined };
  };
  const tracks = (g: Track['group']) => TRACKS.filter((t) => t.group === g).map(trackTile);
  const due = dueFlashIds(state.flash).length;
  const seen = Object.keys(state.flash ?? {}).length;
  const today = state.daily?.[dayKey()];
  const readDone = (kind: 'story' | 'web') => READINGS.filter((r) => r.kind === kind && isCompleted(state, r.unit.id)).length;

  const sections: { title: string; tag: string; tiles: Tile[] }[] = [
    {
      title: 'Vocabulaire',
      tag: 'Mots',
      tiles: [
        tracks('vocab')[0],
        { key: 'cards', title: 'Cartes mémoire', subtitle: due ? `${due} carte${due > 1 ? 's' : ''} à revoir aujourd'hui` : `Je vois le mot, je le retrouve · ${seen}/${ALL_CARDS.length} vus`, icon: 'cards', color: 'var(--amber)', route: { name: 'cards' }, badge: due ? String(due) : undefined },
        ...tracks('vocab').slice(1)
      ]
    },
    { title: 'Phrases clés', tag: 'À dire', tiles: tracks('phrases') },
    {
      title: 'Pratique réelle',
      tag: 'La vraie vie',
      tiles: [
        { key: 'pron', title: 'Prononciation', subtitle: `Les sons difficiles : th, h, i/ee… (${SOUNDS.length} sons)`, icon: 'mic', color: 'var(--vermillon)', route: { name: 'pron' } },
        { key: 'stories', title: 'Mini-histoires', subtitle: 'Lire en anglais facile, les mots expliqués au toucher', icon: 'story', color: 'var(--lime)', route: { name: 'stories' }, badge: readDone('story') ? `${readDone('story')}/${READINGS.filter((r) => r.kind === 'story').length}` : undefined },
        ...tracks('life')
      ]
    },
    {
      title: 'Jeux et défis',
      tag: 'Motivation',
      tiles: [
        { key: 'daily', title: 'Défi du jour', subtitle: today ? `Fait aujourd'hui : ${today.score}/${today.total}` : '5 minutes, 15 questions mélangées', icon: 'timer', color: 'var(--amber)', route: { name: 'daily' }, badge: today ? '✓' : undefined },
        { key: 'match', title: 'Mots associés', subtitle: 'Relie chaque mot à sa traduction, contre la montre', icon: 'game', color: 'var(--lime)', route: { name: 'match' } },
        { key: 'web', title: 'Anglais du web', subtitle: 'Posts LinkedIn, pubs, offres VIE, articles marketing', icon: 'globe', color: 'var(--blue)', route: { name: 'web' }, badge: readDone('web') ? `${readDone('web')}/${READINGS.filter((r) => r.kind === 'web').length}` : undefined }
      ]
    }
  ];

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'home' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Explorer<span className="hl">.</span>
        </h1>
        <p className="lead">Vocabulaire, phrases toutes prêtes, vraie vie à l'étranger et jeux. Tout est ouvert : pioche ce qui te plaît.</p>
      </div>
      {sections.map((sec) => (
        <section key={sec.title} className="stack">
          <div className="level-head">
            <h3>{sec.title}</h3>
            <span className="tag outline">{sec.tag}</span>
          </div>
          {sec.tiles.map((t) => (
            <TileButton key={t.key} t={t} nav={nav} />
          ))}
        </section>
      ))}
    </div>
  );
}
