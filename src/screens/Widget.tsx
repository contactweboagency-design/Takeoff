import { useEffect, useState } from 'react';
import { AiOffline } from '../components/Offline';
import { Icon } from '../components/Icon';
import { api } from '../engine/api';
import { dayKey } from '../engine/date';
import { useOnline } from '../engine/network';
import { useStore } from '../engine/store';
import { widgetCards, type WidgetCard } from '../engine/widget';
import script from '../widget/scriptable.js?raw';
import type { Nav } from '../App';

const SCRIPTABLE = 'https://apps.apple.com/app/id1405459188';

function countdown(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
}

/** Aperçu fidèle au script (src/widget/scriptable.js). */
function Preview({ card, now, wide }: { card: WidgetCard; now: number; wide?: boolean }) {
  return (
    <div className={`wgt ${wide ? 'wide' : ''}`} style={{ background: `linear-gradient(${card.colors[0]}, ${card.colors[1]})`, color: card.ink }}>
      <div className="wgt-main">
        <span className="wgt-streak">
          <span aria-hidden>{card.mood === 'happy' ? '✓' : '🔥'}</span> {card.streak}
        </span>
        <strong>{card.deadline ? countdown(card.deadline - now) : card.title}</strong>
        <span className="wgt-text">{card.text}</span>
        {wide && (
          <span className="wgt-week" aria-hidden>
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
              <i key={i} style={card.week[i] ? { background: card.ink, color: card.colors[1] } : { background: `${card.ink}29`, boxShadow: i === card.today ? `inset 0 0 0 1.5px ${card.ink}` : undefined }}>
                {d}
              </i>
            ))}
          </span>
        )}
      </div>
      <img src={card.image} alt="" />
    </div>
  );
}

/** Installer le widget iPhone : une app web ne peut pas en fournir un, l'app gratuite Scriptable le dessine. */
export function WidgetScreen({ nav }: { nav: Nav }) {
  const { state, auth } = useStore();
  const online = useOnline();
  const [now, setNow] = useState(Date.now);
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // La clé est demandée d'avance : l'iPhone refuse de copier un texte arrivé après le clic.
  const token = auth?.token;
  useEffect(() => {
    if (!token || !online) return;
    setError('');
    api.widgetKey(token).then((r) => setKey(r.key), (e: Error) => setError(e.message));
  }, [token, online]);

  const full = key && script.replace('__SITE__', location.origin).replace('__KEY__', key);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(full);
      setCopied(true);
    } catch {
      setError('La copie a été refusée. Réessaie, ou ouvre Takeoff dans Safari.');
    }
  };

  const midnight = new Date(now).setHours(24, 0, 0, 0);
  const card = widgetCards(state, dayKey(new Date(now)), midnight, now)[0];

  return (
    <div className="page">
      <div className="row">
        <button className="icon-btn" onClick={() => nav({ name: 'profile' })} aria-label="Retour au profil">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <h1>Ton widget iPhone</h1>
      <p className="lead">Il change au fil de la journée. Le soir, si ta leçon n'est pas faite, le compte à rebours démarre.</p>

      <div className="wgt-row">
        <Preview card={card} now={now} />
        <Preview card={card} now={now} wide />
      </div>

      {!auth ? (
        <button className="card sync warn" onClick={() => nav({ name: 'profile' })}>
          <Icon name="cloud" />
          <span className="grow">
            <strong>Connecte-toi d'abord</strong>
            <span className="small muted">Le widget lit ta série depuis ton compte</span>
          </span>
          <Icon name="arrow-right" size={20} />
        </button>
      ) : (
        <ol className="wgt-steps">
          <li className="card">
            <strong>1. Installe Scriptable</strong>
            <span className="small muted">Une app gratuite qui dessine le widget. Apple ne laisse pas une app web le faire.</span>
            <a className="btn" href={SCRIPTABLE} target="_blank" rel="noreferrer">Ouvrir l'App Store</a>
          </li>
          <li className="card">
            <strong>2. Copie ton script</strong>
            <span className="small muted">Il contient une clé qui permet seulement de lire ta série. Ne le partage pas.</span>
            {!online && <AiOffline what="préparer ton script">Il contient une clé créée par le serveur. Le bouton se réactive dès que le réseau revient.</AiOffline>}
            <button className="btn signature" disabled={!full} onClick={() => void copy()}>
              {copied ? 'Copié !' : full || error || !online ? 'Copier le script' : 'Préparation…'}
            </button>
            {error && <p className="form-error">{error}</p>}
          </li>
          <li className="card">
            <strong>3. Colle-le dans Scriptable</strong>
            <span className="small muted">Ouvre Scriptable, touche « + » en haut à droite, colle, puis renomme le script « Takeoff ». Lance-le avec ▶ : ton widget s'affiche.</span>
          </li>
          <li className="card">
            <strong>4. Pose le widget</strong>
            <span className="small muted">Appui long sur l'écran d'accueil, « Modifier », « Ajouter un widget », Scriptable, petit ou moyen format. Ensuite, appui long sur le widget, « Modifier le widget », et choisis « Takeoff » dans Script.</span>
            <span className="small muted">Il existe aussi pour l'écran verrouillé : appui long dessus, « Personnaliser », puis Scriptable.</span>
          </li>
        </ol>
      )}
      <p className="small muted">L'iPhone décide quand il met le widget à jour : compte quelques minutes, parfois plus, après une leçon. Un appui dessus ouvre Takeoff dans Safari ; connecte-toi une fois là aussi.</p>
    </div>
  );
}
