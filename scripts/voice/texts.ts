import { ALL_UNITS } from '../../src/content/index';
import { CHECKPOINTS } from '../../src/content/checkpoints';
import { ACCENT_GUIDES, COMPARE } from '../../src/content/accents';
import { QUIZ_BANK } from '../../src/content/level-test';
import { DIALOGUE_BY_ID, DICTATIONS } from '../../src/content/listening';
import { PODCASTS } from '../../src/content/podcasts';
import { SOUNDS } from '../../src/content/pronunciation';
import { READINGS } from '../../src/content/reading';
import { SPEAKING_SET_BY_ID } from '../../src/content/speaking';
import { MOCK1 } from '../../src/content/toeic/mock1';
import { MOCK2 } from '../../src/content/toeic/mock2';
import { TRAINING } from '../../src/content/toeic/training';
import { WRITING_TASKS } from '../../src/content/writing';
import { correctAnswerText } from '../../src/components/ExerciseView';
import { toeicSpoken } from '../../src/content/toeic/build';
import { cleanText, clipId, looksFrench, voiceFor, voiceForLine, type SpokenLine, type VoiceId } from '../../src/engine/voiceLines';
import type { Accent } from '../../src/engine/accents';
import type { Exercise, Word } from '../../src/content/types';

export interface Clip {
  id: string;
  voice: VoiceId;
  text: string;
  from: string;
}

/** Tout ce que l'app sait lire à l'avance, dans l'ordre d'importance. */
export function allClips(): Clip[] {
  const out = new Map<string, Clip>();
  const put = (voice: VoiceId | null, raw: string, from: string) => {
    const text = cleanText(raw);
    if (!voice || !/[a-z0-9]/i.test(text)) return;
    const id = clipId(voice, text);
    const had = out.get(id);
    if (had && had.text !== text) throw new Error(`Même nom pour deux textes : ${had.text} / ${text}`);
    if (!had) out.set(id, { id, voice, text, from });
  };
  /** Contenu courant : voix par défaut, et voix britannique pour ceux qui choisissent cet accent. */
  const say = (t: string, from: string) => {
    put(voiceFor(), t, from);
    put(voiceFor('gb'), t, from);
  };
  const word = (w: Word, from: string) => {
    say(w.en, from);
    if (!w.ex) return;
    say(`${w.en}. ${w.ex}`, from);
    // La phrase seule : exercices « écoute » et « répète » des leçons.
    say(w.ex, from);
  };
  const lines = (ls: SpokenLine[], from: string, accents?: { A: Accent; B: Accent }) => ls.forEach((l) => put(voiceForLine(l, accents?.[l.who]), l.en, from));
  const answers = (xs: Exercise[], from: string) => xs.forEach((x) => {
    const t = correctAnswerText(x);
    if (!looksFrench(t)) say(t, from);
  });

  say('Hello! Welcome to Takeoff.', 'réglages');
  for (const u of ALL_UNITS) for (const s of u.lesson) {
    s.examples?.forEach((e) => say(e.en, 'leçons'));
    s.words?.forEach((w) => word(w, 'mots'));
  }
  for (const u of ALL_UNITS) u.before?.forEach((w) => word(w, 'mots'));
  DICTATIONS.forEach((d) => d.items.forEach((i) => say(i.en, 'écoute')));
  Object.values(DIALOGUE_BY_ID).forEach((d) => lines(d.lines, 'dialogues', d.accents));
  PODCASTS.forEach((p) => {
    lines(p.lines, 'podcasts');
    p.words.forEach((w) => word(w, 'mots'));
  });
  for (const s of SOUNDS) for (const [a, b] of s.pairs) [a, b, `${a}. ${b}.`].forEach((t) => say(t, 'prononciation'));
  Object.values(SPEAKING_SET_BY_ID).forEach((s) => s.items.forEach((i) => i.en && say(i.en, 'oral')));
  for (const g of ACCENT_GUIDES) for (const t of [...g.sounds.map((s) => s.example.en), ...g.words.map((w) => w.en)]) put(voiceFor(g.id), t, 'accents');
  for (const l of COMPARE) (['gb', 'us'] as const).forEach((a) => put(voiceFor(a), l.en, 'accents'));
  Object.values(QUIZ_BANK.listening).flat().forEach((q) => q.audio && say(q.audio, 'test de niveau'));
  WRITING_TASKS.forEach((t) => t.phrases.forEach((p) => say(p.en, 'écriture')));
  for (const r of READINGS) {
    say(r.paragraphs.join(' '), 'lectures');
    Object.keys(r.glossary).forEach((k) => say(k, 'mots'));
  }
  [...MOCK1, ...MOCK2, ...TRAINING].filter((b) => b.part <= 4).forEach((b) => lines(toeicSpoken(b), 'toeic'));
  ALL_UNITS.forEach((u) => answers([...u.exercises, ...(u.more ?? [])], 'exercices'));
  READINGS.forEach((r) => answers(r.unit.exercises, 'exercices'));
  Object.values(CHECKPOINTS).forEach((c) => answers(c.map((x) => x.exercise), 'exercices'));
  return [...out.values()];
}
