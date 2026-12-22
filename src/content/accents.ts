import type { Accent } from '../engine/accents';
import type { Example, Level } from './types';
import type { Dialogue } from './listening';

/** Les quatre accents à reconnaître : ce qui change à l'oreille, les mots typiques, une écoute. */
export interface AccentGuide {
  id: Accent;
  level: Level;
  title: string;
  subtitle: string;
  intro: string;
  /** Ce qui change dans les sons, avec une phrase à écouter. */
  sounds: { title: string; explain: string; example: Example }[];
  words: { en: string; fr: string; note?: string }[];
  /** Mini-dialogue avec questions (module Écoute). */
  dialogue: string;
}

export const ACCENT_GUIDES: AccentGuide[] = [
  {
    id: 'gb',
    level: 'A2',
    title: 'Accent britannique',
    subtitle: "Celui des écoles françaises : r discret, a long, t bien net",
    intro: "Il y a des dizaines d'accents au Royaume-Uni. On écoute ici l'accent « standard », celui des médias et des bureaux de Londres.",
    sounds: [
      { title: 'Le r final disparaît', explain: "À la fin d'un mot ou avant une consonne, le **r** ne s'entend pas : **car** sonne « kaa », **work** sonne « weuk ».", example: { en: 'My car is parked near work.', fr: 'Ma voiture est garée près du travail.' } },
      { title: 'Le a long', explain: 'Dans **bath**, **class**, **ask**, le a est long et grave, comme dans « pâte ».', example: { en: 'I had a bath after class.', fr: "J'ai pris un bain après le cours." } },
      { title: 'Le o fermé', explain: 'Dans **hot**, **job**, **stop**, le o est court et arrondi, comme dans « botte ».', example: { en: "It's a hot topic at my job.", fr: "C'est un sujet brûlant à mon travail." } }
    ],
    words: [
      { en: 'flat', fr: 'appartement', note: 'Aux États-Unis : apartment' },
      { en: 'holiday', fr: 'vacances', note: 'Aux États-Unis : vacation' },
      { en: 'queue', fr: "file d'attente", note: 'Se prononce comme la lettre Q. Aux États-Unis : line' },
      { en: 'Cheers!', fr: 'Merci ! / Santé !' },
      { en: "I'm knackered.", fr: 'Je suis crevé.', note: 'Familier' }
    ],
    dialogue: 'accent-gb'
  },
  {
    id: 'us',
    level: 'A2',
    title: 'Accent américain',
    subtitle: 'Celui des films et des séries : r très présent, t adouci',
    intro: "C'est l'accent que tu entends le plus : séries, YouTube, entreprises tech. On écoute l'américain « général ».",
    sounds: [
      { title: 'Le r se prononce partout', explain: "Le **r** s'entend toujours, langue repliée vers l'arrière : **car**, **work**, **summer**.", example: { en: 'We worked hard all summer.', fr: "On a travaillé dur tout l'été." } },
      { title: 'Le t devient presque un d', explain: 'Entre deux voyelles, le **t** se transforme en petit d rapide : **better** sonne « bèdeur », **water** sonne « ouadeur ».', example: { en: 'I need a better water bottle.', fr: "J'ai besoin d'une meilleure bouteille d'eau." } },
      { title: 'Le o ouvert', explain: 'Dans **hot**, **job**, **stop**, le o ressemble à un a : **job** sonne « djab ».', example: { en: 'I got a new job at a coffee shop.', fr: "J'ai trouvé un nouveau travail dans un café." } }
    ],
    words: [
      { en: 'apartment', fr: 'appartement', note: 'Au Royaume-Uni : flat' },
      { en: 'vacation', fr: 'vacances', note: 'Au Royaume-Uni : holiday' },
      { en: 'elevator', fr: 'ascenseur', note: 'Au Royaume-Uni : lift' },
      { en: 'to reach out', fr: 'contacter quelqu’un', note: 'Très fréquent au bureau' },
      { en: 'Sounds good!', fr: 'Ça marche !' }
    ],
    dialogue: 'accent-us'
  },
  {
    id: 'ie',
    level: 'B1',
    title: 'Accent irlandais',
    subtitle: 'Chantant, avec un th qui ressemble souvent à un t',
    intro: "Beaucoup de VIE marketing partent à Dublin, où se trouvent les sièges européens de grandes entreprises du web. Voici de quoi ne pas être surpris.",
    sounds: [
      { title: 'Le th devient souvent t ou d', explain: '**Three** peut sonner comme « tree » et **that** comme « dat ». C’est le contexte qui aide.', example: { en: 'I think there are thirty-three of them.', fr: "Je crois qu'il y en a trente-trois." } },
      { title: 'Le r se prononce', explain: "Comme aux États-Unis, on entend bien le **r** à la fin des mots : **car**, **never**, **year**.", example: { en: "I've never been here before.", fr: 'Je ne suis jamais venu ici avant.' } },
      { title: 'La mélodie monte et descend', explain: 'Les phrases sont plus chantantes et souvent rapides. Accroche-toi aux mots importants, pas à chaque syllabe.', example: { en: 'Will you come out with us after work?', fr: 'Tu viendras avec nous après le travail ?' } }
    ],
    words: [
      { en: "What's the craic?", fr: 'Quoi de neuf ?', note: 'craic (se dit « crack ») = ambiance, bon moment' },
      { en: "It's grand.", fr: "C'est bon, pas de souci.", note: "grand veut dire « bien », pas « immense »" },
      { en: 'Thanks a million.', fr: 'Merci mille fois.' },
      { en: "I'm after sending it.", fr: "Je viens de l'envoyer.", note: 'Tournure irlandaise. Ailleurs : I have just sent it.' },
      { en: 'your man / your woman', fr: 'ce type / cette femme', note: "Quelqu'un dont on parle, pas un proche" }
    ],
    dialogue: 'accent-ie'
  },
  {
    id: 'au',
    level: 'B1',
    title: 'Accent australien',
    subtitle: 'Le « ei » qui tire vers « aï », et plein de mots raccourcis',
    intro: "L'accent australien part du britannique, mais les voyelles bougent et on raccourcit tout. L'ambiance au travail est directe et détendue.",
    sounds: [
      { title: 'Le « ei » glisse vers « aï »', explain: '**Day** peut sonner comme « daï » et **mate** comme « maït ».', example: { en: 'Have a great day, mate.', fr: "Passe une super journée, l'ami." } },
      { title: 'Le r final disparaît', explain: 'Comme à Londres : **car**, **water**, **beer** sans r à la fin.', example: { en: 'Grab a beer and sit over there.', fr: 'Prends une bière et assieds-toi là-bas.' } },
      { title: 'La voix monte en fin de phrase', explain: "Une affirmation peut sonner comme une question. Regarde l'ordre des mots : sujet puis verbe, c'est une affirmation.", example: { en: 'We usually finish early on Fridays.', fr: 'On finit en général tôt le vendredi.' } }
    ],
    words: [
      { en: 'arvo', fr: 'après-midi', note: 'De afternoon' },
      { en: 'No worries!', fr: 'Pas de souci ! / De rien !' },
      { en: 'brekkie', fr: 'petit déjeuner', note: 'De breakfast' },
      { en: 'heaps of', fr: 'plein de', note: 'heaps of work = plein de travail' },
      { en: "How ya going?", fr: 'Comment ça va ?', note: 'Réponse simple : Good, thanks!' }
    ],
    dialogue: 'accent-au'
  }
];

export const ACCENT_GUIDE_BY_ID: Record<string, AccentGuide> = Object.fromEntries(ACCENT_GUIDES.map((g) => [g.id, g]));

/** La même phrase dans les quatre accents, pour comparer. */
export const COMPARE: Example[] = [
  { en: "I can't start before Thursday afternoon.", fr: 'Je ne peux pas commencer avant jeudi après-midi.' },
  { en: 'Would you like some water or a hot coffee?', fr: "Tu veux de l'eau ou un café chaud ?" },
  { en: 'My brother works three days a week.', fr: 'Mon frère travaille trois jours par semaine.' }
];

/** Phrases du jeu « Quel accent ? ». */
export const GUESS_LINES: Example[] = [
  { en: 'Can you bring me a glass of water, please?', fr: "Tu peux m'apporter un verre d'eau, s'il te plaît ?" },
  { en: 'The first meeting starts at half past three.', fr: 'La première réunion commence à trois heures et demie.' },
  { en: "I've been working here for four years.", fr: 'Je travaille ici depuis quatre ans.' },
  { en: "It's a great day for a party on the beach.", fr: 'C’est une super journée pour une fête à la plage.' },
  { en: "I'd rather take the car than wait for the bus.", fr: "Je préfère prendre la voiture plutôt qu'attendre le bus." },
  { en: 'She got a better job in another city.', fr: 'Elle a trouvé un meilleur travail dans une autre ville.' },
  { en: 'Think about it and call me later.', fr: 'Réfléchis-y et appelle-moi plus tard.' },
  { en: 'We need to talk about the budget for next year.', fr: "Il faut qu'on parle du budget de l'an prochain." }
];

export const ACCENT_DIALOGUES: Dialogue[] = [
  {
    id: 'accent-gb',
    level: 'A2',
    title: 'Au bureau, à Londres',
    subtitle: 'Un collègue explique comment prendre ses congés',
    accents: { A: 'gb', B: 'gb' },
    lines: [
      { who: 'A', name: 'George', en: 'Have you booked your summer holiday yet?', fr: "Tu as déjà réservé tes vacances d'été ?" },
      { who: 'B', name: 'Luc', en: "Not yet. I'm not sure how it works here.", fr: 'Pas encore. Je ne sais pas trop comment ça marche ici.' },
      { who: 'A', name: 'George', en: "It's easy. Fill in the form online, then ask Kate to approve it.", fr: "C'est facile. Remplis le formulaire en ligne, puis demande à Kate de le valider." },
      { who: 'B', name: 'Luc', en: 'Brilliant. How early should I ask?', fr: 'Super. Combien de temps à l’avance je dois demander ?' },
      { who: 'A', name: 'George', en: "At least a fortnight before. August fills up fast.", fr: 'Au moins quinze jours avant. Août se remplit vite.' }
    ],
    questions: [
      { prompt: 'Qui valide les congés ?', options: ['George', 'Kate', 'Personne'], answer: 1, explain: '« ask **Kate** to approve it » : approve = valider.' },
      { prompt: 'Combien de temps à l’avance faut-il demander ?', options: ['Deux semaines', 'Quatre jours', 'Un mois'], answer: 0, explain: '**a fortnight** = quinze jours. Mot très britannique, presque inconnu aux États-Unis.' },
      { prompt: 'Que dit George du mois d’août ?', options: ['Il est interdit', 'Il est calme', 'Il se remplit vite'], answer: 2, explain: '« August **fills up** fast » : fill up = se remplir.' }
    ]
  },
  {
    id: 'accent-us',
    level: 'A2',
    title: 'Un appel de New York',
    subtitle: 'Une cliente américaine change le planning',
    accents: { A: 'us', B: 'gb' },
    lines: [
      { who: 'A', name: 'Ashley', en: "Hey Luc, I just wanted to touch base about the launch.", fr: 'Salut Luc, je voulais juste faire un point sur le lancement.' },
      { who: 'B', name: 'Luc', en: 'Sure. Is everything okay with the videos?', fr: 'Bien sûr. Tout va bien avec les vidéos ?' },
      { who: 'A', name: 'Ashley', en: "They're awesome. But we have to push the launch back a week.", fr: 'Elles sont géniales. Mais on doit repousser le lancement d’une semaine.' },
      { who: 'B', name: 'Luc', en: "No problem. I'll update the schedule tonight.", fr: 'Pas de problème. Je mets le planning à jour ce soir.' },
      { who: 'A', name: 'Ashley', en: 'Sounds good. Shoot me an email when it’s done!', fr: "Ça marche. Envoie-moi un e-mail quand c'est fait !" }
    ],
    questions: [
      { prompt: 'Que pense Ashley des vidéos ?', options: ['Elles sont trop longues', 'Elles sont géniales', 'Elle ne les a pas vues'], answer: 1, explain: "« They're **awesome** » : génial, très américain." },
      { prompt: 'Qu’arrive-t-il au lancement ?', options: ['Il est avancé', 'Il est annulé', 'Il est repoussé d’une semaine'], answer: 2, explain: '**push back** = repousser à plus tard.' },
      { prompt: 'Que doit faire Luc ensuite ?', options: ['Envoyer un e-mail', 'Rappeler demain', 'Refaire une vidéo'], answer: 0, explain: '« **Shoot me an email** » : envoie-moi un e-mail (familier).' }
    ]
  },
  {
    id: 'accent-ie',
    level: 'B1',
    title: 'Premier vendredi à Dublin',
    subtitle: "Une collègue t'invite après le travail",
    accents: { A: 'ie', B: 'gb' },
    lines: [
      { who: 'A', name: 'Niamh', en: "Well Luc, how are you getting on? Settling in all right?", fr: "Alors Luc, comment ça se passe ? Tu t'installes bien ?" },
      { who: 'B', name: 'Luc', en: "I am, thanks. Everyone's been really kind.", fr: 'Oui, merci. Tout le monde a été très gentil.' },
      { who: 'A', name: 'Niamh', en: "Ah, that's grand. A few of us are going for a pint later, if you fancy it.", fr: "Ah, c'est super. On est quelques-uns à aller boire une bière tout à l'heure, si ça te dit." },
      { who: 'B', name: 'Luc', en: "I'd love to. Where is it?", fr: "Avec plaisir. C'est où ?" },
      { who: 'A', name: 'Niamh', en: "Around the corner. There's live music from half seven, it'll be great craic.", fr: "Au coin de la rue. Il y a un concert à partir de sept heures et demie, on va bien s'amuser." }
    ],
    questions: [
      { prompt: 'Que veut dire « that’s grand » ici ?', options: ["C'est immense", "C'est très bien", "C'est cher"], answer: 1, explain: 'En Irlande, **grand** = bien, parfait.' },
      { prompt: 'Que propose Niamh ?', options: ['De boire un verre', 'De faire une réunion', 'De déjeuner ensemble'], answer: 0, explain: '**go for a pint** = aller boire une bière. **if you fancy it** = si ça te dit.' },
      { prompt: 'À quelle heure commence la musique ?', options: ['18 h 30', '19 h 00', '19 h 30'], answer: 2, explain: '**half seven** = half past seven = 7 h 30, donc 19 h 30. Attention, ce n’est pas 6 h 30.' }
    ]
  },
  {
    id: 'accent-au',
    level: 'B1',
    title: 'Le planning à Sydney',
    subtitle: 'Une manager répartit le travail avant le week-end',
    accents: { A: 'au', B: 'gb' },
    lines: [
      { who: 'A', name: 'Matilda', en: "How ya going, Luc? Got heaps on today?", fr: "Ça va, Luc ? Tu as plein de choses à faire aujourd'hui ?" },
      { who: 'B', name: 'Luc', en: "A little, but I can help if you need me.", fr: "Un peu, mais je peux aider si tu as besoin de moi." },
      { who: 'A', name: 'Matilda', en: "Legend. Could you finish the captions this arvo, before four?", fr: 'Tu es génial. Tu pourrais finir les légendes cet après-midi, avant quatre heures ?' },
      { who: 'B', name: 'Luc', en: "Yes, no problem. Shall I post them too?", fr: 'Oui, pas de problème. Je les publie aussi ?' },
      { who: 'A', name: 'Matilda', en: "Nah, no worries, I'll sort that out on Monday.", fr: "Non, pas de souci, je m'en occuperai lundi." }
    ],
    questions: [
      { prompt: 'Que demande Matilda à Luc ?', options: ['Publier les posts', 'Finir les légendes', 'Appeler le client'], answer: 1, explain: '« finish the **captions** » : caption = la légende sous une photo ou une vidéo.' },
      { prompt: 'Pour quand ?', options: ['Ce soir', 'Lundi', 'Cet après-midi avant 16 h'], answer: 2, explain: '**this arvo** = this afternoon.' },
      { prompt: 'Qui va publier ?', options: ['Matilda, lundi', 'Luc, tout de suite', 'Personne'], answer: 0, explain: "« **I'll sort that out** on Monday » : je m'en occupe. **Nah** = no." }
    ]
  }
];
