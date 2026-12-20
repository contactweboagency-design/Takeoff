import { useState } from 'react';
import { LEVELS, UNITS } from '../content';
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
  const query = plain(q.trim());
  const match = (u: (typeof UNITS)[number]) =>
    !query || plain(`${u.title} ${u.subtitle} ${u.rule} ${u.lesson.map((l) => l.text + (l.trap ?? '')).join(' ')}`).includes(query);

  return (
    <div className="page">
      <h1>Mémo de grammaire</h1>
      <p className="muted lead">Toutes les règles en un coup d'œil. Touche une règle pour ouvrir la leçon complète.</p>
      <input
        className="search"
        type="search"
        placeholder="Chercher : since, passif, -ing, depuis…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {LEVELS.map((lvl) => {
        const units = UNITS.filter((u) => u.level === lvl && match(u));
        if (!units.length) return null;
        return (
          <section key={lvl} className="level">
            <div className="level-head"><h3>{lvl}</h3></div>
            {units.map((u) => (
              <button key={u.id} className="card memo-item" onClick={() => nav({ name: 'unit', id: u.id })}>
                <strong>
                  {isCompleted(state, u.id) ? '✓ ' : ''}
                  {u.title}
                </strong>
                <Rich text={u.rule} className="small" />
              </button>
            ))}
          </section>
        );
      })}
    </div>
  );
}
