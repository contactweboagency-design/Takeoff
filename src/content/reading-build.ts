import { unit, type mcq } from './build.js';
import type { Level, Unit } from './types';

export interface Gloss {
  fr: string;
  note?: string;
}

export interface Reading {
  id: string;
  /** « serial » : épisode d'une histoire à suivre (voir serials.ts). */
  kind: 'story' | 'web' | 'serial';
  /** Identifiant de la série, pour un épisode. */
  serial?: string;
  level: Level;
  title: string;
  subtitle: string;
  emoji: string;
  /** Type de texte (pour l'anglais du web) : post LinkedIn, pub, article… */
  source?: string;
  paragraphs: string[];
  /** Clé = mot ou expression tel qu'il apparaît (insensible à la casse). */
  glossary: Record<string, Gloss>;
  unit: Unit;
}

type Draft = ReturnType<typeof mcq>;

export function reading(def: Omit<Reading, 'unit'> & { summary: string; questions: Draft[] }): Reading {
  const { summary, questions, ...rest } = def;
  return {
    ...rest,
    unit: unit({
      id: `read-${def.id}`,
      module: 'reading',
      level: def.level,
      title: def.title,
      subtitle: def.subtitle,
      rule: summary,
      lesson: [{ text: def.paragraphs.join('\n\n') }],
      exercises: questions
    })
  };
}
