import { useEffect, useState } from 'react';
import type { SayExercise as Say } from '../content/types';
import { api } from '../engine/api';
import { saidWords, saidWell } from '../engine/coach';
import { useOnline } from '../engine/network';
import { canRecord, useRecorder } from '../engine/recorder';
import { speak } from '../engine/speech';
import { useStore } from '../engine/store';
import { ListenButtons } from './ListenButtons';
import { MicButton } from './MicButton';

/**
 * Une phrase de la leçon à répéter. L'IA écrit ce qu'elle a entendu, et la comparaison se fait ici :
 * une seule demande à l'IA par essai. Sans compte, sans réseau ou sans micro, Luc juge lui-même.
 */
export function SayExercise({ exercise: ex, locked, onSaid }: { exercise: Say; locked: boolean; onSaid: (heard: string) => void }) {
  const { auth, state } = useStore();
  const online = useOnline();
  const [heard, setHeard] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mic = !!auth && online && canRecord();

  const rec = useRecorder(
    (r) => {
      if (!auth) return;
      setBusy(true);
      setError(null);
      api
        .transcribe(auth.token, { audio: r.base64, mime: r.mime })
        .then(({ transcript }) => {
          setHeard(transcript);
          if (saidWell(transcript, ex.en)) onSaid(transcript);
        })
        .catch((e: Error) => setError(e.message))
        .finally(() => setBusy(false));
    },
    (msg) => setError(msg)
  );

  useEffect(() => {
    speak(ex.en, { voice: state.settings.voice });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex]);

  // Le micro ouvert baisse le son sur iPhone : on le coupe dès que la phrase est dite.
  useEffect(() => {
    if (locked) rec.release();
  }, [locked]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="ex">
      <div>
        <p className="ex-sentence" lang="en">
          {heard === null || locked
            ? ex.en
            : saidWords(heard, ex.en).map((w, i) => (
                <span key={i} className={w.ok ? 'said' : 'missed'}>
                  {w.text}{' '}
                </span>
              ))}
        </p>
        <p className="muted">{ex.fr}</p>
      </div>
      <ListenButtons text={ex.en} />
      {!locked && (mic ? <MicButton state={rec.state} seconds={rec.seconds} busy={busy} onToggle={rec.toggle} idleLabel={heard === null ? 'Écoute, puis répète la phrase' : 'Réessaie'} busyLabel="J'écoute ta phrase…" /> : <p className="muted small">{auth ? 'Répète la phrase à voix haute, puis continue.' : 'Répète la phrase à voix haute. Connecte-toi dans ton profil pour que Takeoff t’écoute.'}</p>)}
      {!locked && heard !== null && (
        <p className="hint" role="status">
          J'ai entendu : {heard.trim() ? `« ${heard.trim()} »` : 'rien du tout'}. {heard.trim() ? 'Les mots soulignés ne sont pas passés.' : 'Parle un peu plus près du micro.'}
        </p>
      )}
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}
