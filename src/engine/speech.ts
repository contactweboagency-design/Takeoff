// Lecture à voix haute. Les phrases fixes de l'app ont un enregistrement en voix naturelle
// (clips.ts). Le reste (réponses de l'IA, phrases de l'utilisateur) et les pannes de réseau
// passent par la synthèse vocale du navigateur.
//
// Pour cette synthèse, Safari iOS (et l'app installée sur l'écran d'accueil) a plusieurs pièges :
// - cancel() suivi immédiatement de speak() peut avaler la phrase ;
// - le moteur peut rester « en pause » après un passage en arrière-plan ;
// - une voix choisie sur un autre appareil (réglage synchronisé) ou une voix
//   « améliorée » non téléchargée peut rester muette sans erreur ;
// - l'utterance peut être ramassée par le ramasse-miettes avant de parler.
// On contourne tout ça ici, avec un repli sur la voix par défaut si rien ne démarre.

import { ACCENT_INFO, resolveAccent, voiceForAccent, type Accent, type AccentChoice } from './accents';
import { findClip, keepClips, playClip, stopClip } from './clips';
import { isOnline } from './network';
import { cleanText, MAIN_VOICE, voiceFor, voiceForLine, type SpokenLine, type VoiceId } from './voiceLines';

const hasSynth = () => typeof window !== 'undefined' && 'speechSynthesis' in window;
export const canSpeak = () => hasSynth() || typeof Audio !== 'undefined';

export const isIOS = () =>
  typeof navigator !== 'undefined' &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

function englishList(): SpeechSynthesisVoice[] {
  const all = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('en'));
  // Certaines voix (« Google ») passent par internet : hors ligne, on garde celles de l'appareil.
  const local = isOnline() ? [] : all.filter((v) => v.localService);
  return local.length ? local : all;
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
  if (!hasSynth()) return [];
  return englishList();
}

// Garde une référence à l'utterance en cours (bug Safari : sinon elle peut être libérée).
let current: SpeechSynthesisUtterance | null = null;

/** Accent choisi dans le profil : s'applique partout où l'appel ne précise pas d'accent. */
let defaultAccent: AccentChoice | undefined;
export function setDefaultAccent(a: AccentChoice | undefined) {
  defaultAccent = a;
}

/** Voix et langue à utiliser. Un accent demandé passe avant la voix du profil. */
function chooseVoice(text: string, opts: { voice?: string; accent?: AccentChoice }, skip?: string): { voice?: SpeechSynthesisVoice; lang: string } {
  const accent: Accent | undefined = resolveAccent(opts.accent ?? (opts.voice ? undefined : defaultAccent), text);
  if (!accent) {
    const voice = pickVoice(opts.voice);
    return { voice, lang: voice?.lang ?? 'en-GB' };
  }
  const lang = ACCENT_INFO[accent].lang;
  // Sur iOS, la langue suffit : le système prend sa voix d'origine pour cet accent.
  if (isIOS()) return { lang };
  const voice = voiceForAccent(englishList(), accent, skip) ?? pickVoice(opts.voice);
  return { voice, lang: voice?.lang ?? lang };
}

function makeUtterance(text: string, voice: SpeechSynthesisVoice | undefined, rate: number, lang = voice?.lang ?? 'en-GB') {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  if (voice) u.voice = voice;
  u.rate = rate;
  u.volume = 1;
  return u;
}

interface SpeakOptions {
  /** Voix de l'appareil choisie dans le profil (pour ce qui n'est pas enregistré). */
  voice?: string;
  accent?: AccentChoice;
  rate?: number;
  /** Toujours la voix de l'appareil, même si un enregistrement existe. */
  device?: boolean;
}

/** Voix enregistrées à essayer. Sans fichier britannique, on prend la voix principale. */
function recordedVoices(text: string, asked?: AccentChoice): (VoiceId | null)[] {
  const v = voiceFor(resolveAccent(asked ?? defaultAccent, text));
  return v && !asked ? [v, MAIN_VOICE] : [v];
}

export function speak(text: string, opts: SpeakOptions = {}) {
  stopSpeech();
  const url = opts.device ? null : findClip(recordedVoices(text, opts.accent), text);
  if (url) playClip(url, opts.rate ?? 0.95, () => {}, () => speakWithDevice(text, opts));
  else speakWithDevice(text, opts);
}

/** Coupe toute lecture en cours. */
export function stopSpeech() {
  stopClip();
  current = null;
  if (hasSynth() && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
    window.speechSynthesis.cancel();
    cancelledAt = Date.now();
  }
}

/** Télécharge à l'avance les phrases d'une leçon. */
export const prepareSpeech = (texts: string[]) => texts.forEach((t) => keepClips(recordedVoices(t), [t]));

/** cancel() suivi aussitôt de speak() peut avaler la phrase : temps à laisser au moteur. */
let cancelledAt = 0;
const settle = () => Math.max(0, cancelledAt + 60 - Date.now());

function speakWithDevice(text: string, opts: SpeakOptions) {
  if (!hasSynth()) return;
  const synth = window.speechSynthesis;
  const clean = cleanText(text);
  if (!clean) return;
  const rate = opts.rate ?? 0.95;
  const { voice, lang } = chooseVoice(clean, opts);

  const u = makeUtterance(clean, voice, rate, lang);
  let started = false;
  u.onstart = () => {
    started = true;
  };
  current = u;

  // Le moteur peut être resté en pause (iOS après arrière-plan).
  if (synth.paused) synth.resume();

  // Doit rester dans le geste utilisateur : on parle tout de suite si rien n'était en cours,
  // sinon on laisse au moteur le temps de digérer le cancel().
  const wait = settle();
  if (wait) setTimeout(() => current === u && synth.speak(u), wait);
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
  const others = englishList().filter((v) => v.name !== a?.name);
  const b = others.find((v) => /en-GB|en-US/i.test(v.lang) && /natural|premium|enhanced|google/i.test(v.name)) ?? others.find((v) => /en-GB|en-US/i.test(v.lang)) ?? others[0] ?? a;
  return [a, b];
}

/**
 * Lit une suite de répliques, chacune avec la voix de son personnage.
 * onLine(i) signale la réplique en cours (-1 à la fin). Renvoie une fonction pour arrêter.
 */
export function speakLines(
  lines: SpokenLine[],
  opts: { voice?: string; rate?: number; accents?: { A: Accent; B: Accent }; onLine?: (i: number) => void } = {}
): () => void {
  if (!canSpeak()) return () => {};
  stopSpeech();
  const rate = opts.rate ?? 0.95;
  const byDevice = deviceLines(opts, rate);
  let stopped = false;
  let pause: ReturnType<typeof setTimeout> | undefined;
  const play = (i: number) => {
    if (stopped) return;
    if (i >= lines.length) {
      stopped = true;
      opts.onLine?.(-1);
      return;
    }
    opts.onLine?.(i);
    const l = lines[i];
    const next = () => {
      pause = setTimeout(() => play(i + 1), 350);
    };
    const url = findClip([voiceForLine(l, opts.accents?.[l.who])], l.en);
    if (url) playClip(url, rate, next, () => !stopped && byDevice(l, next));
    else byDevice(l, next);
  };
  play(0);
  return () => {
    if (stopped) return;
    stopped = true;
    clearTimeout(pause);
    stopSpeech();
    opts.onLine?.(-1);
  };
}

/** Une réplique par la voix de l'appareil : deux voix différentes s'il en a deux. */
function deviceLines(opts: { voice?: string; accents?: { A: Accent; B: Accent } }, rate: number) {
  if (!hasSynth()) return (_: SpokenLine, next: () => void) => next();
  const synth = window.speechSynthesis;
  const { accents } = opts;
  const first = accents ? chooseVoice('', { accent: accents.A }) : null;
  const second = accents ? chooseVoice('', { accent: accents.B }, first?.voice?.name) : null;
  const [va, vb] = first && second ? [first.voice, second.voice] : twoVoices(opts.voice);
  const langs = { A: first?.lang ?? va?.lang ?? 'en-GB', B: second?.lang ?? vb?.lang ?? 'en-GB' };
  return (l: SpokenLine, next: () => void) => {
    const v = l.who === 'A' ? va : vb;
    const u = makeUtterance(cleanText(l.en), v, rate, langs[l.who]);
    // Même voix pour les deux : on change un peu la hauteur pour les distinguer.
    if (va?.name === vb?.name && langs.A === langs.B && l.who === 'B') u.pitch = 0.8;
    u.onend = u.onerror = () => {
      if (current === u) next();
    };
    current = u;
    if (synth.paused) synth.resume();
    const wait = settle();
    if (wait) setTimeout(() => current === u && synth.speak(u), wait);
    else synth.speak(u);
  };
}

/**
 * À appeler directement dans un geste (toucher) : iOS n'autorise la voix ensuite,
 * hors geste, que si une première lecture a été lancée ainsi.
 */
export function unlockSpeech() {
  if (!hasSynth()) return;
  const u = new SpeechSynthesisUtterance(' ');
  u.volume = 0;
  current = u;
  window.speechSynthesis.resume();
  window.speechSynthesis.speak(u);
}

export interface Speech {
  /** Se termine à la fin de la lecture, ou dès l'arrêt. */
  done: Promise<void>;
  stop: () => void;
}

/**
 * Lit un texte et prévient quand c'est fini. Safari oublie parfois `onend` : on surveille
 * aussi l'état du moteur, pour qu'un appel ne reste jamais bloqué sur « elle parle ».
 */
export function say(text: string, opts: { voice?: string; accent?: AccentChoice; rate?: number } = {}): Speech {
  const clean = cleanText(text);
  stopClip();
  if (!hasSynth() || !clean) return { done: Promise.resolve(), stop: () => {} };
  const synth = window.speechSynthesis;
  const rate = opts.rate ?? 0.95;
  const { voice, lang } = chooseVoice(clean, opts);
  let finish = () => {};
  const done = new Promise<void>((resolve) => {
    let over = false;
    let started = false;
    let idle = 0;
    let waited = 0;
    let retried = false;
    // Durée de lecture estimée, large : au-delà, le moteur est bloqué.
    const max = 6000 + (clean.length * 110) / rate;
    const launch = (u: SpeechSynthesisUtterance) => {
      u.onstart = () => {
        started = true;
      };
      u.onend = () => {
        if (current === u) finish();
      };
      u.onerror = () => {
        if (current === u) idle = 1000;
      };
      current = u;
      synth.speak(u);
    };
    const watch = setInterval(() => {
      waited += 200;
      if (started) idle = synth.speaking || synth.pending ? 0 : idle + 200;
      if (!started && !retried && waited >= 1600) {
        retried = true;
        synth.cancel();
        launch(makeUtterance(clean, undefined, rate, 'en-US'));
      }
      // Aucune voix ne démarre : on laisse le temps de lire le sous-titre.
      if ((started && idle >= 600) || (!started && waited >= 3500 + clean.length * 50) || waited >= max) finish();
    }, 200);
    finish = () => {
      if (over) return;
      over = true;
      clearInterval(watch);
      current = null;
      if (synth.speaking || synth.pending) synth.cancel();
      resolve();
    };
    const busy = synth.speaking || synth.pending;
    if (busy) synth.cancel();
    if (synth.paused) synth.resume();
    const u = makeUtterance(clean, voice, rate, lang);
    if (busy) setTimeout(() => !over && launch(u), 60);
    else launch(u);
  });
  return { done, stop: () => finish() };
}
