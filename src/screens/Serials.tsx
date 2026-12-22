import { SERIAL_BY_ID, SERIALS } from '../content/serials';
import { Icon } from '../components/Icon';
import { isCompleted } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav } from '../App';

export function Serials({ nav }: { nav: Nav }) {
  const { state } = useStore();
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'space', id: 'read' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Histoires à épisodes<span className="hl">.</span>
        </h1>
        <p className="lead">Une intrigue à suivre, quelques minutes par épisode. L’anglais devient un peu plus riche au fil de l’histoire.</p>
      </div>
      <div className="stack">
        {SERIALS.map((s) => {
          const done = s.episodes.filter((e) => isCompleted(state, e.unit.id)).length;
          const levels = [...new Set(s.episodes.map((e) => e.level))].join(' → ');
          return (
            <button key={s.id} className="card raised" onClick={() => nav({ name: 'serial', id: s.id })}>
              <span className="flash-emoji" aria-hidden="true">{s.emoji}</span>
              <h2>{s.title}</h2>
              <span className="muted">{s.subtitle}</span>
              <span className="row">
                <span className="tag outline">{levels}</span>
                <span className="tag soft">{done}/{s.episodes.length} épisodes</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SerialScreen({ id, nav }: { id: string; nav: Nav }) {
  const s = SERIAL_BY_ID[id];
  const { state } = useStore();
  if (!s) {
    return (
      <div className="page">
        <p>Histoire introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'serials' })}>Retour</button>
      </div>
    );
  }
  const next = s.episodes.find((e) => !isCompleted(state, e.unit.id));
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'serials' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">
          {s.episodes.filter((e) => isCompleted(state, e.unit.id)).length}/{s.episodes.length} épisodes
        </span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>{s.title}</h1>
        <p className="lead">{s.subtitle}</p>
      </div>
      <div className="units">
        {s.episodes.map((e) => {
          const done = isCompleted(state, e.unit.id);
          const best = state.units[e.unit.id]?.best;
          return (
            <button key={e.id} className={`unit-card ${done ? 'done' : ''} ${next === e ? 'next' : ''}`} onClick={() => nav({ name: 'read', id: e.id })}>
              <span className="unit-badge" style={{ fontSize: 20 }} aria-hidden="true">{e.emoji}</span>
              <span className="unit-text">
                <strong lang="en">{e.title}</strong>
                <span>{e.level} · {e.subtitle}</span>
              </span>
              {best !== undefined ? <span className="tag soft">{best} %</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
