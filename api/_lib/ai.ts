/**
 * Fournisseur d'IA (transcription + modèle de langage), derrière une petite interface
 * pour pouvoir en changer facilement : les offres gratuites évoluent.
 *
 * Par défaut : Groq (offre gratuite), via son API compatible OpenAI.
 * Variables d'environnement :
 *   GROQ_API_KEY        clé Groq (obligatoire avec le fournisseur par défaut)
 *   AI_STT_MODEL        modèle de transcription (défaut : whisper-large-v3-turbo)
 *   AI_CHAT_MODEL       modèle de langage (défaut : openai/gpt-oss-120b ; llama-3.3-70b-versatile
 *                       n'est plus disponible en offre gratuite depuis août 2026 et renvoie 404)
 * Limites gratuites Groq (déc. 2026) : 10 requêtes/min et 100/jour PAR MODÈLE. Quand un modèle
 * est à sa limite, on bascule sur son équivalent (voir FALLBACK) avant d'afficher une erreur.
 * Pour passer à un autre service compatible OpenAI (OpenAI, Mistral, OpenRouter…) :
 *   AI_BASE_URL         ex. https://api.openai.com/v1
 *   AI_API_KEY          la clé de ce service
 */

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatOptions {
  json?: boolean;
  temperature?: number;
  maxTokens?: number;
  /** Réponse courte et rapide (appel vocal) : petit modèle d'abord, ce qui ménage aussi le quota du grand. */
  fast?: boolean;
  /** Vérification : le modèle prend plus de temps pour raisonner. */
  careful?: boolean;
}

export interface AiProvider {
  name: string;
  /** Transcrit un enregistrement audio en anglais. */
  transcribe(audio: Uint8Array, mime: string): Promise<string>;
  /** Envoie une conversation au modèle et renvoie sa réponse (JSON si demandé). */
  chat(messages: ChatMessage[], opts?: ChatOptions): Promise<string>;
}

export class AiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

const EXT: Record<string, string> = {
  'audio/webm': 'webm',
  'audio/mp4': 'm4a',
  'audio/x-m4a': 'm4a',
  'audio/m4a': 'm4a',
  'audio/aac': 'm4a',
  'audio/mpeg': 'mp3',
  'audio/ogg': 'ogg',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav'
};

export function audioExtension(mime: string): string {
  return EXT[mime.split(';')[0].trim().toLowerCase()] ?? 'webm';
}

/** Fournisseur compatible avec l'API OpenAI (Groq, OpenAI, Mistral, OpenRouter…). */
export function openAiCompatible(cfg: { name: string; baseUrl: string; apiKey: string; sttModel: string; chatModel: string; sttFallback?: string; chatFallback?: string; fetchImpl?: typeof fetch }): AiProvider {
  const f = cfg.fetchImpl ?? fetch;
  const base = cfg.baseUrl.replace(/\/$/, '');

  async function send(path: string, init: RequestInit): Promise<any> {
    let res: Response;
    try {
      res = await f(`${base}${path}`, { ...init, headers: { Authorization: `Bearer ${cfg.apiKey}`, ...(init.headers ?? {}) } });
    } catch {
      throw new AiError(502, `Impossible de joindre ${cfg.name}.`);
    }
    const text = await res.text();
    if (!res.ok) {
      console.error(`${cfg.name} ${res.status}: ${text.slice(0, 500)}`);
      if (res.status === 429 && /per day|\((?:RPD|TPD|ASD)\)/i.test(text)) throw new AiError(429, "Limite gratuite de l'IA atteinte pour aujourd'hui. Réessaie un peu plus tard, elle se recharge au fil des heures.");
      if (res.status === 429) throw new AiError(429, "Limite gratuite de l'IA atteinte pour le moment. Réessaie dans une minute.");
      if (res.status === 401 || res.status === 403) throw new AiError(500, `Clé ${cfg.name} refusée : vérifie la variable GROQ_API_KEY sur Vercel.`);
      if (res.status === 404) throw new AiError(502, `${cfg.name} ne connaît pas le modèle demandé (404) : il a peut-être été retiré. Vérifie AI_CHAT_MODEL / AI_STT_MODEL sur Vercel.`);
      throw new AiError(502, `${cfg.name} a renvoyé une erreur (${res.status}).`);
    }
    try {
      return JSON.parse(text);
    } catch {
      throw new AiError(502, `Réponse illisible de ${cfg.name}.`);
    }
  }

  /** Essaie le modèle, puis son remplaçant s'il est à sa limite (429) ou retiré (404 → 502). */
  async function withFallback<T>(models: (string | undefined)[], run: (model: string) => Promise<T>): Promise<T> {
    const list = [...new Set(models.filter((m): m is string => !!m))];
    for (let i = 0; ; i++) {
      try {
        return await run(list[i]);
      } catch (e) {
        if (i + 1 >= list.length || !(e instanceof AiError) || (e.status !== 429 && e.status !== 502)) throw e;
      }
    }
  }

  return {
    name: cfg.name,
    transcribe(audio, mime) {
      const type = mime.split(';')[0] || 'audio/webm';
      return withFallback([cfg.sttModel, cfg.sttFallback], async (model) => {
        const form = new FormData();
        form.append('file', new Blob([audio as BlobPart], { type }), `speech.${audioExtension(mime)}`);
        form.append('model', model);
        form.append('language', 'en');
        form.append('temperature', '0');
        form.append('response_format', 'json');
        const data = await send('/audio/transcriptions', { method: 'POST', body: form });
        return String(data?.text ?? '').trim();
      });
    },
    chat(messages, opts = {}) {
      const order = opts.fast ? [cfg.chatFallback, cfg.chatModel] : [cfg.chatModel, cfg.chatFallback];
      return withFallback(order, async (model) => {
        // Les modèles « gpt-oss » raisonnent avant de répondre : ce raisonnement compte dans
        // max_tokens. On le garde court et on laisse de la marge pour la réponse elle-même.
        const reasoning = /gpt-oss/i.test(model);
        const data = await send('/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model,
            messages,
            temperature: opts.temperature ?? 0.3,
            max_tokens: (opts.maxTokens ?? 900) + (reasoning ? (opts.fast ? 700 : opts.careful ? 2500 : 1500) : 0),
            ...(reasoning ? { reasoning_effort: opts.careful ? 'medium' : 'low', include_reasoning: false } : {}),
            ...(opts.json ? { response_format: { type: 'json_object' } } : {})
          })
        });
        return String(data?.choices?.[0]?.message?.content ?? '');
      });
    }
  };
}

/** Remplaçants chez Groq : chaque modèle a son propre compteur de requêtes. */
const FALLBACK = { sttFallback: 'whisper-large-v3', chatFallback: 'openai/gpt-oss-20b' };

let override: AiProvider | null = null;
export function setAiForTests(p: AiProvider | null) {
  override = p;
}

export function aiConfigured(env: Record<string, string | undefined> = process.env): boolean {
  return Boolean(env.AI_API_KEY || env.GROQ_API_KEY);
}

export function getAi(env: Record<string, string | undefined> = process.env): AiProvider {
  if (override) return override;
  const custom = env.AI_BASE_URL && env.AI_API_KEY;
  const apiKey = custom ? env.AI_API_KEY : env.GROQ_API_KEY ?? env.AI_API_KEY;
  if (!apiKey) throw new AiError(503, "L'IA n'est pas encore configurée : ajoute GROQ_API_KEY dans les variables Vercel, puis Redeploy.");
  return openAiCompatible({
    name: custom ? 'le service IA' : 'Groq',
    baseUrl: custom ? env.AI_BASE_URL! : 'https://api.groq.com/openai/v1',
    apiKey,
    sttModel: env.AI_STT_MODEL || 'whisper-large-v3-turbo',
    chatModel: env.AI_CHAT_MODEL || 'openai/gpt-oss-120b',
    ...(custom ? {} : FALLBACK)
  });
}

/** Lit la réponse JSON du modèle, même s'il l'a entourée de texte ou de ```. */
export function parseModelJson<T>(raw: string): T {
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) throw new AiError(502, "L'IA a répondu dans un format inattendu. Réessaie.");
  try {
    return JSON.parse(raw.slice(start, end + 1)) as T;
  } catch {
    throw new AiError(502, "L'IA a répondu dans un format inattendu. Réessaie.");
  }
}

const MAX_AUDIO_BYTES = 3_000_000;

/** Décode l'audio envoyé en base64 par l'app (limite ~3 Mo, soit plus d'une minute). */
export function decodeAudio(b64: unknown): Uint8Array {
  if (typeof b64 !== 'string' || !b64) throw new AiError(400, 'Enregistrement manquant.');
  const clean = b64.includes(',') ? b64.slice(b64.indexOf(',') + 1) : b64;
  const buf = Buffer.from(clean, 'base64');
  if (buf.length < 500) throw new AiError(400, "Enregistrement trop court : maintiens l'enregistrement pendant que tu parles.");
  if (buf.length > MAX_AUDIO_BYTES) throw new AiError(413, 'Enregistrement trop long (une minute maximum).');
  return new Uint8Array(buf);
}
