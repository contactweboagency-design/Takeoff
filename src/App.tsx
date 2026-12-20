import { useEffect, useState } from 'react';
import { Home } from './screens/Home';
import { Memo } from './screens/Memo';
import { Placement } from './screens/Placement';
import { Profile } from './screens/Profile';
import { Review } from './screens/Review';
import { UnitScreen } from './screens/UnitScreen';
import { dueCards } from './engine/srs';
import { streak } from './engine/stats';
import { useStore } from './engine/store';

export type Route =
  | { name: 'home' }
  | { name: 'unit'; id: string }
  | { name: 'review' }
  | { name: 'placement' }
  | { name: 'memo' }
  | { name: 'profile' };

export type Nav = (r: Route) => void;

function parse(hash: string): Route {
  const [, name, id] = hash.replace(/^#\/?/, '/').split('/');
  switch (name) {
    case 'unit':
      return id ? { name: 'unit', id: decodeURIComponent(id) } : { name: 'home' };
    case 'review':
    case 'placement':
    case 'memo':
    case 'profile':
      return { name };
    default:
      return { name: 'home' };
  }
}

function toHash(r: Route): string {
  return r.name === 'unit' ? `#/unit/${encodeURIComponent(r.id)}` : r.name === 'home' ? '#/' : `#/${r.name}`;
}

const TABS: { route: Route; label: string; icon: string }[] = [
  { route: { name: 'home' }, label: 'Apprendre', icon: '🧭' },
  { route: { name: 'review' }, label: 'Réviser', icon: '🔁' },
  { route: { name: 'memo' }, label: 'Mémo', icon: '📘' },
  { route: { name: 'profile' }, label: 'Profil', icon: '👤' }
];

export function App() {
  const [route, setRoute] = useState<Route>(() => parse(location.hash));
  const { state, auth, sync } = useStore();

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

  const due = dueCards(state.srs).length;
  const tabActive = (r: Route) => r.name === route.name || (r.name === 'home' && (route.name === 'unit' || route.name === 'placement'));

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => nav({ name: 'home' })}>
          <span className="logo">✈️</span> Takeoff
        </button>
        <div className="topbar-right">
          <span className="chip-stat" title="Jours de suite">🔥 {streak(state)}</span>
          <button
            className={`chip-stat sync-${auth ? sync.status : 'none'}`}
            onClick={() => nav({ name: 'profile' })}
            title={auth ? `Compte : ${auth.email}` : 'Sauvegarde sur cet appareil uniquement'}
          >
            {auth ? (sync.status === 'synced' ? '☁︎ ✓' : sync.status === 'syncing' ? '☁︎ …' : '☁︎ !') : '☁︎ ✕'}
          </button>
        </div>
      </header>

      <div className="content" key={route.name === 'unit' ? `unit-${route.id}` : route.name}>
        {route.name === 'home' && <Home nav={nav} />}
        {route.name === 'unit' && <UnitScreen id={route.id} nav={nav} />}
        {route.name === 'review' && <Review nav={nav} />}
        {route.name === 'placement' && <Placement nav={nav} />}
        {route.name === 'memo' && <Memo nav={nav} />}
        {route.name === 'profile' && <Profile nav={nav} />}
      </div>

      <nav className="tabbar">
        {TABS.map((t) => (
          <button key={t.label} className={`tab ${tabActive(t.route) ? 'active' : ''}`} onClick={() => nav(t.route)}>
            <span className="tab-icon">
              {t.icon}
              {t.route.name === 'review' && due > 0 && <span className="badge">{due}</span>}
            </span>
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
