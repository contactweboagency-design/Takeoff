import { SCENARIOS } from '../content/conversations';
import { SPEAKING_SETS } from '../content/speaking';
import { LEVELS } from '../content/types';
import { Icon } from '../components/Icon';
import { canRecord } from '../engine/recorder';
import { useStore } from '../engine/store';
import type { Nav } from '../App';
import { chatReturn } from './Conversation';
import { oralReturn } from './OralSession';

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
      {!canRecord() && (
        <section className="card error">
          <p className="small">Ce navigateur ne permet pas d'enregistrer le micro. Tu pourras écrire tes réponses à la place.</p>
        </section>
      )}

      <div className="level-head">
        <h3>Exercices oraux</h3>
        <span className="tag outline">Lire · Traduire</span>
      </div>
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

      <div className="level-head">
        <h3>Conversation IA</h3>
        <span className="tag blue">Jeu de rôle</span>
      </div>
      <div className="units">
        {SCENARIOS.map((s) => (
          <button key={s.id} className="unit-card" onClick={() => nav({ name: 'chat', id: s.id })}>
            <span className="unit-badge" style={{ background: 'var(--lime)', border: 0 }}>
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
