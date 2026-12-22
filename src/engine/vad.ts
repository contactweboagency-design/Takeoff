// Détection de parole pour l'appel mains libres : on mesure le volume du micro par petits
// blocs, on repère quand la personne commence à parler, puis le silence qui veut dire
// « j'ai fini ». Fonctions pures (aucun accès au navigateur), testées dans tests/call.test.ts.

export interface VadOptions {
  /** Silence (ms) qui termine la prise de parole. */
  silenceMs: number;
  /** Durée maximale d'une prise de parole (ms). */
  maxMs: number;
}

export type VadEvent = 'start' | 'end' | null;

const MIN_THRESHOLD = 0.01;
const MAX_FLOOR = 0.05;
/** Temps de voix nécessaire pour considérer que quelqu'un parle (évite clics et souffles). */
const START_VOICED_MS = 120;
const MIN_VOICED_MS = 250;
const NOISE_WINDOW_MS = 2500;

export class Vad {
  speaking = false;
  /** Volume 0-1 pour l'animation. */
  level = 0;
  private floor = 0.004;
  private voiced = 0;
  /** Silence (ms) depuis le dernier son de voix. */
  silence = 0;
  private elapsed = 0;
  private windowMin = Infinity;
  private windowMs = 0;

  constructor(public opts: VadOptions) {}

  /** À appeler avant chaque nouvelle écoute. Le bruit de fond appris est conservé. */
  reset() {
    this.speaking = false;
    this.voiced = 0;
    this.silence = 0;
    this.elapsed = 0;
    this.windowMin = Infinity;
    this.windowMs = 0;
    this.level = 0;
  }

  get threshold() {
    return Math.max(MIN_THRESHOLD, this.floor * 3);
  }

  push(rms: number, ms: number): VadEvent {
    this.level = Math.min(1, rms / 0.15);

    // Bruit de fond constant (ventilo, rue) : le minimum sur 2,5 s ne descend jamais très bas.
    // La parole, elle, a toujours des petits creux.
    this.windowMin = Math.min(this.windowMin, rms);
    this.windowMs += ms;
    if (this.windowMs >= NOISE_WINDOW_MS) {
      this.floor = Math.min(MAX_FLOOR, Math.max(this.floor, this.windowMin));
      this.windowMin = Infinity;
      this.windowMs = 0;
    }

    // Seuil plus bas une fois la parole lancée, pour ne pas couper les fins de mots.
    const loud = rms > (this.speaking ? this.threshold * 0.6 : this.threshold);

    if (!this.speaking) {
      if (!loud) this.floor = Math.min(MAX_FLOOR, this.floor * 0.95 + rms * 0.05);
      this.voiced = loud ? this.voiced + ms : Math.max(0, this.voiced - ms / 2);
      if (this.voiced < START_VOICED_MS) return null;
      this.speaking = true;
      this.silence = 0;
      this.elapsed = this.voiced;
      return 'start';
    }

    this.elapsed += ms;
    if (loud) {
      this.voiced += ms;
      this.silence = 0;
    } else this.silence += ms;

    // Un simple bruit (toux, porte) : on oublie et on continue d'écouter.
    if (this.silence >= 700 && this.voiced < MIN_VOICED_MS) {
      this.speaking = false;
      this.voiced = 0;
      return null;
    }
    return this.silence >= this.opts.silenceMs || this.elapsed >= this.opts.maxMs ? 'end' : null;
  }
}

export function rmsOf(block: Float32Array): number {
  let sum = 0;
  for (let i = 0; i < block.length; i++) sum += block[i] * block[i];
  return Math.sqrt(sum / Math.max(1, block.length));
}

/** Ramène le son à 16 kHz (ce qu'utilise Whisper) en faisant la moyenne des échantillons. */
export function downsample(chunks: Float32Array[], from: number, to = 16000): Float32Array {
  const total = chunks.reduce((n, c) => n + c.length, 0);
  const all = new Float32Array(total);
  let o = 0;
  for (const c of chunks) {
    all.set(c, o);
    o += c.length;
  }
  if (from <= to) return all;
  const ratio = from / to;
  const out = new Float32Array(Math.floor(total / ratio));
  for (let i = 0; i < out.length; i++) {
    const a = Math.floor(i * ratio);
    const b = Math.max(a + 1, Math.min(total, Math.floor((i + 1) * ratio)));
    let sum = 0;
    for (let j = a; j < b; j++) sum += all[j];
    out[i] = sum / (b - a);
  }
  return out;
}

/** Fichier WAV mono 16 bits. */
export function encodeWav(samples: Float32Array, rate: number): Uint8Array {
  const buf = new ArrayBuffer(44 + samples.length * 2);
  const v = new DataView(buf);
  const text = (at: number, s: string) => {
    for (let i = 0; i < s.length; i++) v.setUint8(at + i, s.charCodeAt(i));
  };
  text(0, 'RIFF');
  v.setUint32(4, 36 + samples.length * 2, true);
  text(8, 'WAVEfmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  text(36, 'data');
  v.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, samples[i])) * 32767, true);
  return new Uint8Array(buf);
}

export function bytesToBase64(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
