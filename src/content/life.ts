import { fill, mcq, ord, tr, unit, wordUnit } from './build.js';

// Pratique réelle : situations du quotidien à l'étranger et culture pro des pays anglophones.
// N'ajoute de nouveaux exercices qu'à la FIN d'une unité.

export const SITUATION_UNITS = [
  wordUnit({
    id: 'life-restaurant',
    level: 'A1',
    title: 'Au restaurant',
    subtitle: 'Réserver, commander, payer',
    rule: "Commander poliment : **Can I have…?** / **I'd like…** (je voudrais). Demander : **Could we have the bill, please?** Aux US : the check.",
    intro: "Écoute le dialogue, puis apprends les phrases. Tu peux ensuite le jouer pour de vrai avec l'IA (onglet Parler, « Au restaurant »).",
    groups: [
      {
        title: 'Les phrases utiles',
        words: [
          { en: 'A table for two, please.', fr: 'Une table pour deux, s’il vous plaît.', emoji: '🍽️' },
          { en: 'Can I see the menu, please?', fr: 'Je peux voir la carte ?', emoji: '📜' },
          { en: "I'd like the chicken, please.", fr: 'Je voudrais le poulet, s’il vous plaît.', emoji: '🍗', note: "**I'd like** = I would like, poli et naturel." },
          { en: 'Can I have some water, please?', fr: "Je peux avoir de l'eau ?", emoji: '💧', note: "En Irlande et au Royaume-Uni, l'eau du robinet (**tap water**) est gratuite." },
          { en: "I'm allergic to nuts.", fr: 'Je suis allergique aux fruits à coque.', emoji: '🥜' },
          { en: 'Could we have the bill, please?', fr: "L'addition, s'il vous plaît.", emoji: '🧾' },
          { en: 'Can I pay by card?', fr: 'Je peux payer par carte ?', emoji: '💳' },
          { en: 'It was delicious, thank you!', fr: "C'était délicieux, merci !", emoji: '😋' }
        ]
      }
    ],
    lesson: [
      {
        title: 'Le dialogue',
        text: "Luc arrive dans un restaurant à Dublin.",
        examples: [
          { en: 'Waiter: Hi there! Do you have a booking?', fr: 'Serveur : Bonjour ! Vous avez réservé ?' },
          { en: "Luc: No, I don't. A table for one, please.", fr: 'Luc : Non. Une table pour une personne, s’il vous plaît.' },
          { en: 'Waiter: Sure. Are you ready to order?', fr: 'Serveur : Bien sûr. Vous êtes prêt à commander ?' },
          { en: "Luc: Yes, I'd like the fish and chips, please.", fr: 'Luc : Oui, je voudrais le fish and chips.' },
          { en: 'Waiter: Anything to drink?', fr: 'Serveur : Quelque chose à boire ?' },
          { en: 'Luc: Just tap water, thanks.', fr: "Luc : Juste de l'eau du robinet, merci." }
        ],
        trap: "Ne dis pas « I want » au serveur : c'est trop direct. Dis **I'd like** ou **Can I have**."
      }
    ],
    extra: [
      mcq('Le plus poli pour commander :', ['I want a coffee.', "I'd like a coffee, please.", 'Give me a coffee.'], 1, "**I'd like…, please** est poli. « I want » sonne exigeant, comme un enfant."),
      mcq('« Are you ready to order? » veut dire :', ['Vous êtes prêt à commander ?', 'Vous avez réservé ?', 'Vous voulez l’addition ?'], 0, "**to order** = commander.")
    ]
  }),

  wordUnit({
    id: 'life-doctor',
    level: 'A2',
    title: 'Chez le médecin',
    subtitle: 'Prendre rendez-vous, expliquer ses symptômes',
    rule: "Prendre rendez-vous : **I'd like to make an appointment.** Expliquer : **I have a…** (headache, fever) / **My … hurts.** Depuis quand : **for two days** / **since Monday**.",
    groups: [
      {
        title: 'Les phrases utiles',
        words: [
          { en: "I'd like to make an appointment.", fr: "J'aimerais prendre rendez-vous.", emoji: '📅' },
          { en: "I don't feel well.", fr: 'Je ne me sens pas bien.', emoji: '🤒' },
          { en: 'I have a sore throat and a fever.', fr: "J'ai mal à la gorge et de la fièvre.", emoji: '🌡️' },
          { en: 'My back hurts.', fr: "J'ai mal au dos.", emoji: '🦴', note: "**hurt** = faire mal : My head hurts, my leg hurts." },
          { en: "I've had it for three days.", fr: "Ça fait trois jours que je l'ai.", emoji: '⏳', note: "Depuis + durée → present perfect + **for** (pas de présent comme en français)." },
          { en: "I'm allergic to penicillin.", fr: 'Je suis allergique à la pénicilline.', emoji: '⚠️' },
          { en: 'Do I need a prescription?', fr: "J'ai besoin d'une ordonnance ?", emoji: '📋' },
          { en: 'How often should I take it?', fr: 'Je le prends combien de fois ?', emoji: '💊' }
        ]
      }
    ],
    lesson: [
      {
        title: 'Le dialogue',
        text: "Luc appelle un cabinet médical (a GP surgery).",
        examples: [
          { en: 'Receptionist: Good morning, how can I help?', fr: 'Accueil : Bonjour, je peux vous aider ?' },
          { en: "Luc: Hi, I'd like to make an appointment, please. I don't feel well.", fr: "Luc : Bonjour, j'aimerais prendre rendez-vous. Je ne me sens pas bien." },
          { en: 'Receptionist: What are your symptoms?', fr: 'Accueil : Quels sont vos symptômes ?' },
          { en: "Luc: I have a fever and a sore throat. I've had it for two days.", fr: "Luc : J'ai de la fièvre et mal à la gorge. Depuis deux jours." },
          { en: 'Receptionist: Can you come in at 3 pm?', fr: 'Accueil : Vous pouvez venir à 15 h ?' },
          { en: "Luc: Yes, that's perfect. Thank you.", fr: "Luc : Oui, c'est parfait. Merci." }
        ],
        trap: "« J'ai de la fièvre depuis deux jours » → **I've had a fever for two days**, pas « I have a fever since two days »."
      }
    ],
    extra: [
      mcq('« J’ai mal à la tête depuis hier. »', ['I have a headache since yesterday.', "I've had a headache since yesterday.", 'I had a headache since yesterday.'], 1, "Une situation qui dure jusqu'à maintenant → **present perfect** : I've had… **since** yesterday."),
      fill('My leg ___ . (me fait mal)', ['hurts'], "Avoir mal → **hurt**, avec un s à la 3e personne : my leg hurts.")
    ]
  }),

  wordUnit({
    id: 'life-bank',
    level: 'A2',
    title: 'Ouvrir un compte',
    subtitle: 'À la banque, avec les bons papiers',
    rule: "**I'd like to open a bank account.** Les papiers : **ID** (pièce d'identité), **proof of address** (justificatif de domicile). Les questions : **Is there a monthly fee?** **How long does it take?**",
    groups: [
      {
        title: 'Les phrases utiles',
        words: [
          { en: "I'd like to open a bank account.", fr: "J'aimerais ouvrir un compte bancaire.", emoji: '🏦' },
          { en: "I've just moved here for work.", fr: "Je viens d'arriver ici pour le travail.", emoji: '✈️' },
          { en: 'What documents do I need?', fr: 'De quels documents ai-je besoin ?', emoji: '📂' },
          { en: 'Here is my passport.', fr: 'Voici mon passeport.', emoji: '🛂' },
          { en: 'a proof of address', fr: 'un justificatif de domicile', emoji: '🏠', note: "Souvent une facture ou un contrat de location à ton nom." },
          { en: 'Is there a monthly fee?', fr: 'Il y a des frais mensuels ?', emoji: '💶' },
          { en: 'When will I get my card?', fr: 'Quand vais-je recevoir ma carte ?', emoji: '💳' },
          { en: 'Can I do it online?', fr: 'Je peux le faire en ligne ?', emoji: '📱' }
        ]
      }
    ],
    lesson: [
      {
        title: 'Le dialogue',
        text: "Luc est dans une banque à Toronto.",
        examples: [
          { en: "Clerk: Hi, what can I do for you today?", fr: "Conseillère : Bonjour, que puis-je faire pour vous ?" },
          { en: "Luc: Hi, I'd like to open a bank account. I've just moved here for work.", fr: "Luc : Bonjour, j'aimerais ouvrir un compte. Je viens d'arriver pour le travail." },
          { en: 'Clerk: Great. Do you have ID and a proof of address?', fr: 'Conseillère : Très bien. Vous avez une pièce d’identité et un justificatif de domicile ?' },
          { en: 'Luc: Here is my passport and my lease.', fr: 'Luc : Voici mon passeport et mon bail.' },
          { en: 'Clerk: Perfect. Your card will arrive in about a week.', fr: 'Conseillère : Parfait. Votre carte arrivera dans une semaine environ.' }
        ],
        trap: "Beaucoup de jeunes expatriés utilisent aussi une banque en ligne. Dans tous les cas, garde tes papiers (passeport, bail, contrat) à portée de main."
      }
    ],
    extra: [
      mcq('« De quels documents ai-je besoin ? »', ['Which documents I need?', 'What documents do I need?', 'What documents I need?'], 1, "Question au présent → **do** + sujet + verbe : What documents **do I need**?"),
      tr("J'aimerais ouvrir un compte.", ["i'd like to open an account", 'i would like to open an account', "i'd like to open a bank account", 'i would like to open a bank account'], "Souhait poli → **I'd like to** + verbe.")
    ]
  }),

  wordUnit({
    id: 'life-flat-visit',
    level: 'A2',
    title: 'Visiter un appart',
    subtitle: 'Poser les bonnes questions au propriétaire',
    rule: "Les questions clés : **How much is the rent?** · **Are bills included?** · **How much is the deposit?** · **When is it available?** · **Is it furnished?**",
    groups: [
      {
        title: 'Les phrases utiles',
        words: [
          { en: "I'm calling about the flat.", fr: "J'appelle pour l'appartement.", emoji: '📞' },
          { en: 'Is it still available?', fr: 'Il est toujours disponible ?', emoji: '✅' },
          { en: 'How much is the rent?', fr: 'Le loyer est de combien ?', emoji: '💸' },
          { en: 'Are bills included?', fr: 'Les charges sont comprises ?', emoji: '🧾' },
          { en: 'How much is the deposit?', fr: 'La caution est de combien ?', emoji: '🔐' },
          { en: 'When can I move in?', fr: 'Quand est-ce que je peux emménager ?', emoji: '📦' },
          { en: 'Can I visit it this week?', fr: 'Je peux le visiter cette semaine ?', emoji: '👀' },
          { en: 'Is it close to public transport?', fr: "C'est près des transports ?", emoji: '🚇' }
        ]
      }
    ],
    lesson: [
      {
        title: 'Le dialogue',
        text: "Luc visite un appartement à Manchester.",
        examples: [
          { en: "Landlady: Come in! So, this is the living room.", fr: "Propriétaire : Entrez ! Alors, voici le salon." },
          { en: "Luc: It's very bright. How much is the rent?", fr: "Luc : C'est très lumineux. Le loyer est de combien ?" },
          { en: "Landlady: It's 850 pounds a month.", fr: 'Propriétaire : 850 livres par mois.' },
          { en: 'Luc: Are bills included?', fr: 'Luc : Les charges sont comprises ?' },
          { en: 'Landlady: Water is included, but not electricity.', fr: "Propriétaire : L'eau oui, mais pas l'électricité." },
          { en: 'Luc: OK. When can I move in?', fr: 'Luc : D’accord. Quand est-ce que je peux emménager ?' }
        ],
        trap: "Méfie-toi des annonces trop belles qui demandent de payer la caution avant toute visite : c'est une arnaque fréquente. Visite (au moins en vidéo) avant de payer."
      }
    ],
    extra: [
      mcq('« Le loyer est de combien ? »', ['How much is the rent?', 'How many is the rent?', 'What is the rent price how much?'], 0, "Un prix → **How much**. How many = combien (avec un nom qu'on compte)."),
      ord('Quand est-ce que je peux emménager ?', 'When can I move in?', "Emménager → **move in**. Question avec can : When **can I** move in?")
    ]
  })
];

const culture = (def: Parameters<typeof unit>[0]) => unit({ ...def, module: 'library' });

export const CULTURE_UNITS = [
  culture({
    id: 'cult-uk',
    level: 'B1',
    title: 'Royaume-Uni',
    subtitle: 'Politesse, ironie et sous-entendus',
    rule: "Au Royaume-Uni, on est **indirect** : on adoucit tout (could you possibly…, I'm afraid…). L'ironie et l'autodérision sont partout. On dit **sorry** et **please** très souvent.",
    lesson: [
      {
        title: 'Le style de communication',
        text: "Les Britanniques évitent la confrontation. Une critique est souvent enrobée : « **That's an interesting idea** » peut vouloir dire « je ne suis pas convaincu ». « **Not bad** » est souvent un vrai compliment.\nOn s'excuse beaucoup : **sorry** sert aussi à interrompre, à demander de répéter, ou à passer dans un couloir.",
        examples: [
          { en: "I'm afraid we can't do that.", fr: "Je crains qu'on ne puisse pas faire ça. (= non)" },
          { en: 'Could you possibly send it by Friday?', fr: 'Tu pourrais éventuellement l’envoyer d’ici vendredi ? (= envoie-le vendredi)' },
          { en: 'With the greatest respect…', fr: 'Avec tout le respect… (= je ne suis pas du tout d’accord)' }
        ]
      },
      {
        title: 'Au bureau',
        text: "La ponctualité compte. Les réunions commencent par du **small talk** (météo, week-end). Le pub après le travail (**after-work drinks**) est un moment important pour créer du lien : tu peux prendre une boisson sans alcool, personne ne te jugera.\nLes e-mails sont courts et polis : **Hi Sarah,** … **Many thanks,** / **Best wishes,**.",
        trap: "Un « I hear what you say » britannique veut souvent dire « je ne suis pas d'accord et je ne changerai pas d'avis ». Écoute le ton !"
      }
    ],
    exercises: [
      mcq('Ton manager britannique dit « That’s an interesting idea… ». Il pense probablement :', ['C’est génial, on le fait.', 'Je ne suis pas convaincu.', 'Je ne comprends pas.'], 1, "Les Britanniques sont indirects : « interesting » peut cacher un doute. Écoute le ton et la suite."),
      mcq('« I’m afraid we can’t do that » veut dire :', ['On a peur de le faire.', 'Non, ce n’est pas possible (poliment).', 'On le fera plus tard.'], 1, "**I'm afraid…** = « je crains que… » : une façon polie de dire non."),
      mcq('Pour demander poliment à un collègue britannique :', ['Send me the file.', 'Could you send me the file, please?', 'You must send me the file.'], 1, "Une demande se formule en question : **Could you…, please?** L'impératif seul paraît sec."),
      mcq('Après le travail, l’équipe va au pub. Tu ne bois pas d’alcool :', ['Tu refuses d’y aller.', 'Tu y vas et tu prends un soft.', 'Tu leur expliques que c’est mal.'], 1, "Le pub, c'est surtout social. Prendre un soft drink est tout à fait normal."),
      mcq('« Not bad at all! » de la part d’un Britannique, c’est :', ['une critique', 'un vrai compliment', 'une insulte'], 1, "La litote est typique : **not bad** = plutôt bien, voire très bien."),
      mcq('Une formule de fin d’e-mail courante au Royaume-Uni :', ['Kisses,', 'Best wishes,', 'Cordially yours forever,'], 1, "**Best wishes,** / **Kind regards,** / **Many thanks,** sont les plus courantes."),
      mcq('Un « appartement » au Royaume-Uni :', ['a flat', 'an apartment', 'a condo'], 0, "UK : **flat**. US et Canada : apartment (condo = appartement en copropriété)."),
      mcq('Pourquoi les Britanniques disent-ils souvent « sorry » ?', ['Ils ont toujours tort.', 'C’est une politesse pour interrompre, passer, demander.', 'Pour se moquer.'], 1, "**Sorry** est un mot-outil de politesse : pour interrompre, demander de répéter, passer devant quelqu'un.")
    ]
  }),

  culture({
    id: 'cult-us',
    level: 'B1',
    title: 'États-Unis',
    subtitle: 'Direct, positif et orienté résultats',
    rule: "Aux États-Unis, on est plus **direct** et **enthousiaste** : great, awesome, amazing. On parle chiffres et résultats. On se vend sans fausse modestie : c'est normal de dire ce qu'on a réussi.",
    lesson: [
      {
        title: 'Le style de communication',
        text: "Les Américains sont positifs et directs. « **Great job!** », « **Awesome!** » sont fréquents : ne les prends pas pour des compliments exceptionnels. Au contraire, un ton trop neutre peut paraître froid.\nEn entretien, on parle de ses réussites avec des chiffres : « I increased engagement by 40% ». La modestie à la française peut faire croire que tu n'as rien fait.",
        examples: [
          { en: 'I led a campaign that increased sales by 20%.', fr: "J'ai piloté une campagne qui a augmenté les ventes de 20 %." },
          { en: "That's awesome, thanks for sharing!", fr: "Génial, merci du partage !" },
          { en: "Let's circle back on this next week.", fr: 'Revenons là-dessus la semaine prochaine.' }
        ]
      },
      {
        title: 'Au bureau',
        text: "Les prénoms s'utilisent tout de suite, même avec le grand patron. Le temps, c'est de l'argent : les réunions sont souvent courtes, avec un objectif clair. On écrit en orthographe américaine : **color**, **organize**, **center**.\nLe CV s'appelle **résumé** : une page, sans photo ni âge (c'est même déconseillé, à cause des lois contre la discrimination).",
        trap: "« How are you? » est une salutation, pas une vraie question. On répond « **Good, thanks! You?** » et on continue, sans raconter sa journée."
      }
    ],
    exercises: [
      mcq('« How are you? » aux États-Unis, c’est :', ['une vraie question sur ta santé', 'une simple salutation', 'une question indiscrète'], 1, "C'est une formule. Réponse attendue : **Good, thanks! You?**"),
      mcq('En entretien aux États-Unis, la meilleure façon de parler de ton alternance :', ['I did some small things.', 'I grew our Instagram community by 35% in six months.', "I wasn't very important."], 1, "On met en avant ses résultats, avec des chiffres. La fausse modestie dessert."),
      mcq('Un CV américain s’appelle :', ['a résumé', 'a curriculum', 'a summary'], 0, "Aux US : **résumé**. Au Royaume-Uni et en Irlande : **CV**."),
      mcq('Sur un CV américain, il vaut mieux :', ['mettre une photo et son âge', 'ne mettre ni photo ni âge', 'mettre sa situation familiale'], 1, "Pas de photo, pas d'âge, pas de situation familiale : c'est la norme aux États-Unis."),
      mcq('Orthographe américaine :', ['colour', 'color', 'coulor'], 1, "US : **color**, favorite, center. UK : colour, favourite, centre."),
      mcq('Ton collègue dit « Awesome job! ». Tu comprends :', ['C’est un compliment exceptionnel, je vais être promu.', 'C’est un compliment courant et sincère.', 'Il se moque de moi.'], 1, "L'enthousiasme est la norme : c'est sincère, mais courant."),
      mcq('Avec la directrice de l’entreprise, aux États-Unis, on utilise en général :', ['Madam Director', 'son prénom', 'son nom de famille uniquement'], 1, "Les prénoms sont la norme, même avec la hiérarchie (sauf si on te dit le contraire)."),
      mcq('« Let’s circle back on this » veut dire :', ['Faisons un cercle.', 'Revenons là-dessus plus tard.', 'On arrête le projet.'], 1, "**Circle back** = reprendre le sujet plus tard. Très courant en entreprise américaine.")
    ]
  }),

  culture({
    id: 'cult-ireland',
    level: 'B1',
    title: 'Irlande',
    subtitle: 'Chaleur, humour et craic',
    rule: "En Irlande, l'ambiance est **chaleureuse et détendue**, l'humour très présent. **The craic** (prononcé « crack ») = l'ambiance, le fun. Dublin accueille les sièges européens de beaucoup d'entreprises tech : idéal pour le marketing digital.",
    lesson: [
      {
        title: 'Le style de communication',
        text: "Les Irlandais sont accueillants et bavards. Le small talk compte beaucoup et l'humour, souvent autodérisoire, sert à créer du lien. Comme au Royaume-Uni, on reste indirect pour dire non.\nQuelques mots à connaître : **What's the craic?** (Quoi de neuf ?), **grand** (= OK, très bien), **thanks a million** (merci beaucoup), **your man / your woman** (ce type / cette femme).",
        examples: [
          { en: "What's the craic?", fr: 'Quoi de neuf ? Ça dit quoi ?' },
          { en: "That's grand, thanks.", fr: "C'est parfait, merci." },
          { en: 'Thanks a million!', fr: 'Merci mille fois !' }
        ]
      },
      {
        title: 'Travailler en Irlande',
        text: "Beaucoup de grandes entreprises du web ont leur siège européen à Dublin : il y a de nombreux postes en marketing digital, souvent dans des équipes internationales (beaucoup de Français !). Le coût du logement à Dublin est élevé : commence à chercher tôt.\nOrthographe et vocabulaire : comme au Royaume-Uni (flat, CV, colour).",
        trap: "« Grand » ne veut pas dire « grand » mais « très bien, ça marche ». « How are you? – Grand, thanks! »"
      }
    ],
    exercises: [
      mcq('« What’s the craic? » veut dire :', ['Qu’est-ce qui est cassé ?', 'Quoi de neuf ?', 'C’est combien ?'], 1, "**The craic** = l'ambiance, les nouvelles, le fun. What's the craic? = Quoi de neuf ?"),
      mcq('Un collègue irlandais dit « That’s grand ». Il veut dire :', ['C’est très grand.', 'C’est parfait, ça marche.', 'C’est trop cher.'], 1, "En Irlande, **grand** = OK, très bien."),
      mcq('« Thanks a million » =', ['Merci pour le million', 'Merci beaucoup', 'Ça coûte un million'], 1, "Formule irlandaise chaleureuse pour **merci beaucoup**."),
      mcq('Pourquoi Dublin est intéressant pour un VIE en marketing digital ?', ['Il n’y a pas d’entreprises.', 'Beaucoup d’entreprises du web y ont leur siège européen.', 'On n’y parle pas anglais.'], 1, "Dublin accueille de nombreux sièges européens d'entreprises tech et digitales."),
      mcq('Le CV en Irlande s’appelle :', ['a résumé', 'a CV', 'a curriculum'], 1, "Comme au Royaume-Uni : **CV**."),
      mcq('L’humour irlandais est souvent :', ['agressif', 'autodérisoire et chaleureux', 'absent au travail'], 1, "L'humour, souvent tourné vers soi-même, sert à créer du lien."),
      mcq('Pour dire non à un client irlandais, il vaut mieux :', ['No. Impossible.', "I'm afraid that might be difficult.", 'Your idea is bad.'], 1, "Comme au Royaume-Uni, on adoucit : **I'm afraid that might be difficult.**"),
      mcq('Un point à anticiper pour vivre à Dublin :', ['Le logement cher et rare', 'Il fait toujours très chaud', 'On ne trouve pas de pubs'], 0, "Le logement est le grand défi à Dublin : commence à chercher tôt.")
    ]
  }),

  culture({
    id: 'cult-canada',
    level: 'B1',
    title: 'Canada',
    subtitle: 'Poli, inclusif, bilingue',
    rule: "Au Canada, on est **très poli**, consensuel et attentif à l'inclusion. L'anglais mélange orthographe britannique (colour) et vocabulaire américain (apartment). Toronto et Vancouver sont anglophones, Montréal surtout francophone.",
    lesson: [
      {
        title: 'Le style de communication',
        text: "Les Canadiens sont réputés pour leur politesse (le célèbre « **sorry** »). On recherche le consensus, on évite de couper la parole, on reste modeste mais clair sur ses compétences.\nL'inclusion et la diversité sont des valeurs importantes au travail : langage neutre, respect des pronoms, équipes très multiculturelles.",
        examples: [
          { en: 'Sorry, could I jump in for a second?', fr: 'Pardon, je peux intervenir une seconde ?' },
          { en: 'What does everyone think?', fr: "Qu'en pensez-vous tous ?" },
          { en: "I'm happy to help with that.", fr: "Je veux bien aider là-dessus." }
        ]
      },
      {
        title: 'Un anglais entre deux mondes',
        text: "Orthographe souvent britannique : **colour**, **centre**, **cheque**. Vocabulaire souvent américain : **apartment**, **résumé**, **vacation**. Mots typiques : **a toonie** (pièce de 2 $), **a loonie** (pièce de 1 $), **washroom** (toilettes), **a double-double** (café avec deux crèmes et deux sucres).\nTon français est un atout réel au Canada, pays officiellement bilingue.",
        trap: "Ne dis pas qu'un Canadien est américain : c'est l'erreur à éviter absolument !"
      }
    ],
    exercises: [
      mcq('Au Canada, les toilettes se disent souvent :', ['the washroom', 'the WC', 'the loo'], 0, "**Washroom** au Canada. Restroom aux US, loo ou toilet au Royaume-Uni."),
      mcq('Orthographe canadienne la plus courante :', ['color', 'colour', 'culor'], 1, "Le Canada garde souvent l'orthographe britannique : **colour**, centre."),
      mcq('Un appartement au Canada :', ['a flat', 'an apartment', 'a loft only'], 1, "Vocabulaire nord-américain : **apartment**."),
      mcq('Un atout pour un Français qui cherche un VIE au Canada :', ['parler français', 'ne parler qu’anglais', 'avoir un accent'], 0, "Le Canada est bilingue : le français est un vrai plus."),
      mcq('En réunion au Canada, pour prendre la parole :', ['Couper la parole fort', 'Sorry, could I jump in for a second?', 'Attendre la fin sans rien dire'], 1, "On s'excuse et on demande : **Sorry, could I jump in?**"),
      mcq('« A loonie », c’est :', ['un fou', 'une pièce de 1 dollar canadien', 'un oiseau rare uniquement'], 1, "La pièce de 1 $ porte un huard (loon) : on l'appelle **loonie**. Celle de 2 $ : **toonie**."),
      mcq('La valeur très importante au travail au Canada :', ["l'inclusion et le consensus", 'la hiérarchie stricte', 'la compétition à tout prix'], 0, "Inclusion, diversité et recherche du consensus."),
      mcq('À éviter absolument avec un Canadien :', ['dire sorry', "le confondre avec un Américain", 'parler de la météo'], 1, "Les Canadiens tiennent à leur identité. Ne les confonds pas avec les Américains !")
    ]
  }),

  culture({
    id: 'cult-australia',
    level: 'B1',
    title: 'Australie',
    subtitle: 'Décontracté, égalitaire, plein d’abréviations',
    rule: "En Australie, l'ambiance est **décontractée** et **égalitaire** : on évite de se mettre en avant de façon arrogante. On abrège tout : **arvo** (après-midi), **brekkie** (petit-déj), **G'day** (bonjour), **no worries** (pas de souci).",
    lesson: [
      {
        title: 'Le style de communication',
        text: "Les Australiens sont directs mais détendus, avec beaucoup d'humour. La hiérarchie est peu marquée : tout le monde s'appelle par son prénom. Se vanter trop fort est mal vu (on parle de « **tall poppy syndrome** » : on coupe le coquelicot qui dépasse).\nLes expressions : **G'day mate!** (salut !), **No worries** (pas de souci, de rien), **See you this arvo** (à cet aprèm), **Reckon** (penser : I reckon it's a good idea).",
        examples: [
          { en: "G'day! How's it going?", fr: 'Salut ! Ça va ?' },
          { en: 'No worries, mate.', fr: 'Pas de souci, mon pote.' },
          { en: 'I reckon we should start this arvo.', fr: "Je pense qu'on devrait commencer cet aprèm." }
        ]
      },
      {
        title: 'Au travail',
        text: "L'équilibre vie pro / vie perso est très valorisé : on part à l'heure, on profite du soleil et du sport. Les réunions sont informelles mais efficaces.\nOrthographe britannique (colour, organise), avec du vocabulaire propre : **ute** (pick-up), **thongs** (tongs, attention !), **servo** (station-service).",
        trap: "« Thongs » en Australie = des tongs. Aux États-Unis, c'est… un string. Contexte !"
      }
    ],
    exercises: [
      mcq('« See you this arvo » veut dire :', ['À ce soir', 'À cet après-midi', 'À l’arrivée'], 1, "**Arvo** = afternoon, l'après-midi."),
      mcq('« No worries » répond à « Thanks! ». Ça veut dire :', ['Je ne m’inquiète pas', 'De rien, pas de souci', 'Pas maintenant'], 1, "En Australie, **No worries** = de rien, pas de problème."),
      mcq('« I reckon… » =', ['Je reconnais…', 'Je pense…', 'Je compte…'], 1, "**I reckon** = je pense, j'estime. Très courant en Australie (et au Royaume-Uni)."),
      mcq('Le « tall poppy syndrome », c’est :', ['aimer les fleurs', 'mal voir ceux qui se vantent trop', 'être très grand'], 1, "En Australie, se mettre en avant de façon arrogante est mal vu. Reste humble et concret."),
      mcq('« Brekkie », c’est :', ['le déjeuner', 'le petit-déjeuner', 'une pause'], 1, "**Brekkie** = breakfast. Les Australiens abrègent beaucoup."),
      mcq('Orthographe en Australie :', ['britannique (colour)', 'américaine (color)', 'les deux au hasard'], 0, "L'Australie suit l'orthographe britannique : colour, organise."),
      mcq('Une valeur forte au travail en Australie :', ["l'équilibre vie pro / vie perso", 'travailler tard tous les soirs', 'la hiérarchie stricte'], 0, "On part à l'heure et on profite de la vie : l'équilibre compte."),
      mcq('« G’day mate! » =', ['Bonne journée, chef', 'Salut !', 'Au revoir pour toujours'], 1, "**G'day** = good day, salutation typique ; **mate** = mon pote.")
    ]
  }),

  culture({
    id: 'cult-choose',
    level: 'B1',
    title: 'Quel pays pour toi ?',
    subtitle: 'Comparer les pays anglophones pour ton VIE',
    rule: "Chaque pays a ses atouts : **Irlande** (tech et digital, proche de la France), **Royaume-Uni** (agences et grandes marques), **États-Unis** (énorme marché, culture du résultat), **Canada** (bilingue, inclusif), **Australie** (qualité de vie, loin). Vérifie toujours les conditions du VIE sur le site officiel de Business France.",
    lesson: [
      {
        title: 'Comparer',
        text: "**Irlande** : beaucoup de sièges européens du web à Dublin, anglais avec accent chaleureux, à 1 h 30 d'avion de la France. Logement cher.\n**Royaume-Uni** : Londres, capitale de la pub et des agences. Indirect et poli. Vérifie les conditions d'accès au VIE (elles peuvent changer).\n**États-Unis** : marché immense, rythme rapide, on se vend avec des chiffres. Démarches plus longues.\n**Canada** : ton français est un atout, ambiance inclusive. Hivers froids !\n**Australie** : qualité de vie et ambiance décontractée, mais très loin et décalage horaire important.",
        trap: "Les règles du VIE (pays ouverts, durée, indemnité) changent. Avant de choisir, vérifie toujours sur **mon-vie-via.businessfrance.fr**."
      },
      {
        title: 'Tes questions pour choisir',
        text: "1. Tu veux rester proche de la France ? → Irlande, Royaume-Uni.\n2. Tu veux un gros marché et un rythme intense ? → États-Unis.\n3. Ton français peut t'aider ? → Canada.\n4. Tu veux la qualité de vie et l'aventure ? → Australie.\nAstuce : regarde des offres VIE dans chaque pays et lis-les avec l'onglet « Anglais du web » de Takeoff."
      }
    ],
    exercises: [
      mcq('Pays où ton français est un vrai atout :', ['Australie', 'Canada', 'États-Unis'], 1, "Le Canada est officiellement bilingue."),
      mcq('Ville réputée pour les sièges européens du web :', ['Dublin', 'Sydney', 'Chicago'], 0, "Dublin accueille beaucoup de sièges européens d'entreprises tech et digitales."),
      mcq('Pays le plus éloigné de la France :', ['Irlande', 'Royaume-Uni', 'Australie'], 2, "L'Australie : environ 20 h de vol et 8 à 10 h de décalage."),
      mcq('Où trouver les règles officielles du VIE ?', ['Sur un forum au hasard', 'Sur le site de Business France', 'Dans un film'], 1, "Le VIE est géré par **Business France** : c'est la source officielle."),
      mcq('Culture où l’on se vend avec des chiffres, sans fausse modestie :', ['États-Unis', 'Royaume-Uni', 'Australie'], 0, "Aux États-Unis, mets en avant tes résultats chiffrés."),
      mcq('Pays où l’on écrit « color » :', ['Canada', 'États-Unis', 'Irlande'], 1, "Seuls les États-Unis écrivent **color**. Les autres : colour."),
      mcq('Pays connu pour un style très indirect et poli au travail :', ['Royaume-Uni', 'États-Unis', 'Aucun'], 0, "Le Royaume-Uni : I'm afraid…, could you possibly…"),
      mcq('Un défi commun à Dublin et Londres :', ['le logement cher', 'il n’y a pas de transports', 'on n’y parle pas anglais'], 0, "Le logement est cher dans les deux villes : anticipe.")
    ]
  })
];

