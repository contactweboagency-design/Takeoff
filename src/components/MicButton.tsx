import { Icon } from './Icon';
import { MAX_SECONDS, type RecState } from '../engine/recorder';

/** Gros bouton micro : touche pour parler, touche encore pour arrêter. */
export function MicButton({ state, seconds, busy, onToggle, idleLabel = 'Touche pour parler', busyLabel = 'Correction en cours…' }: { state: RecState; seconds: number; busy?: boolean; onToggle: () => void; idleLabel?: string; busyLabel?: string }) {
  const rec = state === 'recording';
  return (
    <div className="mic-wrap">
      <button
        type="button"
        className={`mic ${rec ? 'rec' : ''} ${busy ? 'busy' : ''}`}
        onClick={onToggle}
        disabled={busy}
        aria-label={rec ? "Arrêter l'enregistrement" : 'Parler'}
        aria-pressed={rec}
      >
        {busy ? <span className="spinner" aria-hidden="true" /> : rec ? <span className="stop-square" aria-hidden="true" /> : <Icon name="mic" size={40} />}
      </button>
      <span className="mic-label" aria-live="polite">
        {busy ? busyLabel : rec ? `Je t'écoute… ${seconds}s / ${MAX_SECONDS}s · touche pour arrêter` : idleLabel}
      </span>
    </div>
  );
}
