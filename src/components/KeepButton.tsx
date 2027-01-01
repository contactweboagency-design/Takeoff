import { Icon } from './Icon';
import { cardById } from '../engine/decks';
import { isNewCard } from '../engine/srs';
import { toggleKeep, useStore } from '../engine/store';

/** Met un mot dans les cartes mémoire, ou l'en retire tant qu'il n'a pas encore été révisé. */
export function KeepButton({ id, label }: { id: string; label?: boolean }) {
  const { state } = useStore();
  if (!cardById(id)) return null;
  const card = state.flash?.[id];
  const kept = !!card && !card.off;
  const learning = kept && !isNewCard(card);
  const text = learning ? 'Déjà dans tes cartes' : kept ? 'Gardé · retirer' : 'Garder ce mot';
  return (
    <button
      type="button"
      className={`keep ${kept ? 'on' : ''} ${label ? 'wide' : ''}`}
      aria-pressed={kept}
      aria-label={text}
      title={text}
      disabled={learning}
      onClick={(e) => {
        e.stopPropagation();
        toggleKeep(id);
      }}
    >
      <Icon name={kept ? 'check' : 'bookmark'} size={20} />
      {label && <span>{text}</span>}
    </button>
  );
}
