import type { Accent } from '../engine/accents';
import { ACCENT_DIALOGUES } from './accents.js';
import type { Example, Level } from './types';

/**
 * Module Écoute : la voix est celle du téléphone ou de l'ordinateur (synthèse vocale,
 * gratuite et hors ligne). Les identifiants dépendent de la position : ajoute en FIN de liste.
 */

export interface DictationSet {
  id: string;
  level: Level;
  title: string;
  subtitle: string;
  /** Phrase anglaise à écrire + traduction. `accept` : autres écritures correctes. */
  items: (Example & { accept?: string[]; tip?: string })[];
}

export interface DialogueLine {
  /** A ou B : deux voix différentes quand l'appareil en a deux. */
  who: 'A' | 'B';
  name: string;
  en: string;
  fr: string;
}

export interface DialogueQuestion {
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Dialogue {
  id: string;
  level: Level;
  title: string;
  subtitle: string;
  /** Accent de chaque personnage (sinon, les voix du profil). */
  accents?: { A: Accent; B: Accent };
  lines: DialogueLine[];
  questions: DialogueQuestion[];
}

export const DICTATIONS: DictationSet[] = [
  {
    id: 'dictee-a1',
    level: 'A1',
    title: 'Les bases',
    subtitle: 'Phrases courtes du quotidien',
    items: [
      { en: 'My name is Luc.', fr: "Je m'appelle Luc." },
      { en: 'I live in Strasbourg.', fr: "J'habite à Strasbourg." },
      { en: 'She works in a big company.', fr: 'Elle travaille dans une grande entreprise.', tip: 'Écoute bien le « s » de works.' },
      { en: 'Where are you from?', fr: "D'où viens-tu ?" },
      { en: "I don't like coffee.", fr: "Je n'aime pas le café.", accept: ['I do not like coffee.'] },
      { en: 'The meeting is at ten.', fr: 'La réunion est à dix heures.', accept: ['The meeting is at 10.'] }
    ]
  },
  {
    id: 'dictee-a1-heure',
    level: 'A1',
    title: "Les chiffres et l'heure",
    subtitle: 'Nombres, prix, horaires',
    items: [
      { en: 'I have two brothers.', fr: "J'ai deux frères.", accept: ['I have 2 brothers.'], tip: 'Pluriel : écoute le « s » à la fin.' },
      { en: 'It costs fifteen pounds.', fr: 'Ça coûte quinze livres.', accept: ['It costs 15 pounds.', 'It costs £15.'] },
      { en: 'The train is at half past six.', fr: 'Le train est à six heures et demie.', accept: ['The train is at half past 6.'] },
      { en: 'My birthday is in June.', fr: 'Mon anniversaire est en juin.' },
      { en: 'See you on Thursday!', fr: 'À jeudi !', tip: 'Thursday = jeudi, Tuesday = mardi.' },
      { en: 'I am thirty years old.', fr: "J'ai trente ans.", accept: ["I'm thirty years old.", 'I am 30 years old.', "I'm 30 years old."] }
    ]
  },
  {
    id: 'dictee-a1-maison',
    level: 'A1',
    title: 'La famille et la maison',
    subtitle: 'Parler de ses proches et de chez soi',
    items: [
      { en: 'This is my sister.', fr: 'Voici ma sœur.' },
      { en: 'Her husband is a doctor.', fr: 'Son mari est médecin.', tip: 'Devant un métier, il y a toujours « a » ou « an ».' },
      { en: 'My flat is very small.', fr: 'Mon appartement est très petit.' },
      { en: 'There are two bedrooms.', fr: 'Il y a deux chambres.', accept: ['There are 2 bedrooms.'], tip: '« There are » : deux mots, au pluriel.' },
      { en: 'Where are my keys?', fr: 'Où sont mes clés ?' },
      { en: 'I live with a friend.', fr: "J'habite avec un ami." }
    ]
  },
  {
    id: 'dictee-a1-repas',
    level: 'A1',
    title: 'Manger et boire',
    subtitle: 'Au café, à la maison',
    items: [
      { en: 'Can I have a coffee, please?', fr: "Je peux avoir un café, s'il vous plaît ?", accept: ['Can I have a coffee please?'] },
      { en: "I'm hungry.", fr: "J'ai faim.", accept: ['I am hungry.'] },
      { en: "She doesn't eat meat.", fr: 'Elle ne mange pas de viande.', accept: ['She does not eat meat.'] },
      { en: 'We have lunch at one.', fr: 'On déjeune à une heure.', accept: ['We have lunch at 1.'] },
      { en: 'Do you like tea?', fr: 'Tu aimes le thé ?' },
      { en: 'I would like some water, please.', fr: "Je voudrais de l'eau, s'il vous plaît.", accept: ["I'd like some water, please."] }
    ]
  },
  {
    id: 'dictee-a1-journee',
    level: 'A1',
    title: 'Ma journée',
    subtitle: 'Les verbes de tous les jours',
    items: [
      { en: 'I get up at seven.', fr: 'Je me lève à sept heures.', accept: ['I get up at 7.'] },
      { en: 'He goes to work by bus.', fr: 'Il va au travail en bus.', tip: 'Avec « he », go devient « goes ».' },
      { en: 'I listen to music in the evening.', fr: "J'écoute de la musique le soir." },
      { en: "It's raining today.", fr: "Il pleut aujourd'hui.", accept: ['It is raining today.'] },
      { en: 'Are you tired?', fr: 'Tu es fatigué ?' },
      { en: "I don't understand.", fr: 'Je ne comprends pas.', accept: ['I do not understand.'] }
    ]
  },
  {
    id: 'dictee-a2',
    level: 'A2',
    title: 'Au travail',
    subtitle: 'Le passé, le futur, le bureau',
    items: [
      { en: 'I sent the email yesterday.', fr: "J'ai envoyé l'e-mail hier.", tip: '« sent » est le prétérit de send.' },
      { en: 'We are going to launch a new campaign.', fr: 'Nous allons lancer une nouvelle campagne.', accept: ["We're going to launch a new campaign."] },
      { en: 'Could you call me back, please?', fr: 'Pourrais-tu me rappeler, s’il te plaît ?', accept: ['Could you call me back please?'] },
      { en: 'Our clients are very happy with the results.', fr: 'Nos clients sont très contents des résultats.' },
      { en: 'I usually start work at nine.', fr: 'Je commence le travail à neuf heures d’habitude.', accept: ['I usually start work at 9.'] },
      { en: "She didn't come to the meeting.", fr: "Elle n'est pas venue à la réunion.", accept: ['She did not come to the meeting.'] }
    ]
  },
  {
    id: 'dictee-b1',
    level: 'B1',
    title: 'Marketing et entretien',
    subtitle: 'Des phrases plus longues, à vitesse normale',
    items: [
      { en: 'I have been working in a digital agency for two years.', fr: "Je travaille dans une agence digitale depuis deux ans.", accept: ["I've been working in a digital agency for two years.", 'I have been working in a digital agency for 2 years.'] },
      { en: 'Our target audience is young professionals.', fr: 'Notre cible, ce sont les jeunes actifs.' },
      { en: 'If we have more budget, we will test TikTok.', fr: "Si on a plus de budget, on testera TikTok.", accept: ["If we have more budget, we'll test TikTok."] },
      { en: 'The campaign was more successful than expected.', fr: 'La campagne a eu plus de succès que prévu.' },
      { en: "I'm looking for a marketing position abroad.", fr: 'Je cherche un poste en marketing à l’étranger.', accept: ['I am looking for a marketing position abroad.'] },
      { en: 'Engagement increased by twenty percent.', fr: "L'engagement a augmenté de vingt pour cent.", accept: ['Engagement increased by 20%.', 'Engagement increased by 20 percent.'] }
    ]
  },
  {
    id: 'dictee-b2',
    level: 'B2',
    title: 'Niveau pro',
    subtitle: 'Nuances, conditions, phrases complexes',
    items: [
      { en: 'Although the budget was limited, the results were impressive.', fr: 'Même si le budget était limité, les résultats ont été impressionnants.' },
      { en: 'If I had known, I would have called you.', fr: "Si j'avais su, je t'aurais appelé.", accept: ["If I'd known, I would have called you.", "If I had known, I'd have called you."] },
      { en: 'We should have tested the ad before launching it.', fr: "On aurait dû tester la pub avant de la lancer." },
      { en: 'The client asked whether we could deliver by Friday.', fr: 'Le client a demandé si nous pouvions livrer pour vendredi.' },
      { en: "I wish I had more time to work on this project.", fr: "J'aimerais avoir plus de temps pour travailler sur ce projet." }
    ]
  }
];

export const DIALOGUES: Dialogue[] = [
  {
    id: 'dial-cafe',
    level: 'A1',
    title: 'Le premier jour',
    subtitle: 'Deux collègues font connaissance',
    lines: [
      { who: 'A', name: 'Emma', en: "Hi! You must be the new intern. I'm Emma.", fr: 'Salut ! Tu dois être le nouveau stagiaire. Moi, c’est Emma.' },
      { who: 'B', name: 'Luc', en: "Hi Emma, nice to meet you. I'm Luc, I'm from France.", fr: 'Salut Emma, enchanté. Je suis Luc, je viens de France.' },
      { who: 'A', name: 'Emma', en: 'Welcome! Which team are you in?', fr: 'Bienvenue ! Tu es dans quelle équipe ?' },
      { who: 'B', name: 'Luc', en: "The social media team. I start at nine every day.", fr: "L'équipe réseaux sociaux. Je commence à neuf heures tous les jours." },
      { who: 'A', name: 'Emma', en: "Great. We have lunch at one, you can come with us.", fr: 'Super. On déjeune à une heure, tu peux venir avec nous.' }
    ],
    questions: [
      { prompt: 'Qui est Luc pour Emma ?', options: ['Son manager', 'Le nouveau stagiaire', 'Un client'], answer: 1, explain: "Emma dit « You must be the new **intern** » : intern = stagiaire." },
      { prompt: 'Dans quelle équipe travaille Luc ?', options: ['Design', 'Réseaux sociaux', 'Ventes'], answer: 1, explain: "Luc répond « The **social media** team »." },
      { prompt: 'À quelle heure déjeunent-ils ?', options: ['À midi', 'À une heure', 'À neuf heures'], answer: 1, explain: "« We have lunch **at one** » : à une heure. « at nine » est l'heure où Luc commence." }
    ]
  },
  {
    id: 'dial-coffee-shop',
    level: 'A1',
    title: "Commander un café",
    subtitle: "Au comptoir, à emporter",
    lines: [
      { who: 'A', name: 'Sarah', en: "Hello! What would you like?", fr: "Bonjour ! Qu'est-ce que vous désirez ?" },
      { who: 'B', name: 'Luc', en: "Hello. Can I have a coffee, please?", fr: "Bonjour. Je peux avoir un café, s'il vous plaît ?" },
      { who: 'A', name: 'Sarah', en: "Small or large?", fr: "Petit ou grand ?" },
      { who: 'B', name: 'Luc', en: "Small, please. And a piece of apple cake.", fr: "Petit, s'il vous plaît. Et une part de gâteau aux pommes." },
      { who: 'A', name: 'Sarah', en: "For here or to take away?", fr: "Sur place ou à emporter ?" },
      { who: 'B', name: 'Luc', en: "To take away. How much is it?", fr: "À emporter. Ça fait combien ?" },
      { who: 'A', name: 'Sarah', en: "It's six pounds fifty, please.", fr: "Six livres cinquante, s'il vous plaît." },
      { who: 'B', name: 'Luc', en: "Here you are. Thank you!", fr: "Voilà. Merci !" }
    ],
    questions: [
      { prompt: "Quelle taille de café prend Luc ?", options: ["Un petit", "Un grand", "Il ne prend pas de café"], answer: 0, explain: "« Small or large? – **Small**, please. » small = petit." },
      { prompt: "Où va-t-il manger ?", options: ["Dans le café", "Ailleurs, il emporte tout", "On ne sait pas"], answer: 1, explain: "« To **take away** » = à emporter. Sur place se dit « for here »." },
      { prompt: "Combien paie-t-il ?", options: ["5,60 £", "6,15 £", "6,50 £"], answer: 2, explain: "« six pounds **fifty** » = 6,50 £. fifty = 50, fifteen = 15." }
    ]
  },
  {
    id: 'dial-directions',
    level: 'A1',
    title: "Où est la gare ?",
    subtitle: "Demander son chemin dans la rue",
    lines: [
      { who: 'B', name: 'Omar', en: "Excuse me, where is the station, please?", fr: "Excusez-moi, où est la gare, s'il vous plaît ?" },
      { who: 'A', name: 'Kate', en: "The train station? Go straight on, then turn left at the bank.", fr: "La gare ? Allez tout droit, puis tournez à gauche à la banque." },
      { who: 'B', name: 'Omar', en: "Sorry, can you repeat that, please?", fr: "Pardon, vous pouvez répéter, s'il vous plaît ?" },
      { who: 'A', name: 'Kate', en: "Of course. Go straight on. Then turn left at the bank.", fr: "Bien sûr. Allez tout droit. Puis tournez à gauche à la banque." },
      { who: 'B', name: 'Omar', en: "Thank you. Is it far?", fr: "Merci. C'est loin ?" },
      { who: 'A', name: 'Kate', en: "No, it's five minutes on foot. The station is next to the park.", fr: "Non, c'est à cinq minutes à pied. La gare est à côté du parc." },
      { who: 'B', name: 'Omar', en: "Great. Have a nice day!", fr: "Super. Bonne journée !" }
    ],
    questions: [
      { prompt: "Où faut-il tourner à gauche ?", options: ["À la banque", "Au parc", "À la gare"], answer: 0, explain: "« turn **left** at the **bank** »." },
      { prompt: "C'est à combien de temps à pied ?", options: ["5 minutes", "15 minutes", "50 minutes"], answer: 0, explain: "« it's **five** minutes **on foot** » : on foot = à pied." },
      { prompt: "La gare est :", options: ["derrière la banque", "à côté du parc", "en face du café"], answer: 1, explain: "« **next to** the park » = à côté du parc." }
    ]
  },
  {
    id: 'dial-family-photo',
    level: 'A1',
    title: "Une photo de famille",
    subtitle: "Emma montre une photo à un collègue",
    lines: [
      { who: 'B', name: 'Luc', en: "Is this your family?", fr: "C'est ta famille ?" },
      { who: 'A', name: 'Emma', en: "Yes! This is my mother, and this is my father.", fr: "Oui ! Voici ma mère, et voici mon père." },
      { who: 'B', name: 'Luc', en: "And who is this?", fr: "Et ça, c'est qui ?" },
      { who: 'A', name: 'Emma', en: "That's my brother, Jack. He's twenty-eight. He lives in Canada.", fr: "C'est mon frère, Jack. Il a vingt-huit ans. Il habite au Canada." },
      { who: 'B', name: 'Luc', en: "Is he married?", fr: "Il est marié ?" },
      { who: 'A', name: 'Emma', en: "Yes, and he has two children. What about you? Do you have any brothers or sisters?", fr: "Oui, et il a deux enfants. Et toi ? Tu as des frères et sœurs ?" },
      { who: 'B', name: 'Luc', en: "I have one sister. She's a student.", fr: "J'ai une sœur. Elle est étudiante." }
    ],
    questions: [
      { prompt: "Qui est Jack ?", options: ["Le père d'Emma", "Le frère d'Emma", "Le mari d'Emma"], answer: 1, explain: "« That's my **brother**, Jack »." },
      { prompt: "Combien Jack a-t-il d’enfants ?", options: ["Un", "Deux", "Aucun"], answer: 1, explain: "« he has **two children** ». Un enfant = one child, deux enfants = two children." },
      { prompt: "Que fait la sœur de Luc ?", options: ["Elle est étudiante", "Elle est professeure", "Elle travaille au Canada"], answer: 0, explain: "« She's a **student** »." }
    ]
  },
  {
    id: 'dial-clothes-shop',
    level: 'A1',
    title: "Acheter un pull",
    subtitle: "Dans un magasin de vêtements",
    lines: [
      { who: 'A', name: 'Priya', en: "Hi! Can I help you?", fr: "Bonjour ! Je peux vous aider ?" },
      { who: 'B', name: 'Mark', en: "Yes, please. I'm looking for a blue jumper.", fr: "Oui, merci. Je cherche un pull bleu." },
      { who: 'A', name: 'Priya', en: "What size are you?", fr: "Vous faites quelle taille ?" },
      { who: 'B', name: 'Mark', en: "I'm a medium.", fr: "Je fais du M." },
      { who: 'A', name: 'Priya', en: "Sorry, we don't have blue in medium. We have grey or green.", fr: "Désolée, on n'a pas de bleu en M. On a du gris ou du vert." },
      { who: 'B', name: 'Mark', en: "I like the green one. How much is it?", fr: "J'aime bien le vert. Il coûte combien ?" },
      { who: 'A', name: 'Priya', en: "It's thirty pounds.", fr: "Trente livres." },
      { who: 'B', name: 'Mark', en: "OK, I'll take it. Can I pay by card?", fr: "D'accord, je le prends. Je peux payer par carte ?" },
      { who: 'A', name: 'Priya', en: "Yes, of course.", fr: "Oui, bien sûr." }
    ],
    questions: [
      { prompt: "Quelle couleur prend Mark à la fin ?", options: ["Bleu", "Gris", "Vert"], answer: 2, explain: "Il voulait du bleu, mais il choisit « the **green** one » : le vert." },
      { prompt: "Combien coûte le pull ?", options: ["13 £", "30 £", "33 £"], answer: 1, explain: "« **thirty** pounds » = 30. 13 se dit thirteen." },
      { prompt: "Comment veut-il payer ?", options: ["En espèces", "Par carte", "Par téléphone"], answer: 1, explain: "« Can I pay **by card**? » = par carte." }
    ]
  },
  {
    id: 'dial-reunion',
    level: 'A2',
    title: 'Changer une réunion',
    subtitle: 'Un appel rapide avec une cliente',
    lines: [
      { who: 'A', name: 'Sarah', en: 'Hello Luc, it’s Sarah. I’m sorry, but I can’t make it to our meeting on Tuesday.', fr: "Bonjour Luc, c'est Sarah. Désolée, mais je ne peux pas venir à notre réunion de mardi." },
      { who: 'B', name: 'Luc', en: 'No problem. Would Thursday afternoon work for you?', fr: 'Pas de problème. Jeudi après-midi, ça vous irait ?' },
      { who: 'A', name: 'Sarah', en: "Thursday is busy. What about Friday morning, around ten?", fr: 'Jeudi, c’est chargé. Et vendredi matin, vers dix heures ?' },
      { who: 'B', name: 'Luc', en: "Friday at ten is perfect. I'll send you the new invitation.", fr: "Vendredi à dix heures, c'est parfait. Je vous envoie la nouvelle invitation." },
      { who: 'A', name: 'Sarah', en: 'Thanks. And could you bring the figures from last month?', fr: 'Merci. Et pourriez-vous apporter les chiffres du mois dernier ?' },
      { who: 'B', name: 'Luc', en: 'Of course, I will.', fr: 'Bien sûr, je le ferai.' }
    ],
    questions: [
      { prompt: 'Pourquoi Sarah appelle-t-elle ?', options: ['Pour annuler le projet', 'Parce qu’elle ne peut pas venir mardi', 'Pour demander un devis'], answer: 1, explain: "« I **can't make it** to our meeting on Tuesday » : can't make it = ne pas pouvoir venir." },
      { prompt: 'Quand a lieu la nouvelle réunion ?', options: ['Jeudi après-midi', 'Vendredi à 10 h', 'Mardi à 10 h'], answer: 1, explain: "Jeudi est « busy » (chargé) ; ils choisissent **Friday at ten**." },
      { prompt: 'Que doit apporter Luc ?', options: ['Les chiffres du mois dernier', 'Un nouveau logo', 'Son CV'], answer: 0, explain: "« Could you bring **the figures from last month**? » : figures = chiffres." }
    ]
  },
  {
    id: 'dial-entretien',
    level: 'B1',
    title: 'Début d’entretien VIE',
    subtitle: 'Un recruteur pose les premières questions',
    lines: [
      { who: 'A', name: 'Mark', en: 'Thanks for joining. So, tell me a bit about your current role.', fr: "Merci d'être là. Alors, parlez-moi un peu de votre poste actuel." },
      { who: 'B', name: 'Luc', en: "I'm on a work-study programme in a communication agency. I've been managing social media for three clients for about a year.", fr: "Je suis en alternance dans une agence de communication. Je gère les réseaux sociaux de trois clients depuis environ un an." },
      { who: 'A', name: 'Mark', en: "Interesting. What's a result you're proud of?", fr: "Intéressant. Quel résultat vous rend fier ?" },
      { who: 'B', name: 'Luc', en: 'For a local brand, we grew their Instagram community by forty percent in two months, mostly with reels.', fr: "Pour une marque locale, on a fait grandir leur communauté Instagram de quarante pour cent en deux mois, surtout avec des reels." },
      { who: 'A', name: 'Mark', en: 'Impressive. And why do you want to do a VIE rather than stay in France?', fr: "Impressionnant. Et pourquoi voulez-vous faire un VIE plutôt que rester en France ?" },
      { who: 'B', name: 'Luc', en: "I want to work in an international team and see how marketing works in another market.", fr: "Je veux travailler dans une équipe internationale et voir comment le marketing fonctionne sur un autre marché." }
    ],
    questions: [
      { prompt: 'Depuis combien de temps Luc gère-t-il ces réseaux sociaux ?', options: ['Trois mois', 'Environ un an', 'Deux ans'], answer: 1, explain: "« **for about a year** » : depuis environ un an. « three » parle du nombre de clients." },
      { prompt: 'Quel résultat présente-t-il ?', options: ['+40 % d’abonnés en deux mois', '+40 % de ventes en un an', '40 000 vues sur un reel'], answer: 0, explain: "« we grew their Instagram community **by forty percent in two months** »." },
      { prompt: 'Pourquoi veut-il faire un VIE ?', options: ['Pour gagner plus', 'Pour une équipe internationale et un autre marché', 'Parce qu’il n’aime pas la France'], answer: 1, explain: "« I want to work in an **international team** and see how marketing works in **another market** »." }
    ]
  },
  {
    id: 'dial-brief',
    level: 'B2',
    title: 'Le brief de campagne',
    subtitle: 'Une manager explique un nouveau projet',
    lines: [
      { who: 'A', name: 'Rachel', en: "Right, so the client wants to relaunch their skincare line in the UK, but the budget is tighter than last year.", fr: "Bon, le client veut relancer sa gamme de soins au Royaume-Uni, mais le budget est plus serré que l'an dernier." },
      { who: 'B', name: 'Luc', en: 'How much tighter are we talking about?', fr: 'Plus serré de combien, à peu près ?' },
      { who: 'A', name: 'Rachel', en: "About thirty percent less. So I'd rather we focus on micro-influencers than on paid ads.", fr: "Environ trente pour cent de moins. Donc je préférerais qu'on se concentre sur des micro-influenceurs plutôt que sur la pub payante." },
      { who: 'B', name: 'Luc', en: 'Makes sense. Should I prepare a shortlist of creators by Wednesday?', fr: 'Logique. Je prépare une liste de créateurs pour mercredi ?' },
      { who: 'A', name: 'Rachel', en: "Yes, please. Ideally ten names, with their engagement rate, not just their number of followers.", fr: "Oui, s'il te plaît. Idéalement dix noms, avec leur taux d'engagement, pas seulement leur nombre d'abonnés." }
    ],
    questions: [
      { prompt: 'Qu’est-ce qui a changé par rapport à l’an dernier ?', options: ['Le pays', 'Le budget est plus petit', 'La cible'], answer: 1, explain: "« the budget is **tighter** » : tight = serré. Environ **30 % de moins**." },
      { prompt: 'Que préfère Rachel ?', options: ['La pub payante', 'Les micro-influenceurs', 'La télévision'], answer: 1, explain: "« **I'd rather** we focus on micro-influencers **than** on paid ads » : I'd rather = je préférerais." },
      { prompt: 'Que doit contenir la liste de Luc ?', options: ['Dix noms avec leur taux d’engagement', 'Seulement le nombre d’abonnés', 'Trois noms et leurs prix'], answer: 0, explain: "« ten names, with their **engagement rate**, not just their number of followers »." }
    ]
  }
];

export const DICTATION_BY_ID: Record<string, DictationSet> = Object.fromEntries(DICTATIONS.map((d) => [d.id, d]));
export const DIALOGUE_BY_ID: Record<string, Dialogue> = Object.fromEntries([...DIALOGUES, ...ACCENT_DIALOGUES].map((d) => [d.id, d]));
