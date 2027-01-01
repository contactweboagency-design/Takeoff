import { lazy, Suspense, useEffect, useState } from 'react';
import { Home } from './screens/Home';
import { Explorer } from './screens/Explorer';
import { Memo } from './screens/Memo';
import { Placement } from './screens/Placement';
import { Profile } from './screens/Profile';
import { ProfileEdit } from './screens/ProfileEdit';
import { Review } from './screens/Review';
import { UnitScreen } from './screens/UnitScreen';
import { TabIcon, type TabIconName } from './components/TabIcon';
import { Onboarding } from './screens/Onboarding';
import { Speak } from './screens/Speak';
import { OralSession } from './screens/OralSession';
import { Conversation } from './screens/Conversation';
import { Call } from './screens/Call';
import { Calls } from './screens/Calls';
import { AccentScreen, GuessAccent } from './screens/Accents';
import { setDefaultAccent } from './engine/speech';
import { Vie } from './screens/Vie';
import { Pitch } from './screens/Pitch';
import { Writing } from './screens/Writing';
import { Practice } from './screens/Practice';
import { DialogueScreen, Dictation, Listen } from './screens/Listen';
import { Space } from './screens/Space';
import { Grammar } from './screens/Grammar';
import { TrackScreen } from './screens/TrackScreen';
import { Cards, DeckSession } from './screens/Cards';
import { ReadingList, Reader } from './screens/Reader';
import { SoundScreen } from './screens/Pronunciation';
import { Daily } from './screens/Daily';
import { Match, MatchGame } from './screens/Match';
import { Checkpoint } from './screens/Checkpoint';
import { SerialScreen, Serials } from './screens/Serials';
import { PodcastScreen, Podcasts } from './screens/Podcasts';
import { Coach } from './screens/Coach';
import { Drill } from './screens/Drill';
import { TeacherSheet } from './components/Teacher';
import { dueMistakes } from './engine/teacher-state';
import { Documents } from './screens/Documents';
import { Countries, CountryScreen } from './screens/Countries';
import { ApplicationScreen, Applications } from './screens/Applications';
import { WidgetScreen } from './screens/Widget';
import { Control, Departure, SuitcaseScreen } from './screens/Suitcase';
import { Stats } from './screens/Stats';
import { Celebrations } from './components/Celebrations';
import { ITEM_BY_UNIT } from './content/suitcases';
import { OfflineBar } from './components/Offline';
import { dueCards } from './engine/srs';
import { getSnapshot, useStore } from './engine/store';

// Le TOEIC pèse lourd et ne sert pas à chaque visite : chargé à part.
const Toeic = lazy(() => import('./screens/Toeic').then((m) => ({ default: m.Toeic })));
const ToeicPart = lazy(() => import('./screens/Toeic').then((m) => ({ default: m.ToeicPart })));
const ToeicExam = lazy(() => import('./screens/Toeic').then((m) => ({ default: m.ToeicExam })));

export type Route =
  | { name: 'home' }
  | { name: 'unit'; id: string }
  | { name: 'explorer' }
  | { name: 'valise'; id: string }
  | { name: 'controle'; id: string }
  | { name: 'depart'; id: string }
  | { name: 'repasser'; id: string }
  | { name: 'review' }
  | { name: 'placement' }
  | { name: 'memo' }
  | { name: 'speak' }
  | { name: 'oral'; id: string }
  | { name: 'chat'; id: string }
  | { name: 'calls' }
  | { name: 'call'; id: string }
  | { name: 'accent'; id: string }
  | { name: 'guess' }
  | { name: 'vie' }
  | { name: 'pitch' }
  | { name: 'write'; id: string }
  | { name: 'practice' }
  | { name: 'listen' }
  | { name: 'dictation'; id: string }
  | { name: 'dialogue'; id: string }
  | { name: 'profile' }
  | { name: 'me' }
  | { name: 'widget' }
  | { name: 'stats' }
  | { name: 'space'; id: string }
  | { name: 'grammar' }
  | { name: 'track'; id: string }
  | { name: 'cards' }
  | { name: 'deck'; id: string }
  | { name: 'stories' }
  | { name: 'web' }
  | { name: 'read'; id: string }
  | { name: 'sound'; id: string }
  | { name: 'daily' }
  | { name: 'match' }
  | { name: 'play'; id: string }
  | { name: 'checkpoint'; id: string }
  | { name: 'serials' }
  | { name: 'serial'; id: string }
  | { name: 'podcasts' }
  | { name: 'podcast'; id: string }
  | { name: 'toeic' }
  | { name: 'toeic-part'; id: string }
  | { name: 'toeic-exam'; id: string }
  | { name: 'coach'; id: string }
  | { name: 'drill' }
  | { name: 'documents' }
  | { name: 'countries' }
  | { name: 'country'; id: string }
  | { name: 'applications' }
  | { name: 'application'; id: string };

const WITH_ID = ['unit', 'valise', 'controle', 'depart', 'repasser', 'oral', 'chat', 'write', 'dictation', 'dialogue', 'track', 'deck', 'read', 'sound', 'play', 'space', 'coach', 'call', 'accent', 'country', 'application', 'checkpoint', 'serial', 'podcast', 'toeic-part', 'toeic-exam'] as const;
type WithId = Extract<Route, { id: string }>;
const hasId = (r: Route): r is WithId => (WITH_ID as readonly string[]).includes(r.name);

export type Nav = (r: Route) => void;

function parse(hash: string): Route {
  const [, name, id] = hash.replace(/^#\/?/, '/').split('/');
  switch (name) {
    case 'unit':
      return id ? { name: 'unit', id: decodeURIComponent(id) } : { name: 'home' };
    case 'oral':
    case 'chat':
      return id ? { name, id: decodeURIComponent(id) } : { name: 'speak' };
    case 'call':
      return id ? { name, id: decodeURIComponent(id) } : { name: 'calls' };
    case 'write':
      return id ? { name, id: decodeURIComponent(id) } : { name: 'vie' };
    case 'dictation':
    case 'dialogue':
    case 'accent':
      return id ? { name, id: decodeURIComponent(id) } : { name: 'listen' };
    case 'valise':
    case 'controle':
    case 'depart':
    case 'repasser':
    case 'track':
    case 'deck':
    case 'read':
    case 'sound':
    case 'play':
    case 'checkpoint':
    case 'serial':
    case 'podcast':
    case 'toeic-part':
    case 'toeic-exam':
    case 'space':
      return id ? { name, id: decodeURIComponent(id) } : { name: 'home' };
    case 'coach':
      return { name, id: id ?? 'plan' };
    case 'country':
      return id ? { name, id: decodeURIComponent(id) } : { name: 'countries' };
    case 'application':
      return id ? { name, id: decodeURIComponent(id) } : { name: 'applications' };
    case 'drill':
    case 'documents':
    case 'countries':
    case 'applications':
    case 'serials':
    case 'podcasts':
    case 'toeic':
    case 'calls':
    case 'guess':
    case 'grammar':
    case 'cards':
    case 'stories':
    case 'web':
    case 'daily':
    case 'match':
    case 'vie':
    case 'pitch':
    case 'practice':
    case 'listen':
    case 'speak':
    case 'review':
    case 'placement':
    case 'memo':
    case 'profile':
    case 'stats':
      return { name };
    // À part : TypeScript n'accepte pas plus de 25 noms dans le groupe du dessus.
    case 'me':
    case 'explorer':
    case 'widget':
      return { name };
    default:
      return { name: 'home' };
  }
}

function toHash(r: Route): string {
  if (hasId(r)) return `#/${r.name}/${encodeURIComponent(r.id)}`;
  return r.name === 'home' ? '#/' : `#/${r.name}`;
}

const TABS: { route: Route; label: string; icon: TabIconName }[] = [
  { route: { name: 'home' }, label: 'Valise', icon: 'valise' },
  { route: { name: 'review' }, label: 'Repasser', icon: 'repasser' },
  { route: { name: 'speak' }, label: 'Parler', icon: 'parler' },
  { route: { name: 'explorer' }, label: 'Explorer', icon: 'explorer' }
];

/** L'onglet allumé pour chaque écran. Tout ce qui n'est pas listé ici se trouve dans Explorer. */
const TAB_OF: Partial<Record<Route['name'], Route['name'] | null>> = {
  home: 'home', valise: 'home', controle: 'home', depart: 'home', placement: 'home',
  review: 'review', repasser: 'review',
  speak: 'speak', oral: 'speak', chat: 'speak', sound: 'speak', calls: 'speak', call: 'speak',
  profile: null, me: null, stats: null, widget: null
};
function tabOf(r: Route): Route['name'] | null {
  if (r.name === 'unit') return ITEM_BY_UNIT[r.id] ? 'home' : 'explorer';
  const tab = TAB_OF[r.name];
  return tab === undefined ? 'explorer' : tab;
}

const ONBOARDED_KEY = 'takeoff:onboarded';

export function App() {
  const [route, setRoute] = useState<Route>(() => parse(location.hash));
  const [onboarded, setOnboarded] = useState(() => localStorage.getItem(ONBOARDED_KEY) === '1');
  const { state } = useStore();
  setDefaultAccent(state.settings.accent);

  useEffect(() => {
    const onHash = () => {
      setRoute(parse(location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const nav: Nav = (r) => {
    const h = toHash(r);
    if (location.hash === h) {
      // Même adresse : on force le rafraîchissement (ex. « unité suivante » depuis les résultats)
      setRoute({ ...r });
      window.scrollTo(0, 0);
    } else location.hash = h;
  };

  if (!onboarded) {
    return (
      <Onboarding
        onFinish={() => {
          localStorage.setItem(ONBOARDED_KEY, '1');
          setOnboarded(true);
          if (!getSnapshot().state.placement) nav({ name: 'placement' });
        }}
      />
    );
  }

  const due = dueCards(state.srs).length + dueMistakes(state.mistakes).length;
  const activeTab = tabOf(route);

  return (
    <div className="app">
      <OfflineBar />
      <div className="content" key={route.name === 'coach' ? 'coach' : 'id' in route ? `${route.name}-${route.id}` : route.name}>
        {route.name === 'home' && <Home nav={nav} />}
        {route.name === 'unit' && <UnitScreen id={route.id} nav={nav} />}
        {route.name === 'explorer' && <Explorer nav={nav} />}
        {route.name === 'valise' && <SuitcaseScreen id={route.id} nav={nav} />}
        {route.name === 'controle' && <Control id={route.id} nav={nav} />}
        {route.name === 'depart' && <Departure id={route.id} nav={nav} />}
        {route.name === 'review' && <Review nav={nav} />}
        {route.name === 'repasser' && <Review nav={nav} unitId={route.id} />}
        {route.name === 'placement' && <Placement nav={nav} />}
        {route.name === 'speak' && <Speak nav={nav} />}
        {route.name === 'oral' && <OralSession id={route.id} nav={nav} />}
        {route.name === 'chat' && <Conversation id={route.id} nav={nav} />}
        {route.name === 'calls' && <Calls nav={nav} />}
        {route.name === 'call' && <Call id={route.id} nav={nav} />}
        {route.name === 'accent' && <AccentScreen id={route.id} nav={nav} />}
        {route.name === 'guess' && <GuessAccent nav={nav} />}
        {route.name === 'memo' && <Memo nav={nav} />}
        {route.name === 'vie' && <Vie nav={nav} />}
        {route.name === 'pitch' && <Pitch nav={nav} />}
        {route.name === 'write' && <Writing id={route.id} nav={nav} />}
        {route.name === 'practice' && <Practice nav={nav} />}
        {route.name === 'listen' && <Listen nav={nav} />}
        {route.name === 'dictation' && <Dictation id={route.id} nav={nav} />}
        {route.name === 'dialogue' && <DialogueScreen id={route.id} nav={nav} />}
        {route.name === 'space' && <Space id={route.id} nav={nav} />}
        {route.name === 'grammar' && <Grammar nav={nav} />}
        {route.name === 'track' && <TrackScreen id={route.id} nav={nav} />}
        {route.name === 'cards' && <Cards nav={nav} />}
        {route.name === 'deck' && <DeckSession id={route.id} nav={nav} />}
        {route.name === 'stories' && <ReadingList kind="story" nav={nav} />}
        {route.name === 'web' && <ReadingList kind="web" nav={nav} />}
        {route.name === 'read' && <Reader id={route.id} nav={nav} />}
        {route.name === 'sound' && <SoundScreen id={route.id} nav={nav} />}
        {route.name === 'daily' && <Daily nav={nav} />}
        {route.name === 'match' && <Match nav={nav} />}
        {route.name === 'play' && <MatchGame id={route.id} nav={nav} />}
        {route.name === 'checkpoint' && <Checkpoint id={route.id} nav={nav} />}
        {route.name === 'serials' && <Serials nav={nav} />}
        {route.name === 'serial' && <SerialScreen id={route.id} nav={nav} />}
        {route.name === 'podcasts' && <Podcasts nav={nav} />}
        {route.name === 'podcast' && <PodcastScreen id={route.id} nav={nav} />}
        <Suspense fallback={<div className="page"><p className="muted">Chargement…</p></div>}>
          {route.name === 'toeic' && <Toeic nav={nav} />}
          {route.name === 'toeic-part' && <ToeicPart id={route.id} nav={nav} />}
          {route.name === 'toeic-exam' && <ToeicExam id={route.id} nav={nav} />}
        </Suspense>
        {route.name === 'coach' && <Coach tab={route.id} nav={nav} />}
        {route.name === 'drill' && <Drill nav={nav} />}
        {route.name === 'documents' && <Documents nav={nav} />}
        {route.name === 'countries' && <Countries nav={nav} />}
        {route.name === 'country' && <CountryScreen id={route.id} nav={nav} />}
        {route.name === 'applications' && <Applications nav={nav} />}
        {route.name === 'application' && <ApplicationScreen key={route.id} id={route.id} nav={nav} />}
        {route.name === 'stats' && <Stats nav={nav} />}
        {route.name === 'widget' && <WidgetScreen nav={nav} />}
        {route.name === 'me' && <ProfileEdit nav={nav} />}
        {route.name === 'profile' && <Profile nav={nav} onReplayTutorial={() => { localStorage.removeItem(ONBOARDED_KEY); setOnboarded(false); }} />}
      </div>

      <nav className="tabbar" aria-label="Navigation">
        {TABS.map((t) => (
          <button key={t.label} className={`tab ${activeTab === t.route.name ? 'active' : ''}`} aria-current={activeTab === t.route.name ? 'page' : undefined} onClick={() => nav(t.route)}>
            <TabIcon name={t.icon} />
            {t.route.name === 'review' && due > 0 && <span className="badge">{due}</span>}
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
      <TeacherSheet />
      <Celebrations onOpen={() => nav({ name: 'stats' })} />
    </div>
  );
}
