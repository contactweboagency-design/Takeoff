import { stopSpeech } from './speech';
import { useCallback, useEffect, useRef, useState } from 'react';

// Enregistrement du micro (MediaRecorder). Marche sur Safari iPhone (audio/mp4),
// Chrome et Firefox (audio/webm). L'audio part ensuite au serveur pour être transcrit.

const TYPES = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/ogg'];
export const MAX_SECONDS = 60;

export const canRecord = () =>
  typeof window !== 'undefined' && typeof window.MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;

function pickType(): string | undefined {
  return TYPES.find((t) => {
    try {
      return MediaRecorder.isTypeSupported(t);
    } catch {
      return false;
    }
  });
}

export interface Recording {
  base64: string;
  mime: string;
  seconds: number;
}

function toBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] ?? '');
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

export function micErrorMessage(e: unknown): string {
  const name = (e as { name?: string })?.name;
  if (name === 'NotAllowedError' || name === 'SecurityError')
    return "Accès au micro refusé. Sur iPhone : Réglages → Safari → Micro → Autoriser (ou touche « aA » dans la barre d'adresse → Réglages du site). Sur Mac : autorise le micro pour le navigateur.";
  if (name === 'NotFoundError') return 'Aucun micro trouvé sur cet appareil.';
  return "Impossible d'utiliser le micro. Ferme les autres apps qui l'utilisent et réessaie.";
}

export type RecState = 'idle' | 'recording';

/**
 * Le flux du micro reste ouvert tant que l'écran est affiché, pour éviter que
 * l'iPhone redemande l'autorisation à chaque phrase. `release()` le coupe.
 */
export function useRecorder(onDone: (r: Recording) => void, onError: (msg: string) => void) {
  const [state, setState] = useState<RecState>('idle');
  const [seconds, setSeconds] = useState(0);
  const streamRef = useRef<MediaStream | null>(null);
  const recRef = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const startedAt = useRef(0);
  const tick = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const cb = useRef({ onDone, onError });
  cb.current = { onDone, onError };

  const release = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  const stop = useCallback(() => {
    const rec = recRef.current;
    if (rec && rec.state !== 'inactive') rec.stop();
  }, []);

  const start = useCallback(async () => {
    if (recRef.current && recRef.current.state !== 'inactive') return;
    try {
      if (!streamRef.current || streamRef.current.getTracks().some((t) => t.readyState === 'ended')) {
        streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      }
      // Coupe une éventuelle lecture vocale en cours.
      stopSpeech();
      const type = pickType();
      const rec = new MediaRecorder(streamRef.current, type ? { mimeType: type } : undefined);
      chunks.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size) chunks.current.push(e.data);
      };
      rec.onstop = async () => {
        clearInterval(tick.current);
        setState('idle');
        const mime = rec.mimeType || type || 'audio/webm';
        const blob = new Blob(chunks.current, { type: mime });
        const secs = (Date.now() - startedAt.current) / 1000;
        if (secs < 0.6 || blob.size < 500) {
          cb.current.onError('Trop court : touche le micro, dis ta phrase, puis touche à nouveau pour arrêter.');
          return;
        }
        try {
          cb.current.onDone({ base64: await toBase64(blob), mime, seconds: secs });
        } catch {
          cb.current.onError("Impossible de lire l'enregistrement. Réessaie.");
        }
      };
      recRef.current = rec;
      startedAt.current = Date.now();
      setSeconds(0);
      rec.start(250);
      setState('recording');
      tick.current = setInterval(() => {
        const s = Math.floor((Date.now() - startedAt.current) / 1000);
        setSeconds(s);
        if (s >= MAX_SECONDS) rec.stop();
      }, 250);
    } catch (e) {
      setState('idle');
      cb.current.onError(micErrorMessage(e));
    }
  }, []);

  useEffect(
    () => () => {
      clearInterval(tick.current);
      const rec = recRef.current;
      if (rec && rec.state !== 'inactive') {
        rec.onstop = null;
        rec.stop();
      }
      release();
    },
    [release]
  );

  return { state, seconds, start, stop, release, toggle: () => (state === 'recording' ? stop() : void start()) };
}
