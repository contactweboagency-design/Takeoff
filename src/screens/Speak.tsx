import { SCENARIOS } from '../content/conversations';
import { SPEAKING_SETS } from '../content/speaking';
import { LEVELS } from '../content/types';
import { AiOffline } from '../components/Offline';
import { Icon } from '../components/Icon';
import { canRecord } from '../engine/recorder';
import { useStore } from '../engine/store';
import type { Nav } from '../App';
import { chatReturn } from './Conversation';
import { Tabs, useTab } from '../components/Tabs';
import { SOUNDS } from '../content/pronunciation';
import type { Scenario } from '../content/conversations';

import { oralReturn } from './OralSession';

const CHAT_GROUPS: { id: Scenario['group']; label: string }[] = [
  { id: 'daily', label: 'Au quotidien' },
  { id: 'work', label: 'Au travail' },
  { id: 'vie', label: 'Entretiens et VIE' }
];

const BEST_KEY = 'takeoff:oral-best';

/** Meilleur score par série orale (sur cet appareil). */
export function oralBest(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}') as Record<string, number>;
  } catch {
    return {};
  }
}

export function saveOralBest(setId: string, score: number) {
  const all = oralBest();
  all[setId] = Math.max(all[setId] ?? 0, score);
  try {
    localStorage.setItem(BEST_KEY, JSON.stringify(all));
  } catch {
    /* rien */
  }
}

export function Speak({ nav }: { nav: Nav }) {
  chatReturn.to = 'speak';
  oralReturn.to = { name: 'speak' };
  const { auth, state } = useStore();
  const best = oralBest();
  const level = state.placement?.level ?? 'A1';
  const levelIdx = LEVELS.indexOf(level);
  const [tab, setTab] = useTab<'oral' | 'chat' | 'pron'>('speak', 'oral');
  const [group, setGroup] = useTab<Scenario['group']>('speak-chat', 'daily');

  return (
    <div className="page">
      <h1>
        Parler<span className="hl">.</span>
      </h1>
      <p className="lead">Tu parles, l'IA t'écoute, te corrige et t'explique tes erreurs en français.</p>

      {!auth && (
        <section className="card error">
          <h3>Connecte-toi pour parler</h3>
          <p className="small">La correction orale passe par l'IA sur le serveur : il faut être connecté à ton compte.</p>
          <button className="btn ink sm" style={{ alignSelf: 'flex-start' }} onClick={() => nav({ name: 'profile' })}>
            Aller au profil
          </button>
        </section>
      )}
      <AiOffline what="parler avec l'IA">La correction orale, les conversations et les appels reviennent avec le réseau. En attendant, l'onglet Prononciation a des jeux d'écoute qui marchent sans internet.</AiOffline>
      {!canRecord() && (
        <section className="card error">
          <p className="small">Ce navigateur ne permet pas d'enregistrer le micro. Tu pourras écrire tes réponses à la place.</p>
        </section>
      )}

      <button className="card dark call-hero" onClick={() => nav({ name: 'calls' })}>
        <span className="tile">
          <Icon name="phone" size={28} />
        </span>
        <span className="grow">
          <strong>Appeler l'IA</strong>
          <span className="muted small">Une vraie conversation, mains libres, comme au téléphone</span>
        </span>
        <Icon name="arrow-right" size={22} />
      </button>

      <Tabs
        label="Rubrique"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'oral', label: 'Phrases' },
          { id: 'chat', label: 'Jeux de rôle' },
          { id: 'pron', label: 'Prononciation' }
        ]}
      />

      {tab === 'oral' && (
        <>
      <p className="small muted">Lis une phrase à voix haute ou traduis-la à l'oral. L'IA te note et t'explique.</p>
      <div className="units">
        {SPEAKING_SETS.map((s) => {
          const b = best[s.id];
          const rec = LEVELS.indexOf(s.level) === levelIdx;
          return (
            <button key={s.id} className={`unit-card ${rec ? 'next' : ''}`} onClick={() => nav({ name: 'oral', id: s.id })}>
              <span className="unit-badge">
                <Icon name="mic" size={22} />
              </span>
              <span className="unit-text">
                <strong>{s.title}</strong>
                <span>
                  {s.level} · {s.items.length} phrases · {s.subtitle}
                </span>
              </span>
              {b !== undefined ? <span className="tag soft">{b}%</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
            </button>
          );
        })}
      </div>

        </>
      )}

      {tab === 'chat' && (
        <>
      <p className="small muted">Une vraie conversation : l'IA joue un rôle (collègue, recruteur, serveur…), tu réponds, elle corrige.</p>
      <div className="filters" role="group" aria-label="Type de situation">
        {CHAT_GROUPS.map((g) => (
          <button key={g.id} className={`tag ${group === g.id ? 'ink' : 'outline'}`} aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
            {g.label}
          </button>
        ))}
      </div>
      <div className="units">
        {SCENARIOS.filter((s) => s.group === group).map((s) => (
          <button key={s.id} className="unit-card" onClick={() => nav({ name: 'chat', id: s.id })}>
            <span className="unit-badge" style={{ background: 'var(--lime)', color: 'var(--on-color)', border: 0 }}>
              <Icon name="chat" size={22} />
            </span>
            <span className="unit-text">
              <strong>{s.title}</strong>
              <span>
                Dès {s.minLevel} · {s.subtitle}
              </span>
            </span>
            <span className="unit-go">
              <Icon name="arrow-right" size={18} />
            </span>
          </button>
        ))}
      </div>
        </>
      )}

      {tab === 'pron' && (
        <>
          <p className="small muted">Les sons qui piègent les Français : explication, jeu d'écoute, puis l'IA note ton enregistrement.</p>
          <div className="units">
            {SOUNDS.map((so) => (
              <button key={so.id} className="unit-card" onClick={() => nav({ name: 'sound', id: so.id })}>
                <span className="unit-badge" style={{ fontSize: 22 }} aria-hidden="true">
                  {so.emoji}
                </span>
                <span className="unit-text">
                  <strong>{so.title}</strong>
                  <span>
                    {so.level} · {so.subtitle}
                  </span>
                </span>
                {best[`pron-${so.id}`] !== undefined ? <span className="tag soft">{best[`pron-${so.id}`]}%</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
              </button>
            ))}
          </div>
        </>
      )}

      <section className="card soft">
        <div className="row">
          <Icon name="bulb" size={22} />
          <strong>Astuce</strong>
        </div>
        <p className="small muted">
          Mets-toi au calme, parle près du micro et articule. Touche le micro pour commencer, puis touche-le encore quand tu as fini ta phrase. La première fois, ton téléphone te demandera l'accès au micro : accepte.
        </p>
      </section>
    </div>
  );
}
