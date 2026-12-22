import type { CallReply, Turn } from './coach';
import type { ListenOptions, ListenResult } from './callAudio';

// Déroulé d'un appel mains libres : l'IA parle → on écoute → on envoie → l'IA parle…
// Aucun accès direct au micro ni à la voix ici : tout est injecté, donc testable.

export type CallPhase = 'connecting' | 'speaking' | 'listening' | 'hearing' | 'thinking' | 'paused' | 'ended';

export interface CallLine {
  role: 'user' | 'assistant';
  text: string;
  fr?: string;
}

export interface CallView {
  phase: CallPhase;
  lines: CallLine[];
  /** Raison d'une pause, à afficher. */
  message: string | null;
}

export interface CallDeps {
  mic: {
    open(): Promise<void>;
    listen(o: ListenOptions): Promise<ListenResult>;
    sendNow(): void;
    rest(): void;
    release(): void;
    close(): void;
  };
  say(text: string): { done: Promise<void>; stop: () => void };
  ask(history: Turn[], heard: { audio: string; mime: string }): Promise<CallReply>;
  onChange(v: CallView): void;
  onLevel(level: number): void;
  micError(e: unknown): string;
  silenceMs(): number;
}

/** Relances dites par le téléphone lui-même, sans dépenser d'appel à l'IA. */
export const NUDGES = ["Take your time, I'm listening.", 'Are you still there?'];
export const NOT_HEARD = "Sorry, I didn't catch that. Could you say it again?";
const WAIT_MS = 14_000;

export class CallSession {
  view: CallView;
  private run = 0;
  private speech: { stop: () => void } | null = null;
  /** Phrase déjà enregistrée mais pas encore envoyée (coupure réseau, limite atteinte). */
  private pending: { audio: string; mime: string } | null = null;
  private unspoken: string | null;
  private nudges = 0;

  constructor(
    private d: CallDeps,
    opening: CallLine
  ) {
    this.view = { phase: 'connecting', lines: [opening], message: null };
    this.unspoken = opening.text;
  }

  /** Historique pour l'IA (la première réplique est ajoutée par le serveur). */
  history(): Turn[] {
    return this.view.lines.slice(1).map((l) => ({ role: l.role, content: l.text }));
  }

  private set(patch: Partial<CallView>) {
    this.view = { ...this.view, ...patch };
    this.d.onChange(this.view);
  }

  async start(): Promise<void> {
    if (this.view.phase === 'ended') return;
    const run = ++this.run;
    const live = () => run === this.run;
    this.nudges = 0;
    this.set({ phase: 'connecting', message: null });
    try {
      await this.d.mic.open();
    } catch (e) {
      if (live()) this.pause(this.d.micError(e));
      return;
    }
    if (!live()) return;

    while (live()) {
      if (this.unspoken) {
        await this.speak(this.unspoken);
        if (!live()) return;
        this.unspoken = null;
      }

      if (!this.pending) {
        this.set({ phase: 'listening' });
        let r: ListenResult;
        try {
          r = await this.d.mic.listen({
            silenceMs: this.d.silenceMs(),
            waitMs: WAIT_MS,
            onSpeech: () => live() && this.set({ phase: 'hearing' }),
            onLevel: this.d.onLevel
          });
        } catch (e) {
          if (live()) this.pause(this.d.micError(e));
          return;
        }
        if (!live()) return;
        if (r === 'stopped') continue;
        if (r === 'silence') {
          if (this.nudges >= NUDGES.length) return this.pause("Je ne t'entends plus. Reprends quand tu veux.");
          this.unspoken = NUDGES[this.nudges++];
          continue;
        }
        this.nudges = 0;
        this.pending = r;
      }

      this.set({ phase: 'thinking' });
      try {
        const reply = await this.d.ask(this.history(), this.pending);
        if (!live()) return;
        this.pending = null;
        this.set({ lines: [...this.view.lines, { role: 'user', text: reply.transcript }, { role: 'assistant', text: reply.reply, fr: reply.replyFr }] });
        this.unspoken = reply.reply;
        if (reply.end) {
          await this.speak(reply.reply);
          if (live()) this.hangUp();
          return;
        }
      } catch (e) {
        if (!live()) return;
        const { status, message } = e as { status?: number; message: string };
        // 422 : rien d'audible dans l'enregistrement ; 400 : trop court.
        if (status === 422 || status === 400) {
          this.pending = null;
          this.unspoken = NOT_HEARD;
          continue;
        }
        return this.pause(message);
      }
    }
  }

  private async speak(text: string) {
    this.d.mic.rest();
    this.set({ phase: 'speaking' });
    const s = this.d.say(text);
    this.speech = s;
    await s.done;
    if (this.speech === s) this.speech = null;
  }

  /** Coupe la parole à l'IA. */
  interrupt() {
    if (this.view.phase === 'speaking') this.speech?.stop();
  }

  /** « J'ai fini » : n'attend pas le silence. */
  sendNow() {
    if (this.view.phase === 'hearing') this.d.mic.sendNow();
  }

  pause(message: string | null = null) {
    if (this.view.phase === 'ended') return;
    this.run++;
    this.speech?.stop();
    this.d.mic.release();
    this.set({ phase: 'paused', message });
  }

  hangUp() {
    if (this.view.phase === 'ended') return;
    this.run++;
    this.speech?.stop();
    this.d.mic.close();
    this.set({ phase: 'ended', message: null });
  }
}
