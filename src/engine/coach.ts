// Types partagés entre l'app et l'API pour la correction orale et la conversation IA.

export type ErrorKind = 'grammaire' | 'vocabulaire' | 'ordre' | 'oubli' | 'prononciation';

export interface CoachError {
  /** Ce que Luc a dit (extrait). */
  said: string;
  /** Ce qu'il fallait dire. */
  better: string;
  /** Pourquoi, en français. */
  why: string;
  kind?: ErrorKind;
}

export interface SpeakingFeedback {
  score: number;
  verdict: 'parfait' | 'presque' | 'a_revoir';
  /** La meilleure version de ce que Luc voulait dire. */
  corrected: string;
  errors: CoachError[];
  /** Un conseil en français. */
  tip: string;
  encouragement: string;
}

export interface SpeakingResponse {
  transcript: string;
  feedback: SpeakingFeedback;
}

export interface Turn {
  role: 'user' | 'assistant';
  content: string;
}

export interface ConversationReply {
  transcript?: string;
  reply: string;
  replyFr: string;
  /** Petite correction de la dernière phrase de Luc, s'il y avait une erreur importante. */
  feedback: CoachError | null;
}

/** Réponse pendant un appel vocal : pas de correction en direct, tout est au débrief. */
export interface CallReply {
  transcript: string;
  reply: string;
  replyFr: string;
  /** L'IA vient de dire au revoir : on raccroche après sa phrase. */
  end: boolean;
}

export interface Debrief {
  score: number;
  summary: string;
  strengths: string[];
  errors: CoachError[];
  vocab: { en: string; fr: string }[];
  next: string;
}

/** Normalise une phrase pour comparer ce qui a été dit à ce qui était attendu. */
export function normalizeSpeech(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\b(i'm)\b/g, 'i am')
    .replace(/\b(\w+)n't\b/g, (_, w: string) => (w === 'can' ? 'cannot' : w === 'won' ? 'will not' : `${w} not`))
    .replace(/\b(\w+)'re\b/g, '$1 are')
    .replace(/\b(\w+)'ve\b/g, '$1 have')
    .replace(/\b(\w+)'ll\b/g, '$1 will')
    .replace(/\be-mail/g, 'email')
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Vrai si la transcription correspond exactement à une des réponses attendues (aux contractions et à la ponctuation près). */
export function exactMatch(transcript: string, expected: string[]): boolean {
  const t = normalizeSpeech(transcript);
  return t.length > 0 && expected.some((e) => normalizeSpeech(e) === t);
}

// ---------- Écriture (e-mails, LinkedIn) et pitch ----------

export interface WritingFeedback {
  score: number;
  /** 2-3 phrases en français sur le texte. */
  summary: string;
  errors: CoachError[];
  /** Remarque sur le ton et la structure, en français. */
  tone: string;
  /** Le texte de Luc, corrigé et rendu naturel (même contenu). */
  improved: string;
  tips: string[];
  encouragement: string;
}

export interface PitchResult {
  /** Le pitch en anglais (environ 45 secondes à l'oral). */
  en: string;
  fr: string;
  /** Les tournures clés expliquées en français. */
  notes: { en: string; why: string }[];
}

// ---------- Prof IA et test de niveau ----------

export interface TeacherAnswer {
  /** Réponse en français (supporte **gras**). */
  reply: string;
  examples: { en: string; fr: string }[];
  /** Si Luc a écrit une phrase anglaise fausse dans sa question. */
  correction: CoachError | null;
}

/** Niveau estimé par l'IA pour l'écriture ou l'oral. level null = pas encore A1. */
export interface SkillAssessment {
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | null;
  solid: boolean;
  note: string;
  errors: CoachError[];
}

/** Ce que le prof sait de Luc (envoyé avec chaque question). */
export interface TeacherProfile {
  level?: string | null;
  skills?: Record<string, string>;
  country?: string;
  departure?: string;
  mistakes?: CoachError[];
}

// ---------- CV et lettre de motivation ----------

export interface DocumentFeedback {
  score: number;
  summary: string;
  errors: CoachError[];
  /** Ce qui manque ou ne colle pas aux codes du pays, en français. */
  advice: string[];
  /** Mots de l'offre absents du document (vide sans offre). */
  keywords: string[];
  /** Le texte corrigé, rubrique par rubrique. */
  improved: Record<string, string>;
}
