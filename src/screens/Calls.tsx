import { CALL_FRIENDS, PHONE_SCENARIOS, type Scenario } from '../content/conversations';
import { AiOffline } from '../components/Offline';
import { Icon } from '../components/Icon';
import { Tabs, useTab } from '../components/Tabs';
import { ACCENT_INFO } from '../engine/accents';
import type { Nav } from '../App';

/** Choix de la personne à appeler. */
export function Calls({ nav }: { nav: Nav }) {
  const [tab, setTab] = useTab<'free' | 'role'>('calls', 'free');
  const card = (s: Scenario) => (
    <button key={s.id} className="unit-card" onClick={() => nav({ name: 'call', id: s.id })}>
      <span className="unit-badge call-initial">{s.who.replace(/^Dr /, '')[0]}</span>
      <span className="unit-text">
        <strong>{s.group === 'free' ? s.who : s.title}</strong>
        <span>{s.subtitle}</span>
        <span>
          Dès {s.minLevel} · accent {ACCENT_INFO[s.accent].label.toLowerCase()}
        </span>
      </span>
      <span className="unit-go">
        <Icon name="phone" size={20} />
      </span>
    </button>
  );
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'speak' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">Appel vocal</span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Appeler<span className="hl">.</span>
        </h1>
        <p className="lead">Tu parles, l'IA répond toute seule quand tu as fini. Tes erreurs sont expliquées à la fin de l'appel.</p>
      </div>
      <AiOffline what="appeler" />
      <Tabs
        label="Type d'appel"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'free', label: 'Discussion libre' },
          { id: 'role', label: 'Situations' }
        ]}
      />
      <div className="units">{(tab === 'free' ? CALL_FRIENDS : PHONE_SCENARIOS).map(card)}</div>
    </div>
  );
}
