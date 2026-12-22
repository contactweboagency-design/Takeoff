import type { VercelRequest, VercelResponse } from '@vercel/node';
import { afterEach, describe, expect, it } from 'vitest';
import conversation from '../api/conversation';
import { openAiCompatible, setAiForTests, type ChatMessage, type ChatOptions } from '../api/_lib/ai';
import { signToken } from '../api/_lib/auth';
import { callPrompt, CALL_WRAP_UP_TURNS } from '../api/_lib/coach';
import { ACCENT_DIALOGUES, ACCENT_GUIDES } from '../src/content/accents';
import { CALL_FRIENDS, PHONE_SCENARIOS, SCENARIO_BY_ID, SCENARIOS } from '../src/content/conversations';
import { DIALOGUE_BY_ID } from '../src/content/listening';
import { ACCENTS, hasAccent, resolveAccent, voiceForAccent } from '../src/engine/accents';
import { CallSession, NOT_HEARD, NUDGES, type CallDeps } from '../src/engine/call';
import type { ListenResult } from '../src/engine/callAudio';
import type { CallReply, Turn } from '../src/engine/coach';
import { downsample, encodeWav, Vad } from '../src/engine/vad';

process.env.JWT_SECRET = 'test-secret-1234567890';

describe('détection de parole', () => {
  const MS = 20;
  const feed = (v: Vad, rms: number, ms: number) => {
    const ev: string[] = [];
    for (let t = 0; t < ms; t += MS) {
      const e = v.push(rms, MS);
      if (e) ev.push(e);
      if (e === 'end') break;
    }
    return ev;
  };

  it('début, hésitation courte, puis fin après le silence', () => {
    const v = new Vad({ silenceMs: 1500, maxMs: 45000 });
    expect(feed(v, 0.002, 1000)).toEqual([]);
    expect(feed(v, 0.08, 800)).toEqual(['start']);
    expect(feed(v, 0.002, 1200)).toEqual([]); // cherche ses mots
    expect(feed(v, 0.08, 500)).toEqual([]);
    expect(feed(v, 0.002, 2000)).toEqual(['end']);
  });

  it('ignore un bruit bref', () => {
    const v = new Vad({ silenceMs: 1500, maxMs: 45000 });
    feed(v, 0.002, 500);
    feed(v, 0.1, 160);
    expect(feed(v, 0.002, 3000)).toEqual([]);
    expect(v.speaking).toBe(false);
  });

  it('apprend un bruit de fond constant et entend quand même la fin de phrase', () => {
    const v = new Vad({ silenceMs: 1500, maxMs: 45000 });
    feed(v, 0.03, 6000);
    v.reset();
    expect(feed(v, 0.03, 3000)).toEqual([]);
    expect(feed(v, 0.2, 800)).toEqual(['start']);
    expect(feed(v, 0.03, 2000)).toEqual(['end']);
  });

  it('coupe une prise de parole trop longue', () => {
    const v = new Vad({ silenceMs: 1500, maxMs: 3000 });
    let events: string[] = [];
    for (let i = 0; i < 20 && !events.includes('end'); i++) events = [...events, ...feed(v, 0.1, 200), ...feed(v, 0.001, 100)];
    expect(events).toEqual(['start', 'end']);
  });

  it('WAV 16 kHz valide', () => {
    const s = downsample([new Float32Array(4800).fill(0.5), new Float32Array(4800).fill(0.5)], 48000);
    expect(s.length).toBe(3200);
    const w = encodeWav(s, 16000);
    expect(new TextDecoder().decode(w.slice(0, 4))).toBe('RIFF');
    expect(w.length).toBe(44 + 6400);
    expect(new DataView(w.buffer).getInt16(44, true)).toBeCloseTo(16383, -1);
  });
});

describe("déroulé d'un appel", () => {
  function setup(heard: ListenResult[], replies: (Partial<CallReply> | Error)[]) {
    const spoken: string[] = [];
    const asked: { history: Turn[]; audio: string }[] = [];
    const phases: string[] = [];
    const deps: CallDeps = {
      mic: {
        open: async () => {},
        listen: async (o) => {
          const r = heard.shift();
          if (!r) return new Promise(() => {});
          if (typeof r === 'object') o.onSpeech();
          return r;
        },
        sendNow() {}, rest() {}, release() {}, close() {}
      },
      say: (t) => (spoken.push(t), { done: Promise.resolve(), stop() {} }),
      ask: async (history, h) => {
        asked.push({ history, audio: h.audio });
        const r = replies.shift()!;
        if (r instanceof Error) throw r;
        return { transcript: 'I am fine', reply: 'Great!', replyFr: 'Super !', end: false, ...r };
      },
      onChange: (v) => phases.push(v.phase),
      onLevel() {},
      micError: () => 'micro refusé',
      silenceMs: () => 1500
    };
    return { s: new CallSession(deps, { role: 'assistant', text: 'Hello!' }), deps, spoken, asked, phases };
  }
  const settle = () => new Promise((r) => setTimeout(r, 20));
  const a = { audio: 'A', mime: 'audio/wav' };
  const fail = (status: number) => Object.assign(new Error('Pas de réseau'), { status });

  it("enchaîne les tours et raccroche quand l'IA dit au revoir", async () => {
    const t = setup([a, a], [{}, { transcript: 'Bye', reply: 'Bye!', end: true }]);
    await t.s.start();
    expect(t.spoken).toEqual(['Hello!', 'Great!', 'Bye!']);
    expect(t.asked[1].history).toEqual([{ role: 'user', content: 'I am fine' }, { role: 'assistant', content: 'Great!' }]);
    expect(t.s.view.phase).toBe('ended');
    expect(t.s.history()).toHaveLength(4);
  });

  it('coupure réseau : pause, puis renvoie la même phrase sans la redemander', async () => {
    const t = setup([a], [fail(0), {}]);
    await t.s.start();
    expect(t.s.view).toMatchObject({ phase: 'paused', message: 'Pas de réseau' });
    void t.s.start();
    await settle();
    expect(t.asked.map((x) => x.audio)).toEqual(['A', 'A']);
    expect(t.spoken).toEqual(['Hello!', 'Great!']);
    expect(t.s.view.phase).toBe('listening');
  });

  it('silence : relance deux fois sans appeler l’IA, puis pause', async () => {
    const t = setup(['silence', 'silence', 'silence'], []);
    await t.s.start();
    expect(t.spoken).toEqual(['Hello!', ...NUDGES]);
    expect(t.asked).toHaveLength(0);
    expect(t.s.view.phase).toBe('paused');
  });

  it('rien d’audible : demande de répéter', async () => {
    const t = setup([a], [fail(422)]);
    void t.s.start();
    await settle();
    expect(t.spoken).toEqual(['Hello!', NOT_HEARD]);
    expect(t.s.history()).toHaveLength(0);
  });

  it('micro refusé : message clair ; raccrocher pendant la réflexion : rien ne repart', async () => {
    const m = setup([], []);
    m.deps.mic.open = async () => { throw new Error('x'); };
    await m.s.start();
    expect(m.s.view).toMatchObject({ phase: 'paused', message: 'micro refusé' });

    const t = setup([a], []);
    let answer!: (r: CallReply) => void;
    t.deps.ask = () => new Promise((r) => (answer = r));
    const p = t.s.start();
    await settle();
    t.s.hangUp();
    answer({ transcript: 'x', reply: 'y', replyFr: '', end: false });
    await p;
    expect(t.spoken).toEqual(['Hello!']);
    expect(t.s.view.phase).toBe('ended');
  });
});

describe('API appel vocal', () => {
  afterEach(() => setAiForTests(null));

  it('transcrit, répond avec le modèle rapide, signale la fin', async () => {
    let opts: ChatOptions | undefined;
    let sent: ChatMessage[] = [];
    setAiForTests({
      name: 'fake',
      transcribe: async () => 'Goodbye Olivia',
      chat: async (m, o) => ((opts = o), (sent = m), JSON.stringify({ reply: 'Bye Luc!', reply_fr: 'Au revoir Luc !', end: true }))
    });
    const headers = { authorization: `Bearer ${await signToken('u1', 'luc@example.com')}` };
    const r = await new Promise<{ status: number; body: any }>((resolve) => {
      let status = 200;
      const res = { setHeader: () => res, status: (s: number) => ((status = s), res), json: (b: unknown) => (resolve({ status, body: b }), res) } as unknown as VercelResponse;
      void conversation({ method: 'POST', headers, body: { action: 'call', scenario: 'libre-gb', history: [], audio: Buffer.alloc(2000, 1).toString('base64'), mime: 'audio/wav' } } as VercelRequest, res);
    });
    expect(r).toEqual({ status: 200, body: { transcript: 'Goodbye Olivia', reply: 'Bye Luc!', replyFr: 'Au revoir Luc !', end: true } });
    expect(opts?.fast).toBe(true);
    expect(sent[1].content).toBe(SCENARIO_BY_ID['libre-gb'].opening);
  });

  it("conclut quand l'appel est long", () => {
    const h: Turn[] = Array.from({ length: CALL_WRAP_UP_TURNS }, () => ({ role: 'user', content: 'hi' }));
    expect(callPrompt(SCENARIOS[0], h, 'A2')[0].content).toContain('wrap up');
    expect(callPrompt(SCENARIOS[0], h.slice(1), 'A2')[0].content).not.toContain('wrap up');
  });

  it('bascule sur le modèle de secours quand la limite est atteinte', async () => {
    const used: string[] = [];
    const fetchImpl = (async (_: string, init: RequestInit) => {
      const model = init.body instanceof FormData ? String(init.body.get('model')) : JSON.parse(String(init.body)).model;
      used.push(model);
      if (model === 'big' || model === 'turbo') return new Response('Limit on requests per day (RPD)', { status: 429 });
      return new Response(JSON.stringify({ text: 'ok', choices: [{ message: { content: 'ok' } }] }));
    }) as unknown as typeof fetch;
    const p = openAiCompatible({ name: 'Groq', baseUrl: 'https://x', apiKey: 'k', sttModel: 'turbo', chatModel: 'big', sttFallback: 'large', chatFallback: 'small', fetchImpl });
    expect(await p.chat([])).toBe('ok');
    expect(await p.chat([], { fast: true })).toBe('ok');
    expect(await p.transcribe(new Uint8Array(10), 'audio/wav')).toBe('ok');
    expect(used).toEqual(['big', 'small', 'small', 'turbo', 'large']);
    const alone = openAiCompatible({ name: 'Groq', baseUrl: 'https://x', apiKey: 'k', sttModel: 'turbo', chatModel: 'big', fetchImpl });
    await expect(alone.chat([])).rejects.toMatchObject({ status: 429, message: expect.stringContaining("aujourd'hui") });
  });
});

describe('accents', () => {
  const voices = [
    { name: 'Albert', lang: 'en-US' }, { name: 'Samantha', lang: 'en-US' }, { name: 'Google US English', lang: 'en-US' },
    { name: 'Rocko', lang: 'en-GB' }, { name: 'Daniel', lang: 'en_GB' }, { name: 'Moira', lang: 'en-IE' }, { name: 'Amélie', lang: 'fr-FR' }
  ];
  it('choisit une vraie voix de cet accent, jamais une voix gadget', () => {
    expect(voiceForAccent(voices, 'gb')?.name).toBe('Daniel');
    expect(voiceForAccent(voices, 'us')?.name).toBe('Google US English');
    expect(voiceForAccent(voices, 'us', 'Google US English')?.name).toBe('Samantha');
    expect(voiceForAccent(voices, 'ie')?.name).toBe('Moira');
    expect(voiceForAccent(voices, 'au')).toBeUndefined();
    expect(hasAccent(voices, 'au')).toBe(false);
  });
  it('« mélangé » : stable pour une phrase, varié entre les phrases', () => {
    expect(resolveAccent('mix', 'Hello')).toBe(resolveAccent('mix', 'Hello'));
    const seen = new Set(Array.from({ length: 60 }, (_, i) => resolveAccent('mix', `Sentence ${i}`)));
    expect(seen.size).toBe(4);
    expect(resolveAccent(undefined, 'x')).toBeUndefined();
  });
  it('contenu complet', () => {
    expect(ACCENT_GUIDES.map((g) => g.id)).toEqual(ACCENTS);
    for (const g of ACCENT_GUIDES) expect(DIALOGUE_BY_ID[g.dialogue].accents?.A).toBe(g.id);
    for (const d of ACCENT_DIALOGUES) for (const q of d.questions) expect(q.options[q.answer]).toBeTruthy();
    expect(CALL_FRIENDS.map((s) => s.accent)).toEqual(ACCENTS);
    expect(PHONE_SCENARIOS.length).toBeGreaterThanOrEqual(6);
    for (const s of SCENARIOS) expect(s.vie ? s.group : 'vie').toBe('vie');
  });
});
