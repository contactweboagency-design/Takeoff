import { mcq } from './build.js';
import { reading, type Reading } from './reading-build.js';

// Histoires à épisodes : une même intrigue suivie sur plusieurs épisodes, avec une fin ouverte à chaque fois.
// Les questions deviennent une unité (id « read-… ») : ajoute les nouvelles questions EN FIN de liste.

export interface Serial {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  episodes: Reading[];
}

const ep = (serial: string, def: Omit<Parameters<typeof reading>[0], 'kind' | 'serial'>) => reading({ ...def, kind: 'serial', serial });

const MISSING: Reading[] = [
  ep('missing-logo', {
    id: 'missing-1', level: 'A2', emoji: '🔎', title: '1. The empty folder', subtitle: 'Un dossier vide, un matin de lancement',
    summary: "Nina commence son stage dans une agence de Galway. Le jour où il faut envoyer le nouveau logo au client, le dossier est vide. Quelqu'un a laissé un mot : « Look up ».",
    paragraphs: [
      "It was Nina's second week at Blue Door, a small agency in Galway. That Monday, everybody was nervous. The biggest client of the year wanted to see the new logo at five o'clock.",
      "At nine, Nina turned on her computer and opened the shared folder. It was empty. \"That's strange,\" she thought. \"The logo was here on Friday.\"",
      "She called Declan, the art director. He came quickly and looked at the screen. His face went white. \"Six weeks of work,\" he said quietly. \"Who did this?\"",
      "Then Nina noticed a yellow note under her keyboard. There were only two words on it: \"Look up.\""
    ],
    glossary: {
      nervous: { fr: 'stressé, anxieux', note: "Faux ami : nervous = inquiet, pas « nerveux » au sens d'agité." },
      'shared folder': { fr: 'dossier partagé' },
      empty: { fr: 'vide' },
      strange: { fr: 'bizarre' },
      'his face went white': { fr: 'il est devenu tout pâle', note: "**go** + couleur = devenir : go red (rougir)." },
      quietly: { fr: 'à voix basse' },
      noticed: { fr: 'a remarqué', note: "**to notice** = remarquer." },
      keyboard: { fr: 'clavier' },
      'look up': { fr: 'lève les yeux', note: "Peut aussi vouloir dire « chercher un mot » (dans un dictionnaire). Le double sens va compter !" }
    },
    questions: [
      mcq('Pourquoi tout le monde est-il stressé ?', ['Un gros client veut voir le logo à 17 h.', 'Nina arrive en retard.', 'L’agence déménage.'], 0, "« The biggest client of the year wanted to see the new logo at **five o'clock** »."),
      mcq('Quand Nina a-t-elle vu le logo pour la dernière fois ?', ['Lundi matin', 'Vendredi', 'Six semaines plus tôt'], 1, "« The logo was here on **Friday** »."),
      mcq('Que fait Declan dans l’agence ?', ['Il est directeur artistique.', 'Il est client.', 'Il est stagiaire.'], 0, "« Declan, the **art director** »."),
      mcq('Où Nina trouve-t-elle le mot ?', ['Dans le dossier', 'Sous son clavier', 'Sur la porte'], 1, "« **under** her keyboard » : under = sous."),
      mcq('She ___ a yellow note. (remarquer, au passé)', ['noticed', 'notices', 'noticing'], 0, "Récit au passé → **prétérit** : noticed.")
    ]
  }),
  ep('missing-logo', {
    id: 'missing-2', level: 'A2', emoji: '📚', title: '2. Look up', subtitle: 'Deux mots, deux sens',
    summary: "Nina regarde au plafond, mais ne trouve rien. Puis elle comprend que « look up » veut aussi dire « chercher dans un dictionnaire ». Dans le vieux dictionnaire de l'agence, il y a une clé USB… protégée par un mot de passe.",
    paragraphs: [
      "Nina looked up at the ceiling. There was nothing there, only an old lamp and a spider. Declan climbed on a chair and looked behind the lamp. Nothing.",
      "\"Maybe it's a joke,\" said Declan. \"We have less than eight hours!\"",
      "But Nina was thinking. In her English class, she had learned that \"look up\" has another meaning. You can look up a word in a dictionary. \"Do we have a dictionary here?\" she asked.",
      "There was one in the kitchen, between two cookbooks. It was heavy and very dusty, except in one place. Nina opened it at the letter L. A small USB key fell on the floor.",
      "They ran back to the computer. A window appeared on the screen: \"Enter password.\" Below, there was a hint: \"The first thing we drink together.\""
    ],
    glossary: {
      ceiling: { fr: 'plafond' },
      spider: { fr: 'araignée' },
      climbed: { fr: 'est monté', note: "Le **b** de climb est muet." },
      joke: { fr: 'blague' },
      'less than': { fr: 'moins de' },
      meaning: { fr: 'sens, signification' },
      cookbooks: { fr: 'livres de cuisine' },
      dusty: { fr: 'poussiéreux', note: "dust (poussière) + y." },
      'except in one place': { fr: 'sauf à un endroit' },
      'fell on the floor': { fr: 'est tombée par terre', note: "fall → **fell** → fallen." },
      hint: { fr: 'indice' }
    },
    questions: [
      mcq('Que trouvent-ils au plafond ?', ['Une clé USB', 'Rien d’utile', 'Un autre mot'], 1, "« There was **nothing** there, only an old lamp and a spider »."),
      mcq('Quel deuxième sens de « look up » Nina connaît-elle ?', ['Chercher un mot', 'Admirer', 'Attendre'], 0, "« You can **look up** a word in a dictionary »."),
      mcq('Pourquoi la poussière est-elle un indice ?', ['Le dictionnaire est tout propre.', 'Quelqu’un a touché le livre récemment.', 'Nina est allergique.'], 1, "Il est poussiéreux « **except in one place** » : quelqu'un l'a touché là."),
      mcq('Quel est l’indice du mot de passe ?', ['La première chose qu’on boit ensemble', 'Le nom du client', 'La date du jour'], 0, "« The first thing we **drink together** »."),
      mcq('A small USB key ___ on the floor.', ['falled', 'fell', 'fallen'], 1, "fall est irrégulier → **fell** au prétérit.")
    ]
  }),
  ep('missing-logo', {
    id: 'missing-3', level: 'B1', emoji: '🫖', title: '3. The password', subtitle: 'Thé, café ou autre chose ?',
    summary: "Ils essaient « coffee » puis « tea », sans succès. Maeve, la comptable, rappelle une tradition : le premier jour, tout le monde boit un chocolat chaud. Le mot de passe est « hotchocolate ». Sur la clé, il n'y a pas le logo mais une vidéo.",
    paragraphs: [
      "\"Coffee!\" said Declan, and he typed the word. Wrong password. He tried \"tea\". Wrong again. \"One more mistake and the key will be blocked,\" he said.",
      "Nina went to see Maeve, the accountant, who had worked at Blue Door for twenty years. \"What do people drink together here first?\" Maeve smiled. \"You should know! What did we give you on your first day?\"",
      "Nina remembered. It had been raining, she had arrived completely wet, and the whole team had made her a hot chocolate. It was a tradition.",
      "She typed \"hotchocolate\" and held her breath. The key opened. But there was no logo inside. There was only one video, and it was called \"Watch me before you panic\"."
    ],
    glossary: {
      typed: { fr: 'a tapé (au clavier)' },
      'wrong password': { fr: 'mot de passe incorrect' },
      blocked: { fr: 'bloquée' },
      accountant: { fr: 'comptable' },
      'had worked': { fr: 'travaillait (depuis)', note: "Past perfect : had + participe. Le français dit « travaillait depuis vingt ans »." },
      'completely wet': { fr: 'trempée' },
      'the whole team': { fr: "toute l'équipe" },
      'held her breath': { fr: 'a retenu son souffle', note: "**hold your breath** = retenir sa respiration." },
      'before you panic': { fr: 'avant de paniquer' }
    },
    questions: [
      mcq('Combien de mauvais mots de passe ont-ils essayés ?', ['Un', 'Deux', 'Trois'], 1, "coffee puis tea : **deux** essais. Au troisième, la clé se bloque."),
      mcq('Pourquoi Nina va-t-elle voir Maeve ?', ['Elle travaille là depuis vingt ans.', 'Elle a volé le logo.', 'Elle adore le thé.'], 0, "« who **had worked** at Blue Door for twenty years »."),
      mcq('Que s’est-il passé le premier jour de Nina ?', ['Elle est arrivée trempée.', 'Elle a cassé une tasse.', 'Elle était en avance.'], 0, "« she had arrived **completely wet** »."),
      mcq('Que contient la clé ?', ['Le logo', 'Une vidéo', 'Une facture'], 1, "« There was only one **video** »."),
      mcq('« She held her breath » veut dire :', ['Elle a retenu son souffle.', 'Elle a respiré fort.', 'Elle a crié.'], 0, "hold (tenir) + breath (souffle).")
    ]
  }),
  ep('missing-logo', {
    id: 'missing-4', level: 'B1', emoji: '🎥', title: '4. The video', subtitle: 'Un message inattendu',
    summary: "Dans la vidéo, Saoirse, la fondatrice de l'agence en congé, explique qu'elle a caché le logo : une agence concurrente a sorti un logo presque identique. Elle demande à l'équipe d'en créer un nouveau avant 17 h.",
    paragraphs: [
      "A woman with short grey hair appeared on the screen. \"That's Saoirse!\" said Declan. \"She founded the agency. She's supposed to be on holiday in Portugal!\"",
      "\"Hello everyone,\" said the woman in the video. \"First of all, nobody has stolen anything. I moved the file myself last night. I'm sorry I scared you, but I needed your full attention.\"",
      "She held up a magazine. On the cover, there was a logo: a blue wave inside a circle. It looked almost exactly like theirs. \"A competitor published this on Saturday. If we show our version today, the client will think that we copied it.\"",
      "\"You have until five o'clock to create something better,\" she continued. \"I know you can do it. And ask the new intern. Fresh eyes see more.\"",
      "The video ended. Everybody turned to look at Nina."
    ],
    glossary: {
      founded: { fr: 'a fondé', note: "**found, founded** (fonder) ≠ find, **found** (trouver)." },
      "she's supposed to be": { fr: 'elle est censée être' },
      'has stolen': { fr: 'a volé', note: "steal → stole → **stolen**." },
      'i scared you': { fr: 'je vous ai fait peur' },
      'held up': { fr: 'a montré, a brandi' },
      cover: { fr: 'couverture' },
      wave: { fr: 'vague' },
      competitor: { fr: 'concurrent' },
      until: { fr: "jusqu'à", note: "Ne confonds pas avec **by** (d'ici, au plus tard)." },
      intern: { fr: 'stagiaire' },
      'fresh eyes': { fr: 'un regard neuf' }
    },
    questions: [
      mcq('Qui a déplacé le fichier ?', ['Un concurrent', 'Saoirse, la fondatrice', 'Declan'], 1, "« I moved the file **myself** last night »."),
      mcq('Quel est le vrai problème ?', ['Un concurrent a publié un logo presque identique.', 'Le client a annulé.', 'Le magazine a fait une erreur.'], 0, "« It looked **almost exactly like** theirs »."),
      mcq('Que risque l’agence si elle montre sa version ?', ['Le client pensera qu’elle a copié.', 'Elle devra payer une amende.', 'Rien'], 0, "« the client will think that we **copied** it »."),
      mcq('« You have until five o’clock » veut dire :', ['Vous avez jusqu’à 17 h.', 'Vous commencez à 17 h.', 'Il reste cinq heures.'], 0, "**until** = jusqu'à."),
      mcq('She ___ the agency twenty years ago.', ['found', 'founded', 'finds'], 1, "fonder → found / **founded**. « found » serait le passé de find (trouver).")
    ]
  }),
  ep('missing-logo', {
    id: 'missing-5', level: 'B1', emoji: '✏️', title: '5. Three hours left', subtitle: 'L’idée de la stagiaire',
    summary: "L'équipe cherche des idées, rien ne marche. Nina n'ose pas parler, puis propose de garder non pas la vague, mais la porte bleue d'où la mer entre. Tout le monde se met au travail. À 16 h 50, l'imprimante tombe en panne.",
    paragraphs: [
      "By two o'clock, the walls were covered with drawings and nobody was happy. Fish, boats, more waves. \"It's all been done before,\" sighed Declan.",
      "Nina had an idea, but she was afraid to speak. Her English wasn't perfect, and she was only an intern. Then she remembered the last words of the video. She took a deep breath.",
      "\"What if we stop drawing the sea?\" she said. \"The client sells holidays. People don't buy water. They buy the moment when they open the door and see it.\"",
      "Silence. Then Declan took a pen and drew a simple door, slightly open, with blue light coming through it. \"That's it,\" he whispered. \"That's the one.\"",
      "They worked without stopping. At ten to five, the new logo was finished. Nina pressed \"print\". The printer made a terrible noise, and then it died."
    ],
    glossary: {
      'covered with': { fr: 'couverts de' },
      drawings: { fr: 'dessins' },
      'been done before': { fr: 'déjà été fait', note: "Passif au present perfect : it has **been done**." },
      sighed: { fr: 'a soupiré' },
      'was afraid to speak': { fr: 'avait peur de parler' },
      'took a deep breath': { fr: 'a pris une grande inspiration' },
      'what if': { fr: 'et si', note: "La formule parfaite pour proposer une idée en réunion." },
      'slightly open': { fr: 'entrouverte' },
      whispered: { fr: 'a chuchoté' },
      'ten to five': { fr: 'cinq heures moins dix', note: "**to** = moins, **past** = et : ten past five = 17 h 10." }
    },
    questions: [
      mcq('Pourquoi Nina hésite-t-elle à parler ?', ['Son anglais n’est pas parfait et elle est stagiaire.', 'Elle n’a aucune idée.', 'Declan lui interdit de parler.'], 0, "« Her English **wasn't perfect**, and she was only an intern »."),
      mcq('Selon Nina, qu’achètent les clients ?', ['De l’eau', 'Un moment, celui où on découvre la mer', 'Des bateaux'], 1, "« They buy **the moment** when they open the door and see it »."),
      mcq('Que représente le nouveau logo ?', ['Une porte entrouverte et une lumière bleue', 'Une vague dans un cercle', 'Un poisson'], 0, "« a simple door, **slightly open**, with blue light »."),
      mcq('À quelle heure le logo est-il fini ?', ['17 h 10', '16 h 50', '14 h'], 1, "« At **ten to five** » = cinq heures moins dix."),
      mcq('___ we stop drawing the sea? (Et si…)', ['What if', 'Why if', 'How about'], 0, "Proposer une idée → **What if** + sujet + verbe.")
    ]
  }),
  ep('missing-logo', {
    id: 'missing-6', level: 'B1', emoji: '🚪', title: '6. The blue door', subtitle: 'La présentation',
    summary: "Sans impression, Nina a une idée : montrer le logo sur la vraie porte bleue de l'agence. Le client adore. Saoirse apparaît et propose à Nina un vrai contrat.",
    paragraphs: [
      "\"No printer, no presentation,\" said Declan. The client's car was already outside. Nina looked around the room, and then she looked at the entrance. The agency's door was blue.",
      "\"Turn off the lights,\" she said. She put the projector on a chair and pointed it at the door. When the client, Mrs Hennessy, walked in, the logo was shining on real wood, life-size.",
      "Mrs Hennessy didn't say anything for ten long seconds. Then she reached out and touched the door. \"I want to open it,\" she said. \"That's exactly how our customers should feel.\"",
      "People were still clapping when a voice came from the back of the room. \"I told you. Fresh eyes.\" It was Saoirse, with a suitcase and a sunburnt nose. She had taken the first plane home.",
      "She walked over to Nina and gave her a mug of hot chocolate. \"Your internship ends in June, doesn't it?\" she said. \"I'd like you to stay after that. If you want to, of course.\"",
      "Nina smiled. For once, she didn't have to look up the words. \"I'd love to,\" she said."
    ],
    glossary: {
      entrance: { fr: 'entrée' },
      'pointed it at': { fr: "l'a dirigé vers" },
      shining: { fr: 'en train de briller' },
      'life-size': { fr: 'grandeur nature' },
      'reached out': { fr: 'a tendu la main' },
      clapping: { fr: 'en train d’applaudir' },
      'sunburnt nose': { fr: 'nez brûlé par le soleil' },
      mug: { fr: 'grande tasse' },
      internship: { fr: 'stage' },
      "i'd like you to stay": { fr: 'je voudrais que tu restes', note: "**would like + personne + to** + verbe. Pas de « that »." },
      "i'd love to": { fr: 'avec grand plaisir', note: "« to » remplace « to stay » : on évite la répétition." }
    },
    questions: [
      mcq('Comment Nina montre-t-elle le logo ?', ['Elle le projette sur la porte.', 'Elle le dessine au mur.', 'Elle l’envoie par e-mail.'], 0, "« She put the **projector** on a chair and pointed it at the door »."),
      mcq('Comment réagit Mrs Hennessy ?', ['Elle est déçue.', 'Elle a envie d’ouvrir la porte.', 'Elle demande un rabais.'], 1, "« **I want to open it** » : exactement l'effet voulu."),
      mcq('D’où revient Saoirse ?', ['Du Portugal', 'De Dublin', 'De chez le client'], 0, "Elle était en vacances au Portugal (épisode 4), d'où le nez brûlé par le soleil."),
      mcq('Que propose Saoirse à Nina ?', ['De rester après son stage', 'De changer d’agence', 'De partir en vacances'], 0, "« I'd like you **to stay** after that »."),
      mcq('I’d like you ___ after June.', ['stay', 'to stay', 'that you stay'], 1, "would like + personne + **to** + verbe."),
      mcq('Pourquoi la phrase « she didn’t have to look up the words » est-elle un clin d’œil ?', ['Elle rappelle le mot « Look up » du début.', 'Nina a perdu son dictionnaire.', 'Nina ne comprend pas.'], 0, "**look up** = chercher un mot, comme dans les épisodes 1 et 2.")
    ]
  })
];

const FLAT: Reading[] = [
  ep('flat-12', {
    id: 'flat-1', level: 'B1', emoji: '🏚️', title: '1. Too cheap to be true', subtitle: 'Un appartement parfait, un prix étrange',
    summary: "Samir cherche un logement à Édimbourg. Il visite un appartement superbe et très bon marché. La propriétaire n'a qu'une règle : ne jamais ouvrir la petite porte de la cuisine.",
    paragraphs: [
      "After three weeks on his friend's sofa, Samir had almost given up. Edinburgh was beautiful, but finding a flat there was a nightmare. Then he saw the advert: two rooms, a view of the castle, four hundred pounds a month.",
      "\"It must be a scam,\" said his friend Isla. \"Nobody rents a place like that for four hundred pounds.\" But Samir called anyway, and an old lady answered. He could visit that evening.",
      "The flat was even better than in the photos. There was a fireplace, a wooden floor and huge windows. Mrs Baird, the landlady, watched him with a little smile. \"You like it,\" she said. It wasn't a question.",
      "\"There is only one rule,\" she added, as she handed him the keys. \"You see that small door in the kitchen? You must never open it. Especially not at night.\""
    ],
    glossary: {
      'had almost given up': { fr: 'avait presque abandonné', note: "**give up** = abandonner." },
      nightmare: { fr: 'cauchemar' },
      advert: { fr: 'annonce' },
      scam: { fr: 'arnaque' },
      anyway: { fr: 'quand même' },
      fireplace: { fr: 'cheminée' },
      huge: { fr: 'immense' },
      landlady: { fr: 'propriétaire (femme)', note: "Un homme : **landlord**. Le locataire : tenant." },
      'handed him the keys': { fr: 'lui a tendu les clés' },
      especially: { fr: 'surtout' }
    },
    questions: [
      mcq('Où dort Samir depuis trois semaines ?', ['À l’hôtel', 'Sur le canapé d’un ami', 'Dans sa voiture'], 1, "« three weeks on his friend's **sofa** »."),
      mcq('Pourquoi Isla se méfie-t-elle ?', ['Le prix est trop bas.', 'Le quartier est dangereux.', 'La propriétaire est âgée.'], 0, "« It must be a **scam** » : à ce prix-là, c'est louche."),
      mcq('Quelle est la seule règle ?', ['Ne pas faire de bruit', 'Ne jamais ouvrir la petite porte', 'Payer en espèces'], 1, "« You must **never open it** »."),
      mcq('« It must be a scam » exprime :', ['une obligation', 'une déduction', 'une interdiction'], 1, "**must be** = c'est sûrement."),
      mcq('He had almost given ___ .', ['up', 'off', 'in to'], 0, "abandonner → **give up**.")
    ]
  }),
  ep('flat-12', {
    id: 'flat-2', level: 'B1', emoji: '🌙', title: '2. Three knocks', subtitle: 'La première nuit',
    summary: "La première nuit, à 3 h, Samir entend trois coups derrière la petite porte. Le lendemain, il trouve de la farine sur le sol de la cuisine et une odeur de pain chaud.",
    paragraphs: [
      "Samir was too excited to sleep. He was lying in bed and listening to the rain when he heard it. Knock. Knock. Knock. It was coming from the kitchen.",
      "He looked at his phone: three in the morning. \"Old buildings make noise,\" he told himself. But pipes don't usually knock exactly three times.",
      "He got up and walked to the kitchen without turning on the light. A thin yellow line was shining under the small door. Somebody was behind it. He could hear footsteps, and something that sounded like singing.",
      "Then the light went out. Samir ran back to bed and pulled the blanket over his head, like a five-year-old child.",
      "In the morning, he laughed at himself, until he went to make coffee. There was white powder on the kitchen floor. He touched it. It was flour. And the whole room smelled of fresh bread."
    ],
    glossary: {
      'was lying': { fr: 'était allongé', note: "lie → **lying** (attention à l'orthographe)." },
      knock: { fr: 'toc, coup à la porte', note: "Le **k** est muet devant n." },
      pipes: { fr: 'tuyaux' },
      'a thin yellow line': { fr: 'un mince trait jaune' },
      footsteps: { fr: 'bruits de pas' },
      'sounded like': { fr: 'ressemblait à (un son)', note: "sound like (ouïe), look like (vue), smell like (odorat)." },
      'went out': { fr: "s'est éteinte" },
      blanket: { fr: 'couverture' },
      flour: { fr: 'farine', note: "Se prononce exactement comme **flower** (fleur)." },
      'smelled of': { fr: 'sentait (une odeur de)' }
    },
    questions: [
      mcq('Qu’entend Samir à 3 h du matin ?', ['Trois coups', 'Un cri', 'Un chien'], 0, "« **Knock. Knock. Knock.** »"),
      mcq('Que voit-il sous la petite porte ?', ['De l’eau', 'Un trait de lumière', 'Une lettre'], 1, "« A **thin yellow line** was shining under the small door »."),
      mcq('Que trouve-t-il le matin ?', ['De la farine', 'Des fleurs', 'Du sucre'], 0, "« It was **flour** ». Même prononciation que flower (fleur), mais ce n'est pas la même chose."),
      mcq('He ___ in bed when he heard a noise.', ['lay', 'was lying', 'has lain'], 1, "Action en cours interrompue → **past continuous**."),
      mcq('Quelle hypothèse le texte suggère-t-il ?', ['Quelqu’un fait du pain.', 'Il y a une fuite d’eau.', 'Samir est somnambule.'], 0, "Farine + odeur de **fresh bread** : on fait du pain la nuit.")
    ]
  }),
  ep('flat-12', {
    id: 'flat-3', level: 'B2', emoji: '🥖', title: '3. The neighbours know', subtitle: 'Mais personne ne veut parler',
    summary: "Samir interroge les voisins. Chacun évite la question, mais tous achètent leur pain à un mystérieux « number twelve ». Or le numéro 12, c'est son appartement.",
    paragraphs: [
      "The following evening, Samir decided to investigate. He knocked on the door across the landing, and a man in a dressing gown opened it. \"The small door?\" the man repeated, suddenly looking very interested in his slippers. \"I wouldn't worry about it if I were you.\"",
      "The student upstairs was no more helpful. \"I'd rather not talk about it,\" she whispered. \"It would ruin everything.\" However, she did offer him a slice of toast. It was, without a doubt, the best bread he had ever tasted.",
      "\"Where do you buy this?\" he asked. She blushed. \"Oh, you know. At number twelve.\"",
      "Samir was halfway down the stairs when he stopped dead. There was no bakery in the street. And number twelve was his own flat."
    ],
    glossary: {
      investigate: { fr: 'enquêter' },
      'across the landing': { fr: 'de l’autre côté du palier' },
      'dressing gown': { fr: 'robe de chambre' },
      slippers: { fr: 'pantoufles' },
      'if i were you': { fr: 'à ta place' },
      'no more helpful': { fr: 'pas plus utile' },
      "i'd rather not": { fr: 'je préfère ne pas', note: "**I'd rather** + verbe sans to. Négation : I'd rather **not**." },
      ruin: { fr: 'gâcher, ruiner' },
      'did offer': { fr: 'a bien proposé', note: "**did** + verbe : il insiste sur l'action." },
      blushed: { fr: 'a rougi' },
      'stopped dead': { fr: "s'est arrêté net" }
    },
    questions: [
      mcq('Comment réagit le premier voisin ?', ['Il évite la question.', 'Il explique tout.', 'Il se met en colère.'], 0, "Il s'intéresse soudain à ses pantoufles : il **évite** le sujet."),
      mcq('Que dit l’étudiante ?', ['Elle ne sait rien.', 'En parler gâcherait tout.', 'Elle a peur de la porte.'], 1, "« It would **ruin** everything »."),
      mcq('Pourquoi Samir s’arrête-t-il net dans l’escalier ?', ['Il a oublié ses clés.', 'Le numéro 12, c’est chez lui.', 'Il voit la propriétaire.'], 1, "« number twelve was **his own flat** »."),
      mcq('I’d rather ___ about it.', ['not to talk', 'not talk', "don't talk"], 1, "I'd rather **not** + verbe sans to."),
      mcq('Dans « she did offer him a slice of toast », « did » sert à :', ['poser une question', 'insister sur l’action', 'nier'], 1, "Elle n'a rien dit, mais elle a **bien** proposé une tartine : did = insistance.")
    ]
  }),
  ep('flat-12', {
    id: 'flat-4', level: 'B2', emoji: '🔑', title: '4. Behind the door', subtitle: 'Samir enfreint la règle',
    summary: "Samir ouvre la porte à 3 h. Un vieil escalier mène à une cave où Mrs Baird fait du pain pour tout l'immeuble. La boulangerie de son mari a fermé il y a dix ans ; elle continue en secret, car c'est interdit.",
    paragraphs: [
      "At five to three, Samir was sitting in the dark kitchen, holding a frying pan. He felt ridiculous. When the third knock came, he turned the handle.",
      "Behind the door, there was no monster, only a narrow staircase and a wave of warm air. He went down, one step at a time. The singing was getting louder.",
      "In the cellar, surrounded by dozens of loaves, stood Mrs Baird. She was wearing an apron and covered in flour from head to toe. She looked at the frying pan. \"Are you planning to cook me, dear?\"",
      "Over a cup of tea, she told him everything. Her husband had run a bakery there for forty years. When he died, the council closed it because the old oven no longer met the safety rules. \"But people kept knocking,\" she said. \"Three knocks means they have left the money in the box. So I kept baking.\"",
      "\"That's why the rent is so low,\" Samir realised. \"You needed somebody who wouldn't ask questions.\" She sighed. \"Somebody kind, actually. But the inspector is coming on Friday, and this time he knows.\""
    ],
    glossary: {
      'frying pan': { fr: 'poêle' },
      handle: { fr: 'poignée' },
      'narrow staircase': { fr: 'escalier étroit' },
      cellar: { fr: 'cave' },
      loaves: { fr: 'pains', note: "Pluriel irrégulier : a **loaf**, two **loaves**." },
      apron: { fr: 'tablier' },
      'from head to toe': { fr: 'de la tête aux pieds' },
      'had run a bakery': { fr: 'avait tenu une boulangerie', note: "**run a business** = gérer, tenir une entreprise." },
      council: { fr: 'mairie, conseil municipal' },
      'no longer met': { fr: 'ne respectait plus', note: "**no longer** = ne… plus. **meet the rules** = respecter les normes." },
      'kept knocking': { fr: 'continuaient de frapper', note: "**keep** + -ing = continuer à." }
    },
    questions: [
      mcq('Pourquoi Samir tient-il une poêle ?', ['Pour cuisiner', 'Pour se défendre', 'Pour la rendre'], 1, "Il a peur de ce qu'il va trouver, d'où la blague de Mrs Baird."),
      mcq('Que signifient les trois coups ?', ['Quelqu’un a laissé l’argent dans la boîte.', 'Le pain est brûlé.', 'La police arrive.'], 0, "« Three knocks means they have left **the money in the box** »."),
      mcq('Pourquoi la boulangerie a-t-elle été fermée ?', ['Elle ne gagnait plus d’argent.', 'Le four n’était plus aux normes.', 'Mrs Baird voulait voyager.'], 1, "« the old oven **no longer met the safety rules** »."),
      mcq('People kept ___ on the door.', ['to knock', 'knocking', 'knock'], 1, "keep + **-ing**."),
      mcq('Qu’est-ce qui menace la suite ?', ['La visite de l’inspecteur vendredi', 'Une augmentation de loyer', 'Le départ des voisins'], 0, "« the inspector is coming **on Friday** »."),
      mcq('« Her husband had run a bakery » : pourquoi « had run » ?', ['C’est avant les autres faits passés.', 'C’est un futur.', 'C’est une hypothèse.'], 0, "Plus ancien que le récit → **past perfect**.")
    ]
  }),
  ep('flat-12', {
    id: 'flat-5', level: 'B2', emoji: '📣', title: '5. The plan', subtitle: 'Quand le marketing sauve le pain',
    summary: "Samir, chargé de communication, lance une campagne en deux jours : une vidéo, une pétition et une cagnotte pour un nouveau four. L'histoire devient virale, mais l'inspecteur arrive avec un visage fermé.",
    paragraphs: [
      "Samir had never saved a bakery before, but he did know how to tell a story. After all, that was his job. \"Give me two days,\" he told Mrs Baird, \"and all your flour.\"",
      "By Wednesday noon, he had filmed the neighbours. The man in the dressing gown talked about the bread his late wife used to love. The student admitted that, during her exams, it was often the only thing she could afford. None of them was acting.",
      "He called the campaign \"Three Knocks\". There was a sixty-second video, a petition, and a page to raise money for a new oven. Isla posted it at six. By midnight, it had been shared eleven thousand times.",
      "By Thursday evening, they had raised enough not only for the oven, but also for a proper shop front. Strangers were queuing in the street, knocking three times on every door they could find.",
      "On Friday morning, a black car parked outside. A tall man with a briefcase got out. He looked at the crowd, looked at his papers, and did not smile."
    ],
    glossary: {
      'after all': { fr: 'après tout' },
      'his late wife': { fr: 'sa femme décédée', note: "**late** devant une personne = feu, décédé. Rien à voir avec le retard." },
      admitted: { fr: 'a avoué' },
      'could afford': { fr: 'pouvait se payer' },
      'none of them': { fr: 'aucun d’eux' },
      'raise money': { fr: 'collecter des fonds' },
      'had been shared': { fr: 'avait été partagée', note: "Past perfect passif : had been + participe." },
      'not only': { fr: 'non seulement' },
      'shop front': { fr: 'devanture' },
      queuing: { fr: 'en train de faire la queue' },
      briefcase: { fr: 'mallette' },
      crowd: { fr: 'foule' }
    },
    questions: [
      mcq('Quel est le métier de Samir ?', ['Boulanger', 'Il raconte des histoires pour des marques.', 'Inspecteur'], 1, "« he did know how to **tell a story**… that was his job » : il travaille en communication."),
      mcq('« his late wife » veut dire :', ['sa femme en retard', 'sa femme décédée', 'sa nouvelle femme'], 1, "**late** devant une personne = décédé."),
      mcq('En quoi consiste la campagne ?', ['Une vidéo, une pétition et une collecte', 'Des affiches dans le métro', 'Une réduction sur le pain'], 0, "« a sixty-second **video**, a **petition**, and a page to **raise money** »."),
      mcq('By midnight, the video ___ 11,000 times.', ['was sharing', 'had been shared', 'has shared'], 1, "By + moment du passé, au passif → **had been shared**."),
      mcq('Pourquoi la fin crée-t-elle du suspense ?', ['L’inspecteur n’a pas l’air content.', 'Le four explose.', 'Samir disparaît.'], 0, "Il regarde la foule, ses papiers, « and **did not smile** ».")
    ]
  }),
  ep('flat-12', {
    id: 'flat-6', level: 'B2', emoji: '🎉', title: '6. Friday morning', subtitle: 'L’inspecteur a quelque chose à dire',
    summary: "L'inspecteur doit fermer la cave. Mais il goûte le pain et reconnaît celui de son enfance : il venait avec son père. Il ferme l'ancien four, puis remet le formulaire pour ouvrir une vraie boutique. Samir garde son appartement au même loyer.",
    paragraphs: [
      "\"Mrs Baird,\" said the inspector, \"I'm afraid I have no choice. This oven has to be shut down today.\" The crowd went quiet. Somebody at the back started to cry.",
      "\"I understand,\" said Mrs Baird calmly. \"But you must be hungry, coming all this way so early.\" And before he could answer, she had put a warm slice in his hand.",
      "He took a bite, out of politeness. Then he stopped chewing. For a moment, the tall man looked about six years old. \"My father used to bring me here,\" he said slowly. \"On Saturdays. We had to knock three times.\"",
      "He cleared his throat and opened his briefcase. \"As I was saying, the old oven has to go. However, had anyone asked for a licence, I would have brought this form a long time ago.\" He handed it to her. It was already filled in. Only the signature was missing.",
      "Three months later, Baird's opened its doors, with a queue that went around the corner. Samir still lives at number twelve, and he still pays four hundred pounds. He once asked Mrs Baird whether she was going to raise the rent.",
      "\"Don't be silly, dear,\" she said. \"Who else would have opened that door?\""
    ],
    glossary: {
      "i'm afraid": { fr: 'je suis désolé, mais', note: "Formule polie pour annoncer une mauvaise nouvelle, pas une vraie peur." },
      'shut down': { fr: 'fermé, arrêté' },
      'took a bite': { fr: 'a pris une bouchée' },
      'out of politeness': { fr: 'par politesse' },
      chewing: { fr: 'mâcher' },
      'cleared his throat': { fr: "s'est raclé la gorge" },
      'had anyone asked': { fr: 'si quelqu’un avait demandé', note: "Inversion soutenue = **if** anyone **had** asked." },
      'filled in': { fr: 'rempli' },
      missing: { fr: 'manquante' },
      'raise the rent': { fr: 'augmenter le loyer' },
      'who else': { fr: 'qui d’autre' }
    },
    questions: [
      mcq('« I’m afraid I have no choice » veut dire :', ['J’ai peur de choisir.', 'Je suis désolé, je n’ai pas le choix.', 'Vous n’avez pas choisi.'], 1, "**I'm afraid** adoucit une mauvaise nouvelle."),
      mcq('Pourquoi l’inspecteur s’arrête-t-il de mâcher ?', ['Le pain est mauvais.', 'Il reconnaît un goût de son enfance.', 'Il est pressé.'], 1, "« My father **used to** bring me here »."),
      mcq('Que contient sa mallette ?', ['Une amende', 'Un formulaire de licence déjà rempli', 'Une lettre de son père'], 1, "« It was already **filled in**. Only the signature was missing »."),
      mcq('« Had anyone asked » est une façon soutenue de dire :', ['If anyone had asked', 'Anyone has asked', 'When anyone asks'], 0, "On supprime **if** et on inverse : Had + sujet + participe."),
      mcq('Le loyer de Samir a-t-il augmenté ?', ['Oui, un peu', 'Non, il paie toujours 400 livres', 'Il ne paie plus rien'], 1, "« he **still pays** four hundred pounds »."),
      mcq('He asked her ___ she was going to raise the rent.', ['that', 'whether', 'what'], 1, "Question oui/non rapportée → **whether** ou if.")
    ]
  })
];

export const SERIALS: Serial[] = [
  { id: 'missing-logo', title: 'The Missing Logo', subtitle: 'Une stagiaire, une agence à Galway et un fichier disparu', emoji: '🚪', episodes: MISSING },
  { id: 'flat-12', title: 'Flat Twelve', subtitle: 'À Édimbourg, une petite porte à ne jamais ouvrir', emoji: '🗝️', episodes: FLAT }
];

export const SERIAL_BY_ID: Record<string, Serial> = Object.fromEntries(SERIALS.map((s) => [s.id, s]));
export const SERIAL_READINGS: Reading[] = SERIALS.flatMap((s) => s.episodes);
