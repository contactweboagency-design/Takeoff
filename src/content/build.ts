import type { Exercise, Level, LessonSection, ModuleId, Unit } from './types';

// Petits constructeurs pour écrire le contenu de façon compacte.
// L'identifiant d'un exercice = id de l'unité + position. N'ajoute de
// nouveaux exercices qu'à la FIN d'une unité pour garder les révisions.

type Draft =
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
