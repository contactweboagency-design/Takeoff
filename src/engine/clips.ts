// Lecteur des phrases enregistrées (public/voice, fabriquées par scripts/voice).
// Un vrai fichier audio marche là où la synthèse vocale se tait : iPhone en mode silencieux,
// téléphone sans voix anglaise. Un seul lecteur pour toute l'app : une fois lancé par un
// toucher, iOS le laisse enchaîner les phrases suivantes.

import { VOICE_CLIPS } from '../content/voiceClips';
import { clipId, type VoiceId } from './voiceLines';

const ID_LENGTH = 11;
const HAVE = new Set<string>();
for (let i = 0; i < VOICE_CLIPS.length; i += ID_LENGTH) HAVE.add(VOICE_CLIPS.slice(i, i + ID_LENGTH));

/** Vitesse « normale » demandée par les écrans : celle à laquelle les fichiers sont enregistrés. */
const NORMAL_RATE = 0.95;
/** Au-delà, le réseau est trop lent : on passe à la voix de l'appareil. */
const START_MS = 4000;

let el: HTMLAudioElement | null = null;
let drop = () => {};

const urlOf = (id: string) => `/voice/${id}.mp3`;

/** Le fichier de cette phrase, dans la première des voix proposées qui l'a. */
export function findClip(voices: (VoiceId | null)[], text: string): string | null {
  if (typeof Audio === 'undefined') return null;
  for (const v of voices) {
    if (!v) continue;
    const id = clipId(v, text);
    if (HAVE.has(id)) return urlOf(id);
  }
  return null;
}

/** Lit un fichier ; `end` à la fin, `fail` s'il n'a pas pu démarrer. Rien n'est appelé après un arrêt. */
export function playClip(url: string, rate: number, end: () => void, fail: () => void) {
  stopClip();
  const a = (el ??= new Audio());
  let over = false;
  const close = (then?: () => void) => {
    if (over) return;
    over = true;
    clearTimeout(timer);
    a.onended = a.onerror = a.onplaying = null;
    drop = () => {};
    then?.();
  };
  const giveUp = () => {
    if (over) return;
    a.pause();
    close(fail);
  };
  const timer = setTimeout(giveUp, START_MS);
  drop = () => close();
  a.onended = () => close(end);
  a.onerror = giveUp;
  a.onplaying = () => {
    clearTimeout(timer);
    keep(url);
  };
  a.src = url;
  // Charger un fichier remet la vitesse à sa valeur par défaut : on règle les deux.
  a.defaultPlaybackRate = a.playbackRate = rate / NORMAL_RATE;
  a.play().catch(giveUp);
}

export function stopClip() {
  drop();
  el?.pause();
}

// ---------- Hors ligne ----------

const kept = new Set<string>();

/**
 * Le lecteur demande le fichier par morceaux, ce que le cache ne sait pas garder. On le
 * redemande en entier : le service worker le range, et la phrase se réécoute sans réseau.
 */
function keep(url: string) {
  if (kept.has(url) || typeof navigator === 'undefined' || !navigator.serviceWorker?.controller) return;
  kept.add(url);
  fetch(url).catch(() => kept.delete(url));
}

/** Prépare les phrases d'une leçon : elles partent sans attente, et marchent ensuite hors ligne. */
export function keepClips(voices: (VoiceId | null)[], texts: string[]) {
  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
  for (const t of texts) {
    const url = findClip(voices, t);
    if (url) keep(url);
  }
}
