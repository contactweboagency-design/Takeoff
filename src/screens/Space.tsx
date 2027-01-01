import { DIALOGUES, DICTATIONS } from '../content/listening';
import { TRACK_BY_ID, TRACKS, type Track } from '../content/library';
import { READINGS } from '../content/reading';
import { PODCASTS } from '../content/podcasts';
import { SERIAL_READINGS, SERIALS } from '../content/serials';
import { Icon, type IconName } from '../components/Icon';
import { isNewCard } from '../engine/srs';
import { ALL_CARDS, dueFlashIds } from '../engine/decks';
import { dayKey } from '../engine/date';
import { isCompleted } from '../engine/stats';
import { useStore } from '../engine/store';
import type { ProgressState } from '../engine/state';
import type { Nav, Route } from '../App';

export type SpaceId = 'vocab' | 'phrases' | 'read' | 'abroad' | 'games';

/** L'espace qui contient un parcours de la bibliothèque (pour le bouton retour). */
export const spaceOfTrack = (trackId: string): SpaceId => {
  const g = TRACK_BY_ID[trackId]?.group;
  return g === 'phrases' ? 'phrases' : g === 'life' ? 'abroad' : 'vocab';
};

interface Item {
  key: string;
  title: string;
  subtitle: string;
  icon: IconName;
  color: string;
  route: Route;
  badge?: string;
}

interface SpaceDef {
  title: string;
  lead: string;
  items: (s: ProgressState) => Item[];
}

const dark = (c: string) => c === 'var(--blue)' || c === 'var(--vermillon)' || c === 'var(--ink)';

const trackItem = (s: ProgressState, t: Track): Item => {
  const done = t.units.filter((u) => isCompleted(s, u.id)).length;
  return { key: t.id, title: t.title, subtitle: `${t.units.length} leçon${t.units.length > 1 ? 's' : ''} · ${t.subtitle}`, icon: t.icon as IconName, color: t.color, route: { name: 'track', id: t.id }, badge: done ? `${done}/${t.units.length}` : undefined };
};
const tracksOf = (s: ProgressState, g: Track['group']) => TRACKS.filter((t) => t.group === g).map((t) => trackItem(s, t));
const readCount = (s: ProgressState, kind: 'story' | 'web') => {
  const list = READINGS.filter((r) => r.kind === kind);
  const done = list.filter((r) => isCompleted(s, r.unit.id)).length;
  return done ? `${done}/${list.length}` : undefined;
};

const serialCount = (s: ProgressState) => {
  const done = SERIAL_READINGS.filter((r) => isCompleted(s, r.unit.id)).length;
  return done ? `${done}/${SERIAL_READINGS.length}` : undefined;
};
const podcastCount = (s: ProgressState) => {
  const done = PODCASTS.filter((p) => s.games?.[`podcast:${p.id}`]).length;
  return done ? `${done}/${PODCASTS.length}` : undefined;
};

export const SPACES: Record<SpaceId, SpaceDef> = {
  vocab: {
    title: 'Vocabulaire',
    lead: 'Les mots par thème, puis les cartes mémoire pour les retenir pour de bon.',
    items: (s) => {
      const due = dueFlashIds(s.flash).length;
      const [pronouns, basics, ...rest] = tracksOf(s, 'vocab');
      return [
        pronouns,
        basics,
        { key: 'cards', title: 'Cartes mémoire', subtitle: due ? `${due} à revoir aujourd'hui` : `Je vois le mot, je le retrouve · ${Object.values(s.flash ?? {}).filter((c) => !isNewCard(c)).length}/${ALL_CARDS.length} vus`, icon: 'cards', color: 'var(--amber)', route: { name: 'cards' }, badge: due ? String(due) : undefined },
        ...rest
      ];
    }
  },
  phrases: {
    title: 'Phrases clés',
    lead: 'Des phrases toutes prêtes, à apprendre par cœur et à réutiliser telles quelles.',
    items: (s) => tracksOf(s, 'phrases')
  },
  read: {
    title: 'Lire et écouter',
    lead: "Entraîne ton oreille et ta lecture avec des textes courts. Les mots difficiles s'expliquent au toucher.",
    items: (s) => [
      { key: 'listen', title: 'Dictées et dialogues', subtitle: `${DICTATIONS.length} dictées · ${DIALOGUES.length} mini-dialogues`, icon: 'headphones', color: 'var(--lime)', route: { name: 'listen' } },
      { key: 'stories', title: 'Mini-histoires', subtitle: 'Lire en anglais facile, les mots expliqués au toucher', icon: 'story', color: 'var(--amber)', route: { name: 'stories' }, badge: readCount(s, 'story') },
      { key: 'serials', title: 'Histoires à épisodes', subtitle: `${SERIALS.length} histoires, ${SERIAL_READINGS.length} épisodes à suivre`, icon: 'book', color: 'var(--lime)', route: { name: 'serials' }, badge: serialCount(s) },
      { key: 'podcasts', title: 'Podcasts', subtitle: `${PODCASTS.length} émissions du A1 au C1, avec transcription`, icon: 'mic', color: 'var(--amber)', route: { name: 'podcasts' }, badge: podcastCount(s) },
      { key: 'web', title: 'Anglais du web', subtitle: 'Posts LinkedIn, pubs, offre VIE, newsletter, article', icon: 'globe', color: 'var(--blue)', route: { name: 'web' }, badge: readCount(s, 'web') },
      { key: 'toeic', title: 'Préparation TOEIC', subtitle: 'Les 7 parties expliquées et 2 examens blancs chronométrés', icon: 'timer', color: 'var(--vermillon)', route: { name: 'toeic' } }
    ]
  },
  abroad: {
    title: "Vie à l'étranger",
    lead: 'Se débrouiller au quotidien et comprendre les codes du travail dans chaque pays.',
    items: (s) => tracksOf(s, 'life')
  },
  games: {
    title: 'Jeux et défis',
    lead: 'Quelques minutes par jour, pour garder le rythme en s’amusant.',
    items: (s) => {
      const today = s.daily?.[dayKey()];
      return [
        { key: 'daily', title: 'Défi du jour', subtitle: today ? `Fait aujourd'hui : ${today.score}/${today.total}` : '15 questions mélangées en 5 minutes', icon: 'timer', color: 'var(--amber)', route: { name: 'daily' }, badge: today ? '✓' : undefined },
        { key: 'match', title: 'Mots associés', subtitle: 'Relie chaque mot à sa traduction en 60 secondes', icon: 'game', color: 'var(--lime)', route: { name: 'match' } }
      ];
    }
  }
};

export function Space({ id, nav }: { id: string; nav: Nav }) {
  const { state } = useStore();
  const space = SPACES[id as SpaceId];
  if (!space) {
    return (
      <div className="page">
        <p>Rubrique introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'home' })}>Retour</button>
      </div>
    );
  }
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'home' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          {space.title}
          <span className="hl">.</span>
        </h1>
        <p className="lead">{space.lead}</p>
      </div>
      <div className="stack">
        {space.items(state).map((t) => (
          <button key={t.key} className="card quick" onClick={() => nav(t.route)}>
            <span className="tile" style={{ background: t.color, color: dark(t.color) ? '#fff' : undefined }}>
              <Icon name={t.icon} size={28} />
            </span>
            <span className="grow">
              <strong>{t.title}</strong>
              <span className="muted small">{t.subtitle}</span>
            </span>
            {t.badge ? <span className="tag soft">{t.badge}</span> : <Icon name="arrow-right" size={22} />}
          </button>
        ))}
      </div>
    </div>
  );
}
