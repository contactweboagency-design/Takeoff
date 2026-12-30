import { fill, mcq } from './build.js';
import { reading, type Reading } from './reading-build.js';
import { SERIAL_READINGS } from './serials.js';
import type { Unit } from './types';

export type { Gloss, Reading } from './reading-build.js';

// Lecture : mini-histoires en anglais facile et « anglais du web » (posts, pubs, articles, offres).
// Les mots du glossaire sont soulignés : on les touche pour voir l'explication.
// Les questions deviennent une unité (id « read-… ») : ajoute les nouvelles questions EN FIN de liste.

export const STORIES: Reading[] = [
  reading({
    id: 'story-arrival',
    kind: 'story',
    level: 'A1',
    emoji: '🛬',
    title: 'Arrivée à Dublin',
    subtitle: 'Le premier jour de Luc en Irlande',
    summary: "Luc arrive à Dublin, prend le bus jusqu'au centre et rencontre sa colocataire, Aoife.",
    paragraphs: [
      "Luc lands in Dublin on a rainy Monday morning. He is tired but very happy. He takes his suitcase and walks to the bus stop.",
      "The bus driver is friendly. \"Where are you going?\" he asks. \"To the city centre, please,\" says Luc. The ticket costs eight euros.",
      "Forty minutes later, Luc arrives at his new flat. His flatmate, Aoife, opens the door. \"Hi! You must be Luc. Come in, I'll put the kettle on!\"",
      "They drink tea in the small kitchen. Aoife works in a tech company. She gives Luc some advice: \"Always carry an umbrella here!\""
    ],
    glossary: {
      lands: { fr: 'atterrit', note: "**to land** = atterrir. Décoller = to take off." },
      rainy: { fr: 'pluvieux', note: "rain (pluie) + y → rainy. Pareil : sun → sunny." },
      tired: { fr: 'fatigué' },
      suitcase: { fr: 'valise' },
      'bus stop': { fr: 'arrêt de bus' },
      'bus driver': { fr: 'chauffeur de bus' },
      friendly: { fr: 'sympathique, aimable', note: "Faux ami possible : friendly ≠ « ami ». C'est un adjectif." },
      'city centre': { fr: 'centre-ville', note: "Orthographe US : city center, ou downtown." },
      flatmate: { fr: 'colocataire' },
      'you must be': { fr: 'tu dois être', note: "**must** pour une déduction : tu es sûrement Luc." },
      "i'll put the kettle on": { fr: 'je mets la bouilloire en route', note: "Expression typique : on propose un thé pour accueillir." },
      advice: { fr: 'des conseils', note: "Indénombrable : some advice, jamais « an advice »." },
      'carry an umbrella': { fr: 'avoir un parapluie sur soi' }
    },
    questions: [
      mcq('Quel temps fait-il quand Luc arrive ?', ['Il fait beau.', 'Il pleut.', 'Il neige.'], 1, "« on a **rainy** Monday morning » : un lundi matin pluvieux."),
      mcq('Comment Luc va-t-il au centre-ville ?', ['En taxi', 'En bus', 'À pied'], 1, "Il marche jusqu'à **the bus stop** et prend le bus."),
      mcq('Combien coûte le billet ?', ['8 €', '18 €', '40 €'], 0, "« The ticket costs **eight** euros. » Quarante (forty), c'est la durée du trajet en minutes."),
      mcq('Qui est Aoife ?', ['La conductrice du bus', 'La colocataire de Luc', 'Sa responsable'], 1, "« His **flatmate**, Aoife » : sa colocataire."),
      mcq('Quel conseil donne Aoife ?', ['Toujours prendre un parapluie', 'Ne jamais prendre le bus', 'Boire du café'], 0, "« Always **carry an umbrella** here! »"),
      fill('Luc ___ in Dublin on Monday. (atterrit)', 'lands', "Atterrir → **land**, avec un s à la 3e personne du présent.")
    ]
  }),

  reading({
    id: 'story-breakfast',
    kind: 'story',
    level: 'A1',
    emoji: '🍳',
    title: 'Le petit-déjeuner anglais',
    subtitle: 'Un samedi matin avec Aoife',
    summary: "Samedi matin, Luc a faim. Aoife l'emmène dans un café. L'assiette est énorme !",
    paragraphs: [
      "It is Saturday morning. It is nine o'clock. Luc is in the kitchen. He is hungry, but there is no bread and no milk.",
      "\"Come with me,\" says Aoife. \"There is a café next to the park.\" They put on their coats. It is cold, but it is sunny.",
      "In the café, Luc looks at the menu. \"What is a full breakfast?\" he asks. \"It is big!\" says Aoife. \"Eggs, sausages, beans, tomatoes and toast.\"",
      "Luc is surprised. \"Beans? In the morning?\" He tries one. Then he eats everything. \"It is very good,\" he says. \"But now I need to sleep!\""
    ],
    glossary: {
      hungry: { fr: 'qui a faim', note: "On dit « he **is** hungry » : avoir faim se dit avec **be**." },
      'there is no': { fr: "il n'y a pas de", note: "there is **no** milk = il n'y a pas de lait." },
      'next to': { fr: 'à côté de' },
      'put on': { fr: 'mettent, enfilent', note: "**to put on** a coat = mettre un manteau." },
      sunny: { fr: 'ensoleillé' },
      sausages: { fr: 'des saucisses' },
      beans: { fr: 'des haricots', note: "Ici, des haricots blancs à la sauce tomate : **baked beans**." },
      toast: { fr: 'du pain grillé' },
      surprised: { fr: 'surpris' },
      tries: { fr: 'goûte, essaie', note: "**to try** → he tr**ies** : le y devient ies." },
      everything: { fr: 'tout' },
      'i need to': { fr: "j'ai besoin de" }
    },
    questions: [
      mcq('Quel jour sommes-nous ?', ['Vendredi', 'Samedi', 'Dimanche'], 1, "« It is **Saturday** morning. »"),
      mcq('Pourquoi Luc ne mange-t-il pas à la maison ?', ["Il n'y a ni pain ni lait.", 'Il est en retard.', "Il n'a pas faim."], 0, "« there is **no bread and no milk** »."),
      mcq('Où est le café ?', ['À côté du parc', 'En face de la gare', 'Dans le parc'], 0, "« a café **next to the park** »."),
      mcq("Qu'est-ce qui surprend Luc ?", ['Les œufs', 'Les haricots le matin', 'Le prix'], 1, "« **Beans**? In the morning? »"),
      fill('Luc ___ hungry. (avoir faim)', 'is', "Avoir faim → **be** hungry : he **is** hungry.")
    ]
  }),

  reading({
    id: 'story-lost-phone',
    kind: 'story',
    level: 'A1',
    emoji: '📱',
    title: 'Où est mon téléphone ?',
    subtitle: 'Luc cherche partout, et il est en retard',
    summary: "Luc est en retard et ne trouve plus son téléphone. Aoife l'appelle, et le téléphone sonne… dans le frigo.",
    paragraphs: [
      "It is Monday morning. Luc has a meeting at nine. It is half past eight, and he can't find his phone.",
      "He looks on the table. He looks under the bed. He looks in his bag. There are two keys, a book and an apple, but there is no phone.",
      "\"What's your number?\" asks Aoife. \"I can call you.\" She calls. They listen. They hear music, but where is it?",
      "The music is in the kitchen. Luc opens the fridge. His phone is next to the milk! \"I was very tired last night,\" he says.",
      "Aoife laughs. \"Good morning, Luc. Now run! Your bus is here.\""
    ],
    glossary: {
      meeting: { fr: 'réunion' },
      'half past eight': { fr: 'huit heures et demie' },
      "can't find": { fr: 'ne trouve pas', note: "**can't** + verbe : he can't find = il n'arrive pas à trouver." },
      'looks under': { fr: 'regarde sous', note: "look **on** = sur, **under** = sous, **in** = dans." },
      keys: { fr: 'clés' },
      hear: { fr: 'entendent', note: "**listen** = écouter (exprès), **hear** = entendre." },
      fridge: { fr: 'frigo' },
      'next to': { fr: 'à côté de' },
      'last night': { fr: 'hier soir' },
      laughs: { fr: 'rit' },
      run: { fr: 'cours !' }
    },
    questions: [
      mcq('À quelle heure est la réunion ?', ['8 h 30', '9 h', '9 h 30'], 1, "« Luc has a meeting **at nine** ». 8 h 30 (half past eight), c'est l'heure qu'il est."),
      mcq("Qu'y a-t-il dans son sac ?", ['Son téléphone', 'Deux clés, un livre et une pomme', 'Du lait'], 1, "« There are **two keys, a book and an apple** »."),
      mcq('Que fait Aoife pour aider Luc ?', ['Elle appelle son numéro.', 'Elle cherche sous le lit.', 'Elle lui prête son téléphone.'], 0, "« I can **call** you. »"),
      mcq('Où est le téléphone ?', ['Dans la chambre', 'Dans le sac', 'Dans le frigo'], 2, "« Luc opens the **fridge**. His phone is next to the milk! »"),
      fill("Luc ___ find his phone. (ne peut pas)", ["can't", 'cannot'], "Ne pas pouvoir → **can't** + verbe sans to.")
    ]
  }),

  reading({
    id: 'story-new-friend',
    kind: 'story',
    level: 'A1',
    emoji: '⚽',
    title: 'Un nouvel ami',
    subtitle: 'Au parc, un dimanche après-midi',
    summary: "Au parc, Luc rencontre Ben, qui a besoin d'un joueur. Luc ne joue pas bien au football, mais il se fait un ami.",
    paragraphs: [
      "It is Sunday afternoon. Luc is in the park. He is reading a book, but he is a little sad. He doesn't have many friends in Dublin.",
      "A ball stops next to his foot. \"Sorry!\" says a tall man. \"Do you play football? We need one more player.\"",
      "\"I'm not very good,\" says Luc. \"No problem,\" says the man. \"We are bad too! My name is Ben.\"",
      "They play for an hour. Luc's team loses, but everybody is happy. After the game, they drink orange juice on the grass.",
      "\"We play every Sunday at three,\" says Ben. \"Do you want to come next week?\" Luc smiles. \"Yes, please!\""
    ],
    glossary: {
      'a little sad': { fr: 'un peu triste' },
      many: { fr: 'beaucoup de', note: "**many** + choses qu'on compte : many friends." },
      ball: { fr: 'ballon' },
      foot: { fr: 'pied', note: "Pluriel irrégulier : one foot, two **feet**." },
      tall: { fr: 'grand', note: "**tall** pour la taille d'une personne, **big** pour une chose." },
      'one more player': { fr: 'un joueur de plus' },
      too: { fr: 'aussi', note: "**too** se met à la fin de la phrase." },
      loses: { fr: 'perd', note: "**to lose** = perdre. Le contraire : to win." },
      everybody: { fr: 'tout le monde', note: "Singulier en anglais : everybody **is** happy." },
      grass: { fr: 'herbe' },
      'next week': { fr: 'la semaine prochaine' },
      smiles: { fr: 'sourit' }
    },
    questions: [
      mcq('Pourquoi Luc est-il un peu triste ?', ["Il a peu d'amis à Dublin.", 'Il a perdu son livre.', 'Il pleut.'], 0, "« He **doesn't have many friends** in Dublin »."),
      mcq('Que veut Ben ?', ['Un joueur de plus', 'Un verre de jus', 'Son livre'], 0, "« We need **one more player** »."),
      mcq("L'équipe de Luc :", ['gagne', 'perd', 'ne joue pas'], 1, "« Luc's team **loses** » : to lose = perdre."),
      mcq('Quand jouent-ils ?', ['Tous les dimanches à 15 h', 'Tous les samedis à 15 h', 'Tous les dimanches à 13 h'], 0, "« every **Sunday** at **three** »."),
      fill('We play ___ Sunday at three. (chaque)', 'every', "Chaque, tous les → **every** + singulier : every Sunday.")
    ]
  }),

  reading({
    id: 'story-first-day',
    kind: 'story',
    level: 'A2',
    emoji: '🏢',
    title: 'Premier jour au bureau',
    subtitle: 'Nouvelle équipe, nouveaux mots',
    summary: "Premier jour de Luc dans l'agence : il rencontre son équipe, se perd dans les mots et ose demander de répéter.",
    paragraphs: [
      "On his first day, Luc arrives at the office at nine o'clock sharp. The receptionist gives him a badge and shows him to his desk.",
      "His manager, Niamh, introduces him to the team. \"This is Luc, our new marketing assistant. He's joining us from France for a year.\" Everyone smiles and says hello.",
      "At ten, there is a meeting. People speak very fast. Luc hears words like \"KPIs\", \"deadline\" and \"brief\". He feels a bit lost, so he takes notes.",
      "After the meeting, he asks his colleague Sam: \"Sorry, could you explain what a brief is?\" Sam is happy to help: \"It's a short document that explains what the client wants.\"",
      "At the end of the day, Luc is exhausted, but proud. He learnt a lot of new words, and he wasn't afraid to ask questions."
    ],
    glossary: {
      sharp: { fr: 'pile (à l’heure)', note: "at nine o'clock **sharp** = à 9 h pile." },
      receptionist: { fr: 'hôte ou hôtesse d’accueil' },
      'shows him to his desk': { fr: "l'accompagne jusqu'à son bureau" },
      introduces: { fr: 'présente (quelqu’un)', note: "**to introduce** = présenter une personne. Faux ami : introduire = to insert." },
      'joining us': { fr: 'nous rejoint' },
      kpis: { fr: 'indicateurs clés de performance', note: "KPI = Key Performance Indicator. Prononcé « kay-pee-aïe »." },
      deadline: { fr: 'date limite' },
      brief: { fr: 'brief, cahier des charges court' },
      'feels a bit lost': { fr: 'se sent un peu perdu' },
      'takes notes': { fr: 'prend des notes' },
      'happy to help': { fr: 'ravi d’aider' },
      exhausted: { fr: 'épuisé' },
      proud: { fr: 'fier' },
      learnt: { fr: 'a appris', note: "Prétérit de learn : **learnt** (UK) ou **learned** (US et UK)." },
      afraid: { fr: 'qui a peur', note: "**be afraid to** + verbe = avoir peur de." }
    },
    questions: [
      mcq('À quelle heure Luc arrive-t-il ?', ['À 9 h pile', 'Vers 10 h', 'En retard'], 0, "« at nine o'clock **sharp** » = à 9 h pile."),
      mcq('Quel est le poste de Luc ?', ['Manager', 'Marketing assistant', 'Receptionist'], 1, "« our new **marketing assistant** »."),
      mcq('Que fait Luc pendant la réunion ?', ['Il dort.', 'Il prend des notes.', 'Il présente un projet.'], 1, "« he **takes notes** »."),
      mcq('Qu’est-ce qu’un « brief » d’après Sam ?', ['Un petit-déjeuner', 'Un document court qui explique ce que veut le client', 'Une réunion rapide'], 1, "« a short document that explains what the client wants »."),
      mcq('Comment se sent Luc à la fin de la journée ?', ['Triste et en colère', 'Épuisé mais fier', 'Malade'], 1, "« **exhausted**, but **proud** »."),
      mcq('La leçon de l’histoire :', ['Il ne faut jamais parler.', 'Oser poser des questions aide à apprendre.', 'Les réunions sont inutiles.'], 1, "Luc « wasn't afraid to ask questions » : c'est la clé pour progresser.")
    ]
  }),

  reading({
    id: 'story-flat-hunt',
    kind: 'story',
    level: 'A2',
    emoji: '🏠',
    title: 'La chasse à l’appart',
    subtitle: 'Trois visites, une bonne surprise',
    summary: "Luc visite trois appartements à Manchester : trop cher, trop loin, puis le bon.",
    paragraphs: [
      "Luc needs a new flat in Manchester. He looks at ads online every evening. On Saturday, he has three viewings.",
      "The first flat is beautiful, but the rent is too high: 1,200 pounds a month, and bills are not included. \"No way,\" thinks Luc.",
      "The second flat is cheap, but it's very far from the city centre. The journey to work takes an hour and a half. Too long!",
      "The third flat is small but bright, and it's close to a tram stop. The landlady is kind. \"The deposit is one month's rent, and you can move in next week.\"",
      "Luc doesn't hesitate. \"I'll take it!\" He signs the lease the same day and calls his mum to tell her the good news."
    ],
    glossary: {
      ads: { fr: 'annonces', note: "ad = advertisement : une pub, ou une petite annonce." },
      viewings: { fr: 'visites (d’un logement)' },
      rent: { fr: 'loyer' },
      'too high': { fr: 'trop élevé' },
      bills: { fr: 'factures, charges' },
      'not included': { fr: 'pas compris' },
      'no way': { fr: 'hors de question' },
      cheap: { fr: 'pas cher', note: "Contraire : expensive." },
      journey: { fr: 'trajet', note: "Faux ami : journey ≠ journée (a day)." },
      bright: { fr: 'lumineux' },
      'tram stop': { fr: 'arrêt de tram' },
      landlady: { fr: 'propriétaire (femme)' },
      deposit: { fr: 'caution' },
      'move in': { fr: 'emménager' },
      "i'll take it": { fr: 'je le prends' },
      lease: { fr: 'bail' }
    },
    questions: [
      mcq('Combien d’appartements Luc visite-t-il samedi ?', ['Deux', 'Trois', 'Quatre'], 1, "« he has **three** viewings »."),
      mcq('Quel est le problème du premier appartement ?', ['Il est trop loin.', 'Il est trop cher.', 'Il est sale.'], 1, "« the rent is **too high** »."),
      mcq('Quel est le problème du deuxième ?', ['Il est trop loin du centre.', 'Il est trop petit.', 'La propriétaire est méchante.'], 0, "« very **far** from the city centre » : 1 h 30 de trajet."),
      mcq('Pourquoi Luc choisit le troisième ?', ['Il est grand et luxueux.', 'Il est lumineux et près du tram.', 'Il est gratuit.'], 1, "« small but **bright**, and **close to a tram stop** »."),
      mcq('Combien coûte la caution ?', ['Un mois de loyer', 'Deux mois de loyer', 'Rien'], 0, "« The **deposit** is one month's rent »."),
      fill('He signs the ___ the same day. (bail)', 'lease', "Le bail → **the lease**.")
    ]
  }),

  reading({
    id: 'story-coffee',
    kind: 'story',
    level: 'A1',
    emoji: '☕',
    title: 'Un café, s’il vous plaît',
    subtitle: 'Commander dans un coffee shop à Londres',
    summary: "Luc commande un café à Londres et découvre qu'on lui demande son prénom… et qu'il faut choisir la taille.",
    paragraphs: [
      "Luc goes into a coffee shop near his office in London. There is a long queue, so he waits.",
      "\"Hi! What can I get you?\" asks the barista. \"A latte, please,\" says Luc. \"Small, medium or large?\" \"Medium, please.\"",
      "\"Anything else?\" \"No, thanks.\" \"Can I have your name?\" Luc is surprised. In France, nobody asks for your name! \"Luc,\" he says.",
      "Five minutes later, the barista calls: \"Latte for Luke!\" Luc laughs. His name is spelled wrong, but the coffee is delicious."
    ],
    glossary: {
      'coffee shop': { fr: 'café (l’endroit)' },
      queue: { fr: "file d'attente", note: "UK : **queue** (prononcé « kiou »). US : **line**." },
      waits: { fr: 'attend', note: "**to wait** = attendre. Faux ami : to attend = assister à." },
      'what can i get you': { fr: 'qu’est-ce que je vous sers ?' },
      medium: { fr: 'moyen' },
      'anything else': { fr: 'autre chose ?' },
      surprised: { fr: 'surpris' },
      nobody: { fr: 'personne (aucune personne)' },
      laughs: { fr: 'rit', note: "Prononcé « larfs » (UK). Le gh se dit f." },
      'spelled wrong': { fr: 'mal orthographié', note: "**to spell** = épeler, écrire un mot." }
    },
    questions: [
      mcq('Pourquoi Luc attend-il ?', ['Le café est fermé.', 'Il y a une longue file.', 'Il attend un ami.'], 1, "« There is a long **queue** »."),
      mcq('Quelle taille choisit-il ?', ['Small', 'Medium', 'Large'], 1, "« **Medium**, please. »"),
      mcq('Qu’est-ce qui surprend Luc ?', ['Le prix', 'On lui demande son prénom.', 'Le café est froid.'], 1, "« Can I have your name? » : en France, on ne le demande pas."),
      mcq('Quel est le problème avec le gobelet ?', ['Son prénom est mal écrit.', 'Ce n’est pas sa boisson.', 'Il est vide.'], 0, "« His name is **spelled wrong** » : Luke au lieu de Luc."),
      mcq('« What can I get you? » veut dire :', ['Qu’est-ce que je vous sers ?', 'Où êtes-vous ?', 'Vous payez comment ?'], 0, "Formule typique du serveur ou du barista.")
    ]
  }),

  reading({
    id: 'story-pitch',
    kind: 'story',
    level: 'B1',
    emoji: '🎤',
    title: 'Le grand pitch',
    subtitle: 'Luc présente sa première idée à un client',
    summary: "Luc présente sa première idée de campagne à une cliente. Il a peur, se prépare, et ça marche.",
    paragraphs: [
      "Three months after arriving, Luc has to pitch an idea to a client for the first time. The brand sells reusable water bottles, and they want to reach students.",
      "The night before, Luc can't sleep. He rehearses his presentation again and again in front of the mirror. His flatmate listens and gives him feedback.",
      "In the meeting room, his hands are shaking. But he takes a deep breath and starts: \"Our idea is simple: a TikTok challenge where students show how they reduce plastic.\"",
      "The client asks tough questions about the budget and how they will measure success. Luc answers calmly: \"We'll track views, shares and sales codes.\"",
      "At the end, the client smiles. \"I love it. Let's go for it!\" Back at the office, Niamh says: \"Well done, Luc. You nailed it.\""
    ],
    glossary: {
      'to pitch': { fr: 'présenter (une idée, pour convaincre)' },
      reusable: { fr: 'réutilisable' },
      'to reach': { fr: 'toucher, atteindre (une cible)' },
      rehearses: { fr: 'répète (une présentation)', note: "Faux ami : répéter un mot = to repeat ; répéter un spectacle = to rehearse." },
      'again and again': { fr: 'encore et encore' },
      feedback: { fr: 'retour, avis' },
      shaking: { fr: 'tremblent' },
      'takes a deep breath': { fr: 'prend une grande inspiration' },
      challenge: { fr: 'défi' },
      tough: { fr: 'difficiles, coriaces', note: "Prononcé « teuf »." },
      'measure success': { fr: 'mesurer le succès' },
      calmly: { fr: 'calmement' },
      'track views': { fr: 'suivre les vues' },
      "let's go for it": { fr: 'allons-y, on fonce' },
      'you nailed it': { fr: 'tu as assuré', note: "Familier : **to nail it** = réussir parfaitement." }
    },
    questions: [
      mcq('Que vend la marque cliente ?', ['Des gourdes réutilisables', 'Des vêtements', 'Des téléphones'], 0, "« reusable water bottles » = des gourdes réutilisables."),
      mcq('Que fait Luc la veille ?', ['Il sort en soirée.', 'Il répète sa présentation.', 'Il annule la réunion.'], 1, "« He **rehearses** his presentation again and again »."),
      mcq('Quelle est l’idée de Luc ?', ['Une pub à la télé', 'Un challenge TikTok sur la réduction du plastique', 'Des affiches dans le métro'], 1, "« a TikTok **challenge** where students show how they reduce plastic »."),
      mcq('Comment Luc mesurera le succès ?', ['Avec des vues, partages et codes promo', 'Avec un sondage papier', 'Il ne le mesure pas'], 0, "« We'll **track** views, shares and sales codes. »"),
      mcq('« You nailed it! » veut dire :', ['Tu as cassé quelque chose.', 'Tu as parfaitement réussi.', 'Tu dois recommencer.'], 1, "Familier : **nail it** = réussir parfaitement."),
      mcq('« Rehearse » et « repeat » :', ['C’est la même chose.', 'Rehearse = répéter une présentation, repeat = redire', 'Rehearse = écouter'], 1, "On **rehearses** un spectacle ou une présentation ; on **repeats** un mot ou une phrase.")
    ]
  }),

  reading({
    id: 'story-weekend',
    kind: 'story',
    level: 'A2',
    emoji: '🏔️',
    title: 'Un week-end à Édimbourg',
    subtitle: 'Train, château et pluie écossaise',
    summary: "Luc et deux collègues passent un week-end à Édimbourg : train raté, château, et une soirée au pub.",
    paragraphs: [
      "Last weekend, Luc went to Edinburgh with two colleagues, Sam and Priya. They booked their train tickets a month in advance because it was cheaper.",
      "On Saturday morning, they almost missed the train! Sam couldn't find his ticket on his phone. They ran to the platform and got on just in time.",
      "In Edinburgh, they visited the castle and walked up a hill called Arthur's Seat. The view was amazing, but the wind was very strong.",
      "In the evening, they went to a pub with live music. Luc tried haggis, a traditional Scottish dish. \"It's better than I expected!\" he said.",
      "On Sunday, it rained all day, so they stayed in a café and played cards. Luc thinks it was one of the best weekends of his life."
    ],
    glossary: {
      'last weekend': { fr: 'le week-end dernier', note: "Avec **last**, on utilise le prétérit : went, visited." },
      booked: { fr: 'ont réservé' },
      'in advance': { fr: "à l'avance" },
      cheaper: { fr: 'moins cher', note: "Comparatif de cheap : cheap**er**." },
      'almost missed': { fr: 'ont failli rater' },
      platform: { fr: 'quai' },
      'just in time': { fr: 'juste à temps' },
      castle: { fr: 'château (fort)', note: "Le t ne se prononce pas : « KAA-sseul »." },
      hill: { fr: 'colline' },
      amazing: { fr: 'incroyable, magnifique' },
      'live music': { fr: 'musique live' },
      dish: { fr: 'plat' },
      'than i expected': { fr: "que ce que j'imaginais" },
      'played cards': { fr: 'ont joué aux cartes' }
    },
    questions: [
      mcq('Pourquoi ont-ils réservé un mois à l’avance ?', ['C’était moins cher.', 'C’était obligatoire.', 'Ils avaient peur.'], 0, "« because it was **cheaper** »."),
      mcq('Que s’est-il passé samedi matin ?', ['Ils ont raté le train.', 'Ils ont failli rater le train.', 'Le train était annulé.'], 1, "« they **almost missed** the train » : ils ont failli le rater."),
      mcq('Qu’ont-ils visité ?', ['Un musée et un zoo', 'Le château et une colline', 'Un stade'], 1, "« the **castle** » et « a **hill** called Arthur's Seat »."),
      mcq('Qu’a pensé Luc du haggis ?', ['C’était meilleur que prévu.', 'C’était horrible.', 'Il n’y a pas goûté.'], 0, "« It's better than I expected! »"),
      mcq('Qu’ont-ils fait dimanche ?', ['Une randonnée', 'Ils sont restés dans un café à jouer aux cartes.', 'Ils sont rentrés tôt.'], 1, "« it rained all day, so they stayed in a café and **played cards** »."),
      fill('Last weekend, Luc ___ to Edinburgh. (est allé)', 'went', "Avec **last weekend**, on utilise le prétérit : go → **went**.")
    ]
  })
];
// Du plus facile au plus dur, quel que soit l'ordre d'écriture.
STORIES.sort((a, b) => a.level.localeCompare(b.level));

export const WEB_TEXTS: Reading[] = [
  reading({
    id: 'web-linkedin-job',
    kind: 'web',
    level: 'A2',
    emoji: '💼',
    source: 'Post LinkedIn',
    title: '« I’m thrilled to announce… »',
    subtitle: 'Le post classique du nouveau job',
    summary: "Un post LinkedIn typique pour annoncer un nouveau poste : les formules à comprendre et à réutiliser.",
    paragraphs: [
      "🎉 I'm thrilled to announce that I'm starting a new position as Social Media Manager at BrightWave Agency!",
      "After two amazing years at Bloom Studio, it's time for a new challenge. I'm grateful to my former team for their support and everything they taught me.",
      "In my new role, I'll be leading the content strategy for international clients. I can't wait to get started!",
      "Huge thanks to everyone who helped me along the way. Let's connect! 🚀\n#NewJob #SocialMedia #Marketing"
    ],
    glossary: {
      thrilled: { fr: 'ravi, très heureux', note: "Plus fort que happy. Typique de LinkedIn." },
      'to announce': { fr: 'annoncer' },
      position: { fr: 'poste' },
      challenge: { fr: 'défi' },
      grateful: { fr: 'reconnaissant' },
      former: { fr: 'ancien (précédent)', note: "**my former team** = mon ancienne équipe." },
      support: { fr: 'soutien', note: "Faux ami : support = soutien, pas « supporter »." },
      taught: { fr: 'ont appris (enseigné)', note: "Prétérit de **teach** (enseigner)." },
      role: { fr: 'poste, rôle' },
      'leading the content strategy': { fr: 'piloter la stratégie de contenu' },
      "can't wait": { fr: "j'ai hâte", note: "**I can't wait to** + verbe = j'ai hâte de." },
      'huge thanks': { fr: 'un immense merci' },
      'along the way': { fr: 'tout au long du chemin' },
      "let's connect": { fr: 'connectons-nous (ajoute-moi)' }
    },
    questions: [
      mcq('Quel est le nouveau poste ?', ['Social Media Manager', 'Graphic Designer', 'CEO'], 0, "« a new position as **Social Media Manager** »."),
      mcq('« I’m thrilled » veut dire :', ['Je suis inquiet', 'Je suis ravi', 'Je suis fatigué'], 1, "**Thrilled** = ravi, très enthousiaste."),
      mcq('« My former team » =', ['ma future équipe', 'mon ancienne équipe', 'mon équipe de foot'], 1, "**Former** = ancien, précédent."),
      mcq('Que fera la personne dans son nouveau poste ?', ['Piloter la stratégie de contenu', 'Faire la comptabilité', 'Recruter'], 0, "« leading the content strategy for international clients »."),
      mcq('« I can’t wait to get started » =', ['Je ne peux pas attendre, je pars.', "J'ai hâte de commencer.", 'Je ne veux pas commencer.'], 1, "**I can't wait to** = j'ai hâte de. Utile pour ton propre post VIE !")
    ]
  }),

  reading({
    id: 'web-instagram-ad',
    kind: 'web',
    level: 'A2',
    emoji: '📱',
    source: 'Pub Instagram',
    title: 'Pub : « Limited edition »',
    subtitle: 'Décrypter les mots du marketing de vente',
    summary: "Une publicité Instagram pour des baskets : les mots qui poussent à acheter (limited, free shipping, code…).",
    paragraphs: [
      "✨ NEW DROP ✨ Meet the CloudRun 2.0: our lightest running shoe ever.",
      "Limited edition, only 500 pairs available. Once they're gone, they're gone!",
      "🚚 Free shipping on all orders over $50. Use code RUN15 for 15% off your first order.",
      "Tap the link in bio to shop now. Hurry, the offer ends Sunday at midnight! 👟"
    ],
    glossary: {
      drop: { fr: 'sortie (d’une nouvelle collection)', note: "Jargon de la mode et du streetwear." },
      lightest: { fr: 'la plus légère', note: "Superlatif de light : the light**est**." },
      ever: { fr: 'de tous les temps, jamais (fait)' },
      'limited edition': { fr: 'édition limitée' },
      available: { fr: 'disponible' },
      "once they're gone, they're gone": { fr: 'quand il n’y en a plus, il n’y en a plus', note: "Technique d'urgence (FOMO : fear of missing out)." },
      'free shipping': { fr: 'livraison gratuite', note: "UK : free delivery." },
      orders: { fr: 'commandes' },
      over: { fr: 'au-dessus de, de plus de' },
      off: { fr: 'de réduction', note: "**15% off** = -15 %." },
      'link in bio': { fr: 'lien dans la bio' },
      'shop now': { fr: 'achète maintenant' },
      hurry: { fr: 'dépêche-toi' },
      'the offer ends': { fr: "l'offre se termine" }
    },
    questions: [
      mcq('Quelle est la particularité de la CloudRun 2.0 ?', ['La plus légère de la marque', 'La moins chère', 'La plus lourde'], 0, "« our **lightest** running shoe **ever** »."),
      mcq('Combien de paires sont disponibles ?', ['50', '500', '15'], 1, "« only **500** pairs available »."),
      mcq('Quand la livraison est-elle gratuite ?', ['Toujours', 'Pour plus de 50 $ de commande', 'Jamais'], 1, "« Free shipping on all orders **over** $50 »."),
      mcq('« 15% off » veut dire :', ['15 % de frais en plus', '15 % de réduction', 'Fermé à 15 h'], 1, "**off** = de réduction : 15% off = -15 %."),
      mcq('Quelle technique marketing utilise « Hurry, the offer ends Sunday » ?', ['La preuve sociale', "L'urgence", "L'humour"], 1, "Créer l'**urgence** (FOMO) pousse à acheter vite.")
    ]
  }),

  reading({
    id: 'web-vie-offer',
    kind: 'web',
    level: 'B1',
    emoji: '🌍',
    source: 'Offre d’emploi',
    title: 'Offre : Marketing VIE à Dublin',
    subtitle: 'Lire une vraie offre d’emploi en anglais',
    summary: "Une offre d'emploi type pour un VIE marketing : missions, profil recherché, avantages.",
    paragraphs: [
      "Marketing & Communications Officer (VIE, 12 months), Dublin, Ireland",
      "About the role: You will support our EMEA marketing team in planning and executing multi-channel campaigns. You will create content for social media, manage our newsletter and track campaign performance.",
      "Requirements: Master's degree in marketing or communication. First experience in digital marketing (internship or work-study). Fluent French; professional working proficiency in English. Strong attention to detail and a team player.",
      "Nice to have: Experience with Canva, Meta Ads or HubSpot.",
      "What we offer: A dynamic, international environment, hybrid working (3 days in the office), and mentoring from senior marketers. Apply with your CV and a short cover letter."
    ],
    glossary: {
      officer: { fr: 'chargé (de mission)', note: "Marketing Officer = chargé de marketing. Pas un officier militaire !" },
      'about the role': { fr: 'à propos du poste' },
      support: { fr: 'épauler, aider' },
      emea: { fr: 'Europe, Moyen-Orient et Afrique', note: "Europe, Middle East and Africa." },
      'executing': { fr: 'mettre en œuvre' },
      'multi-channel campaigns': { fr: 'campagnes multicanales' },
      'track campaign performance': { fr: 'suivre la performance des campagnes' },
      requirements: { fr: 'profil requis, exigences' },
      "master's degree": { fr: 'diplôme de master' },
      internship: { fr: 'stage' },
      'work-study': { fr: 'alternance' },
      fluent: { fr: 'courant (langue)' },
      'professional working proficiency': { fr: 'niveau professionnel (maîtrise suffisante pour travailler)', note: "Plus bas que fluent. Ton objectif réaliste !" },
      'attention to detail': { fr: 'le souci du détail' },
      'team player': { fr: "qui a l'esprit d'équipe" },
      'nice to have': { fr: 'un plus (pas obligatoire)' },
      'hybrid working': { fr: 'travail hybride (bureau + télétravail)' },
      mentoring: { fr: 'accompagnement par un mentor' },
      'cover letter': { fr: 'lettre de motivation' }
    },
    questions: [
      mcq('Combien de temps dure le VIE ?', ['6 mois', '12 mois', '24 mois'], 1, "« (VIE, **12 months**) »."),
      mcq('Quel niveau d’anglais est demandé ?', ['Bilingue natif', 'Niveau professionnel', 'Aucun'], 1, "« **professional working proficiency** in English » : un niveau suffisant pour travailler."),
      mcq('« Nice to have » signifie :', ['C’est obligatoire.', 'C’est un plus, pas obligatoire.', 'C’est interdit.'], 1, "**Nice to have** = souhaité mais pas indispensable. Postule même si tu ne coches pas tout !"),
      mcq('Ton alternance compte-t-elle comme expérience ?', ['Non', 'Oui : « internship or work-study »', 'Seulement si elle dure 5 ans'], 1, "« First experience (internship or **work-study**) » : ton alternance compte !"),
      mcq('« Hybrid working (3 days in the office) » =', ['100 % télétravail', '3 jours au bureau, le reste à distance', '3 heures par jour'], 1, "Travail **hybride** : une partie au bureau, une partie à distance."),
      mcq('Que faut-il envoyer pour postuler ?', ['Un CV et une courte lettre de motivation', 'Une vidéo', 'Rien'], 0, "« your CV and a short **cover letter** »."),
      fill('Strong attention to ___ . (détail)', 'detail', "Le souci du détail → **attention to detail**.")
    ]
  }),

  reading({
    id: 'web-article-trends',
    kind: 'web',
    level: 'B1',
    emoji: '📰',
    source: 'Article marketing',
    title: 'Article : 3 tendances social media',
    subtitle: 'Lire un article de blog marketing',
    summary: "Un court article de blog sur trois tendances des réseaux sociaux : vidéo courte, micro-influenceurs, authenticité.",
    paragraphs: [
      "3 Social Media Trends Every Marketer Should Know",
      "1. Short-form video keeps growing. Reels and TikToks still drive the highest engagement. Brands that post consistently see better reach than those who post occasionally.",
      "2. Micro-influencers outperform celebrities. Creators with 10k to 100k followers often have a more loyal audience. Their recommendations feel like advice from a friend, not an ad.",
      "3. Authenticity beats perfection. Audiences are tired of polished content. Behind-the-scenes videos, real employees and honest mistakes build trust.",
      "Bottom line: focus on being useful and human, and measure what really matters, not just likes."
    ],
    glossary: {
      trends: { fr: 'tendances' },
      marketer: { fr: 'professionnel du marketing' },
      'short-form video': { fr: 'vidéo courte (format court)' },
      'keeps growing': { fr: 'continue de grandir' },
      'drive the highest engagement': { fr: "génèrent le plus d'engagement" },
      consistently: { fr: 'régulièrement', note: "Faux ami : consistent = régulier, cohérent (pas « consistant »)." },
      occasionally: { fr: 'de temps en temps' },
      outperform: { fr: 'font mieux que, surpassent' },
      celebrities: { fr: 'célébrités, stars' },
      loyal: { fr: 'fidèle' },
      audience: { fr: 'public, audience' },
      'beats': { fr: "l'emporte sur, bat" },
      polished: { fr: 'léché, trop parfait' },
      'behind-the-scenes': { fr: 'coulisses' },
      trust: { fr: 'confiance' },
      'bottom line': { fr: 'en résumé, ce qu’il faut retenir' },
      'what really matters': { fr: 'ce qui compte vraiment' }
    },
    questions: [
      mcq('Quel format génère le plus d’engagement selon l’article ?', ['Les articles longs', 'Les vidéos courtes', 'Les photos de stock'], 1, "« Short-form video… drive the highest engagement »."),
      mcq('Pourquoi les micro-influenceurs marchent bien ?', ['Ils coûtent plus cher.', 'Leur audience est plus fidèle et leurs conseils semblent sincères.', 'Ils ont des millions d’abonnés.'], 1, "« a more **loyal** audience… like advice from a friend »."),
      mcq('« Authenticity beats perfection » =', ['La perfection est meilleure.', "L'authenticité l'emporte sur la perfection.", "Il faut battre l'authenticité."], 1, "**beat** = battre, l'emporter sur."),
      mcq('« Consistently » veut dire :', ['de manière consistante, épaisse', 'régulièrement', 'rarement'], 1, "Faux ami : **consistently** = régulièrement, avec constance."),
      mcq('« Bottom line » introduit :', ['la conclusion à retenir', 'le bas de la page', 'une blague'], 0, "**Bottom line** = en résumé, l'essentiel.")
    ]
  }),

  reading({
    id: 'web-newsletter',
    kind: 'web',
    level: 'A2',
    emoji: '📧',
    source: 'Newsletter',
    title: 'Newsletter : « Don’t miss out »',
    subtitle: 'Les formules des e-mails marketing',
    summary: "Une newsletter de marque : objet, accroche, appel à l'action et désinscription.",
    paragraphs: [
      "Subject: Your exclusive invite inside 💌",
      "Hi Luc,\nWe miss you! It's been a while since your last visit, so here's a little something to welcome you back.",
      "Enjoy 20% off everything this week, just for our subscribers. Don't miss out!",
      "👉 Shop the sale\n\nQuestions? Just reply to this email, our team is here to help.\nCheers, The Greenly Team",
      "You're receiving this email because you signed up on our website. Unsubscribe | Update your preferences"
    ],
    glossary: {
      subject: { fr: 'objet (du mail)' },
      'invite inside': { fr: 'invitation à l’intérieur' },
      'we miss you': { fr: 'tu nous manques', note: "Attention à l'ordre : **we miss you** = TU nous manques." },
      "it's been a while": { fr: 'ça fait un moment' },
      'a little something': { fr: 'un petit quelque chose' },
      'welcome you back': { fr: 'te souhaiter un bon retour' },
      enjoy: { fr: 'profite de' },
      subscribers: { fr: 'abonnés' },
      "don't miss out": { fr: 'ne passe pas à côté' },
      'shop the sale': { fr: 'voir les soldes' },
      reply: { fr: 'répondre' },
      cheers: { fr: 'à plus, merci (informel)', note: "Très courant au Royaume-Uni et en Australie pour finir un message." },
      'signed up': { fr: 'tu t’es inscrit' },
      unsubscribe: { fr: 'se désinscrire' },
      'update your preferences': { fr: 'modifier tes préférences' }
    },
    questions: [
      mcq('« We miss you! » veut dire :', ['On t’a raté.', 'Tu nous manques !', 'On te cherche.'], 1, "**to miss someone** : la personne qui manque est le complément. We miss you = tu nous manques."),
      mcq('Quelle est l’offre ?', ['20 % sur tout cette semaine', 'Livraison gratuite pour toujours', 'Un cadeau à 20 €'], 0, "« Enjoy 20% **off** everything this week »."),
      mcq('Pour qui est l’offre ?', ['Pour tout le monde', 'Pour les abonnés', 'Pour les employés'], 1, "« just for our **subscribers** »."),
      mcq('Comment poser une question à la marque ?', ['Appeler', 'Répondre à l’e-mail', 'Aller en boutique'], 1, "« Just **reply** to this email »."),
      mcq('« Unsubscribe » sert à :', ['se désinscrire', 's’abonner', 'acheter'], 0, "**Unsubscribe** = se désinscrire de la newsletter.")
    ]
  }),

  reading({
    id: 'web-linkedin-tips',
    kind: 'web',
    level: 'B1',
    emoji: '🧠',
    source: 'Post LinkedIn',
    title: 'Post : « Unpopular opinion… »',
    subtitle: 'Les codes des posts d’opinion',
    summary: "Un post LinkedIn d'opinion sur le recrutement : accroche, liste, question finale pour faire réagir.",
    paragraphs: [
      "Unpopular opinion: your CV is not the most important part of your application. 👇",
      "I've hired 30+ juniors in marketing. Here's what actually made the difference:",
      "→ They had researched our brand before the interview.\n→ They came with one concrete idea for us.\n→ They followed up with a thank-you email the next day.",
      "Skills can be taught. Curiosity and initiative can't.",
      "Agree or disagree? Let me know in the comments. ♻️ Repost if this could help someone in your network."
    ],
    glossary: {
      'unpopular opinion': { fr: 'opinion impopulaire', note: "Accroche classique pour provoquer le débat." },
      application: { fr: 'candidature', note: "Une appli (logiciel) se dit aussi application ou app : contexte !" },
      "i've hired": { fr: "j'ai recruté", note: "**to hire** = embaucher, recruter." },
      '30+': { fr: 'plus de 30' },
      actually: { fr: 'en fait, réellement', note: "Faux ami : actually ≠ actuellement." },
      'made the difference': { fr: 'a fait la différence' },
      researched: { fr: 'avaient fait des recherches sur' },
      concrete: { fr: 'concrète' },
      'followed up': { fr: 'ont relancé, ont fait un suivi' },
      skills: { fr: 'compétences' },
      'can be taught': { fr: "peuvent s'apprendre", note: "Passif : can be + participe passé (taught)." },
      'let me know': { fr: 'dites-le-moi' },
      repost: { fr: 'republier, partager' },
      network: { fr: 'réseau' }
    },
    questions: [
      mcq('Selon l’auteur, le CV est :', ['la chose la plus importante', 'pas la chose la plus importante', 'inutile'], 1, "« your CV is **not** the most important part »."),
      mcq('Qu’ont fait les bons candidats avant l’entretien ?', ['Ils ont fait des recherches sur la marque.', 'Ils ont envoyé un cadeau.', 'Ils ont appelé dix fois.'], 0, "« They had **researched** our brand »."),
      mcq('Après l’entretien, ils ont :', ['envoyé un e-mail de remerciement', 'oublié', 'demandé un salaire plus élevé'], 0, "« **followed up** with a thank-you email the next day »."),
      mcq('« Skills can be taught. Curiosity and initiative can’t. » =', ['On ne peut rien apprendre.', 'Les compétences s’apprennent, pas la curiosité ni l’initiative.', 'La curiosité est inutile.'], 1, "C'est le message clé : montre ta curiosité et ton initiative en entretien."),
      mcq('À quoi sert la dernière phrase du post ?', ['À faire réagir et partager', 'À dire au revoir', 'À vendre un produit'], 0, "Une question + un appel à repartager : on crée de l'engagement."),
      mcq('Pour ton entretien VIE, la leçon à retenir :', ['Venir avec une idée concrète pour l’entreprise', 'Ne pas préparer', 'Parler seulement de ton CV'], 0, "Recherches sur la marque, une idée concrète, un e-mail de remerciement : à faire !")
    ]
  })
];

export const READINGS: Reading[] = [...STORIES, ...WEB_TEXTS, ...SERIAL_READINGS];
export const READING_BY_ID: Record<string, Reading> = Object.fromEntries(READINGS.map((r) => [r.id, r]));
export const READING_UNITS: Unit[] = READINGS.map((r) => r.unit);
