import { TRACK_BY_ID } from '../content/library';
import { Icon } from '../components/Icon';
import { UnitCard } from '../components/UnitCard';
import { isCompleted, stars } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav } from '../App';
import { spaceOfTrack } from './Space';

export function TrackScreen({ id, nav }: { id: string; nav: Nav }) {
  const track = TRACK_BY_ID[id];
  const { state } = useStore();
  if (!track) {
    return (
      <div className="page">
        <p>Parcours introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'home' })}>Retour</button>
      </div>
    );
  }
  const done = track.units.filter((u) => isCompleted(state, u.id)).length;
  const firstTodo = track.units.find((u) => !isCompleted(state, u.id));
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'space', id: spaceOfTrack(id) })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">
          {done}/{track.units.length} validées
        </span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          {track.title}
          <span className="hl">.</span>
        </h1>
        <p className="lead">{track.subtitle}</p>
      </div>
      <div className="units">
        {track.units.map((u, i) => (
          <UnitCard
            key={u.id}
            unit={u}
            index={i + 1}
            done={isCompleted(state, u.id)}
            next={firstTodo?.id === u.id}
            locked={false}
            stars={stars(state, u.id)}
            best={state.units[u.id]?.best}
            onClick={() => nav({ name: 'unit', id: u.id })}
          />
        ))}
      </div>
      {track.id === 'situations' && (
        <section className="card soft">
          <div className="row">
            <Icon name="chat" size={22} />
            <strong>Passe à la pratique</strong>
          </div>
          <p className="small muted">Chaque situation existe aussi en jeu de rôle avec l'IA : resto, médecin, banque, appart. Tu parles, l'IA joue le serveur ou le médecin et corrige tes erreurs.</p>
          <button className="btn wide" onClick={() => nav({ name: 'speak' })}>
            Jouer une situation à l'oral
          </button>
        </section>
      )}
    </div>
  );
}
