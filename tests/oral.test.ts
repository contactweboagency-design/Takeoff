import type { VercelRequest, VercelResponse } from '@vercel/node';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import conversation from '../api/conversation';
import speaking from '../api/speaking';
import { openAiCompatible, parseModelJson, setAiForTests, type AiProvider, type ChatMessage } from '../api/_lib/ai';
import { signToken } from '../api/_lib/auth';
import { cleanSpeakingFeedback } from '../api/_lib/coach';
import { SCENARIOS } from '../src/content/conversations';
import { SPEAKING_SETS } from '../src/content/speaking';
import { exactMatch, normalizeSpeech } from '../src/engine/coach';

process.env.JWT_SECRET = 'test-secret-1234567890';

function call(h: (req: VercelRequest, res: VercelResponse) => Promise<unknown>, req: Partial<VercelRequest>) {
  return new Promise<{ status: number; body: any }>((resolve) => {
    let status = 200;
    const res = {
      setHeader() { return res; },
      status(s: number) { status = s; return res; },
      json(b: unknown) { resolve({ status, body: b }); return res; }
    } as unknown as VercelResponse;
    void h({ headers: {}, ...req } as VercelRequest, res);
  });
}

function fakeAi(transcript: string, reply: object) {
  const calls: ChatMessage[][] = [];
  const ai: AiProvider = {
    name: 'fake',
    async transcribe() { return transcript; },
    async chat(m) { calls.push(m); return '```json\n' + JSON.stringify(reply) + '\n```'; }
  };
  return { ai, calls };
}

const audio = Buffer.alloc(2000, 1).toString('base64');

describe('contenu oral', () => {
  it('séries et scénarios valides', () => {
    const ids = SPEAKING_SETS.flatMap((s) => s.items.map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of SPEAKING_SETS) for (const it of s.items) {
      expect(it.en.length).toBeGreaterThan(3);
      if (it.mode === 'translate') expect(it.fr).toBeTruthy();
    }
    for (const s of SCENARIOS) expect(s.opening && s.openingFr && s.role).toBeTruthy();
  });

  it('compare la transcription à la phrase attendue', () => {
    expect(normalizeSpeech("I'm a student, in Digital Marketing!")).toBe('i am a student in digital marketing');
    expect(exactMatch("I don't drink coffee in the evening", ['I do not drink coffee in the evening.'])).toBe(true);
    expect(exactMatch('I no drink coffee', ["I don't drink coffee in the evening."])).toBe(false);
  });
});

describe('API oral', () => {
  let headers: Record<string, string>;
  beforeEach(async () => {
    headers = { authorization: `Bearer ${await signToken('u1', 'luc@example.com')}` };
  });
  afterEach(() => setAiForTests(null));

  it('refuse sans compte', async () => {
    const r = await call(speaking, { method: 'POST', body: { itemId: SPEAKING_SETS[0].items[0].id, audio } });
    expect(r.status).toBe(401);
  });

  it('réponse parfaite sans appel au modèle', async () => {
    const item = SPEAKING_SETS[0].items[0];
    const { ai, calls } = fakeAi(item.en.toLowerCase().replace(/[.,]/g, ''), {});
    setAiForTests(ai);
    const r = await call(speaking, { method: 'POST', headers, body: { itemId: item.id, audio, mime: 'audio/mp4' } });
    expect(r.status).toBe(200);
    expect(r.body.feedback.verdict).toBe('parfait');
    expect(calls).toHaveLength(0);
  });

  it('corrige une erreur avec explication', async () => {
    const item = SPEAKING_SETS[0].items.find((i) => i.mode === 'translate')!;
    const { ai, calls } = fakeAi('I have 23 years', {
      score: 55, verdict: 'a_revoir', corrected: 'I am 23 years old.',
      errors: [{ said: 'I have 23 years', better: 'I am 23 years old', why: "En anglais on utilise « be » pour l'âge.", kind: 'grammaire' }, { foo: 1 }],
      tip: 'Pense « je suis 23 ans ».', encouragement: 'Bien essayé !'
    });
    setAiForTests(ai);
    const r = await call(speaking, { method: 'POST', headers, body: { itemId: item.id, audio, level: 'A1' } });
    expect(r.status).toBe(200);
    expect(r.body.transcript).toBe('I have 23 years');
    expect(r.body.feedback.errors).toHaveLength(1);
    expect(r.body.feedback.errors[0].kind).toBe('grammaire');
    expect(calls[0][1].content).toContain(item.fr!);
  });

  it('exercice inconnu', async () => {
    setAiForTests(fakeAi('x', {}).ai);
    const r = await call(speaking, { method: 'POST', headers, body: { itemId: 'oral:nope#0', audio } });
    expect(r.status).toBe(400);
  });

  it('conversation : réponse puis débrief', async () => {
    const { ai, calls } = fakeAi('My name is Luc, I am student', { reply: 'Nice to meet you, Luc! What do you study?', reply_fr: 'Enchantée !', feedback: { said: 'I am student', better: 'I am a student', why: "Il faut l'article « a » devant un métier." } });
    setAiForTests(ai);
    const r = await call(conversation, { method: 'POST', headers, body: { scenario: 'cafe-collegue', history: [], audio, action: 'reply' } });
    expect(r.status).toBe(200);
    expect(r.body.reply).toContain('Luc');
    expect(r.body.feedback.better).toBe('I am a student');
    expect(calls[0][1]).toEqual({ role: 'assistant', content: SCENARIOS[0].opening });

    setAiForTests(fakeAi('', { score: 70, summary: 'Bien.', strengths: ['Clair'], errors: [], vocab: [{ en: 'Nice to meet you', fr: 'Enchanté' }], next: 'Continue.' }).ai);
    const d = await call(conversation, { method: 'POST', headers, body: { scenario: 'cafe-collegue', action: 'debrief', history: [{ role: 'user', content: 'My name is Luc' }, { role: 'assistant', content: 'Hi' }] } });
    expect(d.status).toBe(200);
    expect(d.body.debrief.score).toBe(70);
    expect(d.body.debrief.vocab[0].en).toBe('Nice to meet you');
  });

  it("message clair si l'IA n'est pas configurée", async () => {
    delete process.env.GROQ_API_KEY;
    delete process.env.AI_API_KEY;
    const r = await call(speaking, { method: 'POST', headers, body: { itemId: SPEAKING_SETS[0].items[0].id, audio } });
    expect(r.status).toBe(503);
    expect(r.body.error).toContain('GROQ_API_KEY');
  });
});

describe('fournisseur compatible OpenAI (Groq)', () => {
  it('envoie audio et chat au bon endroit', async () => {
    const seen: { url: string; init: RequestInit }[] = [];
    const fetchImpl = (async (url: string, init: RequestInit) => {
      seen.push({ url, init });
      const body = url.endsWith('/audio/transcriptions') ? { text: ' Hello there ' } : { choices: [{ message: { content: '{"ok":true}' } }] };
      return new Response(JSON.stringify(body), { status: 200 });
    }) as unknown as typeof fetch;
    const p = openAiCompatible({ name: 'Groq', baseUrl: 'https://api.groq.com/openai/v1/', apiKey: 'k', sttModel: 'whisper-large-v3-turbo', chatModel: 'llama-3.3-70b-versatile', fetchImpl });
    expect(await p.transcribe(new Uint8Array(10), 'audio/mp4')).toBe('Hello there');
    const form = seen[0].init.body as FormData;
    expect(seen[0].url).toBe('https://api.groq.com/openai/v1/audio/transcriptions');
    expect(form.get('model')).toBe('whisper-large-v3-turbo');
    expect((form.get('file') as File).name).toBe('speech.m4a');
    expect(await p.chat([{ role: 'user', content: 'hi' }], { json: true })).toBe('{"ok":true}');
    expect(JSON.parse(String(seen[1].init.body)).response_format).toEqual({ type: 'json_object' });
  });

  it('limite gratuite atteinte → message en français', async () => {
    const fetchImpl = (async () => new Response('rate', { status: 429 })) as unknown as typeof fetch;
    const p = openAiCompatible({ name: 'Groq', baseUrl: 'https://x', apiKey: 'k', sttModel: 's', chatModel: 'c', fetchImpl });
    await expect(p.chat([])).rejects.toMatchObject({ status: 429 });
  });

  it('nettoie les réponses du modèle', () => {
    expect(parseModelJson<{ a: number }>('Voici : {"a": 1} fin').a).toBe(1);
    const f = cleanSpeakingFeedback({ score: 140, verdict: 'parfait', errors: [{ better: 'x', why: 'y' }] }, 'Hello');
    expect(f.score).toBe(100);
    expect(f.verdict).toBe('presque');
    expect(f.corrected).toBe('Hello');
  });
});
