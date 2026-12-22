import { isIOS } from './speech';
import { bytesToBase64, downsample, encodeWav, rmsOf, Vad } from './vad';

// Micro de l'appel mains libres. On lit le son brut (AudioWorklet) pour détecter la fin
// de phrase et n'envoyer que la partie parlée, en WAV 16 kHz.
//
// iPhone : tant que le micro est ouvert, iOS baisse fortement le son de la voix
// (https://bugs.webkit.org/show_bug.cgi?id=236219). On ferme donc le micro pendant que
// l'IA parle, et on le rouvre à chaque tour.

export interface Heard {
  audio: string;
  mime: string;
}

export type ListenResult = Heard | 'silence' | 'stopped';

export interface ListenOptions {
  silenceMs: number;
  /** Sans parole au bout de ce délai, on rend la main ('silence'). */
  waitMs: number;
  onSpeech: () => void;
  onLevel: (level: number) => void;
}

const MAX_SPEECH_MS = 45_000;
const PREROLL_MS = 400;
const KEEP_TAIL_MS = 300;

const WORKLET = `
class Tap extends AudioWorkletProcessor {
  constructor() { super(); this.buf = new Float32Array(1024); this.n = 0; }
  process(inputs) {
    const ch = inputs[0] && inputs[0][0];
    if (ch) for (let i = 0; i < ch.length; i++) {
      this.buf[this.n++] = ch[i];
      if (this.n === this.buf.length) { this.port.postMessage(this.buf.slice()); this.n = 0; }
    }
    return true;
  }
}
registerProcessor('takeoff-tap', Tap);`;

export const canCall = () =>
  typeof window !== 'undefined' && typeof AudioContext !== 'undefined' && typeof AudioWorkletNode !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && 'speechSynthesis' in window;

/** Safari 16.4+ : indique au système si on écoute ou si on parle (haut-parleur, volume). */
function audioSession(type: 'play-and-record' | 'playback' | 'auto') {
  const s = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
  try {
    if (s && s.type !== type) s.type = type;
  } catch {
    /* non pris en charge */
  }
}

export class CallMic {
  private ctx: AudioContext;
  private ready: Promise<void>;
  private stream: MediaStream | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private node: AudioWorkletNode | null = null;
  private onBlock: ((b: Float32Array) => void) | null = null;
  private finish: ((r: 'send' | 'stopped') => void) | null = null;
  private vad = new Vad({ silenceMs: 1500, maxMs: MAX_SPEECH_MS });
  private closed = false;

  /** À créer dans le geste de l'utilisateur (sinon iOS laisse l'audio en pause). */
  constructor() {
    this.ctx = new AudioContext();
    void this.ctx.resume();
    const url = URL.createObjectURL(new Blob([WORKLET], { type: 'text/javascript' }));
    this.ready = this.ctx.audioWorklet.addModule(url).finally(() => URL.revokeObjectURL(url));
    // L'erreur éventuelle est relancée par open() ; ceci évite un rejet non géré.
    this.ready.catch(() => {});
  }

  async open(): Promise<void> {
    await this.ready;
    if (this.closed) return;
    if (!this.stream || this.stream.getTracks().some((t) => t.readyState === 'ended')) {
      this.disconnect();
      audioSession('play-and-record');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      if (this.closed) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      this.stream = stream;
      this.source = this.ctx.createMediaStreamSource(stream);
      this.node = new AudioWorkletNode(this.ctx, 'takeoff-tap', { numberOfOutputs: 1 });
      this.node.port.onmessage = (e: MessageEvent<Float32Array>) => this.onBlock?.(e.data);
      this.source.connect(this.node);
      // Le nœud ne sort que du silence, mais Safari n'appelle process() que s'il est relié à la sortie.
      this.node.connect(this.ctx.destination);
    }
    // Hors geste, iOS peut laisser resume() sans réponse : on n'attend pas indéfiniment.
    if (this.ctx.state !== 'running') await Promise.race([this.ctx.resume(), new Promise((r) => setTimeout(r, 1500))]);
  }

  /** À appeler dans le geste « Reprendre ». */
  wake() {
    void this.ctx.resume().catch(() => {});
  }

  /** Écoute une prise de parole complète. */
  async listen(o: ListenOptions): Promise<ListenResult> {
    this.stop();
    let stoppedEarly = false;
    this.finish = () => {
      stoppedEarly = true;
    };
    await this.open();
    if (stoppedEarly || this.closed) return 'stopped';

    return new Promise<ListenResult>((resolve) => {
      const rate = this.ctx.sampleRate;
      const { vad } = this;
      vad.opts = { silenceMs: o.silenceMs, maxMs: MAX_SPEECH_MS };
      vad.reset();
      let chunks: Float32Array[] = [];
      let kept = 0; // ms gardées

      const end = (r: 'send' | 'silence' | 'stopped') => {
        this.onBlock = null;
        this.finish = null;
        clearTimeout(timer);
        o.onLevel(0);
        if (r !== 'send') return resolve(r);
        const wav = encodeWav(downsample(chunks, rate), Math.min(rate, 16000));
        resolve({ audio: bytesToBase64(wav), mime: 'audio/wav' });
      };
      this.finish = (r) => end(r === 'send' && !vad.speaking ? 'stopped' : r);
      // Minuteur indépendant du son : il se déclenche même si le micro ne livre plus rien.
      const arm = () => setTimeout(() => end('silence'), o.waitMs);
      let timer = arm();

      this.onBlock = (b) => {
        const ms = (b.length / rate) * 1000;
        const was = vad.speaking;
        const ev = vad.push(rmsOf(b), ms);
        o.onLevel(vad.level);
        chunks.push(b);
        kept += ms;
        if (ev === 'start') {
          clearTimeout(timer);
          o.onSpeech();
        }
        if (was && !vad.speaking) timer = arm(); // fausse alerte (toux, porte)
        if (!vad.speaking) {
          // Avant la parole, on ne garde que les derniers instants (début du premier mot).
          while (kept - ms > PREROLL_MS) {
            kept -= (chunks.shift()!.length / rate) * 1000;
          }
          return;
        }
        if (ev === 'end') {
          const drop = Math.floor(Math.max(0, vad.silence - KEEP_TAIL_MS) / ms);
          if (drop > 0) chunks = chunks.slice(0, -drop);
          end('send');
        }
      };
    });
  }

  /** « J'ai fini » : envoie tout de suite ce qui a été dit. */
  sendNow() {
    this.finish?.('send');
  }

  stop() {
    this.finish?.('stopped');
  }

  /** Avant que l'IA parle. Sur ordinateur, le micro reste ouvert mais rien n'est enregistré. */
  rest() {
    this.stop();
    if (!isIOS()) return;
    this.disconnect();
    audioSession('playback');
  }

  /** Pause : on coupe vraiment le micro (le voyant du téléphone s'éteint). */
  release() {
    this.stop();
    this.disconnect();
  }

  /** Petite sonnerie pendant la connexion. */
  ring() {
    try {
      const t = this.ctx.currentTime;
      const g = this.ctx.createGain();
      g.connect(this.ctx.destination);
      g.gain.setValueAtTime(0, t);
      for (const at of [0, 0.5]) {
        g.gain.linearRampToValueAtTime(0.06, t + at + 0.03);
        g.gain.setValueAtTime(0.06, t + at + 0.33);
        g.gain.linearRampToValueAtTime(0, t + at + 0.38);
      }
      for (const f of [400, 450]) {
        const osc = this.ctx.createOscillator();
        osc.frequency.value = f;
        osc.connect(g);
        osc.start(t);
        osc.stop(t + 1);
      }
    } catch {
      /* décoratif */
    }
  }

  private disconnect() {
    this.source?.disconnect();
    if (this.node) {
      this.node.port.onmessage = null;
      this.node.disconnect();
    }
    this.stream?.getTracks().forEach((t) => t.stop());
    this.source = this.node = null;
    this.stream = null;
  }

  close() {
    this.closed = true;
    this.stop();
    this.disconnect();
    audioSession('auto');
    void this.ctx.close().catch(() => {});
  }
}
