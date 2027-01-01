export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export interface Example {
  en: string;
  fr: string;
}

/** Un mot ou une phrase à apprendre (vocabulaire, phrases clés). Sert aussi aux cartes mémoire. */
export interface Word {
  en: string;
  fr: string;
  /** Petite image (emoji). */
  emoji?: string;
  /** Exemple en anglais et sa traduction. */
  ex?: string;
  exFr?: string;
  /** Remarque en français (piège, registre, prononciation). */
  note?: string;
  /** Autres réponses justes dans la phrase à trous (everybody pour everyone). */
  alt?: string[];
}

export interface LessonSection {
  title?: string;
  /** Texte en français. Supporte **gras** et les retours à la ligne. */
  text: string;
  examples?: Example[];
  /** Piège typique des francophones. */
  trap?: string;
  /** Liste de mots ou de phrases (affichée en fiches, reprise dans les cartes mémoire). */
  words?: Word[];
  /** Tableau (formes d'un mot). Première ligne = titres des colonnes. */
  table?: { head: string[]; rows: string[][] };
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

/** Écouter une phrase anglaise, puis choisir son sens. */
export interface HearExercise extends BaseExercise {
  type: 'hear';
  en: string;
  /** Sens en français. */
  options: string[];
  answer: number;
}

/** Écouter une phrase anglaise, puis l'écrire. */
export interface DictateExercise extends BaseExercise {
  type: 'dictate';
  en: string;
  fr: string;
  answers: string[];
}

/** Répéter une phrase à voix haute. Ne compte ni dans la note ni dans les révisions. */
export interface SayExercise extends BaseExercise {
  type: 'say';
  en: string;
  fr: string;
}

export type Exercise = McqExercise | FillExercise | TranslateExercise | OrderExercise | HearExercise | DictateExercise | SayExercise;
export type ExerciseType = Exercise['type'];

/** Modules. « library » : vocabulaire, phrases clés et pratique réelle (rangés en parcours, voir library.ts). */
export type ModuleId = 'grammar' | 'listening' | 'speaking' | 'conversation' | 'vie' | 'library' | 'reading';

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
  /** Série 2 « Pour aller plus loin » (grammaire), voir grammar-extra.ts. */
  more?: Exercise[];
  /** Mots à connaître avant la leçon (grammaire A1 et A2), voir before.ts. */
  before?: Word[];
}
