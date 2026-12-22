import { fill, mcq, ord, tr, type Draft } from './build.js';
import { LEVELS, type Exercise, type Level, type Unit } from './types.js';

/**
 * Bilans de fin de niveau : des questions inédites qui mélangent les règles du niveau,
 * complétées par des exercices tirés des unités (d'autres à chaque essai).
 * Chaque question inédite cite l'unité à revoir en cas d'erreur.
 * L'identifiant dépend de la position : ajoute en FIN de liste.
 */
type Item = [unitId: string, draft: Draft];

const ITEMS: Record<Level, Item[]> = {
  A1: [
    ['to-be', mcq('Tom and I ___ in the same class.', ['am', 'is', 'are'], 2, "Tom and I = we → **are**.")],
    ['articles', mcq('My sister is ___ engineer.', ['a', 'an', '(rien)'], 1, "Métier → article obligatoire, et son voyelle → **an** engineer.")],
    ['plurals-this', fill('How many ___ (child) do they have?', 'children', "Pluriel irrégulier : child → **children**.")],
    ['present-simple', fill('He ___ (watch) the news every evening.', 'watches', "he + verbe en -ch → **-es** : watches.")],
    ['do-does', mcq('___ your brother work on Saturdays?', ['Do', 'Does', 'Is'], 1, "your brother = he → **Does** + verbe de base.")],
    ['pronouns', mcq('I love my new bike. ___ is blue.', ['He', 'It', 'Her'], 1, "Un objet → **It**, jamais he ou she.")],
    ['there-is', tr("Il y a deux chaises dans la cuisine.", ['there are two chairs in the kitchen', 'there are 2 chairs in the kitchen'], "Pluriel → There **are**.")],
    ['present-continuous', mcq('Look! It ___ .', ['snows', 'is snowing', 'snow'], 1, "Look! → ça se passe maintenant → **is snowing**.")],
    ['can', ord('Est-ce que tu peux ouvrir la fenêtre ?', 'Can you open the window?', "**Can** + sujet + verbe de base.")],
    ['prepositions-time', mcq('We have a meeting ___ Tuesday ___ 3 pm.', ['on / at', 'in / at', 'at / on'], 0, "Jour → **on**, heure → **at**.")],
    ['wh-questions', tr('Où est-ce que tu travailles ?', ['where do you work'], "**Where** + do + sujet + verbe.")],
    ['prepositions-place', fill('My keys are ___ my bag. (dans)', 'in', "À l'intérieur → **in**.")]
  ],
  A2: [
    ['past-simple', fill('We ___ (eat) in a small restaurant last night.', 'ate', "eat → **ate** (irrégulier). last night → prétérit.")],
    ['past-did', mcq('Where ___ you stay in London?', ['did', 'were', 'do'], 0, "Question au passé → **did** + sujet + verbe de base.")],
    ['comparatives', tr('Le train est plus rapide que le bus.', ['the train is faster than the bus', 'the train is quicker than the bus'], "Adjectif court → **-er than**.")],
    ['future', mcq('« We have no milk. » — « OK, I ___ some. »', ["'m going to buy", "'ll buy", 'buy'], 1, "Décision prise à l'instant → **will**.")],
    ['quantifiers', mcq('There isn’t ___ furniture in my room.', ['many', 'much', 'a few'], 1, "furniture est **indénombrable** → much.")],
    ['frequency', ord('Elle est toujours de bonne humeur.', 'She is always in a good mood.', "Avec be, l'adverbe se place **après**.")],
    ['modals', mcq('The museum is free. You ___ buy a ticket.', ["mustn't", "don't have to", "shouldn't to"], 1, "Pas obligé → **don't have to**.")],
    ['possessive-s', tr("L'ordinateur de ma sœur est cassé.", ["my sister's computer is broken", "my sister's laptop is broken"], "Possesseur + **'s** + objet.")],
    ['phrasal-verbs', mcq('I need to ___ this form. (remplir)', ['fill in', 'look for', 'set up'], 0, "remplir un formulaire → **fill in** (ou fill out).")],
    ['past-simple', fill('She ___ (not / be) at work on Monday.', ["wasn't", 'was not'], "be au passé, she → **wasn't**, sans did.")],
    ['comparatives', mcq('It’s the ___ hotel in the city.', ['worse', 'baddest', 'worst'], 2, "bad → worse → **the worst**.")],
    ['future', ord('Qu’est-ce que tu vas faire ce soir ?', 'What are you going to do tonight?', "Projet → **be going to** + verbe.")]
  ],
  B1: [
    ['present-perfect', mcq('I ___ my passport. Can you help me look for it?', ['lost', 'have lost', 'lose'], 1, "Résultat visible maintenant → **present perfect**.")],
    ['for-since', tr("Je travaille ici depuis janvier.", ['i have worked here since january', "i've worked here since january", 'i have been working here since january', "i've been working here since january"], "depuis + point de départ → present perfect + **since**.")],
    ['past-continuous', fill('They ___ (have) dinner when the lights went out.', 'were having', "Action en cours interrompue → **were having**.")],
    ['first-conditional', mcq('If you ___ early, you will get a better seat.', ['arrive', 'will arrive', 'arrived'], 0, "if + **présent**, jamais will.")],
    ['relatives', mcq('The person ___ interviewed me was very kind.', ['which', 'who', 'whose'], 1, "Une personne, sujet → **who**.")],
    ['passive', ord('Le rapport doit être envoyé demain.', 'The report must be sent tomorrow.', "Modal + **be** + participe passé.")],
    ['gerund-infinitive', fill('I’m thinking about ___ (move) to Canada.', 'moving', "Après une préposition → **-ing**.")],
    ['used-to', mcq('He ___ smoke, but he stopped last year.', ['used to', 'is used to', 'uses to'], 0, "Habitude passée terminée → **used to** + verbe.")],
    ['modals-probability', mcq('That ___ be Paul. He’s in Rome this week!', ["mustn't", "can't", 'may'], 1, "Impossible → **can't be**.")],
    ['past-perfect', fill('I was hungry because I had not ___ (eat).', 'eaten', "had + participe : eat, ate, **eaten**.")],
    ['so-such', mcq('We had ___ good time in Cork!', ['so', 'such a', 'such'], 1, "a + adjectif + nom → **such a**.")],
    ['tags-short-answers', mcq('« I can’t swim. » — « ___ »', ['So can I.', 'Neither can I.', 'Neither do I.'], 1, "Négatif avec can → **Neither can I**.")]
  ],
  B2: [
    ['conditionals-2-3', fill('If they had called us, we ___ have helped them.', ['would', 'could', "'d"], "3e conditionnel → **would** have + participe.")],
    ['reported-speech', ord("Elle voulait savoir où j'habitais.", 'She wanted to know where I lived.', "Question indirecte → sujet + verbe, sans did.")],
    ['linkers', mcq('___ being late, she stayed calm.', ['Although', 'Despite', 'However'], 1, "Suivi de **-ing** → Despite.")],
    ['present-perfect-continuous', mcq('He’s tired: he ___ all night.', ['has been driving', 'drives', 'has drive'], 0, "Activité récente qui explique le présent → **has been driving**.")],
    ['modals-past', tr('Tu aurais dû me le dire.', ['you should have told me', "you should've told me"], "Reproche → **should have** + participe.")],
    ['wish', mcq('I wish I ___ closer to the sea.', ['live', 'lived', 'will live'], 1, "Regret sur le présent → wish + **prétérit**.")],
    ['relatives-2', mcq('They cancelled the show, ___ disappointed everyone.', ['what', 'that', 'which'], 2, "« ce qui » → **, which**.")],
    ['future-2', fill('By next summer, I will ___ graduated.', 'have', "By + futur antérieur → will **have** + participe.")],
    ['causatives', ord('Je dois faire réparer mon téléphone.', 'I need to have my phone repaired.', "**have** + objet + participe passé.")],
    ['verb-patterns-2', mcq('Do you want ___ you a coffee?', ['that I get', 'me to get', 'I to get'], 1, "want + personne + **to** + verbe : want **me to** get.")],
    ['passive', mcq('The office ___ at the moment, so we work from home.', ['is being painted', 'is painting', 'has painted'], 0, "Passif en cours → **is being** + participe.")],
    ['wish', tr("Si seulement j'avais plus de temps !", ['if only i had more time', 'if only i had got more time'], "Regret sur le présent → **If only** + prétérit.")]
  ],
  C1: [
    ['mixed-conditionals', mcq('If I had learned English earlier, I ___ more confident today.', ['would have been', 'would be', 'had been'], 1, "Effet **aujourd'hui** → would + verbe.")],
    ['inversion', fill('Seldom ___ we receive such positive feedback.', 'do', "Seldom en tête → auxiliaire **do** + sujet.")],
    ['cleft-sentences', ord("Ce dont nous avons besoin, c'est d'un plan clair.", 'What we need is a clear plan.', "**What** we need **is**…")],
    ['participle-clauses', mcq('___ by the results, the team celebrated.', ['Encouraging', 'Encouraged', 'Having encouraged'], 1, "L'équipe **est encouragée** (passif) → participe passé.")],
    ['impersonal-passive', mcq('The new law is expected ___ next month.', ['to be passed', 'being passed', 'that it passes'], 0, "is expected **to** + passif (**be passed**).")],
    ['subjunctive-rather', mcq('They demanded that he ___ immediately.', ['resigns', 'resign', 'to resign'], 1, "demand that + **base verbale**, sans -s.")],
    ['hedging', fill('Prices are ___ to fall in the spring. (il est probable)', 'likely', "**be likely to** + verbe.")],
    ['ellipsis-substitution', mcq('« Did they like it? » — « It seems ___ . »', ['yes', 'so', 'it'], 1, "Il semble que oui → It seems **so**.")],
    ['nominalisation', tr('une réunion de deux heures', ['a two-hour meeting', 'a 2-hour meeting', 'a two hour meeting', 'a 2 hour meeting'], "Devant un nom → singulier : two-**hour**.")],
    ['linkers-c1', mcq('The plan is ambitious. ___, it is realistic.', ['Whereas', 'Nonetheless', 'Hence'], 1, "néanmoins, en tête de phrase → **Nonetheless,**.")],
    ['inversion', mcq('No sooner ___ the email than I saw the typo.', ['I had sent', 'had I sent', 'I sent'], 1, "No sooner → **had I** + participe… than.")],
    ['subjunctive-rather', fill("I'd rather you ___ (not / share) this yet.", ["didn't share", 'did not share'], "I'd rather + autre personne → **prétérit** négatif.")]
  ]
};

export interface CheckpointQuestion {
  exercise: Exercise;
  /** Unité à revoir si la réponse est fausse. */
  unitId: string;
}

export const CHECKPOINTS: Record<Level, CheckpointQuestion[]> = Object.fromEntries(
  LEVELS.map((l) => [l, ITEMS[l].map(([unitId, d], i) => ({ unitId, exercise: { ...d, id: `bilan-${l}#${i + 1}` } as Exercise }))])
) as Record<Level, CheckpointQuestion[]>;

export const CHECKPOINT_SIZE = 24;
export const CHECKPOINT_PASS = 80;

/** Clé du meilleur score dans `state.games`. */
export const checkpointKey = (l: Level) => `bilan:${l}`;

function shuffled<T>(xs: T[], rnd: () => number): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Les questions d'un bilan : les inédites, puis des exercices tirés à tour de rôle dans chaque unité du niveau. */
export function buildCheckpoint(level: Level, units: Unit[], rnd: () => number = Math.random): CheckpointQuestion[] {
  const own = CHECKPOINTS[level];
  const piles = shuffled(units, rnd).map((u) => ({ id: u.id, pile: shuffled([...u.exercises, ...(u.more ?? [])], rnd) }));
  const drawn: CheckpointQuestion[] = [];
  while (drawn.length < CHECKPOINT_SIZE - own.length && piles.some((p) => p.pile.length)) {
    for (const p of piles) {
      const exercise = p.pile.pop();
      if (exercise && drawn.length < CHECKPOINT_SIZE - own.length) drawn.push({ exercise, unitId: p.id });
    }
  }
  return shuffled([...own, ...drawn], rnd);
}
