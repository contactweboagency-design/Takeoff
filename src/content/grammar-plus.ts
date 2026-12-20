import { fill, mcq, ord, tr, unit } from './build.js';

// Unités de grammaire ajoutées en V2 (placées à la fin de chaque niveau).
// Rappel : n'ajoute de nouveaux exercices qu'à la FIN d'une unité.

export const A1_PLUS = [
  unit({
    id: 'wh-questions',
    level: 'A1',
    title: 'Poser une question : what, where, who…',
    subtitle: 'Les mots interrogatifs',
    rule: '**Mot interrogatif + auxiliaire + sujet + verbe** : Where **do you** live? / What **is** your name? **What** = quoi/quel, **where** = où, **when** = quand, **who** = qui, **why** = pourquoi, **how** = comment, **how much / how many** = combien.',
    lesson: [
      {
        title: 'Les mots à connaître',
        text: "**What** : quoi, quel(le). **Where** : où. **When** : quand. **Who** : qui. **Why** : pourquoi (réponse : **because**). **How** : comment. **How old** : quel âge. **How much** (+ indénombrable, prix) / **how many** (+ pluriel) : combien.",
        examples: [
          { en: 'Where do you work?', fr: 'Où est-ce que tu travailles ?' },
          { en: 'How many clients do you have?', fr: 'Combien de clients as-tu ?' }
        ]
      },
      {
        title: "L'ordre des mots",
        text: "Avec **be** : mot interrogatif + **be** + sujet → Where **is** the meeting room?\nAvec les autres verbes : mot interrogatif + **do / does** + sujet + verbe → What **does she** do?\nSi **who** est le sujet, pas de do : **Who works** here?",
        trap: "On ne dit pas « Where you live? » ni « What you want? ». Il faut l'auxiliaire : Where **do** you live? What **do** you want?"
      }
    ],
    exercises: [
      mcq('___ is your name?', ['What', 'Who', 'Where'], 0, "Pour demander le nom → **What** is your name? (quel est…)."),
      mcq('___ do you live? — In Strasbourg.', ['When', 'Where', 'Why'], 1, "La réponse est un lieu → **Where** (où)."),
      mcq('___ are you learning English? — Because I want to work abroad.', ['Why', 'How', 'What'], 0, "La réponse commence par « because » → la question est **Why** (pourquoi)."),
      mcq('How ___ is this laptop? — 900 euros.', ['many', 'much', 'old'], 1, "Pour un prix → **How much**."),
      mcq('Choisis la question correcte :', ['Where you work?', 'Where do you work?', 'Where works you?'], 1, "Mot interrogatif + **do** + sujet + verbe : Where **do you** work?"),
      fill('What ___ your manager do? (does / do)', 'does', "Sujet à la 3e personne (your manager) → **does**, et le verbe reste à la base : do."),
      fill('How ___ are you? — I am 23.', 'old', "Quel âge → **How old** are you?"),
      tr('Quand commence la réunion ?', ['when does the meeting start', 'when does the meeting begin', 'what time does the meeting start', 'when is the meeting'], "Quand → **When** + does + sujet + verbe de base : When **does** the meeting **start**?"),
      tr('Qui est ta collègue ?', ['who is your colleague', "who's your colleague"], "Qui → **Who** + be : Who **is** your colleague?"),
      ord('Combien de personnes travaillent ici ?', 'How many people work here?', "**How many** + pluriel (people). Ici pas de do car « how many people » est le sujet.")
    ]
  }),

  unit({
    id: 'prepositions-place',
    level: 'A1',
    title: 'In / on / at (le lieu)',
    subtitle: 'Dans, sur, à',
    rule: '**in** = dans, à l\'intérieur, une ville ou un pays (in Paris, in the office). **on** = sur une surface, un étage, une rue (on the table, on the 2nd floor). **at** = à un point précis, une adresse, un événement (at home, at work, at the station, at 12 Baker Street).',
    lesson: [
      {
        title: 'Trois prépositions, trois images',
        text: "**in** : à l'intérieur d'un espace → in the room, in London, in France.\n**on** : posé sur une surface → on the desk, on the wall, on the 3rd floor, on Instagram.\n**at** : un point, un lieu où l'on fait une activité → at home, at work, at school, at the airport, at a conference.",
        examples: [
          { en: 'I work in a marketing agency in Strasbourg.', fr: 'Je travaille dans une agence de marketing à Strasbourg.' },
          { en: 'The office is on the second floor.', fr: 'Le bureau est au deuxième étage.' },
          { en: 'See you at the station.', fr: 'On se voit à la gare.' }
        ]
      },
      {
        title: 'Les réseaux et internet',
        text: "On est **on** un réseau ou un site : on LinkedIn, on Instagram, on the website. Mais **in** an email, **in** a newsletter.",
        trap: "« à » ne se traduit pas toujours par « at » : **à Paris = in Paris** (ville), **à la maison = at home** (sans the), **au travail = at work**."
      }
    ],
    exercises: [
      mcq('I live ___ Strasbourg.', ['at', 'in', 'on'], 1, "Une ville → **in** : in Strasbourg."),
      mcq('The keys are ___ the table.', ['on', 'in', 'at'], 0, "Posé sur une surface → **on** the table."),
      mcq("I'm ___ home tonight.", ['in', 'at', 'on'], 1, "Expression fixe → **at home** (sans the)."),
      mcq('Our agency is ___ the third floor.', ['in', 'at', 'on'], 2, "Un étage → **on** the third floor."),
      fill('Follow us ___ Instagram!', 'on', "Un réseau social → **on** Instagram."),
      fill("She's ___ work until 6 pm.", 'at', "Au travail → **at work**."),
      mcq('The documents are ___ the email I sent you.', ['on', 'in', 'at'], 1, "Dans un e-mail → **in** the email."),
      tr("Je travaille dans une agence à Lyon.", ['i work in an agency in lyon', 'i work at an agency in lyon', 'i work for an agency in lyon'], "Une ville → **in** Lyon. Dans une agence → in (ou at / for) an agency."),
      tr('On se voit à la gare.', ['see you at the station', "let's meet at the station", 'we meet at the station', 'see you at the train station'], "Un point de rendez-vous → **at** the station."),
      ord('Mon téléphone est dans mon sac.', 'My phone is in my bag.', "À l'intérieur → **in** my bag.")
    ]
  })
];

export const A2_PLUS = [
  unit({
    id: 'possessive-s',
    level: 'A2',
    title: "Le génitif : Luc's laptop",
    subtitle: "La possession avec 's",
    rule: "Pour dire « le … de quelqu'un » : **possesseur + 's + chose** → Luc**'s** laptop (l'ordinateur de Luc). Pluriel en -s : juste l'apostrophe → my parents**'** house. Pour les choses, plutôt **of** : the end **of** the meeting.",
    lesson: [
      {
        title: "L'ordre est inversé",
        text: "En français : l'ordinateur **de Luc**. En anglais, le possesseur vient **avant** : **Luc's** laptop. Pas de « the » devant.\nPluriel régulier (clients) → **clients'** feedback. Pluriel irrégulier (people, children) → **people's** opinions.",
        examples: [
          { en: "This is my manager's office.", fr: 'C’est le bureau de mon manager.' },
          { en: "Our clients' feedback is very positive.", fr: 'Les retours de nos clients sont très positifs.' }
        ]
      },
      {
        title: "'s ou of ?",
        text: "**'s** pour les personnes, les entreprises, les pays, et le temps (today's meeting, a week's holiday).\n**of** pour les objets et les idées : the title **of** the post, the end **of** the month.",
        trap: "« the laptop of Luc » se comprend mais sonne très français. Dis **Luc's laptop**. Et ne confonds pas **it's** (= it is) et **its** (son, sa pour une chose)."
      }
    ],
    exercises: [
      mcq("C'est le téléphone de Sarah :", ["It's the phone of Sarah.", "It's Sarah's phone.", "It's Sarahs phone."], 1, "Possesseur + **'s** + chose : **Sarah's phone**."),
      mcq('Les bureaux de nos clients :', ["our client's offices", "our clients' offices", "our clients offices"], 1, "Plusieurs clients (pluriel en -s) → apostrophe après le s : **clients'**."),
      mcq("Choisis la bonne forme : the ___ toys (les jouets des enfants)", ["children's", "childrens'", 'childs'], 0, "Pluriel irrégulier (children) → on ajoute **'s** : children's."),
      fill("This is my ___ car. (brother, 1 mot)", "brother's", "La voiture de mon frère → my **brother's** car."),
      mcq('The company changed ___ logo.', ["it's", 'its', 'his'], 1, "Son logo (à elle, l'entreprise) → **its**. it's = it is."),
      mcq('À la fin de la réunion :', ['at the meeting’s end', 'at the end of the meeting', "at the end's meeting"], 1, "Pour une chose, on préfère **of** : the end **of** the meeting."),
      fill("Did you read ___ report? (aujourd'hui, 1 mot)", "today's", "Le temps prend souvent 's : **today's** report (le rapport d'aujourd'hui)."),
      tr("C'est l'idée de Marie.", ["it is marie's idea", "it's marie's idea", "this is marie's idea"], "Possesseur + 's : **Marie's idea**."),
      tr("Le site de l'agence est nouveau.", ["the agency's website is new", "the agency's site is new", 'the website of the agency is new'], "Une entreprise peut prendre 's : **the agency's website**."),
      ord('Les retours des utilisateurs sont importants.', "Users' feedback is important.", "Pluriel en -s → **users'**. « feedback » est indénombrable : feedback **is**.")
    ]
  }),

  unit({
    id: 'phrasal-verbs',
    level: 'A2',
    title: 'Les verbes à particule du bureau',
    subtitle: 'Set up, follow up, find out…',
    rule: "Un **phrasal verb** = verbe + petit mot (up, out, on, off…) qui change le sens. À apprendre comme du vocabulaire : **set up** (mettre en place), **follow up** (relancer), **find out** (découvrir), **carry on** (continuer), **put off** (reporter), **turn down** (refuser).",
    lesson: [
      {
        title: 'Les indispensables au travail',
        text: "**set up** : créer, mettre en place (a meeting, a campaign)\n**follow up (on)** : faire le suivi, relancer\n**find out** : découvrir, se renseigner\n**carry on** : continuer\n**put off** : reporter, repousser\n**turn down** : refuser (une offre)\n**look forward to** + -ing : avoir hâte de\n**sign up (for)** : s'inscrire",
        examples: [
          { en: "I'll follow up with the client tomorrow.", fr: 'Je relancerai le client demain.' },
          { en: 'We set up a new Instagram account.', fr: 'Nous avons créé un nouveau compte Instagram.' },
          { en: 'I look forward to hearing from you.', fr: 'J’attends votre réponse avec impatience.' }
        ]
      },
      {
        title: 'Où mettre le complément ?',
        text: "Avec un nom, deux ordres possibles : set up **the meeting** / set **the meeting** up.\nAvec un pronom (it, them), il va **au milieu** : set **it** up (pas « set up it »).",
        trap: "Après **look forward to**, le verbe prend **-ing** : I look forward to **meeting** you (pas « to meet »)."
      }
    ],
    exercises: [
      mcq("« Relancer un client » se dit :", ['follow up with a client', 'find out a client', 'turn down a client'], 0, "**follow up (with)** = faire le suivi, relancer."),
      mcq('They offered me the job but I ___ it ___.', ['set / up', 'turned / down', 'carried / on'], 1, "Refuser une offre → **turn down** : I turned it down."),
      mcq("Can we ___ the meeting until next week?", ['put off', 'find out', 'sign up'], 0, "Reporter → **put off**."),
      fill('I look forward to ___ from you. (hear)', 'hearing', "Après **look forward to** → verbe en **-ing** : hearing."),
      fill("Let's ___ up a call on Monday. (organiser)", 'set', "Organiser, mettre en place → **set up** a call."),
      mcq('Choisis la phrase correcte :', ['Can you set up it?', 'Can you set it up?', 'Can you it set up?'], 1, "Avec un pronom, il va au milieu : set **it** up."),
      fill('I need to find ___ who is in charge of the project.', 'out', "Découvrir, se renseigner → **find out**."),
      tr('Continue, tu fais du bon travail !', ['carry on, you are doing a good job', "carry on, you're doing a good job", 'carry on, you are doing great work', "carry on, you're doing great", 'keep going, you are doing a good job', "keep going, you're doing a good job"], "Continuer → **carry on** (ou keep going)."),
      tr("Je me suis inscrit à la formation.", ['i signed up for the training', 'i signed up for the course', 'i registered for the training'], "S'inscrire à → **sign up for**."),
      ord("J'ai hâte de travailler avec vous.", 'I look forward to working with you.', "**look forward to** + **-ing** : working.")
    ]
  })
];

export const B1_PLUS = [
  unit({
    id: 'used-to',
    level: 'B1',
    title: 'Used to : les habitudes passées',
    subtitle: 'Avant, je…',
    rule: "**used to + verbe de base** = une habitude ou un état passé qui n'est plus vrai (≈ imparfait d'habitude). Négation : **didn't use to**. Question : **Did you use to…?** À ne pas confondre avec **be used to + -ing** (être habitué à).",
    lesson: [
      {
        title: "L'imparfait d'habitude",
        text: "Pour dire « avant, je faisais… » : **I used to** + verbe de base.\nI **used to live** in Lyon. (J'habitais à Lyon, plus maintenant.)\nI **didn't use to like** coffee. (Avant, je n'aimais pas le café.)",
        examples: [
          { en: 'I used to work in a restaurant.', fr: 'Avant, je travaillais dans un restaurant.' },
          { en: 'Did you use to play sport?', fr: 'Tu faisais du sport, avant ?' }
        ]
      },
      {
        title: 'be used to + -ing : être habitué',
        text: "**I'm used to working** late. = J'ai l'habitude de travailler tard (c'est normal pour moi).\n**get used to + -ing** = s'habituer : You'll get used to speaking English.",
        trap: "Avec did, on écrit **use** sans -d : didn't **use** to, did you **use** to. Et « I am used to work » est faux : après be used to, il faut **-ing**."
      }
    ],
    exercises: [
      mcq('When I was a child, I ___ in the countryside.', ['used to live', 'am used to living', 'use to live'], 0, "Habitude passée terminée → **used to + base** : used to live."),
      mcq("I ___ like vegetables, but now I love them.", ["didn't used to", "didn't use to", "wasn't used to"], 1, "Négation : **didn't use to** (sans -d après did)."),
      mcq('After two years in London, she is used to ___ on the left.', ['drive', 'driving', 'drove'], 1, "**be used to + -ing** (être habitué à) → driving."),
      fill('Did you ___ to work in an agency? (use / used)', 'use', "Question avec did → **use** sans -d."),
      mcq("Don't worry, you'll get used to ___ English every day.", ['speak', 'speaking', 'spoke'], 1, "**get used to + -ing** = s'habituer à : speaking."),
      fill('We ___ to post every day, now we post twice a week.', 'used', "Habitude passée → **used to** post."),
      mcq('Quelle phrase veut dire « J’ai l’habitude de me lever tôt » ?', ['I used to get up early.', "I'm used to getting up early.", 'I use to get up early.'], 1, "C'est une habitude **actuelle** (être habitué) → **I'm used to getting up** early."),
      tr("Avant, j'habitais à Strasbourg.", ['i used to live in strasbourg'], "« Avant, je + imparfait » → **used to** + base."),
      tr("Je ne suis pas habitué à parler anglais.", ["i am not used to speaking english", "i'm not used to speaking english"], "être habitué à → **be used to + -ing**."),
      ord("Est-ce que tu faisais du sport avant ?", 'Did you use to do sport?', "Question : **Did** + sujet + **use to** + base.")
    ]
  }),

  unit({
    id: 'modals-probability',
    level: 'B1',
    title: 'Might, may, could, must : le probable',
    subtitle: 'Peut-être, sûrement, impossible',
    rule: "Pour dire à quel point on est sûr : **must** = sûrement (≈ 90 %), **may / might / could** = peut-être (≈ 50 %), **can't** = c'est impossible. Toujours suivis du **verbe de base**, sans to.",
    lesson: [
      {
        title: "L'échelle de certitude",
        text: "**She must be** at home. → Elle doit être chez elle (j'en suis presque sûr).\n**She may / might / could be** at home. → Elle est peut-être chez elle.\n**She can't be** at home. → Ce n'est pas possible qu'elle soit chez elle.",
        examples: [
          { en: 'The client might call this afternoon.', fr: "Le client appellera peut-être cet après-midi." },
          { en: "You must be tired after the trip.", fr: 'Tu dois être fatigué après le voyage.' }
        ]
      },
      {
        title: '« Peut-être » en anglais',
        text: "Deux façons : **maybe** (adverbe, en début de phrase) → Maybe it will work.\nOu un modal → It **might** work. C'est plus naturel en anglais.",
        trap: "Le contraire de « must be » (sûrement) n'est pas « mustn't be » mais **can't be** (impossible). Et jamais de **to** après un modal : « it might to rain » est faux."
      }
    ],
    exercises: [
      mcq("He's been working for 12 hours. He ___ be exhausted.", ['must', "can't", 'might not'], 0, "Déduction quasi certaine → **must** be."),
      mcq("That ___ be Sarah, she's in Tokyo this week.", ['must', "can't", 'may'], 1, "C'est impossible → **can't** be."),
      mcq("Take an umbrella, it ___ rain later.", ['might', 'must', 'can'], 0, "Peut-être → **might** (ou may)."),
      mcq('Choisis la phrase correcte :', ['It might to work.', 'It might works.', 'It might work.'], 2, "Modal + **verbe de base**, sans to ni -s : might **work**."),
      fill("I'm not sure, the meeting ___ be cancelled. (peut-être)", ['might', 'may', 'could'], "Possibilité → **might / may / could**."),
      fill("You ___ be Luc! Nice to meet you. (sûrement)", 'must', "Déduction sûre → **must**."),
      mcq('« Peut-être que le budget augmentera. » La forme la plus naturelle :', ['The budget might increase.', 'The budget must increase.', 'The budget can increase maybe.'], 0, "Possibilité → **might** + verbe."),
      tr('Elle est peut-être en réunion.', ['she might be in a meeting', 'she may be in a meeting', 'she could be in a meeting', 'maybe she is in a meeting', "maybe she's in a meeting"], "Peut-être → **might / may / could be**."),
      tr("Ça ne peut pas être vrai.", ["it can't be true", 'it cannot be true', "that can't be true", 'that cannot be true'], "Impossible → **can't be**."),
      ord("Tu dois être fatigué.", 'You must be tired.', "Déduction → **must be**.")
    ]
  })
];

export const B2_PLUS = [
  unit({
    id: 'present-perfect-continuous',
    level: 'B2',
    title: 'Le present perfect continu',
    subtitle: 'I have been working…',
    rule: "**have / has been + -ing** : une action qui a commencé dans le passé et **dure encore** (ou vient juste de s'arrêter), en insistant sur la **durée**. Très souvent avec **for / since / how long**. Les verbes d'état (know, like, be) restent au present perfect simple.",
    lesson: [
      {
        title: 'Insister sur la durée',
        text: "I **have been working** here **for** two years. → Je travaille ici depuis deux ans.\n**How long have you been learning** English? → Depuis combien de temps apprends-tu l'anglais ?\nEn français on dit « depuis + présent », en anglais **have been + -ing**.",
        examples: [
          { en: "I've been working on this campaign since Monday.", fr: 'Je travaille sur cette campagne depuis lundi.' },
          { en: "She's been waiting for an hour.", fr: "Elle attend depuis une heure." }
        ]
      },
      {
        title: 'Simple ou continu ?',
        text: "Résultat, quantité → **simple** : I **have written** three posts.\nDurée, activité → **continu** : I **have been writing** posts all morning.\nVerbes d'état (know, believe, like, want, be) → **simple** : I **have known** her for years.",
        trap: "« I work here since 2023 » est un calque du français. Dis **I have been working** here since 2023 (ou I have worked)."
      }
    ],
    exercises: [
      mcq('I ___ in this agency for two years.', ['work', 'have been working', 'am working'], 1, "Action qui dure jusqu'à maintenant + for → **have been working**."),
      mcq('How long ___ English?', ['are you learning', 'have you been learning', 'do you learn'], 1, "Depuis combien de temps → **How long have you been** + -ing."),
      mcq('I ___ her since university.', ['have been knowing', 'have known', 'know'], 1, "**know** est un verbe d'état → present perfect simple : have known."),
      mcq("She ___ three articles this morning.", ['has been writing', 'has written', 'writes'], 1, "On donne un **résultat chiffré** (trois articles) → present perfect simple."),
      fill("We've ___ waiting for the client's answer since Monday.", 'been', "have + **been** + -ing."),
      fill("You look tired. Have you been ___ late? (work)", 'working', "have been + **-ing** : working."),
      mcq("It's been ___ all day.", ['raining', 'rained', 'rain'], 0, "have been + **-ing** : raining."),
      tr("J'apprends l'anglais depuis six mois.", ["i have been learning english for six months", "i've been learning english for six months", 'i have been learning english for 6 months', "i've been learning english for 6 months"], "depuis + durée → **have been + -ing … for** six months."),
      tr("Elle travaille sur ce projet depuis janvier.", ["she has been working on this project since january", "she's been working on this project since january", "she has been working on the project since january", "she's been working on the project since january"], "depuis + point de départ → **has been working … since** January."),
      ord("Depuis combien de temps attends-tu ?", 'How long have you been waiting?', "**How long** + have + sujet + **been** + -ing.")
    ]
  }),

  unit({
    id: 'modals-past',
    level: 'B2',
    title: 'Should have, could have, must have',
    subtitle: 'Regrets et déductions sur le passé',
    rule: "**modal + have + participe passé** pour parler du passé : **should have done** (j'aurais dû), **could have done** (j'aurais pu), **must have done** (il a dû, sûrement), **can't have done** (il n'a pas pu), **might have done** (il a peut-être).",
    lesson: [
      {
        title: 'Les regrets et les reproches',
        text: "**I should have** checked the email. → J'aurais dû vérifier l'e-mail.\n**You shouldn't have** said that. → Tu n'aurais pas dû dire ça.\n**We could have** won. → On aurait pu gagner.",
        examples: [
          { en: 'I should have prepared more for the interview.', fr: "J'aurais dû mieux préparer l'entretien." },
          { en: 'You could have told me!', fr: "Tu aurais pu me le dire !" }
        ]
      },
      {
        title: 'Les déductions',
        text: "**He must have** forgotten. → Il a dû oublier (sûrement).\n**She might have** missed the train. → Elle a peut-être raté le train.\n**They can't have** finished already. → Ils n'ont pas pu déjà finir.",
        trap: "À l'oral, « should have » sonne comme « should of ». À l'écrit, c'est toujours **should have** (ou should've), jamais « should of »."
      }
    ],
    exercises: [
      mcq("I missed the deadline. I ___ started earlier.", ['should have', 'must have', 'should'], 0, "Regret → **should have** + participe : j'aurais dû."),
      mcq("He isn't answering. He ___ his phone at home.", ['should have left', 'must have left', 'can have left'], 1, "Déduction quasi sûre sur le passé → **must have** left."),
      mcq("She ___ the report already, she only got it an hour ago.", ["can't have finished", 'must have finished', "shouldn't finish"], 0, "Impossible dans le passé → **can't have** finished."),
      fill("You ___ have told me, I would have helped! (aurais pu)", 'could', "Tu aurais pu → **could have**."),
      fill('I should have ___ the client. (call)', 'called', "should have + **participe passé** : called."),
      mcq('Choisis la phrase correcte :', ['I should of asked.', 'I should have asked.', 'I should have ask.'], 1, "**should have + participe passé** : should have asked."),
      mcq("We're not sure why he's late. He ___ missed the bus.", ['might have', 'should have', "can't have"], 0, "Peut-être (passé) → **might have** missed."),
      tr("J'aurais dû accepter l'offre.", ['i should have accepted the offer', "i should've accepted the offer"], "J'aurais dû → **should have** + participe passé."),
      tr('Il a dû oublier la réunion.', ['he must have forgotten the meeting', "he must've forgotten the meeting", 'he must have forgotten about the meeting'], "Il a dû (déduction) → **must have** forgotten."),
      ord("Tu n'aurais pas dû dire ça.", "You shouldn't have said that.", "Reproche → **shouldn't have** + participe passé.")
    ]
  }),

  unit({
    id: 'wish',
    level: 'B2',
    title: 'Wish et if only',
    subtitle: "J'aimerais que… / Si seulement…",
    rule: "**wish + prétérit** : regret sur le présent (I wish I **spoke** better English = j'aimerais parler mieux anglais). **wish + had + participe** : regret sur le passé (I wish I **had studied** more). **wish + would** : souhait que quelqu'un change (I wish he **would** answer).",
    lesson: [
      {
        title: 'Regretter le présent',
        text: "**I wish + prétérit** (comme le 2e conditionnel) : I wish I **had** more time. I wish I **were** in London.\n**If only** + prétérit, plus fort : If only I **knew** the answer!",
        examples: [{ en: 'I wish I spoke English fluently.', fr: "J'aimerais parler anglais couramment." }]
      },
      {
        title: 'Regretter le passé',
        text: "**I wish + had + participe passé** : I wish I **had learned** English earlier. (Je regrette de ne pas avoir appris plus tôt.)",
        examples: [{ en: "I wish I hadn't sent that email.", fr: "Je regrette d'avoir envoyé cet e-mail." }]
      },
      {
        title: "Vouloir que quelqu'un change",
        text: "**I wish + sujet + would** : I wish the client **would** reply. (J'aimerais que le client réponde.)",
        trap: "On ne dit pas « I wish I can » ni « I wish I will ». Avec wish, on recule d'un temps : can → **could**, will → **would**."
      }
    ],
    exercises: [
      mcq('I wish I ___ more free time.', ['have', 'had', 'will have'], 1, "Regret sur le présent → wish + **prétérit** : had."),
      mcq("I wish I ___ that. It was a mistake.", ["didn't say", "hadn't said", "don't say"], 1, "Regret sur le passé → wish + **had** + participe : hadn't said."),
      mcq('I wish I ___ speak Spanish.', ['can', 'could', 'will'], 1, "Avec wish, can devient **could**."),
      fill('If only I ___ the answer! (know)', 'knew', "If only + **prétérit** : knew."),
      fill('I wish you ___ stop interrupting me. (would)', 'would', "Souhait que quelqu'un change → wish + **would**."),
      mcq('I wish I ___ in New York right now.', ['am', 'were', 'be'], 1, "Avec be, on utilise **were** : I wish I were…"),
      fill('I wish I had ___ English earlier. (learn)', ['learned', 'learnt'], "wish + had + **participe passé** : learned."),
      tr("J'aimerais parler anglais couramment.", ['i wish i spoke english fluently', 'i wish i could speak english fluently', 'i wish i spoke fluent english', 'i wish i could speak fluent english'], "Regret sur le présent → **I wish** + prétérit (spoke) ou **could** speak."),
      tr("Je regrette de ne pas avoir postulé.", ["i wish i had applied", "i wish i'd applied"], "Regret sur le passé → **I wish I had** + participe : applied."),
      ord('Si seulement le client répondait !', 'If only the client would answer!', "Souhait que quelqu'un change → **If only** + sujet + **would**.")
    ]
  })
];
