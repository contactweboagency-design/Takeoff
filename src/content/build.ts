import type { Exercise, Level, LessonSection, ModuleId, Unit, Word } from './types';

// Petits constructeurs pour écrire le contenu de façon compacte.
// L'identifiant d'un exercice = id de l'unité + position. N'ajoute de
// nouveaux exercices qu'à la FIN d'une unité pour garder les révisions.

export type Draft =
  | { type: 'mcq'; prompt: string; options: string[]; answer: number; explain: string }
  | { type: 'fill'; sentence: string; answers: string[]; explain: string; hint?: string }
  | { type: 'translate'; fr: string; answers: string[]; explain: string }
  | { type: 'order'; fr: string; answer: string; explain: string };

export const mcq = (prompt: string, options: string[], answer: number, explain: string): Draft => ({
  type: 'mcq', prompt, options, answer, explain
});
export const fill = (sentence: string, answers: string | string[], explain: string, hint?: string): Draft => ({
  type: 'fill', sentence, answers: Array.isArray(answers) ? answers : [answers], explain, hint
});
export const tr = (fr: string, answers: string | string[], explain: string): Draft => ({
  type: 'translate', fr, answers: Array.isArray(answers) ? answers : [answers], explain
});
export const ord = (fr: string, answer: string, explain: string): Draft => ({
  type: 'order', fr, answer, explain
});

export function unit(def: {
  id: string;
  module?: ModuleId;
  level: Level;
  title: string;
  subtitle: string;
  rule: string;
  lesson: LessonSection[];
  exercises: Draft[];
}): Unit {
  const exercises = def.exercises.map((d, i) => ({ ...d, id: `${def.id}#${i + 1}` }) as Exercise);
  return { ...def, module: def.module ?? 'grammar', exercises };
}

// ---------- Unités de vocabulaire ----------

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Le mot anglais sans parenthèses ni barres (« flat / apartment » → « flat »). */
const headword = (en: string) => en.split(/\s*[/(]/)[0].trim();

/**
 * Exercice généré pour le mot n° i d'une liste (une question par mot).
 * Alternance : français → anglais, anglais → français, puis phrase à trous quand l'exemple contient le mot.
 */
export function wordExercise(words: Word[], i: number): Draft {
  const w = words[i];
  const n = words.length;
  const others = [words[(i + 1) % n], words[(i + 3) % n], words[(i + 5) % n]].filter((o) => o !== w);
  const explain = [`**${w.en}** = ${w.fr}.`, w.note, w.ex ? `Exemple : « ${w.ex} »${w.exFr ? ` (${w.exFr})` : ''}` : ''].filter(Boolean).join(' ');
  const uniq = (xs: string[]) => [...new Set(xs)].slice(0, 3);
  // La bonne réponse change de place (les options longues ne sont pas mélangées à l'affichage).
  const place = (opts: string[]) => {
    const at = i % opts.length;
    const rest = opts.slice(1);
    return { options: [...rest.slice(0, at), opts[0], ...rest.slice(at)], answer: at };
  };
  const kind = i % 3;
  const head = headword(w.en);
  const blank = w.ex && head.split(' ').length <= 3 ? new RegExp(`\\b${esc(head)}\\b`, 'i') : null;
  if (kind === 2 && w.ex && blank && blank.test(w.ex)) {
    const found = w.ex.match(blank)![0];
    // « trois (3) » → « trois, 3 » : pas de parenthèses dans les parenthèses.
    return fill(`${w.ex.replace(blank, '___')} (${w.fr.replace(/\s*\(([^)]*)\)/g, ', $1')})`, [found, ...(w.alt ?? [])], explain);
  }
  if (kind === 1) {
    const p = place(uniq([w.fr, ...others.map((o) => o.fr)]));
    return mcq(`${w.emoji ? `${w.emoji} ` : ''}« ${w.en} » veut dire :`, p.options, p.answer, explain);
  }
  const p = place(uniq([w.en, ...others.map((o) => o.en)]));
  return mcq(`${w.emoji ? `${w.emoji} ` : ''}Comment dit-on « ${w.fr} » ?`, p.options, p.answer, explain);
}

/**
 * Unité construite autour d'une liste de mots ou de phrases.
 * Exercices = les exercices écrits à la main (`extra`) puis un exercice généré par mot.
 * Pour garder les révisions : ajoute les nouveaux mots EN FIN de la dernière liste, jamais au milieu.
 */
export function wordUnit(def: {
  id: string;
  level: Level;
  title: string;
  subtitle: string;
  rule: string;
  intro?: string;
  groups: { title: string; words: Word[]; text?: string; trap?: string }[];
  extra?: Draft[];
  lesson?: LessonSection[];
}): Unit {
  const words = def.groups.flatMap((g) => g.words);
  const lesson: LessonSection[] = [
    ...def.groups.map((g, i) => ({ title: g.title, text: (i === 0 && def.intro ? def.intro + (g.text ? '\n' + g.text : '') : g.text) ?? '', words: g.words, ...(g.trap ? { trap: g.trap } : {}) })),
    ...(def.lesson ?? [])
  ];
  return unit({
    id: def.id,
    module: 'library',
    level: def.level,
    title: def.title,
    subtitle: def.subtitle,
    rule: def.rule,
    lesson,
    exercises: [...(def.extra ?? []), ...words.map((_, i) => wordExercise(words, i))]
  });
}

/** Tous les mots d'une unité, dans l'ordre (pour les cartes mémoire et les jeux). */
export const unitWords = (u: Unit): Word[] => u.lesson.flatMap((s) => s.words ?? []);
