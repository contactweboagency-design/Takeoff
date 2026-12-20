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
