import type { Unit } from '../content/types';
import { Icon } from './Icon';

export function Stars({ n }: { n: number }) {
  return (
    <span className="stars" aria-label={`${n} étoile${n > 1 ? 's' : ''} sur 3`}>
      {[0, 1, 2].map((i) => (
        <Icon key={i} name="star" size={16} className={i < n ? '' : 'off'} />
      ))}
    </span>
  );
}

export function UnitCard({
  unit,
  index,
  done,
  next,
  locked,
  stars,
  best,
  onClick
}: {
  unit: Unit;
  index: number;
  done: boolean;
  next: boolean;
  locked: boolean;
  stars: number;
  best?: number;
  onClick: () => void;
}) {
  const detail = locked
    ? 'Réussis la précédente pour l\'ouvrir'
    : done
      ? `Réussie · ${best ?? 0} %`
      : next
        ? `Leçon + ${unit.exercises.length} exercices`
        : unit.subtitle;
  return (
    <button className={`unit-card ${done ? 'done' : ''} ${next ? 'next' : ''} ${locked ? 'locked' : ''}`} onClick={onClick}>
      <span className="unit-badge">{done ? <Icon name="check" size={40} /> : locked ? <Icon name="lock" size={22} /> : index}</span>
      <span className="unit-text">
        <strong>{unit.title}</strong>
        <span>{detail}</span>
      </span>
      {done && <Stars n={stars} />}
      {next && (
        <span className="unit-go">
          <Icon name="arrow-right" size={20} />
        </span>
      )}
    </button>
  );
}
