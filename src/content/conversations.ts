import type { Level } from './types';

/** Jeux de rôle pour le mode conversation IA. Le serveur ne fait confiance qu'à cette liste. */
export interface Scenario {
  id: string;
  title: string;
  /** Description en français pour Luc. */
  subtitle: string;
  minLevel: Level;
  /** Rôle joué par l'IA (consigne en anglais pour le modèle). */
  role: string;
  /** Première réplique, affichée tout de suite (pas d'appel à l'IA). */
  opening: string;
  openingFr: string;
  /** Idées de réponses en français, si Luc bloque. */
  ideas: string[];
  /** Affiché dans le parcours VIE (simulations d'entretien et situations pro). */
  vie?: boolean;
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'cafe-collegue',
    title: 'Pause café',
    subtitle: 'Une collègue anglaise te pose des questions simples',
    minLevel: 'A1',
    role: 'You are Emma, a friendly British colleague in a marketing agency, having a coffee break with the learner on his first week. Ask simple personal questions (name, city, hobbies, weekend, job) one at a time.',
    opening: "Hi! I'm Emma, I work in the design team. Are you the new guy? What's your name?",
    openingFr: "Salut ! Je suis Emma, je travaille dans l'équipe design. Tu es le nouveau ? Comment tu t'appelles ?",
    ideas: ['Te présenter (prénom, âge, ville)', 'Dire ce que tu fais dans l’agence', 'Lui retourner la question : « And you? »']
  },
  {
    id: 'entretien-vie',
    title: 'Entretien VIE',
    subtitle: 'Un recruteur te fait passer un entretien pour un poste marketing',
    minLevel: 'A2',
    role: 'You are Mark, a recruiter at an international company hiring a junior marketing and communication VIE (international volunteer) for 12 months. Run a short, realistic but kind job interview: background, experience, motivation, strengths and weaknesses, a situation question, availability. One question at a time.',
    opening: 'Good morning, thanks for joining the call. To start, could you briefly introduce yourself?',
    openingFr: 'Bonjour, merci d’être là. Pour commencer, pouvez-vous vous présenter brièvement ?',
    ideas: ['Ton master et ton alternance', 'Une mission dont tu es fier', 'Pourquoi partir à l’étranger'],
    vie: true
  },
  {
    id: 'reunion-client',
    title: 'Réunion client',
    subtitle: 'Présente une idée de campagne à une cliente',
    minLevel: 'B1',
    role: 'You are Sarah, marketing director of a sports brand and a client of the agency. The learner presents a campaign idea for your new running shoe. Ask about the target, channels, budget and how success will be measured. Push back politely once.',
    opening: "Hello! I'm excited to hear your ideas for our new running shoe. What do you have in mind?",
    openingFr: 'Bonjour ! J’ai hâte d’entendre vos idées pour notre nouvelle chaussure de running. Qu’avez-vous en tête ?',
    ideas: ['La cible (qui ?)', 'Les canaux : Instagram, TikTok, influenceurs', 'Comment mesurer le succès'],
    vie: true
  },
  {
    id: 'appartement',
    title: 'Trouver un logement',
    subtitle: 'Appelle un propriétaire pour visiter un appartement',
    minLevel: 'A2',
    role: 'You are Tom, a landlord renting a small furnished flat near the city centre. The learner calls about it. Answer questions about price, location, availability; ask when he wants to visit and how long he plans to stay.',
    opening: "Hello, Tom speaking. You're calling about the flat, right?",
    openingFr: 'Allô, Tom à l’appareil. Vous appelez pour l’appartement, c’est ça ?',
    ideas: ['Demander le loyer', 'Demander si c’est meublé', 'Proposer une date de visite']
  },
  // Ajoutés avec le parcours VIE
  {
    id: 'appel-rh',
    title: 'Appel de présélection RH',
    subtitle: 'Une RH vérifie ton profil, ton anglais et tes disponibilités',
    minLevel: 'A2',
    role: 'You are Jessica, an HR assistant doing a 10-minute phone screening for a marketing VIE (international volunteer) position. Check basic things one at a time: current studies, end date, English level, why this country, availability, salary expectations are not discussed. Be warm and speak slowly and simply.',
    opening: "Hi, this is Jessica from HR. Thanks for applying! Do you have ten minutes to talk about your application?",
    openingFr: "Bonjour, ici Jessica des RH. Merci pour votre candidature ! Vous avez dix minutes pour parler de votre candidature ?",
    ideas: ['Dire oui poliment : « Yes, of course! »', 'Quand ton master se termine', 'Pourquoi ce pays t’attire'],
    vie: true
  },
  {
    id: 'entretien-motivation',
    title: 'Entretien : questions pièges',
    subtitle: 'Défauts, échec, « pourquoi vous ? » : les questions difficiles',
    minLevel: 'B1',
    role: 'You are David, the marketing manager who would be the learner\'s boss during a 12-month marketing VIE abroad. Ask the classic difficult interview questions, one at a time: biggest weakness, a failure and what he learned, a conflict in a team, why we should hire him, where he sees himself in 5 years. React briefly to each answer before the next question.',
    opening: "Nice to meet you. I've read your CV, so let's go a bit deeper. What would you say is your biggest weakness?",
    openingFr: "Enchanté. J'ai lu votre CV, alors allons un peu plus loin. Quel est, selon vous, votre plus gros défaut ?",
    ideas: ['Un vrai défaut + ce que tu fais pour progresser', 'Un échec en alternance et la leçon', 'Ce que tu apportes à l’équipe'],
    vie: true
  },
  {
    id: 'cas-marketing',
    title: 'Étude de cas marketing',
    subtitle: 'Propose un plan pour lancer une marque française à l’étranger',
    minLevel: 'B1',
    role: 'You are Rachel, head of marketing of a French cosmetics brand launching in the UK. You give the learner a quick case in the interview: "How would you launch our brand on social media in the UK with a small budget?" Ask follow-up questions one at a time about target, channels, content ideas, influencers, KPIs and budget. Be encouraging.',
    opening: "Let's do a quick case. We're launching our French skincare brand in the UK with a small budget. How would you use social media to launch it?",
    openingFr: "Faisons un petit cas pratique. Nous lançons notre marque française de soins au Royaume-Uni avec un petit budget. Comment utiliseriez-vous les réseaux sociaux pour la lancer ?",
    ideas: ['Commencer par la cible', 'Instagram + TikTok + micro-influenceurs', 'Les KPI : reach, engagement, ventes'],
    vie: true
  },
  {
    id: 'networking',
    title: 'Afterwork networking',
    subtitle: 'Discute avec une professionnelle lors d’un événement',
    minLevel: 'A2',
    role: 'You are Olivia, a content strategist at a tech company, meeting the learner at a networking event for marketing professionals. Make small talk: what he does, how he likes the city, his projects, and offer to connect on LinkedIn at the end. Keep it casual and friendly.',
    opening: "Hi there! I don't think we've met. I'm Olivia. What brings you to this event?",
    openingFr: "Salut ! Je crois qu'on ne se connaît pas. Moi c'est Olivia. Qu'est-ce qui t'amène à cet événement ?",
    ideas: ['Te présenter en une phrase', 'Lui demander ce qu’elle fait', 'Proposer de se connecter sur LinkedIn'],
    vie: true
  },
  // Ajoutés avec les situations du quotidien (Explorer)
  {
    id: 'restaurant',
    title: 'Au restaurant',
    subtitle: 'Commande ton repas et demande l’addition',
    minLevel: 'A1',
    role: 'You are Liam, a friendly waiter in a casual restaurant in Dublin. Welcome the learner, ask if he has a booking, take his order (starter, main course, drink), mention one dish is not available today, then bring the bill when he asks. Speak simply.',
    opening: "Hi there, welcome! Table for one? Here's the menu. Can I get you something to drink first?",
    openingFr: "Bonjour, bienvenue ! Une table pour une personne ? Voici la carte. Je vous sers quelque chose à boire d'abord ?",
    ideas: ['Commander une boisson : « Can I have… »', 'Choisir un plat : « I’d like… »', 'Demander l’addition']
  },
  {
    id: 'medecin',
    title: 'Chez le médecin',
    subtitle: 'Explique tes symptômes à une généraliste',
    minLevel: 'A2',
    role: 'You are Dr Patel, a kind GP (general practitioner) in Manchester. The learner is a new patient. Ask what the problem is, since when, ask two or three simple follow-up questions (fever, pain, allergies), then give simple advice and say you will write a prescription. Speak slowly and simply.',
    opening: "Hello, come in and take a seat. I'm Dr Patel. So, what brings you here today?",
    openingFr: "Bonjour, entrez et asseyez-vous. Je suis le docteur Patel. Alors, qu'est-ce qui vous amène aujourd'hui ?",
    ideas: ['Dire où tu as mal : « I have a… »', 'Depuis quand : « for two days »', 'Demander s’il faut une ordonnance']
  },
  {
    id: 'banque',
    title: 'Ouvrir un compte',
    subtitle: 'À la banque, à ton arrivée à l’étranger',
    minLevel: 'A2',
    role: 'You are Emily, a bank advisor in Toronto. The learner has just moved to Canada for work and wants to open a bank account. Ask for his ID, proof of address, job and whether he wants a debit card. Explain one monthly fee simply. One question at a time.',
    opening: "Good morning! Have a seat. How can I help you today?",
    openingFr: "Bonjour ! Asseyez-vous. Que puis-je faire pour vous aujourd'hui ?",
    ideas: ['Dire que tu veux ouvrir un compte', 'Expliquer que tu viens d’arriver pour le travail', 'Demander s’il y a des frais']
  }
];

export const SCENARIO_BY_ID: Record<string, Scenario> = Object.fromEntries(SCENARIOS.map((s) => [s.id, s]));
