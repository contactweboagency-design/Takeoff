import { fill, mcq, ord, tr, wordUnit } from './build.js';

// Phrases clés : survie, bureau, expressions idiomatiques et phrasal verbs.
// Règle des identifiants : ajoute les nouvelles phrases EN FIN de la dernière liste d'une unité.

export const SURVIVAL_UNITS = [
  wordUnit({
    id: 'phr-survival-1',
    level: 'A1',
    title: 'Se présenter',
    subtitle: 'Les premières phrases, à connaître par cœur',
    rule: "**Hi, I'm Luc.** · **I'm from France.** · **I'm a student.** · **Nice to meet you.** · **How are you? – I'm fine, thanks. And you?**",
    intro: "Apprends-les par cœur, avec le son : ce sont les phrases que tu diras le premier jour.",
    groups: [
      {
        title: 'Dire qui tu es',
        words: [
          { en: "Hi, I'm Luc.", fr: 'Salut, je suis Luc.', emoji: '👋' },
          { en: 'Nice to meet you.', fr: 'Enchanté.', emoji: '🤝', note: "Réponse : **Nice to meet you too.**" },
          { en: "I'm from France.", fr: 'Je viens de France.', emoji: '🇫🇷' },
          { en: "I'm from Strasbourg, in the east of France.", fr: "Je viens de Strasbourg, dans l'est de la France.", emoji: '📍' },
          { en: "I'm a marketing student.", fr: "Je suis étudiant en marketing.", emoji: '🎓', note: "N'oublie pas **a** devant un métier ou un statut : I'm **a** student." },
          { en: 'I work in a digital agency.', fr: 'Je travaille dans une agence digitale.', emoji: '💻' }
        ]
      },
      {
        title: 'Faire la conversation',
        words: [
          { en: 'How are you?', fr: 'Comment ça va ?', emoji: '🙂' },
          { en: "I'm fine, thanks. And you?", fr: 'Ça va, merci. Et toi ?', emoji: '👍' },
          { en: 'What do you do?', fr: 'Tu fais quoi dans la vie ?', emoji: '💼', note: "Ce n'est pas « que fais-tu maintenant » mais « quel est ton métier »." },
          { en: 'Where are you from?', fr: "Tu viens d'où ?", emoji: '🌍' },
          { en: "I've just arrived.", fr: 'Je viens d’arriver.', emoji: '🛬' },
          { en: 'See you later!', fr: 'À plus tard !', emoji: '👋' }
        ]
      }
    ],
    extra: [
      mcq('« Je suis étudiant. »', ["I'm student.", "I'm a student.", 'I have a student.'], 1, "Devant un métier ou un statut, il faut l'article : I'm **a** student, I'm **an** intern."),
      ord('Je viens de Strasbourg.', "I'm from Strasbourg.", "Venir de (origine) → **be from**.")
    ]
  }),

  wordUnit({
    id: 'phr-survival-2',
    level: 'A1',
    title: 'Je n’ai pas compris',
    subtitle: 'Demander de répéter, de parler lentement',
    rule: "**Sorry, could you repeat that?** · **Could you speak more slowly, please?** · **I don't understand.** · **What does … mean?** · **How do you say … in English?**",
    intro: "Les phrases qui sauvent : avec elles, tu ne restes jamais bloqué. Les anglophones les entendent tout le temps, aucune honte à les utiliser.",
    groups: [
      {
        title: 'Quand tu n’as pas compris',
        words: [
          { en: "Sorry, I don't understand.", fr: 'Désolé, je ne comprends pas.', emoji: '😕' },
          { en: 'Could you repeat that, please?', fr: 'Vous pouvez répéter, s’il vous plaît ?', emoji: '🔁' },
          { en: 'Could you speak more slowly, please?', fr: 'Vous pouvez parler plus lentement ?', emoji: '🐢' },
          { en: 'Sorry?', fr: 'Pardon ? (je n’ai pas entendu)', emoji: '👂', note: "Avec l'intonation qui monte. Plus poli que « What? »." },
          { en: 'What does "deadline" mean?', fr: 'Que veut dire « deadline » ?', emoji: '❔', note: "Attention : **does** + **mean** (sans s)." },
          { en: 'Can you write it down, please?', fr: 'Vous pouvez l’écrire ?', emoji: '✍️' }
        ]
      },
      {
        title: 'Quand tu cherches tes mots',
        words: [
          { en: 'How do you say "stage" in English?', fr: 'Comment on dit « stage » en anglais ?', emoji: '🗣️' },
          { en: "I'm not sure how to say it.", fr: 'Je ne sais pas trop comment le dire.', emoji: '🤷' },
          { en: 'My English is not very good yet.', fr: "Mon anglais n'est pas encore très bon.", emoji: '🌱', note: "Le petit **yet** (pas encore) montre que tu progresses." },
          { en: 'Just a second, please.', fr: 'Une seconde, s’il vous plaît.', emoji: '⏱️' },
          { en: 'Do you mean…?', fr: 'Vous voulez dire… ?', emoji: '🎯' },
          { en: 'Can you help me, please?', fr: 'Vous pouvez m’aider ?', emoji: '🙏' }
        ]
      }
    ],
    extra: [
      mcq('« Que veut dire ce mot ? »', ['What means this word?', 'What does this word mean?', 'What does this word means?'], 1, "Question au présent : **does** + verbe sans s. What does this word **mean**?"),
      tr('Vous pouvez répéter, s’il vous plaît ?', ['could you repeat that please', 'can you repeat that please', 'could you repeat please', 'can you repeat please', 'could you say that again please', 'can you say that again please'], "Demande polie → **Could you…** + verbe. « Repeat » ou « say that again ».")
    ]
  })
];

export const OFFICE_UNITS = [
  wordUnit({
    id: 'phr-office-meetings',
    level: 'A2',
    title: 'En réunion',
    subtitle: 'Prendre la parole, résumer, conclure',
    rule: "**Can I add something?** · **Let's move on to…** · **Just to clarify…** · **I'll send you an email.** · **Let's wrap up.**",
    groups: [
      {
        title: 'Participer',
        words: [
          { en: 'Can I add something?', fr: 'Je peux ajouter quelque chose ?', emoji: '✋' },
          { en: 'Sorry to interrupt, but…', fr: 'Désolé de vous couper, mais…', emoji: '🙊' },
          { en: 'Just to clarify, do you mean…?', fr: 'Pour être sûr, vous voulez dire… ?', emoji: '🔍' },
          { en: "I'll take care of it.", fr: "Je m'en occupe.", emoji: '🙋' },
          { en: 'I agree with Sarah.', fr: "Je suis d'accord avec Sarah.", emoji: '👍', note: "Jamais « I am agree » : **agree** est un verbe." },
          { en: 'Could you share your screen?', fr: 'Tu peux partager ton écran ?', emoji: '🖥️' }
        ]
      },
      {
        title: 'Organiser',
        words: [
          { en: "Let's get started.", fr: 'On commence.', emoji: '▶️' },
          { en: "Let's move on to the next point.", fr: 'Passons au point suivant.', emoji: '⏭️' },
          { en: "What's the next step?", fr: "Quelle est la prochaine étape ?", emoji: '🪜' },
          { en: "I'll send you a follow-up email.", fr: "Je t'envoie un mail récapitulatif.", emoji: '📧' },
          { en: "Let's wrap up.", fr: 'On conclut.', emoji: '🎁' },
          { en: 'Thanks, everyone.', fr: 'Merci à tous.', emoji: '🙌' }
        ]
      }
    ],
    extra: [
      mcq('« Je suis d’accord. »', ['I am agree.', 'I agree.', 'I am agreed.'], 1, "**Agree** est un verbe : I agree, I don't agree. Jamais « I am agree »."),
      ord('Passons au point suivant.', "Let's move on to the next point.", "Proposer de faire quelque chose ensemble → **Let's** + verbe.")
    ]
  }),

  wordUnit({
    id: 'phr-office-smalltalk',
    level: 'A2',
    title: 'Le small talk',
    subtitle: 'Météo, week-end, café : les petites conversations',
    rule: "Le small talk, c'est parler de tout et de rien pour créer du lien : **How was your weekend?** · **Any plans for the weekend?** · **Lovely weather today!** · **How's it going?**",
    intro: "Dans les pays anglophones, le small talk est très important : on parle quelques minutes avant chaque réunion, à la machine à café, dans l'ascenseur. Sujets sûrs : la météo, le week-end, les vacances, le sport. À éviter : salaire, politique, religion.",
    groups: [
      {
        title: 'Lancer la conversation',
        words: [
          { en: "How's it going?", fr: 'Ça va ? (familier)', emoji: '😊' },
          { en: 'How was your weekend?', fr: "C'était comment ton week-end ?", emoji: '🏖️' },
          { en: 'Any plans for the weekend?', fr: 'Des projets pour le week-end ?', emoji: '📆' },
          { en: 'Lovely weather today, isn’t it?', fr: 'Il fait super beau aujourd’hui, hein ?', emoji: '☀️', note: "Le petit **isn't it?** à la fin invite l'autre à répondre." },
          { en: 'It’s freezing today!', fr: 'Il fait un froid de canard !', emoji: '🥶' },
          { en: 'Did you have a good holiday?', fr: 'Tu as passé de bonnes vacances ?', emoji: '🌴', note: "Aux US : **vacation**." }
        ]
      },
      {
        title: 'Répondre et relancer',
        words: [
          { en: 'Not bad, thanks. You?', fr: 'Pas mal, merci. Et toi ?', emoji: '👌' },
          { en: 'It was great, thanks!', fr: "C'était super, merci !", emoji: '🤩' },
          { en: 'Nothing special, just relaxing.', fr: 'Rien de spécial, je me repose.', emoji: '🛋️' },
          { en: 'Oh really? Tell me more!', fr: 'Ah bon ? Raconte !', emoji: '👀' },
          { en: 'That sounds fun!', fr: 'Ça a l’air sympa !', emoji: '🎉' },
          { en: 'Anyway, I should get back to work.', fr: 'Bon, je devrais retourner bosser.', emoji: '💼', note: "**Anyway** sert à clore poliment une conversation." }
        ]
      }
    ],
    extra: [
      mcq('Un collègue te dit : « How was your weekend? » Que réponds-tu ?', ['Yes, thank you.', 'It was great, thanks! And yours?', 'I am weekend.'], 1, "On répond puis on relance : **It was great, thanks! And yours?** Le small talk, c'est un échange."),
      mcq('Quel sujet éviter en small talk ?', ['La météo', 'Ton salaire', 'Le week-end'], 1, "Salaire, politique et religion sont à éviter. La météo et le week-end sont parfaits.")
    ]
  }),

  wordUnit({
    id: 'phr-office-opinions',
    level: 'B1',
    title: 'Donner son avis poliment',
    subtitle: 'Être d’accord, pas d’accord, nuancer',
    rule: "Avis : **I think…**, **In my opinion…**, **I feel that…** · Désaccord poli : **I see your point, but…**, **I'm not sure I agree.**, **That's a good idea, however…** · Proposer : **What if we…?**, **How about…?**",
    intro: "En anglais pro, surtout au Royaume-Uni, on adoucit beaucoup. Un « No, that's wrong » direct peut paraître agressif. On dit plutôt « I see your point, but… ».",
    groups: [
      {
        title: 'Donner son avis',
        words: [
          { en: 'I think we should…', fr: 'Je pense qu’on devrait…', emoji: '💭' },
          { en: 'In my opinion…', fr: 'À mon avis…', emoji: '🗨️', note: "Jamais « In my opinion, I think » : c'est l'un ou l'autre." },
          { en: 'I feel that the budget is too low.', fr: "J'ai l'impression que le budget est trop bas.", emoji: '🤏' },
          { en: 'What do you think?', fr: "Qu'en penses-tu ?", emoji: '🤔' },
          { en: 'What if we tried TikTok?', fr: 'Et si on essayait TikTok ?', emoji: '💡', note: "**What if** + prétérit pour une suggestion douce." },
          { en: 'How about a giveaway?', fr: 'Et pourquoi pas un jeu-concours ?', emoji: '🎁', note: "**How about** + nom ou verbe en -ing." }
        ]
      },
      {
        title: 'Être en désaccord poliment',
        words: [
          { en: 'I see your point, but…', fr: 'Je comprends ton point de vue, mais…', emoji: '👁️' },
          { en: "I'm not sure I agree.", fr: 'Je ne suis pas sûr d’être d’accord.', emoji: '🤨' },
          { en: "That's a good idea. However…", fr: "C'est une bonne idée. Cependant…", emoji: '⚖️' },
          { en: 'I agree to some extent.', fr: "Je suis d'accord jusqu'à un certain point.", emoji: '📏' },
          { en: 'Could we look at it differently?', fr: 'On pourrait voir ça autrement ?', emoji: '🔄' },
          { en: 'Fair enough.', fr: "C'est juste, d'accord.", emoji: '🤝', note: "Pour accepter l'argument de l'autre." }
        ]
      }
    ],
    extra: [
      mcq('La façon la plus polie de ne pas être d’accord :', ["No, you're wrong.", 'I see your point, but I think we need more data.', "That's a bad idea."], 1, "On reconnaît d'abord l'avis de l'autre, puis on nuance : **I see your point, but…**"),
      mcq('« Et si on lançait un podcast ? »', ['What if we launched a podcast?', 'And if we launch a podcast?', 'What about we launch a podcast?'], 0, "Suggestion douce → **What if we** + prétérit (launched). **How about** se construit avec -ing : How about launching…"),
      fill('How about ___ a newsletter? (créer)', ['creating', 'starting', 'making'], "**How about** est suivi d'un verbe en **-ing**.")
    ]
  })
];

export const IDIOM_UNITS = [
  wordUnit({
    id: 'phr-idioms-1',
    level: 'B1',
    title: 'Expressions au bureau',
    subtitle: 'Break the ice, on the same page…',
    rule: "Des expressions qu'on entend tous les jours au travail : **break the ice**, **on the same page**, **touch base**, **think outside the box**, **a win-win**, **back to square one**.",
    intro: "Ne les traduis pas mot à mot ! Apprends le sens global. Tu n'as pas besoin de les utiliser tout de suite, mais tu dois les comprendre.",
    groups: [
      {
        title: 'Au travail',
        words: [
          { en: 'to break the ice', fr: 'briser la glace', emoji: '🧊', ex: 'We played a game to break the ice.', exFr: 'On a fait un jeu pour briser la glace.' },
          { en: 'to be on the same page', fr: 'être sur la même longueur d’onde', emoji: '📖', ex: "Let's make sure we're on the same page.", exFr: 'Vérifions qu’on est d’accord.' },
          { en: 'to touch base', fr: 'faire un petit point, reprendre contact', emoji: '📲', ex: "Let's touch base next week.", exFr: 'On refait un point la semaine prochaine.' },
          { en: 'to think outside the box', fr: 'sortir des sentiers battus', emoji: '📦', ex: 'We need to think outside the box.', exFr: 'Il faut être créatif.' },
          { en: 'a win-win', fr: 'du gagnant-gagnant', emoji: '🏆', ex: "It's a win-win for both brands.", exFr: "C'est gagnant-gagnant pour les deux marques." },
          { en: 'back to square one', fr: 'retour à la case départ', emoji: '🔙', ex: 'The client said no, so we are back to square one.', exFr: 'Le client a dit non, retour à la case départ.' }
        ]
      },
      {
        title: 'Le temps et l’effort',
        words: [
          { en: 'ASAP (as soon as possible)', fr: 'dès que possible', emoji: '⚡', ex: 'Please send it ASAP.', exFr: 'Envoie-le dès que possible.' },
          { en: 'to be swamped', fr: 'être débordé', emoji: '🌊', ex: "I'm swamped this week.", exFr: 'Je suis débordé cette semaine.' },
          { en: 'to call it a day', fr: "s'arrêter là pour aujourd'hui", emoji: '🌙', ex: "Let's call it a day.", exFr: "On s'arrête là pour aujourd'hui." },
          { en: 'a piece of cake', fr: "du gâteau, très facile", emoji: '🍰', ex: 'The test was a piece of cake.', exFr: 'Le test était super facile.' },
          { en: 'to keep me in the loop', fr: 'me tenir au courant', emoji: '🔁', ex: 'Please keep me in the loop.', exFr: 'Tiens-moi au courant.' },
          { en: 'the ball is in your court', fr: "la balle est dans ton camp", emoji: '🎾', ex: 'I sent the proposal, the ball is in their court.', exFr: "J'ai envoyé la propal, c'est à eux de jouer." }
        ]
      }
    ],
    extra: [
      mcq('Ta responsable te dit « Keep me in the loop ». Elle veut :', ['que tu la tiennes au courant', 'que tu fasses des boucles', 'que tu restes au bureau'], 0, "**Keep me in the loop** = tiens-moi au courant (mets-moi en copie des échanges)."),
      mcq('« We are back to square one » veut dire :', ['on a fini', 'on repart de zéro', 'on est sur la place'], 1, "**Back to square one** = retour à la case départ.")
    ]
  }),

  wordUnit({
    id: 'phr-idioms-2',
    level: 'B2',
    title: 'Expressions du quotidien',
    subtitle: 'Under the weather, cost an arm and a leg…',
    rule: "Des expressions très courantes : **under the weather** (pas en forme), **cost an arm and a leg** (coûter les yeux de la tête), **once in a blue moon** (tous les 36 du mois), **it's raining cats and dogs** (il pleut des cordes).",
    groups: [
      {
        title: 'Expressions imagées',
        words: [
          { en: 'to feel under the weather', fr: 'ne pas être en forme', emoji: '🌧️', ex: "I'm feeling a bit under the weather today.", exFr: "Je ne suis pas trop en forme aujourd'hui." },
          { en: 'to cost an arm and a leg', fr: 'coûter les yeux de la tête', emoji: '💸', ex: 'Rent in London costs an arm and a leg.', exFr: 'Les loyers à Londres coûtent une fortune.' },
          { en: 'once in a blue moon', fr: 'tous les 36 du mois', emoji: '🌕', ex: 'I go to the gym once in a blue moon.', exFr: 'Je vais à la salle tous les 36 du mois.' },
          { en: "it's raining cats and dogs", fr: 'il pleut des cordes', emoji: '⛈️', ex: "Take an umbrella, it's raining cats and dogs.", exFr: 'Prends un parapluie, il pleut des cordes.' },
          { en: 'to hit the nail on the head', fr: 'mettre le doigt dessus', emoji: '🔨', ex: 'You hit the nail on the head.', exFr: "Tu as mis le doigt dessus." },
          { en: 'to be over the moon', fr: 'être aux anges', emoji: '🌙', ex: 'I was over the moon when I got the job.', exFr: "J'étais aux anges quand j'ai eu le poste." }
        ]
      },
      {
        title: 'Expressions de conversation',
        words: [
          { en: "It's up to you.", fr: "C'est toi qui vois.", emoji: '🫵' },
          { en: 'No worries!', fr: 'Pas de souci !', emoji: '😌', note: "Très courant en Australie et au Royaume-Uni." },
          { en: 'Fingers crossed!', fr: 'Croisons les doigts !', emoji: '🤞' },
          { en: "I'll play it by ear.", fr: "J'improviserai, on verra.", emoji: '👂' },
          { en: 'Better late than never.', fr: 'Mieux vaut tard que jamais.', emoji: '⏰' },
          { en: 'to get the hang of it', fr: 'prendre le coup de main', emoji: '🧩', ex: "English is hard, but I'm getting the hang of it.", exFr: "L'anglais c'est dur, mais je prends le coup de main." }
        ]
      }
    ],
    extra: [
      mcq('« Ce resto coûte les yeux de la tête. »', ['This restaurant costs the eyes of the head.', 'This restaurant costs an arm and a leg.', 'This restaurant costs a leg.'], 1, "L'image change d'une langue à l'autre : en anglais, c'est **an arm and a leg** (un bras et une jambe)."),
      mcq('Ton collègue dit « I’m feeling under the weather ». Il est :', ['un peu malade', 'mouillé par la pluie', 'de très bonne humeur'], 0, "**Under the weather** = pas en forme, un peu malade.")
    ]
  })
];

export const PHRASAL_UNITS = [
  wordUnit({
    id: 'phr-phrasal-1',
    level: 'A2',
    title: 'Phrasal verbs du quotidien',
    subtitle: 'Get up, look for, turn on, find out…',
    rule: "Un **phrasal verb** = verbe + petit mot (up, out, on, off, for…). Le petit mot change le sens : **look** (regarder) → **look for** (chercher), **look after** (s'occuper de).",
    intro: "C'est la bête noire des Français, parce qu'on ne peut pas deviner le sens. La solution : les apprendre un par un, avec un exemple, comme du vocabulaire.",
    groups: [
      {
        title: 'La journée',
        words: [
          { en: 'to get up', fr: 'se lever', emoji: '⏰', ex: 'I get up at 7.', exFr: 'Je me lève à 7 h.', note: "**wake up** = se réveiller ; **get up** = sortir du lit." },
          { en: 'to look for', fr: 'chercher', emoji: '🔎', ex: "I'm looking for my keys.", exFr: 'Je cherche mes clés.' },
          { en: 'to turn on', fr: 'allumer', emoji: '💡', ex: 'Can you turn on the light?', exFr: 'Tu peux allumer la lumière ?' },
          { en: 'to turn off', fr: 'éteindre', emoji: '🔌', ex: 'Turn off your phone, please.', exFr: 'Éteins ton téléphone, s’il te plaît.' },
          { en: 'to put on', fr: 'mettre (un vêtement)', emoji: '🧥', ex: 'Put on your coat, it’s cold.', exFr: 'Mets ton manteau, il fait froid.' },
          { en: 'to take off', fr: 'enlever ; décoller (avion)', emoji: '🛫', ex: 'The plane takes off at 9.', exFr: "L'avion décolle à 9 h." }
        ]
      },
      {
        title: 'Les relations',
        words: [
          { en: 'to find out', fr: 'découvrir, apprendre (une info)', emoji: '🕵️', ex: 'I found out that the shop was closed.', exFr: "J'ai appris que la boutique était fermée." },
          { en: 'to look after', fr: "s'occuper de", emoji: '🧸', ex: 'She looks after her little brother.', exFr: "Elle s'occupe de son petit frère." },
          { en: 'to get on with', fr: "bien s'entendre avec", emoji: '🤗', ex: 'I get on well with my colleagues.', exFr: "Je m'entends bien avec mes collègues." },
          { en: 'to give up', fr: 'abandonner, arrêter', emoji: '🏳️', ex: "Don't give up!", exFr: "N'abandonne pas !" },
          { en: 'to come back', fr: 'revenir', emoji: '↩️', ex: 'I will come back tomorrow.', exFr: 'Je reviendrai demain.' },
          { en: 'to pick up', fr: 'aller chercher (quelqu’un) ; ramasser', emoji: '🚗', ex: 'Can you pick me up at the station?', exFr: 'Tu peux venir me chercher à la gare ?' }
        ]
      }
    ],
    extra: [
      mcq('« Je cherche un appartement. »', ["I'm looking at a flat.", "I'm looking for a flat.", "I'm looking after a flat."], 1, "Chercher → **look for**. Look at = regarder ; look after = s'occuper de."),
      fill("Don't ___ up! You're making progress. (abandonner)", 'give', "Abandonner → **give up**.")
    ]
  }),

  wordUnit({
    id: 'phr-phrasal-2',
    level: 'B1',
    title: 'Phrasal verbs au travail',
    subtitle: 'Set up, follow up, carry out, deal with…',
    rule: "Au bureau : **set up** (mettre en place), **follow up** (relancer, faire le suivi), **carry out** (réaliser), **deal with** (gérer, s'occuper de), **come up with** (trouver une idée), **put off** (repousser).",
    groups: [
      {
        title: 'Gérer un projet',
        words: [
          { en: 'to set up', fr: 'mettre en place, créer', emoji: '🛠️', ex: 'We set up a new Instagram account.', exFr: 'On a créé un nouveau compte Instagram.' },
          { en: 'to carry out', fr: 'réaliser, mener', emoji: '📋', ex: 'We carried out a survey.', exFr: 'On a mené une enquête.' },
          { en: 'to come up with', fr: 'trouver, proposer (une idée)', emoji: '💡', ex: 'She came up with a great slogan.', exFr: 'Elle a trouvé un super slogan.' },
          { en: 'to deal with', fr: "gérer, s'occuper de", emoji: '🧯', ex: 'I deal with customer complaints.', exFr: "Je m'occupe des réclamations clients." },
          { en: 'to follow up', fr: 'relancer, faire le suivi', emoji: '📨', ex: "I'm following up on my email.", exFr: 'Je reviens vers vous au sujet de mon mail.' },
          { en: 'to put off', fr: 'repousser, reporter', emoji: '📆', ex: 'They put off the launch until May.', exFr: 'Ils ont repoussé le lancement à mai.' }
        ]
      },
      {
        title: 'Travailler ensemble',
        words: [
          { en: 'to fill in', fr: 'remplir (un formulaire)', emoji: '📝', ex: 'Please fill in this form.', exFr: 'Merci de remplir ce formulaire.', note: "Aux US : **fill out**." },
          { en: 'to sign up', fr: "s'inscrire", emoji: '✍️', ex: 'Sign up for our newsletter!', exFr: 'Inscrivez-vous à notre newsletter !' },
          { en: 'to get back to', fr: 'revenir vers quelqu’un (répondre)', emoji: '↪️', ex: "I'll get back to you tomorrow.", exFr: 'Je reviens vers vous demain.' },
          { en: 'to point out', fr: 'souligner, faire remarquer', emoji: '👉', ex: 'She pointed out a mistake.', exFr: 'Elle a relevé une erreur.' },
          { en: 'to figure out', fr: 'comprendre, trouver (la solution)', emoji: '🧩', ex: "I can't figure out this tool.", exFr: "Je n'arrive pas à comprendre cet outil." },
          { en: 'to run out of', fr: 'manquer de, ne plus avoir', emoji: '🪫', ex: "We're running out of time.", exFr: 'On manque de temps.' }
        ]
      }
    ],
    extra: [
      mcq('« Je reviens vers vous demain. »', ["I'll come back to you tomorrow.", "I'll get back to you tomorrow.", "I'll return you tomorrow."], 1, "Revenir vers quelqu'un (pour répondre) → **get back to**. Expression incontournable dans les e-mails pro."),
      tr('Elle a trouvé une super idée.', ['she came up with a great idea', 'she came up with a good idea', 'she had a great idea', 'she found a great idea', 'she came up with a brilliant idea'], "Trouver une idée → **come up with** (prétérit : came up with).")
    ]
  }),

  wordUnit({
    id: 'phr-phrasal-3',
    level: 'B2',
    title: 'Phrasal verbs : niveau pro',
    subtitle: 'Roll out, scale up, back up, sum up…',
    rule: "Pour parler stratégie : **roll out** (déployer), **scale up** (passer à plus grande échelle), **back up** (appuyer, étayer), **sum up** (résumer), **stand out** (se démarquer), **take on** (prendre en charge).",
    groups: [
      {
        title: 'Stratégie et marketing',
        words: [
          { en: 'to roll out', fr: 'déployer, lancer progressivement', emoji: '🚀', ex: 'We will roll out the campaign in three countries.', exFr: 'On va déployer la campagne dans trois pays.' },
          { en: 'to scale up', fr: 'passer à plus grande échelle', emoji: '📈', ex: 'The startup wants to scale up.', exFr: 'La startup veut changer d’échelle.' },
          { en: 'to stand out', fr: 'se démarquer', emoji: '⭐', ex: 'Our brand needs to stand out.', exFr: 'Notre marque doit se démarquer.' },
          { en: 'to back up', fr: 'appuyer, étayer ; sauvegarder', emoji: '📊', ex: 'Back up your ideas with data.', exFr: 'Appuie tes idées avec des chiffres.' },
          { en: 'to sum up', fr: 'résumer', emoji: '🧾', ex: 'To sum up, the test worked.', exFr: 'Pour résumer, le test a marché.' },
          { en: 'to take on', fr: 'prendre en charge, embaucher', emoji: '🫡', ex: 'I took on more responsibilities.', exFr: "J'ai pris plus de responsabilités." }
        ]
      },
      {
        title: 'Situations délicates',
        words: [
          { en: 'to turn down', fr: 'refuser', emoji: '🙅', ex: 'They turned down our proposal.', exFr: 'Ils ont refusé notre proposition.' },
          { en: 'to bring up', fr: 'aborder (un sujet)', emoji: '🗣️', ex: 'Can I bring up the budget?', exFr: 'Je peux aborder le budget ?' },
          { en: 'to step in', fr: 'intervenir, prendre le relais', emoji: '🦸', ex: 'I stepped in when my manager was sick.', exFr: "J'ai pris le relais quand ma responsable était malade." },
          { en: 'to look into', fr: 'examiner, se pencher sur', emoji: '🔬', ex: "I'll look into it.", exFr: 'Je vais regarder ça.' },
          { en: 'to put forward', fr: 'avancer, proposer (une idée)', emoji: '🙋', ex: 'He put forward a new strategy.', exFr: 'Il a proposé une nouvelle stratégie.' },
          { en: 'to catch up', fr: 'rattraper ; faire le point', emoji: '☕', ex: "Let's catch up over coffee.", exFr: 'On fait le point autour d’un café.' }
        ]
      }
    ],
    extra: [
      mcq('« Le client a refusé notre offre. »', ['The client turned down our offer.', 'The client turned off our offer.', 'The client put down our offer.'], 0, "Refuser → **turn down**. Turn off = éteindre."),
      ord('Notre marque doit se démarquer.', 'Our brand needs to stand out.', "Se démarquer → **stand out**. Devoir (besoin) → **need to**.")
    ]
  })
];
