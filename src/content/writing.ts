import type { Example, Level } from './types';

/** Exercices d'écriture corrigés par l'IA (e-mails et posts LinkedIn). Le serveur ne fait confiance qu'à cette liste. */
export interface WritingTask {
  id: string;
  kind: 'email' | 'linkedin';
  level: Level;
  title: string;
  /** La consigne, en français. */
  brief: string;
  /** Ce que l'IA doit vérifier en plus de la langue (en anglais, pour le modèle). */
  criteria: string;
  /** Les points à ne pas oublier, en français. */
  checklist: string[];
  /** Tournures utiles. */
  phrases: Example[];
  /** Un exemple de bonne réponse (affiché à la demande). */
  model: string;
}

export const WRITING_TASKS: WritingTask[] = [
  {
    id: 'email-candidature',
    kind: 'email',
    level: 'B1',
    title: 'Candidature VIE',
    brief: "Écris l'e-mail qui accompagne ta candidature pour un VIE marketing de 12 mois (pays et entreprise au choix). Présente-toi, dis pourquoi ce poste et mentionne ton CV en pièce jointe. 80 à 150 mots.",
    criteria: 'A cover email for a marketing VIE application: greeting, who he is, why this position/company, 1-2 relevant experiences, CV attached, polite closing.',
    checklist: ['Une formule d’appel (Dear…)', 'Pourquoi tu écris (I’m writing to apply for…)', 'Ton parcours en 2 phrases', 'Pourquoi eux', 'CV en pièce jointe', 'Une formule de fin'],
    phrases: [
      { en: "I'm writing to apply for the Marketing VIE position.", fr: 'Je vous écris pour postuler au VIE marketing.' },
      { en: "I'm currently doing a master's degree in digital marketing.", fr: 'Je fais actuellement un master en marketing digital.' },
      { en: 'Please find attached my CV.', fr: 'Vous trouverez ci-joint mon CV.' },
      { en: 'I look forward to hearing from you.', fr: "Dans l'attente de votre réponse." }
    ],
    model: "Dear Hiring Manager,\n\nI'm writing to apply for the 12-month Marketing VIE position in London.\n\nI'm currently finishing a master's degree in digital marketing at ISCOM, on a work-study programme in a communication agency. For two years, I have managed the social media of several clients and created content for Instagram and LinkedIn.\n\nI would love to join your team because your brand is growing fast in the UK and I want to develop my skills in an international environment.\n\nPlease find attached my CV. I would be happy to discuss my application in a call.\n\nI look forward to hearing from you.\n\nBest regards,\nLuc"
  },
  {
    id: 'email-relance',
    kind: 'email',
    level: 'A2',
    title: 'Relancer après un entretien',
    brief: "Tu as passé un entretien il y a une semaine et tu n'as pas de nouvelles. Écris un court e-mail poli au recruteur (Mark) pour le remercier et demander où en est le processus. 50 à 100 mots.",
    criteria: 'A polite follow-up email one week after a job interview: thank the recruiter, restate interest, ask about next steps, no pressure.',
    checklist: ['Remercier pour l’entretien', 'Redire ta motivation', 'Demander les prochaines étapes', 'Rester poli, sans mettre la pression'],
    phrases: [
      { en: 'Thank you again for the interview last Tuesday.', fr: "Merci encore pour l'entretien de mardi dernier." },
      { en: "I'm still very interested in the position.", fr: 'Je suis toujours très intéressé par le poste.' },
      { en: 'Could you let me know about the next steps?', fr: 'Pourriez-vous me dire quelles sont les prochaines étapes ?' }
    ],
    model: "Hi Mark,\n\nI hope you're well. Thank you again for the interview last Tuesday, I really enjoyed learning more about the team.\n\nI'm still very interested in the position and I wanted to follow up on my application. Could you let me know about the next steps?\n\nThank you for your time.\n\nBest regards,\nLuc"
  },
  {
    id: 'email-client',
    kind: 'email',
    level: 'B1',
    title: 'Envoyer un bilan à une cliente',
    brief: "Envoie à Sarah, ta cliente, le bilan mensuel de sa page Instagram : le reach a augmenté de 25 %, l'engagement est stable, un reel a très bien marché. Propose un appel pour la suite. 80 à 130 mots.",
    criteria: 'A client email sharing monthly Instagram results: reach +25%, stable engagement, one high-performing reel, attached report, proposal for a call.',
    checklist: ['Le contexte (le bilan du mois)', 'Les chiffres clés', 'Une réussite', 'Le rapport en pièce jointe', 'Proposer un appel'],
    phrases: [
      { en: 'Please find attached the monthly report.', fr: 'Vous trouverez ci-joint le bilan mensuel.' },
      { en: 'Reach increased by 25% compared to last month.', fr: 'La portée a augmenté de 25 % par rapport au mois dernier.' },
      { en: 'Would you be available for a quick call next week?', fr: 'Seriez-vous disponible pour un appel rapide la semaine prochaine ?' }
    ],
    model: "Hi Sarah,\n\nPlease find attached the monthly report for your Instagram account.\n\nGood news: reach increased by 25% compared to last month, and engagement stayed stable at 4%. Our reel about the new collection performed very well, with more than 30,000 views.\n\nFor next month, I suggest creating more reels and testing a small collaboration with a micro-influencer.\n\nWould you be available for a quick call next week to discuss it?\n\nKind regards,\nLuc"
  },
  {
    id: 'linkedin-headline',
    kind: 'linkedin',
    level: 'A2',
    title: 'Ton titre et ton « About »',
    brief: "Écris ton titre LinkedIn (une ligne) puis ton résumé « About » en anglais : qui tu es, ce que tu sais faire, ce que tu cherches (un VIE marketing). 60 à 120 mots.",
    criteria: "A LinkedIn headline (one line) and an 'About' summary for a French digital marketing master's student looking for a marketing VIE in an English-speaking country. Should be clear, positive, first person, not too formal.",
    checklist: ['Un titre court avec des « | »', 'Qui tu es', '2 ou 3 compétences', 'Ce que tu cherches', 'Une invitation à te contacter'],
    phrases: [
      { en: "Digital Marketing Student | Social Media & Content | Open to a VIE abroad", fr: 'Étudiant en marketing digital | Réseaux sociaux et contenu | Ouvert à un VIE à l’étranger' },
      { en: "I'm passionate about branding and storytelling.", fr: 'Je suis passionné par le branding et le storytelling.' },
      { en: 'Feel free to reach out!', fr: "N'hésitez pas à me contacter !" }
    ],
    model: "Headline: Master's student in Digital Marketing | Social Media, Content & Branding | Looking for a VIE in an English-speaking country\n\nAbout: I'm a master's student in digital marketing and communication at ISCOM Strasbourg, on a work-study programme in an agency. Every day, I manage social media accounts, create content and analyse results for our clients. I'm passionate about branding and storytelling, and I love turning data into creative ideas. I'm now looking for a marketing VIE in an English-speaking country to grow in an international team. Feel free to reach out!"
  },
  {
    id: 'linkedin-post-projet',
    kind: 'linkedin',
    level: 'B1',
    title: 'Post : partager un projet réussi',
    brief: "Écris un post LinkedIn pour partager une campagne dont tu es fier (réelle ou inventée) : le contexte, ce que tu as fait, un résultat chiffré, ce que tu as appris, un merci, une question pour faire réagir. 80 à 150 mots.",
    criteria: 'A LinkedIn post sharing a successful marketing campaign: hook, context, his actions, a figure, a lesson learned, thanks, a question to engage readers. Natural LinkedIn tone, short paragraphs.',
    checklist: ['Une accroche', 'Le contexte', 'Ce que TU as fait', 'Un chiffre', 'Ce que tu as appris', 'Un merci', 'Une question à la fin'],
    phrases: [
      { en: "I'm proud to share the results of our latest campaign.", fr: 'Je suis fier de partager les résultats de notre dernière campagne.' },
      { en: 'I had the chance to work on…', fr: "J'ai eu la chance de travailler sur…" },
      { en: "Here's what I learned:", fr: "Voici ce que j'ai appris :" },
      { en: 'What about you?', fr: 'Et vous ?' }
    ],
    model: "3 weeks, 1 small budget, 120,000 views. 🚀\n\nI'm proud to share the results of our latest campaign for a local bakery in Strasbourg. I had the chance to manage the whole project: the concept, the photo shoot and the posting plan.\n\nOur reels reached 120,000 people and the shop's Instagram gained 1,500 followers.\n\nHere's what I learned: authentic stories work better than perfect visuals.\n\nA huge thank you to my team at the agency!\n\nWhat about you? What's the best low-budget campaign you've seen?"
  },
  {
    id: 'linkedin-post-vie',
    kind: 'linkedin',
    level: 'B2',
    title: 'Post : annoncer ton départ en VIE',
    brief: "Imagine : tu as décroché ton VIE ! Écris le post LinkedIn qui l'annonce : le poste, le pays, ce que tu vas faire, ce que tu retiens de ton alternance, des remerciements. 80 à 150 mots.",
    criteria: 'A LinkedIn announcement post: he got a marketing VIE abroad. Mention role, company/country, what he will do, what he takes from his work-study experience, thanks. Enthusiastic but professional.',
    checklist: ['L’annonce', 'Le poste et le pays', 'Tes futures missions', 'Ce que tu retiens de ton alternance', 'Des remerciements'],
    phrases: [
      { en: "I'm thrilled to announce that I'm starting a new chapter as…", fr: "Je suis ravi d'annoncer que je commence un nouveau chapitre en tant que…" },
      { en: "I'll be in charge of…", fr: 'Je serai en charge de…' },
      { en: "I'm grateful to…", fr: 'Je suis reconnaissant envers…' }
    ],
    model: "New chapter! ✈️\n\nI'm thrilled to announce that I'm joining a French tech company in Dublin as a Marketing VIE for the next 12 months.\n\nI'll be in charge of social media and content for the Irish and UK markets, working with an international team.\n\nThese last two years on a work-study programme taught me so much: how to manage clients, how to work fast, and how to turn data into ideas.\n\nI'm grateful to my team at the agency and to my teachers at ISCOM for their support.\n\nSee you in Dublin! 🇮🇪"
  }
];

export const WRITING_TASK_BY_ID: Record<string, WritingTask> = Object.fromEntries(WRITING_TASKS.map((t) => [t.id, t]));

/** Les questions du pitch personnel (réponses en français ou en anglais). */
export const PITCH_QUESTIONS: { id: string; label: string; placeholder: string }[] = [
  { id: 'who', label: 'Qui es-tu ?', placeholder: 'Ex. Luc, 23 ans, étudiant en master marketing digital à l’ISCOM Strasbourg' },
  { id: 'now', label: 'Que fais-tu en ce moment ?', placeholder: 'Ex. alternance dans une agence de com, je gère les réseaux de 3 clients' },
  { id: 'proud', label: 'Une réussite dont tu es fier', placeholder: 'Ex. une campagne Instagram qui a fait +40 % d’abonnés en 2 mois' },
  { id: 'skills', label: 'Tes 2 ou 3 points forts', placeholder: 'Ex. créatif, rapide, à l’aise avec les chiffres' },
  { id: 'why', label: 'Pourquoi un VIE à l’étranger ?', placeholder: 'Ex. travailler en équipe internationale, progresser en anglais, découvrir un autre marché' },
  { id: 'goal', label: 'Ce que tu cherches', placeholder: 'Ex. un VIE marketing / communication de 12 mois dans un pays anglophone' }
];
