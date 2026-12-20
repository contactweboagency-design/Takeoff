import type { Level } from './types';
import { PRON_SETS } from './pronunciation.js';

/**
 * Exercices oraux. Deux formats :
 * - « read » : lire une phrase anglaise à voix haute (prononciation, fluidité) ;
 * - « translate » : dire en anglais une phrase donnée en français (grammaire à l'oral).
 * Les identifiants dépendent de la position : ajoute les nouvelles phrases EN FIN de série.
 */
export interface SpeakingItem {
  id: string;
  mode: 'read' | 'translate';
  /** Phrase anglaise attendue (la plus naturelle). */
  en: string;
  /** Consigne en français (obligatoire pour « translate »). */
  fr?: string;
  /** Autres réponses correctes acceptées (traduction). */
  accept?: string[];
  /** Petit rappel affiché avant d'enregistrer. */
  hint?: string;
}

export interface SpeakingSet {
  id: string;
  level: Level;
  title: string;
  subtitle: string;
  items: SpeakingItem[];
}

type Raw = Omit<SpeakingItem, 'id'>;
const set = (id: string, level: Level, title: string, subtitle: string, items: Raw[]): SpeakingSet => ({
  id,
  level,
  title,
  subtitle,
  items: items.map((it, i) => ({ ...it, id: `oral:${id}#${i}` }))
});

export const SPEAKING_SETS: SpeakingSet[] = [
  set('se-presenter', 'A1', 'Se présenter', 'Lire puis dire : prénom, études, ville', [
    { mode: 'read', en: 'Hi, my name is Luc and I am from France.', hint: 'Le « h » de « hi » se souffle.' },
    { mode: 'read', en: 'I am a student in digital marketing.' },
    { mode: 'read', en: 'I live in Strasbourg, in the east of France.', hint: '« th » de « the » : langue entre les dents.' },
    { mode: 'translate', fr: "J'ai 23 ans.", en: 'I am 23 years old.', accept: ["I'm 23 years old.", "I'm 23.", 'I am 23.'], hint: 'En anglais on « est » son âge.' },
    { mode: 'translate', fr: "Je travaille dans une agence de communication.", en: 'I work in a communication agency.', accept: ['I work at a communication agency.', 'I work for a communication agency.', 'I work in a communications agency.'] },
    { mode: 'translate', fr: "J'aime la photo et les voyages.", en: 'I like photography and travelling.', accept: ['I like photography and traveling.', 'I love photography and travelling.', 'I love photography and traveling.', 'I like photography and travel.'] },
    { mode: 'translate', fr: 'Je veux travailler à l’étranger.', en: 'I want to work abroad.', accept: ['I would like to work abroad.', "I'd like to work abroad."] }
  ]),
  set('au-quotidien', 'A2', 'Mon quotidien', 'Présent simple, habitudes, fréquence', [
    { mode: 'read', en: 'I usually get up at seven o’clock.' },
    { mode: 'read', en: 'She works from home on Mondays.', hint: 'N’oublie pas le « s » de « works ».' },
    { mode: 'translate', fr: 'Je ne bois pas de café le soir.', en: "I don't drink coffee in the evening.", accept: ['I do not drink coffee in the evening.', "I don't drink coffee at night."] },
    { mode: 'translate', fr: 'Est-ce que tu travailles le samedi ?', en: 'Do you work on Saturdays?', accept: ['Do you work on Saturday?', 'Do you work Saturdays?'] },
    { mode: 'translate', fr: 'Mon manager arrive toujours en retard.', en: 'My manager is always late.', accept: ['My manager always arrives late.', 'My manager always comes late.'] },
    { mode: 'translate', fr: 'Je suis en train de préparer une présentation.', en: 'I am preparing a presentation.', accept: ["I'm preparing a presentation.", "I'm working on a presentation."], hint: 'Action en cours : be + -ing.' }
  ]),
  set('experiences', 'A2', 'Raconter une expérience', 'Prétérit et present perfect', [
    { mode: 'read', en: 'Last year, I worked on a social media campaign.' },
    { mode: 'read', en: 'I have never been to the United States.' },
    { mode: 'translate', fr: "Hier, j'ai envoyé trois e-mails à un client.", en: 'Yesterday, I sent three emails to a client.', accept: ['Yesterday I sent three emails to a client.', 'Yesterday, I sent three e-mails to a client.', 'Yesterday, I sent a client three emails.'], hint: 'Moment terminé (hier) → prétérit.' },
    { mode: 'translate', fr: "J'ai déjà travaillé avec des marques de luxe.", en: 'I have already worked with luxury brands.', accept: ["I've already worked with luxury brands.", 'I have worked with luxury brands before.'] },
    { mode: 'translate', fr: 'Nous avons lancé le site il y a deux mois.', en: 'We launched the website two months ago.', accept: ['We launched the site two months ago.'] },
    { mode: 'translate', fr: 'Depuis combien de temps tu habites ici ?', en: 'How long have you lived here?', accept: ['How long have you been living here?'], hint: '« Depuis » + toujours vrai → present perfect.' }
  ]),
  set('entretien', 'B1', 'Entretien VIE', 'Les phrases clés pour convaincre un recruteur', [
    { mode: 'read', en: 'I am looking for a position in marketing abroad.' },
    { mode: 'read', en: 'I have been working in a digital agency for two years.', hint: 'Fais bien sonner « been ».' },
    { mode: 'read', en: 'One of my strengths is that I adapt quickly.' },
    { mode: 'translate', fr: "Je suis très motivé par cette mission.", en: 'I am very motivated by this position.', accept: ["I'm very motivated by this position.", "I'm really motivated by this mission.", 'I am very motivated by this mission.', "I'm very excited about this position."] },
    { mode: 'translate', fr: 'J’ai géré les réseaux sociaux de plusieurs clients.', en: 'I managed the social media of several clients.', accept: ["I have managed several clients' social media.", 'I managed social media for several clients.', 'I have managed social media for several clients.'] },
    { mode: 'translate', fr: 'Si je suis pris, je pourrai commencer en septembre.', en: 'If I am selected, I will be able to start in September.', accept: ["If I'm selected, I can start in September.", "If I get the job, I can start in September.", "If I'm hired, I'll be able to start in September."], hint: 'Après « if », pas de « will ».' },
    { mode: 'translate', fr: 'Pouvez-vous m’en dire plus sur l’équipe ?', en: 'Can you tell me more about the team?', accept: ['Could you tell me more about the team?'] }
  ]),
  set('au-bureau', 'B1', 'Au bureau', 'Réunions, e-mails, propositions polies', [
    { mode: 'read', en: 'Could we move the meeting to Thursday afternoon?' },
    { mode: 'read', en: 'I will send you the report by the end of the day.' },
    { mode: 'translate', fr: 'Je pense que nous devrions changer le visuel.', en: 'I think we should change the visual.', accept: ['I think we should change the picture.', 'I think we should change the image.', 'I think we should change the design.'] },
    { mode: 'translate', fr: "Désolé, je n'ai pas compris. Pouvez-vous répéter ?", en: "Sorry, I didn't understand. Can you repeat, please?", accept: ["Sorry, I didn't understand. Could you repeat that?", "Sorry, I didn't get that. Could you say it again?", "Sorry, I didn't understand. Could you repeat, please?"] },
    { mode: 'translate', fr: 'La campagne a eu beaucoup plus de succès que prévu.', en: 'The campaign was much more successful than expected.', accept: ['The campaign was a lot more successful than expected.', 'The campaign was much more successful than we expected.'] }
  ]),
  set('pitch', 'B2', 'Pitcher une idée', 'Argumenter avec nuance', [
    { mode: 'read', en: 'Our goal is to increase brand awareness among young professionals.' },
    { mode: 'read', en: 'Although the budget is limited, the results have been impressive.' },
    { mode: 'translate', fr: 'Si nous avions plus de budget, nous testerions TikTok.', en: 'If we had a bigger budget, we would test TikTok.', accept: ['If we had more budget, we would test TikTok.', "If we had more money, we'd test TikTok.", "If we had a bigger budget, we'd test TikTok."], hint: 'If + prétérit, would + verbe.' },
    { mode: 'translate', fr: 'Cette stratégie nous permettrait de toucher un nouveau public.', en: 'This strategy would allow us to reach a new audience.', accept: ['This strategy would help us reach a new audience.', 'This strategy would enable us to reach a new audience.'] },
    { mode: 'translate', fr: "Ça vaut la peine d'essayer.", en: 'It is worth trying.', accept: ["It's worth trying.", "It's worth a try.", 'It is worth a try.'] }
  ])
];

/** Toutes les séries orales, y compris la prononciation (le serveur ne fait confiance qu'à cette liste). */
export const SPEAKING_SET_BY_ID: Record<string, SpeakingSet> = Object.fromEntries([...SPEAKING_SETS, ...PRON_SETS].map((s) => [s.id, s]));
