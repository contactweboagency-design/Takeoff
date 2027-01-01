import { LEVELS, UNITS } from '../content';
import type { Level } from '../content/types';
import { Icon } from '../components/Icon';
import { Tabs, useTab } from '../components/Tabs';
import { UnitCard } from '../components/UnitCard';
import { TRACK_BY_ID } from '../content/library';
import { CHECKPOINT_SIZE, checkpointKey } from '../content/checkpoints';
import { checkpointPassed, isCompleted, isUnlocked, levelProgress, nextUnit, stars } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav } from '../App';

export const LEVEL_NAME: Record<Level, string> = {
  A1: 'Les bases',
  A2: 'Se débrouiller',
  B1: 'Être autonome',
  B2: 'Niveau pro (VIE)',
  C1: "Vers l'aisance"
};

export function Grammar({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const next = nextUnit(state);
  const [lvl, setLvl] = useTab<Level>('grammar', next?.level ?? state.placement?.level ?? 'A1');
  const units = UNITS.filter((u) => u.level === lvl);
  const done = UNITS.filter((u) => isCompleted(state, u.id)).length;
  const basics = TRACK_BY_ID.pronouns;
  const basicsDone = basics.units.filter((u) => isCompleted(state, u.id)).length;
  const bilan = state.games?.[checkpointKey(lvl)]?.best;
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'home' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">
          {done}/{UNITS.length} unités
        </span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Grammaire<span className="hl">.</span>
        </h1>
        <p className="lead">Le parcours principal, du A1 au C1. Chaque unité s'ouvre quand tu réussis la précédente.</p>
      </div>
      <Tabs
        label="Niveau"
        value={lvl}
        onChange={setLvl}
        tabs={LEVELS.map((l) => {
          const p = levelProgress(state, l);
          return { id: l, label: l, count: l === lvl ? `${p.done}/${p.total}` : undefined };
        })}
      />
      <h2 className="section-title">
        {lvl} · {LEVEL_NAME[lvl]}
      </h2>
      {(lvl === 'A1' || lvl === 'A2') && basicsDone < basics.units.length && (
        <button className="card quick raised" onClick={() => nav({ name: 'track', id: basics.id })}>
          <span className="tile" style={{ background: 'var(--blue)', color: '#fff' }}>
            <Icon name="puzzle" size={28} />
          </span>
          <span className="grow">
            <strong>À voir d'abord : {basics.title.toLowerCase()}</strong>
            <span className="muted small">They, them, their, his, her… en {basics.units.length} leçons courtes</span>
          </span>
          {basicsDone ? <span className="tag soft">{basicsDone}/{basics.units.length}</span> : <Icon name="arrow-right" size={22} />}
        </button>
      )}
      <div className="units">
        {units.map((u) => (
          <UnitCard
            key={u.id}
            unit={u}
            index={UNITS.indexOf(u) + 1}
            done={isCompleted(state, u.id)}
            next={next?.id === u.id}
            locked={!isUnlocked(state, u)}
            stars={stars(state, u.id)}
            best={state.units[u.id]?.best}
            onClick={() => nav({ name: 'unit', id: u.id })}
          />
        ))}
      </div>
      <button className="card quick raised" onClick={() => nav({ name: 'checkpoint', id: lvl })}>
        <span className="tile" style={{ background: checkpointPassed(state, lvl) ? 'var(--lime)' : 'var(--amber)' }}>
          <Icon name="trophy" size={28} />
        </span>
        <span className="grow">
          <strong>Bilan {lvl}</strong>
          <span className="muted small">
            {checkpointPassed(state, lvl) ? 'Réussi, bravo !' : `${CHECKPOINT_SIZE} questions sur tout le niveau`}
          </span>
        </span>
        {bilan !== undefined ? <span className="tag soft">{bilan} %</span> : <Icon name="arrow-right" size={22} />}
      </button>
      {!state.placement && (
        <button className="link-btn" onClick={() => nav({ name: 'placement' })}>
          Tu as déjà des bases ? Fais le test de niveau pour ouvrir ton niveau d'un coup.
        </button>
      )}
    </div>
  );
}
