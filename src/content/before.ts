import type { Word } from './types';

// « Les mots à connaître d'abord » : le vocabulaire utilisé dans la leçon et les exercices d'une unité de
// grammaire (A1 et A2), affiché avant la règle et disponible en cartes mémoire.
// Une carte mémoire = id de l'unité + position : ajoute les nouveaux mots EN FIN de liste.

const w = (en: string, fr: string, emoji: string, ex: string, exFr: string, note?: string): Word => ({ en, fr, emoji, ex, exFr, ...(note ? { note } : {}) });

export const BEFORE: Record<string, Word[]> = {
  'to-be': [
    w('ready', 'prêt', '✅', 'We are ready.', 'Nous sommes prêts.'),
    w('tired', 'fatigué', '😴', 'I am tired.', 'Je suis fatigué.'),
    w('late', 'en retard', '⏰', 'She is late.', 'Elle est en retard.'),
    w('free', 'libre, disponible', '🗓️', 'Are you free today?', "Tu es libre aujourd'hui ?", "Veut aussi dire **gratuit**."),
    w('nice', 'sympa, gentil', '😊', 'My boss is nice.', 'Mon patron est sympa.'),
    w('a boss', 'un patron, une patronne', '👔', 'Who is your boss?', 'Qui est ton patron ?'),
    w('a meeting', 'une réunion', '👥', 'The meeting is at ten.', 'La réunion est à dix heures.'),
    w('right', 'juste ; qui a raison', '👍', 'You are right.', 'Tu as raison.')
  ],
  articles: [
    w('a job', 'un travail, un métier', '💼', 'I have a new job.', "J'ai un nouveau travail."),
    w('an idea', 'une idée', '💡', 'It is a good idea.', "C'est une bonne idée."),
    w('an hour', 'une heure (durée)', '⏳', 'It takes an hour.', 'Ça prend une heure.', "Le **h** ne se prononce pas."),
    w('an interview', 'un entretien', '🤝', 'I have an interview tomorrow.', "J'ai un entretien demain."),
    w('a student', 'un étudiant', '🎓', 'She is a student.', 'Elle est étudiante.'),
    w('a desk', 'un bureau (le meuble)', '🪑', 'The book is on my desk.', 'Le livre est sur mon bureau.', "Le **lieu** de travail se dit an office."),
    w('a report', 'un rapport', '📄', 'The report is ready.', 'Le rapport est prêt.'),
    w('to need', 'avoir besoin de', '🙏', 'I need a coffee.', "J'ai besoin d'un café.", "Sans « de » : I need **a** coffee.")
  ],
  'plurals-this': [
    w('a company', 'une entreprise', '🏢', 'It is a big company.', "C'est une grande entreprise."),
    w('a person', 'une personne', '🧑', 'He is a nice person.', "C'est une personne sympa."),
    w('a box', 'une boîte, un carton', '📦', 'The box is empty.', 'La boîte est vide.'),
    w('a child', 'un enfant', '🧒', 'She has one child.', 'Elle a un enfant.'),
    w('a woman', 'une femme', '👩', 'This woman is my boss.', 'Cette femme est ma patronne.'),
    w('a building', 'un bâtiment', '🏬', 'The building is new.', 'Le bâtiment est neuf.'),
    w('a brand', 'une marque', '🏷️', 'I like this brand.', "J'aime cette marque."),
    w('here', 'ici', '📍', 'I work here.', 'Je travaille ici.'),
    w('over there', 'là-bas', '👉', 'My car is over there.', 'Ma voiture est là-bas.')
  ],
  'present-simple': [
    w('to live', 'habiter, vivre', '🏠', 'I live in Paris.', "J'habite à Paris."),
    w('to work', 'travailler', '💻', 'They work on Mondays.', 'Ils travaillent le lundi.'),
    w('to study', 'étudier', '📚', 'We study marketing.', 'Nous étudions le marketing.'),
    w('to write', 'écrire', '✍️', 'I write emails.', "J'écris des e-mails."),
    w('to speak', 'parler', '🗣️', 'I speak French.', 'Je parle français.'),
    w('to close', 'fermer', '🚪', 'The shops close at seven.', 'Les magasins ferment à sept heures.'),
    w('every', 'chaque, tous les', '🔁', 'I work every day.', 'Je travaille tous les jours.'),
    w('a gym', 'une salle de sport', '🏋️', 'I go to the gym.', 'Je vais à la salle de sport.')
  ],
  'do-does': [
    w('to like', 'aimer bien', '❤️', 'I like coffee.', "J'aime le café."),
    w('to understand', 'comprendre', '🧠', 'I understand the question.', 'Je comprends la question.'),
    w('to use', 'utiliser', '🛠️', 'We use this app.', 'Nous utilisons cette application.'),
    w('where', 'où', '📍', 'Where are you?', 'Où es-tu ?'),
    w('what', 'quoi, que', '❓', 'What is it?', "Qu'est-ce que c'est ?"),
    w('an office', 'un bureau (le lieu)', '🏢', 'The office is open.', 'Le bureau est ouvert.'),
    w('food', 'la nourriture', '🍽️', 'The food is good here.', 'La nourriture est bonne ici.'),
    w('spicy', 'épicé', '🌶️', 'This soup is spicy.', 'Cette soupe est épicée.')
  ],
  pronouns: [
    w('to call', 'appeler', '📞', 'I call my sister.', "J'appelle ma sœur."),
    w('to send', 'envoyer', '📤', 'I send emails every day.', "J'envoie des e-mails tous les jours."),
    w('to know', 'savoir, connaître', '🧠', 'I know this city.', 'Je connais cette ville.', "Le **k** ne se prononce pas."),
    w('a file', 'un fichier, un dossier', '📁', 'The file is too big.', 'Le fichier est trop gros.'),
    w('a husband', 'un mari', '🤵', 'My husband is a doctor.', 'Mon mari est médecin.'),
    w('a laptop', 'un ordinateur portable', '💻', 'My laptop is old.', 'Mon ordinateur portable est vieux.'),
    w('a colleague', 'un collègue', '🧑‍💼', 'My colleague is English.', 'Mon collègue est anglais.'),
    w('with', 'avec', '🤝', 'I live with a friend.', "J'habite avec un ami.")
  ],
  'there-is': [
    w('a problem', 'un problème', '⚠️', 'I have a problem.', "J'ai un problème."),
    w('a chair', 'une chaise', '🪑', 'This chair is broken.', 'Cette chaise est cassée.'),
    w('a printer', 'une imprimante', '🖨️', 'The printer is new.', "L'imprimante est neuve."),
    w('milk', 'du lait', '🥛', 'I drink milk.', 'Je bois du lait.'),
    w('a fridge', 'un frigo', '🧊', 'The milk is in the fridge.', 'Le lait est dans le frigo.'),
    w('an intern', 'un stagiaire', '🎓', 'Emma is our intern.', 'Emma est notre stagiaire.'),
    w('a website', 'un site internet', '🌐', 'I like your website.', "J'aime ton site."),
    w('near', 'près de', '📍', 'I live near the station.', "J'habite près de la gare.", "Sans « de » : near **the** station.")
  ],
  'present-continuous': [
    w('now', 'maintenant', '⏱️', 'I am busy now.', 'Je suis occupé maintenant.'),
    w('right now', 'en ce moment même', '⏱️', 'She is busy right now.', 'Elle est occupée en ce moment même.'),
    w('at the moment', 'en ce moment', '🕐', 'I am in Lyon at the moment.', 'Je suis à Lyon en ce moment.'),
    w('usually', "d'habitude", '🔁', 'I usually take the bus.', "D'habitude, je prends le bus."),
    w('quiet', 'silencieux, calme', '🤫', 'The office is quiet.', 'Le bureau est calme.'),
    w('to run', 'courir', '🏃', 'I run on Sundays.', 'Je cours le dimanche.', "**running late** = être en retard."),
    w('to mean', 'vouloir dire', '💬', 'What does it mean?', "Qu'est-ce que ça veut dire ?"),
    w('help', "de l'aide", '🆘', 'I need help.', "J'ai besoin d'aide.")
  ],
  can: [
    w('to swim', 'nager', '🏊', 'They swim every day.', 'Ils nagent tous les jours.'),
    w('to play', 'jouer', '🎸', 'I play the guitar.', 'Je joue de la guitare.'),
    w('to come', 'venir', '🚶', 'They come to the office on Mondays.', 'Ils viennent au bureau le lundi.'),
    w('to start', 'commencer', '▶️', 'We start at nine.', 'Nous commençons à neuf heures.'),
    w('to ask', 'demander, poser (une question)', '🙋', 'I ask a lot of questions.', 'Je pose beaucoup de questions.'),
    w('from home', 'depuis chez soi', '🏡', 'I work from home.', 'Je travaille de chez moi.'),
    w('sorry', 'désolé', '🙇', 'Sorry, I am late.', 'Désolé, je suis en retard.'),
    w('please', "s'il te plaît, s'il vous plaît", '🙏', 'A coffee, please.', "Un café, s'il vous plaît.")
  ],
  'prepositions-time': [
    w('a birthday', 'un anniversaire', '🎂', 'Happy birthday!', 'Joyeux anniversaire !'),
    w('a call', 'un appel', '📞', 'I have a call at four.', "J'ai un appel à quatre heures."),
    w('an event', 'un événement', '🎪', 'The event is in June.', "L'événement est en juin."),
    w('an internship', 'un stage', '🎓', 'I have an internship in Lyon.', "J'ai un stage à Lyon."),
    w('to be born', 'naître', '👶', 'I was born in Strasbourg.', 'Je suis né à Strasbourg.'),
    w('next week', 'la semaine prochaine', '➡️', 'The meeting is next week.', 'La réunion est la semaine prochaine.'),
    w('on holiday', 'en vacances', '🏖️', 'They are on holiday.', 'Ils sont en vacances.'),
    w('to sleep', 'dormir', '😴', 'I sleep eight hours.', 'Je dors huit heures.')
  ],
  'wh-questions': [
    w('who', 'qui', '🧑', 'Who is it?', "C'est qui ?"),
    w('why', 'pourquoi', '🤔', 'Why not?', 'Pourquoi pas ?'),
    w('when', 'quand', '📅', 'When is the party?', 'Quand est la fête ?'),
    w('how much', 'combien (prix, argent)', '💷', 'How much is this bag?', 'Combien coûte ce sac ?'),
    w('how many', 'combien (on peut compter)', '🔢', 'How many cats do you have?', 'Combien de chats as-tu ?'),
    w('how old', 'quel âge', '🎂', 'How old is she?', 'Quel âge a-t-elle ?'),
    w('because', 'parce que', '💬', 'I am happy because it is Friday.', "Je suis content parce que c'est vendredi."),
    w('abroad', "à l'étranger", '✈️', 'I want to live abroad.', "Je veux vivre à l'étranger."),
    w('a name', 'un nom', '🏷️', 'My name is Emma.', "Je m'appelle Emma.")
  ],
  'prepositions-place': [
    w('a floor', 'un étage ; le sol', '🏢', 'Which floor is it?', "C'est à quel étage ?"),
    w('a station', 'une gare', '🚉', 'The station is near here.', "La gare est près d'ici."),
    w('a key', 'une clé', '🔑', 'Where is my key?', 'Où est ma clé ?'),
    w('a bag', 'un sac', '👜', 'This bag is heavy.', 'Ce sac est lourd.'),
    w('home', 'la maison, chez soi', '🏠', 'I go home at six.', 'Je rentre chez moi à six heures.'),
    w('tonight', 'ce soir', '🌙', 'I am free tonight.', 'Je suis libre ce soir.'),
    w('until', "jusqu'à", '⏳', 'I work until six.', "Je travaille jusqu'à six heures."),
    w('to follow', 'suivre', '👣', 'I follow this brand.', 'Je suis cette marque.')
  ],
  'past-simple': [
    w('yesterday', 'hier', '⬅️', 'Yesterday was Monday.', "Hier, c'était lundi."),
    w('last week', 'la semaine dernière', '📅', 'I was ill last week.', "J'étais malade la semaine dernière."),
    w('ago', 'il y a (dans le passé)', '⏪', 'I started two years ago.', "J'ai commencé il y a deux ans.", "Se place **après** la durée : two years **ago**."),
    w('to finish', 'finir', '🏁', 'I finish at six.', 'Je finis à six heures.'),
    w('to meet', 'rencontrer, retrouver', '🤝', 'I meet new people every day.', 'Je rencontre de nouvelles personnes tous les jours.'),
    w('to buy', 'acheter', '🛒', 'I buy bread every day.', "J'achète du pain tous les jours."),
    w('to move', 'déménager ; bouger', '🚚', 'We move in June.', 'Nous déménageons en juin.'),
    w('to launch', 'lancer (un produit, une campagne)', '🚀', 'We launch the product today.', "Nous lançons le produit aujourd'hui.")
  ],
  'past-did': [
    w('to see', 'voir', '👀', 'I see the sea.', 'Je vois la mer.'),
    w('to say', 'dire', '💬', 'They say yes.', 'Ils disent oui.'),
    w('to sign', 'signer', '✍️', 'Sign here, please.', "Signez ici, s'il vous plaît."),
    w('the news', "les nouvelles, l'actualité", '📰', 'The news is good.', 'Les nouvelles sont bonnes.', "Toujours au singulier : the news **is**."),
    w('time', 'du temps', '⏳', 'I need time.', "J'ai besoin de temps."),
    w('a contract', 'un contrat', '📄', 'The contract is ready.', 'Le contrat est prêt.'),
    w('a jacket', 'une veste', '🧥', 'I like your jacket.', "J'aime ta veste."),
    w('last night', 'hier soir, cette nuit', '🌙', 'It was cold last night.', 'Il faisait froid hier soir.')
  ],
  comparatives: [
    w('cheap', 'pas cher', '👍', 'This hotel is cheap.', "Cet hôtel n'est pas cher."),
    w('expensive', 'cher', '💸', 'This hotel is expensive.', 'Cet hôtel est cher.'),
    w('easy', 'facile', '🙂', 'This exercise is easy.', 'Cet exercice est facile.'),
    w('long', 'long', '📏', 'The film is long.', 'Le film est long.'),
    w('young', 'jeune', '🧒', 'They are young.', 'Ils sont jeunes.'),
    w('the weather', 'le temps (la météo)', '⛅', 'The weather is bad.', 'Il fait mauvais.', "Le temps qui **passe** se dit time."),
    w('than', 'que (pour comparer)', '⚖️', 'He is older than me.', 'Il est plus âgé que moi.', "Avec un **a** : then veut dire « ensuite »."),
    w('the previous one', 'le précédent', '⏮️', 'I prefer the previous one.', 'Je préfère le précédent.')
  ],
  future: [
    w('to apply for', 'postuler à', '📝', 'I want to apply for this job.', 'Je veux postuler à ce travail.'),
    w('to rain', 'pleuvoir', '🌧️', 'It is going to rain.', 'Il va pleuvoir.'),
    w('to think', 'penser, croire', '💭', 'I think it is true.', "Je pense que c'est vrai."),
    w('to learn', 'apprendre', '📚', 'I learn English every day.', "J'apprends l'anglais tous les jours."),
    w('to promise', 'promettre', '🤞', 'I promise.', 'Je promets.'),
    w('to worry', "s'inquiéter", '😟', "Don't worry.", "Ne t'inquiète pas."),
    w('next year', "l'année prochaine", '📅', 'She starts next year.', "Elle commence l'année prochaine."),
    w('a cloud', 'un nuage', '☁️', 'Look at that cloud.', 'Regarde ce nuage.')
  ],
  quantifiers: [
    w('much', 'beaucoup de (qui ne se compte pas)', '💧', "I don't have much money.", "Je n'ai pas beaucoup d'argent."),
    w('many', 'beaucoup de (qui se compte)', '🔢', "I don't have many friends here.", "Je n'ai pas beaucoup d'amis ici."),
    w('a lot of', 'beaucoup de (les deux)', '📚', 'I have a lot of work.', "J'ai beaucoup de travail."),
    w('a few', 'quelques', '🤏', 'I have a few questions.', "J'ai quelques questions."),
    w('a little', 'un peu de', '💧', 'I speak a little Spanish.', "Je parle un peu espagnol."),
    w('advice', 'des conseils', '💡', 'Thanks for your advice.', 'Merci pour tes conseils.', "Jamais de -s : **some advice**."),
    w('feedback', 'des retours, un avis', '💬', 'I need your feedback.', "J'ai besoin de ton avis.", "Jamais de -s."),
    w('a follower', 'un abonné', '👤', 'I have a new follower.', "J'ai un nouvel abonné.")
  ],
  frequency: [
    w('always', 'toujours', '💯', 'I always eat breakfast.', 'Je prends toujours un petit-déjeuner.'),
    w('usually', "d'habitude", '🔁', 'I usually work at home.', "D'habitude, je travaille chez moi."),
    w('often', 'souvent', '📈', 'We often eat pasta.', 'Nous mangeons souvent des pâtes.'),
    w('sometimes', 'parfois', '🎲', 'I sometimes work late.', 'Je travaille parfois tard.'),
    w('never', 'jamais', '🚫', 'I never drink tea.', 'Je ne bois jamais de thé.', "Le verbe reste positif : I **never** drink, sans don't."),
    w('on time', "à l'heure", '⏰', 'The train is on time.', "Le train est à l'heure."),
    w('well', 'bien', '👍', 'You speak well.', 'Tu parles bien.'),
    w('meat', 'de la viande', '🥩', 'They eat meat.', 'Ils mangent de la viande.')
  ],
  modals: [
    w('must', 'devoir (obligation forte)', '❗', 'You must stop.', "Tu dois t'arrêter."),
    w('to have to', 'devoir, être obligé de', '📌', 'I have to go.', "Je dois y aller."),
    w('should', 'devrais, devrait (conseil)', '💡', 'You should rest.', 'Tu devrais te reposer.'),
    w('to smoke', 'fumer', '🚬', 'They smoke outside.', 'Ils fument dehors.'),
    w('forbidden', 'interdit', '⛔', 'It is forbidden.', "C'est interdit."),
    w('to stay', 'rester', '🏠', 'I want to stay here.', 'Je veux rester ici.'),
    w('to wear', 'porter (un vêtement)', '👕', 'I wear glasses.', 'Je porte des lunettes.'),
    w('to bring', 'apporter', '🎒', 'You can bring a friend.', 'Tu peux amener un ami.')
  ],
  'possessive-s': [
    w('a brother', 'un frère', '👦', 'I have one brother.', "J'ai un frère."),
    w('parents', 'les parents (père et mère)', '👨‍👩‍👧', 'My parents are in Nantes.', 'Mes parents sont à Nantes.'),
    w('a manager', 'un responsable', '👔', 'My manager is on holiday.', 'Mon responsable est en vacances.'),
    w('a client', 'un client', '🤝', 'The client is happy.', 'Le client est content.'),
    w('a toy', 'un jouet', '🧸', 'This toy is broken.', 'Ce jouet est cassé.'),
    w('the end', 'la fin', '🔚', 'This is the end.', "C'est la fin."),
    w('a user', 'un utilisateur', '👤', 'We have a new user.', 'Nous avons un nouvel utilisateur.'),
    w('to change', 'changer', '🔄', 'I want to change my password.', 'Je veux changer mon mot de passe.')
  ],
  'phrasal-verbs': [
    w('up', 'vers le haut', '⬆️', 'Look up!', 'Regarde en haut !', "Collé à un verbe, il en change le sens : **set up**."),
    w('down', 'vers le bas', '⬇️', 'Sit down, please.', "Assieds-toi, s'il te plaît."),
    w('out', 'dehors, vers l’extérieur', '🚪', 'Go out!', 'Sors !'),
    w('off', 'éteint ; qui s’éloigne', '📴', 'My phone is off.', 'Mon téléphone est éteint.'),
    w('to offer', 'proposer, offrir', '🎁', 'They offer good jobs.', 'Ils proposent de bons emplois.'),
    w('in charge of', 'responsable de', '🧑‍💼', 'She is in charge of the project.', 'Elle est responsable du projet.'),
    w('a training', 'une formation', '🎓', 'The training is online.', 'La formation est en ligne.'),
    w('to hear from', 'avoir des nouvelles de', '📨', 'I want to hear from you.', 'Je veux avoir de tes nouvelles.')
  ]
};
