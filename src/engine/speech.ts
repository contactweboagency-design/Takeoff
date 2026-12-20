// Lecture à voix haute avec la synthèse vocale du navigateur (gratuite, hors ligne
// sur la plupart des appareils). Base du futur module « Écoute ».

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

function pickVoice(preferred?: string): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (preferred) {
    const v = voices.find((x) => x.name === preferred);
    if (v) return v;
  }
  return (
    voices.find((v) => /en-GB/i.test(v.lang) && /natural|premium|enhanced|google/i.test(v.name)) ??
    voices.find((v) => /en-US/i.test(v.lang) && /natural|premium|enhanced|google|samantha/i.test(v.name)) ??
    voices.find((v) => /en-GB/i.test(v.lang)) ??
    voices[0]
  );
}

export function englishVoices(): SpeechSynthesisVoice[] {
  if (!canSpeak()) return [];
  return window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'));
}

export function speak(text: string, opts: { voice?: string; rate?: number } = {}) {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\*\*/g, ''));
  u.lang = 'en-GB';
  const v = pickVoice(opts.voice);
  if (v) {
    u.voice = v;
    u.lang = v.lang;
  }
  u.rate = opts.rate ?? 0.95;
  synth.speak(u);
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
  synth.cancel();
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
    synth.speak(u);
  };
  play(0);
  return () => {
    stopped = true;
    synth.cancel();
    opts.onLine?.(-1);
  };
}
