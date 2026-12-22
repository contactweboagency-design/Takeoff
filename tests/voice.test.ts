import { existsSync, readdirSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { VOICE_CLIPS } from '../src/content/voiceClips';
import { UNITS } from '../src/content';
import { cleanText, clipId, looksFrench, voiceForLine } from '../src/engine/voiceLines';

class FakeAudio {
  static last: FakeAudio;
  static refuse = false;
  src = '';
  playbackRate = 1;
  defaultPlaybackRate = 1;
  paused = true;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onplaying: (() => void) | null = null;
  constructor() {
    FakeAudio.last = this;
  }
  play() {
    if (FakeAudio.refuse) return Promise.reject(new Error('refusé'));
    this.paused = false;
    this.onplaying?.();
    return Promise.resolve();
  }
  pause() {
    this.paused = true;
  }
}

const synth = { speaking: false, pending: false, paused: false, speak: vi.fn(), cancel: vi.fn(), resume: vi.fn(), getVoices: () => [] };
const LESSON = 'I work in marketing.';
let speech: typeof import('../src/engine/speech');

beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetModules();
  FakeAudio.refuse = false;
  synth.speak.mockClear();
  vi.stubGlobal('Audio', FakeAudio);
  vi.stubGlobal('window', { speechSynthesis: synth, addEventListener: () => {} });
  vi.stubGlobal('document', { addEventListener: () => {} });
  vi.stubGlobal('SpeechSynthesisUtterance', class { constructor(public text: string) {} });
  speech = await import('../src/engine/speech');
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('lecture', () => {
  it("lit l'enregistrement d'une phrase de leçon, dans le geste, sans la voix de l'appareil", () => {
    speech.speak(LESSON);
    expect(FakeAudio.last.src).toBe(`/voice/${clipId('h', LESSON)}.mp3`);
    expect(FakeAudio.last.paused).toBe(false);
    vi.advanceTimersByTime(10_000);
    expect(synth.speak).not.toHaveBeenCalled();
  });

  it("prend la voix de l'appareil pour une phrase inconnue, ou si le fichier ne part pas", async () => {
    speech.speak('This sentence was never recorded at all.');
    expect(synth.speak).toHaveBeenCalledTimes(1);
    FakeAudio.refuse = true;
    speech.speak(LESSON);
    await vi.advanceTimersByTimeAsync(100);
    expect(synth.speak).toHaveBeenCalledTimes(2);
  });

  it("marche sans aucune synthèse vocale", () => {
    vi.stubGlobal('window', { addEventListener: () => {} });
    expect(speech.canSpeak()).toBe(true);
    speech.speak(LESSON);
    expect(FakeAudio.last.paused).toBe(false);
  });

  it('enchaîne les répliques, et se tait quand on arrête', () => {
    const seen: number[] = [];
    const lines = [{ who: 'A' as const, en: LESSON }, { who: 'A' as const, en: LESSON }];
    speech.speakLines(lines, { onLine: (i) => seen.push(i) });
    FakeAudio.last.onended!();
    vi.advanceTimersByTime(400);
    FakeAudio.last.onended!();
    vi.advanceTimersByTime(400);
    expect(seen).toEqual([0, 1, -1]);

    const stop = speech.speakLines(lines);
    stop();
    vi.advanceTimersByTime(10_000);
    expect(FakeAudio.last.paused).toBe(true);
    expect(synth.speak).not.toHaveBeenCalled();
  });
});

describe('enregistrements', () => {
  const ids = VOICE_CLIPS.match(/.{11}/g)!;

  it('la liste correspond aux fichiers', () => {
    expect(VOICE_CLIPS.length % 11).toBe(0);
    const files = new Set(readdirSync('public/voice').map((f) => f.replace('.mp3', '')));
    expect(ids.filter((id) => !files.has(id))).toEqual([]);
  });

  it('les exemples des leçons de grammaire ont un fichier', () => {
    const examples = UNITS.flatMap((u) => u.lesson.flatMap((s) => s.examples ?? []));
    const without = examples.filter((e) => !existsSync(`public/voice/${clipId('h', e.en)}.mp3`));
    // Un exemple tout neuf passe par la voix de l'appareil en attendant d'être enregistré.
    expect(without.length).toBeLessThan(examples.length * 0.1);
  });
});

describe('textes lus', () => {
  it('retire ce qui ne se lit pas', () => {
    expect(cleanText('He **watches** (watch) Netflix. 🎉')).toBe('He watches Netflix.');
    expect(cleanText('a flat / an apartment')).toBe('a flat, an apartment');
  });
  it('reconnaît les réponses en français', () => {
    expect(['C’est parfait, ça marche.', 'une possibilité', 'le loyer'].every(looksFrench)).toBe(true);
    expect(['I work in marketing.', 'The café is next to the bank.', "It's not mine."].some(looksFrench)).toBe(false);
  });
  it('donne une voix d’homme ou de femme selon le personnage', () => {
    expect(voiceForLine({ who: 'A', name: 'George', en: '' }, 'gb')).toBe('g');
    expect(voiceForLine({ who: 'B', name: 'Omar', en: '' })).toBe('m');
    expect(voiceForLine({ who: 'A', name: 'Niamh', en: '' }, 'ie')).toBeNull();
  });
});
