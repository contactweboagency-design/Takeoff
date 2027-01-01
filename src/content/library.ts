import { BASIC_UNITS } from './basics.js';
import { CORE_UNITS } from './core.js';
import { CULTURE_UNITS, SITUATION_UNITS } from './life.js';
import { IDIOM_UNITS, OFFICE_UNITS, PHRASAL_UNITS, SURVIVAL_UNITS } from './phrases.js';
import { PRONOUN_UNITS } from './pronouns.js';
import type { Unit } from './types';
import { FALSE_FRIEND_UNITS, LINKING_UNITS, THEME_UNITS } from './vocab.js';

/** Un parcours de la bibliothèque : une suite d'unités sur un même sujet (toujours ouvert). */
export interface Track {
  id: string;
  group: 'vocab' | 'phrases' | 'life';
  title: string;
  subtitle: string;
  /** Nom d'icône (voir components/Icon). */
  icon: string;
  /** Couleur de la tuile (variable CSS). */
  color: string;
  units: Unit[];
}

export const TRACKS: Track[] = [
  { id: 'pronouns', group: 'vocab', title: 'Pronoms et petits mots', subtitle: 'They, them, their, his, her, who, some… à voir avant la grammaire', icon: 'puzzle', color: 'var(--blue)', units: PRONOUN_UNITS },
  { id: 'basics', group: 'vocab', title: 'Mots de base', subtitle: 'Chiffres, jours, heure, famille, nourriture, maison, météo', icon: 'star', color: 'var(--vermillon)', units: BASIC_UNITS },
  { id: 'core', group: 'vocab', title: 'Les mots les plus utiles', subtitle: `${CORE_UNITS.length * 10} mots qu’on croise partout, pour avancer vers 1 000`, icon: 'target', color: 'var(--lime)', units: CORE_UNITS },
  { id: 'themes', group: 'vocab', title: 'Mots par thème', subtitle: 'Travail, voyage, logement, banque, santé, sorties', icon: 'book', color: 'var(--lime)', units: THEME_UNITS },
  { id: 'false-friends', group: 'vocab', title: 'Faux amis', subtitle: 'Actually, eventually, library, sensible…', icon: 'warning', color: 'var(--amber)', units: FALSE_FRIEND_UNITS },
  { id: 'linking', group: 'vocab', title: 'Mots de liaison', subtitle: 'However, therefore, although…', icon: 'link', color: 'var(--blue)', units: LINKING_UNITS },
  { id: 'survival', group: 'phrases', title: 'Phrases de survie', subtitle: 'Se présenter, faire répéter, dire qu’on n’a pas compris', icon: 'chat', color: 'var(--lime)', units: SURVIVAL_UNITS },
  { id: 'office', group: 'phrases', title: 'Phrases du bureau', subtitle: 'Réunions, small talk, avis et désaccord poli', icon: 'mail', color: 'var(--amber)', units: OFFICE_UNITS },
  { id: 'idioms', group: 'phrases', title: 'Expressions et idiomes', subtitle: 'Break the ice, on the same page…', icon: 'bulb', color: 'var(--vermillon)', units: IDIOM_UNITS },
  { id: 'phrasal', group: 'phrases', title: 'Phrasal verbs', subtitle: 'Get up, look for, set up, follow up…', icon: 'puzzle', color: 'var(--blue)', units: PHRASAL_UNITS },
  { id: 'situations', group: 'life', title: 'Situations du quotidien', subtitle: 'Resto, médecin, banque, visite d’appart', icon: 'target', color: 'var(--amber)', units: SITUATION_UNITS },
  { id: 'culture', group: 'life', title: 'Culture pro', subtitle: 'Les codes du Royaume-Uni, des US, d’Irlande, du Canada, d’Australie', icon: 'globe', color: 'var(--vermillon)', units: CULTURE_UNITS }
];

export const TRACK_BY_ID: Record<string, Track> = Object.fromEntries(TRACKS.map((t) => [t.id, t]));

/** Toutes les unités de la bibliothèque, dans l'ordre des parcours. */
export const LIBRARY_UNITS: Unit[] = TRACKS.flatMap((t) => t.units);

/** Le parcours qui contient cette unité. */
export const trackOfUnit = (unitId: string): Track | undefined => TRACKS.find((t) => t.units.some((u) => u.id === unitId));
