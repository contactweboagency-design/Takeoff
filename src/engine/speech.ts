// Lecture à voix haute avec la synthèse vocale du navigateur (gratuite, hors ligne
// sur la plupart des appareils). Base du futur module « Écoute ».
//
// Safari iOS (et l'app installée sur l'écran d'accueil) a plusieurs pièges :
// - cancel() suivi immédiatement de speak() peut avaler la phrase ;
// - le moteur peut rester « en pause » après un passage en arrière-plan ;
// - une voix choisie sur un autre appareil (réglage synchronisé) ou une voix
//   « améliorée » non téléchargée peut rester muette sans erreur ;
// - l'utterance peut être ramassée par le ramasse-miettes avant de parler.
// On contourne tout ça ici, avec un repli sur la voix par défaut si rien ne démarre.

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

const isIOS = () =>
  typeof navigator !== 'undefined' &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

function englishList(): SpeechSynthesisVoice[] {
  return window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('en'));
}

function pickVoice(preferred?: string): SpeechSynthesisVoice | undefined {
  const voices = englishList();
  if (preferred) {
    const v = voices.find((x) => x.name === preferred);
    if (v) return v;
  }
  // Sur iOS, on laisse le système choisir sa voix anglaise par défaut (toujours installée) :
  // les voix « premium/enhanced » listées peuvent ne pas être téléchargées et rester muettes.
  if (isIOS()) return undefined;
  return (
    voices.find((v) => /en-GB/i.test(v.lang) && /natural|premium|enhanced|google/i.test(v.name)) ??
    voices.find((v) => /en-US/i.test(v.lang) && /natural|premium|enhanced|google|samantha/i.test(v.name)) ??
    voices.find((v) => /en-GB/i.test(v.lang)) ??
    voices[0]
  );
}

export function englishVoices(): SpeechSynthesisVoice[] {
  if (!canSpeak()) return [];
  return englishList();
}

// Garde une référence à l'utterance en cours (bug Safari : sinon elle peut être libérée).
let current: SpeechSynthesisUtterance | null = null;

function makeUtterance(text: string, voice: SpeechSynthesisVoice | undefined, rate: number) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = voice?.lang ?? 'en-GB';
  if (voice) u.voice = voice;
  u.rate = rate;
  u.volume = 1;
  return u;
}

export function speak(text: string, opts: { voice?: string; rate?: number } = {}) {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  const clean = text.replace(/\*\*/g, '').trim();
  if (!clean) return;
  const rate = opts.rate ?? 0.95;
  const voice = pickVoice(opts.voice);

  const u = makeUtterance(clean, voice, rate);
  let started = false;
  u.onstart = () => {
    started = true;
  };
  current = u;

  const wasBusy = synth.speaking || synth.pending;
  if (wasBusy) synth.cancel();
  // Le moteur peut être resté en pause (iOS après arrière-plan).
  if (synth.paused) synth.resume();

  // Doit rester dans le geste utilisateur : on parle tout de suite si rien n'était en cours,
  // sinon on laisse au moteur le temps de digérer le cancel().
  if (wasBusy) setTimeout(() => synth.speak(u), 60);
  else synth.speak(u);

  // Repli : si rien n'a démarré, on réessaie avec la voix par défaut du système.
  setTimeout(() => {
    if (started || current !== u) return;
    synth.cancel();
    const fallback = makeUtterance(clean, undefined, rate);
    fallback.lang = 'en-US';
    current = fallback;
    synth.speak(fallback);
  }, 1500);
}

/** Deux voix anglaises différentes si l'appareil en a (pour les dialogues). */
function twoVoices(preferred?: string): [SpeechSynthesisVoice | undefined, SpeechSynthesisVoice | undefined] {
  const a = pickVoice(preferred);
  const others = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en') && v.name !== a?.name);
  const b = others.find((v) => /en-GB|en-US/i.test(v.lang) && /natural|premium|enhanced|google/i.test(v.name)) ?? others.find((v) => /en-GB|en-US/i.test(v.lang)) ?? others[0] ?? a;
  return [a, b];
}

/**
 * Lit une suite de répliques, chacune avec la voix de son personnage.
 * onLine(i) signale la réplique en cours (-1 à la fin). Renvoie une fonction pour arrêter.
 */
export function speakLines(
  lines: { who: 'A' | 'B'; en: string }[],
  opts: { voice?: string; rate?: number; onLine?: (i: number) => void } = {}
): () => void {
  if (!canSpeak()) return () => {};
  const synth = window.speechSynthesis;
  const wasBusy = synth.speaking || synth.pending;
  if (wasBusy) synth.cancel();
  if (synth.paused) synth.resume();
  const [va, vb] = twoVoices(opts.voice);
  let stopped = false;
  const play = (i: number) => {
    if (stopped) return;
    if (i >= lines.length) {
      opts.onLine?.(-1);
      return;
    }
    opts.onLine?.(i);
    const u = new SpeechSynthesisUtterance(lines[i].en);
    const v = lines[i].who === 'A' ? va : vb;
    u.lang = v?.lang ?? 'en-GB';
    if (v) u.voice = v;
    // Même voix pour les deux : on change un peu la hauteur pour les distinguer.
    if (va?.name === vb?.name && lines[i].who === 'B') u.pitch = 0.8;
    u.rate = opts.rate ?? 0.95;
    u.onend = () => setTimeout(() => play(i + 1), 350);
    u.onerror = () => play(i + 1);
    current = u;
    synth.speak(u);
  };
  if (wasBusy) setTimeout(() => play(0), 60);
  else play(0);
  return () => {
    stopped = true;
    synth.cancel();
    opts.onLine?.(-1);
  };
}
