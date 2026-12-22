import { useOnline } from '../engine/network';
import { Icon } from './Icon';

/** Bandeau en haut de l'app tant qu'il n'y a pas de réseau. */
export function OfflineBar() {
  if (useOnline()) return null;
  return (
    <div className="offline-bar" role="status">
      <Icon name="offline" size={20} />
      <span>
        <strong>Hors ligne.</strong> L'IA revient avec le réseau.
      </span>
    </div>
  );
}

/** Dans un écran qui a besoin de l'IA : dit clairement ce qui est impossible, et quoi faire à la place. */
export function AiOffline({ what, children }: { what: string; children?: React.ReactNode }) {
  if (useOnline()) return null;
  return (
    <section className="card error ai-offline" role="status">
      <div className="row" style={{ flexWrap: 'nowrap' }}>
        <Icon name="offline" size={24} />
        <strong>Il faut internet pour {what}</strong>
      </div>
      <p className="small">{children ?? "C'est l'IA qui s'en occupe, sur le serveur. Ça se réactive tout seul dès que le réseau revient. En attendant, les leçons, les révisions, les cartes et l'écoute marchent."}</p>
    </section>
  );
}
