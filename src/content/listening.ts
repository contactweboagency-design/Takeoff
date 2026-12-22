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
