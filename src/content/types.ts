export type Level = 'A1' | 'A2' | 'B1' | 'B2';
export const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2'];

export interface Example {
  en: string;
  fr: string;
}

export interface LessonSection {
  title?: string;
  /** Texte en français. Supporte **gras** et les retours à la ligne. */
  text: string;
  examples?: Example[];
  /** Piège typique des francophones. */
  trap?: string;
}

interface BaseExercise {
  id: string;
  /** Explication en français affichée après la réponse : la règle + pourquoi. */
  explain: string;
}

export interface McqExercise extends BaseExercise {
  type: 'mcq';
  prompt: string;
  options: string[];
  answer: number;
}

export interface FillExercise extends BaseExercise {
  type: 'fill';
  /** Phrase avec ___ à l'endroit du trou. */
  sentence: string;
  answers: string[];
  hint?: string;
}

export interface TranslateExercise extends BaseExercise {
  type: 'translate';
  fr: string;
  answers: string[];
}

export interface OrderExercise extends BaseExercise {
  type: 'order';
  fr: string;
  /** La phrase correcte ; les mots sont mélangés à l'affichage. */
  answer: string;
}

export type Exercise = McqExercise | FillExercise | TranslateExercise | OrderExercise;
export type ExerciseType = Exercise['type'];

/** Modules : seule la grammaire existe en V1, les autres sont prévus. */
export type ModuleId = 'grammar' | 'listening' | 'speaking' | 'conversation' | 'vie';

export interface Unit {
  id: string;
  module: ModuleId;
  level: Level;
  title: string;
  subtitle: string;
  /** Résumé de la règle en 1 à 3 lignes (mémo + rappel après une erreur). */
  rule: string;
  lesson: LessonSection[];
  exercises: Exercise[];
}
