import { useState } from 'react';
import { ALL_UNITS, LEVELS } from '../content';
import type { Level } from '../content/types';
import { Icon } from '../components/Icon';
import { FormsTable } from '../components/FormsTable';
import { Rich } from '../components/Rich';
import { isCompleted } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav } from '../App';

function plain(s: string) {
  return s.replace(/\*\*/g, '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function Memo({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const [q, setQ] = useState('');
  const [level, setLevel] = useState<Level | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const query = plain(q.trim());
  const match = (u: (typeof ALL_UNITS)[number]) =>
    (!level || u.level === level) &&
    (!query || plain(`${u.title} ${u.subtitle} ${u.rule} ${u.lesson.map((l) => l.text + (l.trap ?? '')).join(' ')}`).includes(query));
  const units = ALL_UNITS.filter(match);

  return (
    <div className="page">
      <div className="stack" style={{ gap: 6 }}>
        <h1>Mémo</h1>
        <p className="lead">Toutes les règles, expliquées en français.</p>
      </div>
      <label className="search-wrap">
        <Icon name="search" size={22} />
        <input type="search" placeholder="Chercher une règle : since, did, passif…" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <div className="filters">
        <button className={`tag ${level === null ? 'ink' : 'outline'}`} onClick={() => setLevel(null)}>Tout</button>
        {LEVELS.map((l) => (
          <button key={l} className={`tag ${level === l ? 'ink' : 'outline'}`} onClick={() => setLevel(level === l ? null : l)}>
            {l}
          </button>
        ))}
      </div>
      {units.length === 0 && <p className="muted">Aucune règle ne correspond à « {q} ».</p>}
      <div className="stack" style={{ gap: 8 }}>
        {units.map((u) =>
          open === u.id ? (
            <div key={u.id} className="card raised memo-open">
              <div className="spread">
                <span className="tag">{u.module === 'vie' ? `VIE · ${u.level}` : u.level}</span>
                <button className="icon-btn bare" onClick={() => setOpen(null)} aria-label="Fermer">
                  <Icon name="close" size={20} />
                </button>
              </div>
              <h3>{u.title}</h3>
              <Rich text={u.rule} className="rule" />
              {u.lesson.map((l, i) => l.table && <FormsTable key={i} {...l.table} />)}
              <button className="btn sm" style={{ alignSelf: 'flex-start' }} onClick={() => nav({ name: 'unit', id: u.id })}>
                Ouvrir la leçon <Icon name="arrow-right" size={18} />
              </button>
            </div>
          ) : (
            <button key={u.id} className="memo-item" onClick={() => setOpen(u.id)}>
              <span className={`tag ${u.module === 'vie' ? 'blue' : 'outline'}`}>{u.module === 'vie' ? 'VIE' : u.level}</span>
              <strong>{u.title}</strong>
              {isCompleted(state, u.id) && <Icon name="check" size={20} />}
              <Icon name="arrow-right" size={18} />
            </button>
          )
        )}
      </div>
    </div>
  );
}
