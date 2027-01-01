import type { ObjectName } from '../art/objects';

// Les valises de Bagou : une leçon de grammaire = un objet qui prouve ce que tu sais dire.
// Chaque unité de UNITS apparaît une fois, dans l'ordre du parcours (vérifié par tests/suitcase.test.ts).

export interface SuitcaseItem {
  unit: string;
  object: ObjectName;
  /** Avec son article : « le réveil », « les chaussettes ». */
  name: string;
  /** Ce que l'objet prouve, en trois mots. */
  skill: string;
  /** Suite de « Tu sais maintenant… ». */
  can: string;
  /** Série orale qui va avec la leçon (src/content/speaking.ts). */
  say?: string;
}

export interface Suitcase {
  id: string;
  city: string;
  /** Sur l'autocollant et la carte d'embarquement. */
  code: string;
  /** Sur l'étiquette de la valise. */
  label: string;
  /** À faire à l'arrivée, à voix haute avec l'IA. */
  mission: { text: string; scenario: string };
  items: SuitcaseItem[];
}

const it = (unit: string, object: ObjectName, name: string, skill: string, can: string, say?: string): SuitcaseItem => ({ unit, object, name, skill, can, say });

export const SUITCASES: Suitcase[] = [
  {
    id: '1', city: 'Dublin', code: 'DUB', label: 'A1',
    mission: { text: 'Commande un café en anglais.', scenario: 'commander-cafe' },
    items: [
      it('to-be', 'passeport', 'le passeport', 'Me présenter', 'dire qui tu es en anglais', 'se-presenter'),
      it('articles', 'etiquette', "l'étiquette", 'Nommer les choses', 'nommer les choses avec a, an et the'),
      it('plurals-this', 'chaussettes', 'les chaussettes', 'Ce, cette, ces', 'montrer ce dont tu parles avec this et these'),
      it('present-simple', 'reveil', 'le réveil', 'Mes habitudes', 'parler de tes habitudes', 'a1-journee'),
      it('do-does', 'telephone', 'le téléphone', 'Poser des questions', 'poser des questions et dire non', 'a1-aide'),
      it('pronouns', 'trousse', 'la trousse', "À qui c'est", 'dire à qui sont les choses', 'a1-famille'),
      it('there-is', 'plan', 'le plan', 'Dire « il y a »', "dire ce qu'il y a autour de toi"),
      it('present-continuous', 'photo', "l'appareil photo", 'Dire ce qui se passe', 'décrire ce qui se passe maintenant')
    ]
  },
  {
    id: '2', city: 'Londres', code: 'LON', label: 'A1',
    mission: { text: 'Demande ton chemin dans la rue.', scenario: 'demander-chemin' },
    items: [
      it('can', 'parapluie', 'le parapluie', 'Ce que je sais faire', 'dire ce que tu sais faire', 'a1-aide'),
      it('prepositions-time', 'agenda', "l'agenda", 'Dates et heures', 'donner une date et une heure', 'a1-journee'),
      it('wh-questions', 'loupe', 'la loupe', 'Qui, quoi, où', 'demander qui, quoi, où et quand', 'a1-aide'),
      it('prepositions-place', 'boussole', 'la boussole', 'Dire où c’est', 'dire où se trouvent les choses'),
      it('past-simple', 'carnet', 'le carnet de bord', 'Raconter hier', 'raconter ce que tu as fait', 'experiences'),
      it('past-did', 'lampe', 'la lampe de poche', 'Questions au passé', 'poser des questions sur le passé'),
      it('comparatives', 'baskets', 'les baskets', 'Comparer', 'comparer deux choses'),
      it('future', 'jumelles', 'les jumelles', 'Parler de demain', 'parler de tes projets')
    ]
  },
  {
    id: '3', city: 'Toronto', code: 'TOR', label: 'A2',
    mission: { text: 'Commande au restaurant et demande l’addition.', scenario: 'restaurant' },
    items: [
      it('quantifiers', 'gourde', 'la gourde', 'Dire combien', 'dire combien il y en a'),
      it('frequency', 'brosse', 'la brosse à dents', 'Toujours, jamais', 'dire à quelle fréquence tu fais les choses', 'au-quotidien'),
      it('modals', 'casque', 'le casque', 'Obligations et conseils', 'donner un conseil ou une obligation'),
      it('possessive-s', 'cadenas', 'le cadenas', 'À qui appartient quoi', "dire à qui appartient quelque chose avec 's"),
      it('phrasal-verbs', 'chargeur', 'le chargeur', 'Verbes du bureau', 'utiliser les verbes à particule du bureau', 'au-bureau'),
      it('present-perfect', 'carte', 'la carte postale', 'Ce que j’ai déjà fait', 'parler de tes expériences', 'experiences'),
      it('for-since', 'sablier', 'le sablier', 'Depuis combien de temps', 'dire depuis combien de temps ça dure', 'experiences'),
      it('past-continuous', 'radio', 'la radio', "J'étais en train de", 'dire ce que tu étais en train de faire')
    ]
  },
  {
    id: '4', city: 'New York', code: 'NYC', label: 'B1',
    mission: { text: 'Discute avec un inconnu pendant une soirée.', scenario: 'soiree' },
    items: [
      it('first-conditional', 'bottes', 'les bottes', 'Si ça arrive', 'parler de ce qui se passera si…'),
      it('relatives', 'badge', 'le badge', 'La personne qui', 'préciser de qui et de quoi tu parles'),
      it('passive', 'colis', 'le colis', 'C’est fait, c’est livré', 'parler d’une action sans dire qui la fait'),
      it('gerund-infinitive', 'ballon', 'le ballon', 'Aimer faire, vouloir faire', 'enchaîner deux verbes sans hésiter'),
      it('used-to', 'ourson', "l'ourson", 'Avant, je…', 'raconter tes habitudes d’avant'),
      it('modals-probability', 'de', 'le dé', 'Peut-être, sûrement', 'dire si quelque chose est probable'),
      it('past-perfect', 'montre', 'la montre', 'Avant ce moment-là', 'raconter ce qui s’était passé avant'),
      it('so-such', 'piment', 'le piment', 'Tellement, trop, assez', 'doser : tellement, trop, assez'),
      it('tags-short-answers', 'talkie', 'le talkie-walkie', "N'est-ce pas ?", 'relancer une conversation comme un natif')
    ]
  },
  {
    id: '5', city: 'Sydney', code: 'SYD', label: 'B2',
    mission: { text: 'Passe un entretien de motivation pour ton VIE.', scenario: 'entretien-motivation' },
    items: [
      it('conditionals-2-3', 'baguette', 'la baguette magique', 'Si j’avais su', 'imaginer ce qui aurait pu se passer'),
      it('reported-speech', 'micro', 'le micro', 'Rapporter des paroles', "rapporter ce que quelqu'un a dit"),
      it('linkers', 'corde', 'la corde', 'Relier mes idées', 'relier tes idées entre elles', 'pitch'),
      it('present-perfect-continuous', 'bougie', 'la bougie', 'Ça dure encore', 'parler d’une activité qui dure encore', 'entretien'),
      it('modals-past', 'gomme', 'la gomme', "J'aurais dû", 'exprimer un regret ou une déduction'),
      it('wish', 'trefle', 'le trèfle', 'Si seulement', 'dire ce que tu aimerais changer'),
      it('relatives-2', 'trombone', 'le trombone', 'Ajouter un détail', 'ajouter un détail dans une phrase'),
      it('future-2', 'fusee', 'la fusée', "D'ici l'an prochain", 'te projeter loin dans le futur'),
      it('causatives', 'cle', 'la clé à molette', 'Faire faire', 'dire que tu fais faire quelque chose'),
      it('verb-patterns-2', 'stop', 'le panneau stop', 'Stop to, stop doing', 'choisir entre to et -ing quand le sens change')
    ]
  },
  {
    id: '6', city: 'Singapour', code: 'SIN', label: 'C1',
    mission: { text: 'Présente les résultats d’une campagne à ton équipe.', scenario: 'presentation' },
    items: [
      it('mixed-conditionals', 'palette', 'la palette', 'Mélanger les temps', 'relier un passé imaginaire au présent'),
      it('inversion', 'miroir', 'le miroir', 'Inverser pour insister', 'insister en inversant la phrase'),
      it('cleft-sentences', 'surligneur', 'le surligneur', 'Mettre en relief', 'mettre en relief l’essentiel'),
      it('participle-clauses', 'ciseaux', 'les ciseaux', 'Raccourcir une phrase', 'raccourcir tes phrases avec élégance'),
      it('impersonal-passive', 'journal', 'le journal', 'On dit que', 'rapporter une information sans dire qui la donne'),
      it('subjunctive-rather', 'cravate', 'la cravate', 'Suggérer avec tact', 'suggérer et préférer avec tact'),
      it('hedging', 'eventail', "l'éventail", 'Nuancer', 'nuancer et rester diplomate'),
      it('ellipsis-substitution', 'eponge', "l'éponge", 'Éviter de répéter', 'éviter les répétitions'),
      it('nominalisation', 'dictionnaire', 'le dictionnaire', 'Écrire dense', 'écrire des phrases denses et professionnelles'),
      it('linkers-c1', 'tour', "la pièce d'échecs", 'Argumenter', 'construire un argument comme un pro')
    ]
  }
];

export const SUITCASE_BY_ID: Record<string, Suitcase> = Object.fromEntries(SUITCASES.map((s) => [s.id, s]));
/** L'objet et la valise d'une unité. */
export const ITEM_BY_UNIT: Record<string, { suitcase: Suitcase; item: SuitcaseItem }> = Object.fromEntries(
  SUITCASES.flatMap((suitcase) => suitcase.items.map((item) => [item.unit, { suitcase, item }]))
);

export const CONTROL_PASS = 80;
/** Questions du contrôle par objet. */
export const CONTROL_PER_ITEM = 2;
/** Clé du meilleur score dans `state.games`, et de l'activité du jour. */
export const controlKey = (id: string) => `valise:${id}`;
