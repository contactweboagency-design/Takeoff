import { fill, mcq, ord, tr, unit } from './build.js';

export const B1 = [
  unit({
    id: 'present-perfect',
    level: 'B1',
    title: 'Present perfect ou prétérit ?',
    subtitle: 'have + participe passé',
    rule: '**have/has + participe passé**. Present perfect = lien avec le présent, moment **non précisé** (ever, never, already, yet, just). Prétérit = moment **précis et terminé** (yesterday, in 2020, ago).',
    lesson: [
      {
        title: 'La forme',
        text: "**have / has + participe passé** (3e colonne des verbes irréguliers, ou -ed).\nI **have worked** · she **has seen** · they **have been**.\nNégation : haven't / hasn't. Question : **Have** you ever…?",
        examples: [{ en: 'I have never been to the US.', fr: 'Je ne suis jamais allé aux États-Unis.' }]
      },
      {
        title: 'Quand l\'utiliser ?',
        text: "Le present perfect parle du passé **en lien avec le présent** :\nune **expérience** de vie (moment pas important) : Have you **ever** worked abroad?\nune action **récente** avec un résultat maintenant : I've **just** finished. I've lost my keys (je ne les ai plus).\navec **already** (déjà), **yet** (pas encore / déjà ? en question), **never**, **ever**, **so far**, **this week**.",
        examples: [
          { en: "I've already sent the invoice.", fr: "J'ai déjà envoyé la facture." },
          { en: "She hasn't replied yet.", fr: "Elle n'a pas encore répondu." }
        ]
      },
      {
        title: 'Le prétérit pour les moments précis',
        text: "Dès qu'il y a un **moment précis** terminé (yesterday, last week, in 2021, two days ago, when I was a child), on passe au **prétérit**.\nI've been to London. (expérience) → I **went** to London **in 2022**. (date précise)",
        trap: "Le passé composé français se traduit par les DEUX temps. Pose-toi la question : « est-ce que je donne un moment précis ? » Si oui → prétérit."
      },
      {
        title: 'Participes irréguliers utiles',
        text: "be → **been** · go → **gone/been** · do → **done** · see → **seen** · write → **written** · take → **taken** · give → **given** · make → **made** · have → **had** · send → **sent** · meet → **met** · know → **known**."
      }
    ],
    exercises: [
      mcq('I ___ to Japan in 2019.', ['have been', 'went', 'have gone'], 1, "Date précise (**in 2019**) → prétérit : I went."),
      mcq('___ you ever ___ sushi?', ['Did / eat', 'Have / eaten', 'Have / ate'], 1, "Expérience de vie avec **ever** → present perfect : Have you ever **eaten** (participe passé)."),
      mcq("She ___ the report yet.", ["didn't finish", "hasn't finished", "doesn't finish"], 1, "**yet** (pas encore) → present perfect : hasn't finished."),
      fill("I've just ___ (see) your message.", 'seen', "Present perfect = have + **participe passé** : see → seen."),
      fill('We ___ the invoice already. (send)', ['have sent', "'ve sent"], "already → present perfect : **have sent**.", 'Deux mots : have + participe'),
      mcq('He ___ his job last month.', ['has lost', 'lost', 'has lose'], 1, "**last month** = moment précis → prétérit : lost."),
      fill('Have you ___ (write) the post?', 'written', "write → wrote → **written** (participe passé)."),
      mcq('« Je suis déjà allé à Londres » (expérience) :', ['I already went to London.', "I've already been to London.", "I'm already gone to London."], 1, "Expérience, pas de date → **I've been** (been = être allé et revenu)."),
      tr("Je n'ai jamais travaillé à l'étranger.", ["i have never worked abroad", "i've never worked abroad"], "Expérience de vie + never → present perfect : I've never worked."),
      tr("Elle a perdu son téléphone hier.", ["she lost her phone yesterday"], "**yesterday** → prétérit (lost), même si le français dit « a perdu »."),
      ord('Est-ce que tu as déjà fini ?', 'Have you finished yet?', "En question, « déjà » se dit souvent **yet** en fin de phrase avec le present perfect."),
      tr("Nous avons lancé trois campagnes cette année.", ["we have launched three campaigns this year", "we've launched three campaigns this year", "we have launched 3 campaigns this year", "we've launched 3 campaigns this year"], "« cette année » n'est pas terminée → present perfect : we've launched.")
    ]
  }),

  unit({
    id: 'for-since',
    level: 'B1',
    title: 'For / since : « depuis »',
    subtitle: 'Une action qui dure jusqu\'à maintenant',
    rule: '« Depuis » + action qui continue → **present perfect** (pas le présent !). **for** + durée (for three years), **since** + point de départ (since 2022, since Monday). Question : **How long have you…?**',
    lesson: [
      {
        title: 'Le gros piège du « depuis »',
        text: "En français : « J'habite à Strasbourg **depuis** 3 ans » (au présent).\nEn anglais, on utilise le **present perfect** : I **have lived** in Strasbourg **for** 3 years.",
        trap: "« I live here since 3 years » est l'erreur classique des francophones. Il y a deux fautes : le temps (present perfect) et le mot (for)."
      },
      {
        title: 'for ou since ?',
        text: "**for** + une **durée** : for two weeks, for a long time, for 6 months.\n**since** + un **point de départ** : since Monday, since 2021, since I was a child.",
        examples: [
          { en: "I've worked here for two years.", fr: 'Je travaille ici depuis deux ans.' },
          { en: "She's been my manager since January.", fr: 'Elle est ma manager depuis janvier.' }
        ]
      },
      {
        title: 'Avec une action en cours',
        text: "Pour une activité qui dure, on utilise souvent le **present perfect continu** : have been + -ing.\nI**'ve been learning** English **for** six months.",
        examples: [{ en: 'How long have you been waiting?', fr: 'Ça fait combien de temps que tu attends ?' }]
      }
    ],
    exercises: [
      mcq('I have lived here ___ 2020.', ['for', 'since', 'during'], 1, "2020 est un **point de départ** → **since**."),
      mcq("We've known each other ___ ten years.", ['since', 'for', 'from'], 1, "ten years est une **durée** → **for**."),
      mcq('« Je travaille ici depuis 2 ans » :', ['I work here since 2 years.', 'I have worked here for 2 years.', 'I am working here for 2 years.'], 1, "Action qui continue jusqu'à maintenant → present perfect + **for** (durée)."),
      fill("She's been in London ___ last summer.", 'since', "last summer = point de départ → **since**."),
      fill("They've been waiting ___ an hour.", 'for', "an hour = durée → **for**."),
      mcq('How long ___ you been a student?', ['are', 'have', 'do'], 1, "« Depuis combien de temps » → How long **have** you been…?"),
      fill("I ___ (know) him since we were kids.", ["have known", "'ve known"], "Depuis + état qui continue → present perfect : **have known**."),
      tr("J'habite à Strasbourg depuis trois ans.", ["i have lived in strasbourg for three years", "i've lived in strasbourg for three years", "i have been living in strasbourg for three years", "i've been living in strasbourg for three years", "i've lived in strasbourg for 3 years", "i have lived in strasbourg for 3 years"], "« depuis » + durée → present perfect + **for**."),
      tr("J'apprends l'anglais depuis septembre.", ["i have been learning english since september", "i've been learning english since september", "i have learned english since september", "i've learnt english since september", "i've learned english since september"], "Point de départ → **since**. Activité en cours → present perfect continu : I've been learning."),
      ord('Depuis combien de temps travailles-tu ici ?', 'How long have you worked here?', "How long + **have** you + participe passé."),
      mcq("I haven't seen her ___ ages.", ['since', 'for', 'ago'], 1, "« for ages » = depuis une éternité (une durée)."),
    ]
  }),

  unit({
    id: 'past-continuous',
    level: 'B1',
    title: 'Le passé continu (was/were + -ing)',
    subtitle: "J'étais en train de…",
    rule: '**was/were + -ing** : action **en cours** à un moment du passé (≈ imparfait). Souvent interrompue par une action courte au **prétérit** : I **was working** when she **called**.',
    lesson: [
      {
        title: 'La forme',
        text: "**was** (I, he, she, it) / **were** (you, we, they) + verbe-**ing**.",
        examples: [{ en: 'At 8 pm, I was having dinner.', fr: 'À 20 h, je dînais (j\'étais en train de dîner).' }]
      },
      {
        title: 'Imparfait = toujours passé continu ?',
        text: "Non ! L'imparfait français a deux usages :\nune action **en cours** → passé continu : I **was reading** (je lisais, à ce moment-là).\nune **habitude** passée → prétérit ou **used to** : When I was a child, I **played** / **used to play** football.",
        trap: "Pour une habitude passée, n'utilise pas was + -ing. « Je jouais au foot tous les week-ends » = I **used to play** football every weekend."
      },
      {
        title: 'when / while',
        text: "Action longue (continu) interrompue par une action courte (prétérit) :\nI **was presenting when** the projector **stopped**.\n**while** + action longue : **While** I was working, he called.",
        examples: [{ en: 'She was driving when her boss called.', fr: "Elle conduisait quand son patron a appelé." }]
      }
    ],
    exercises: [
      mcq('I ___ TV when you called.', ['watched', 'was watching', 'am watching'], 1, "Action **en cours** interrompue → passé continu : was watching."),
      mcq('They ___ dinner at 8 pm yesterday.', ['were having', 'was having', 'are having'], 0, "they → **were** + -ing."),
      mcq('She was working when the fire alarm ___ .', ['was ringing', 'rang', 'rings'], 1, "Action courte qui interrompt → **prétérit** : rang (ring → rang)."),
      fill('What ___ you doing at 10 last night?', 'were', "you → **were** + doing."),
      fill('While I ___ (walk) home, it started to rain.', 'was walking', "**while** + action longue → was walking."),
      mcq('Quand j\'étais petit, je jouais au tennis (habitude) :', ['I was playing tennis.', 'I used to play tennis.', 'I am playing tennis.'], 1, "Habitude passée → **used to** + verbe (ou prétérit), pas le passé continu."),
      tr('Je travaillais quand elle est arrivée.', ['i was working when she arrived', 'i was working when she came', 'i was working when she got here'], "Action en cours (was working) + action courte (arrived, prétérit)."),
      tr('Il pleuvait ce matin.', ['it was raining this morning'], "Description d'une action en cours dans le passé → **was raining**."),
      ord('Que faisais-tu quand je t\'ai appelé ?', 'What were you doing when I called you?', "Question au passé continu : What + **were** + you + **doing**."),
      mcq('I ___ in Paris when I was a student.', ['was living', 'lived', 'Les deux sont possibles'], 2, "Les deux marchent : **lived** (fait) ou **was living** (insiste sur la durée temporaire).")
    ]
  }),

  unit({
    id: 'first-conditional',
    level: 'B1',
    title: 'La condition réelle (if + présent)',
    subtitle: 'If it rains, I will…',
    rule: '**If + présent, will + verbe**. Jamais will après if ! Même règle avec **when, as soon as, unless** (= sauf si) : When I **arrive**, I\'ll call you.',
    lesson: [
      {
        title: 'La structure',
        text: "Pour une condition **possible** dans le futur : **If + présent simple, will + verbe**.",
        examples: [{ en: 'If the client agrees, we will start on Monday.', fr: 'Si le client est d\'accord, on commencera lundi.' }],
        trap: "Comme en français (« si il pleut », pas « si il pleuvra »), on ne met **jamais** will après if : If it **rains** (pas « if it will rain »)."
      },
      {
        title: 'when, as soon as, unless',
        text: "La règle est la même après **when** (quand), **as soon as** (dès que), **before**, **after**, **unless** (à moins que, sauf si) : présent dans la subordonnée.\n**When** I **get** the results, I'll send them to you.",
        trap: "Ici le français met un futur (« quand j'**aurai** les résultats »), mais l'anglais met le **présent** : When I **get**…"
      },
      {
        title: 'Variante : impératif',
        text: "If you **need** help, **call** me. (pas de will avec l'impératif)"
      }
    ],
    exercises: [
      mcq('If it ___ tomorrow, we will cancel the shooting.', ['will rain', 'rains', 'rain'], 1, "Après **if**, présent simple (it → rains). Jamais will après if."),
      mcq('If you study, you ___ the exam.', ['pass', 'will pass', 'passed'], 1, "Proposition principale → **will** + verbe."),
      mcq("I'll call you when I ___ at the airport.", ['will arrive', 'arrive', 'arrived'], 1, "Après **when** (futur), présent : when I arrive."),
      fill("If she ___ (send) the file, I'll check it.", 'sends', "Après if → présent ; she → send**s**."),
      fill("We won't finish on time ___ we work this weekend.", 'unless', "« sauf si / à moins que » → **unless**."),
      mcq('As soon as I ___ the results, I will tell you.', ['get', 'will get', 'got'], 0, "Après **as soon as**, présent : get."),
      tr('Si tu as besoin d\'aide, appelle-moi.', ['if you need help, call me', 'if you need help call me', 'call me if you need help'], "if + présent (need), impératif dans la principale."),
      tr('Quand je serai à Londres, je chercherai un appartement.', ["when i'm in london, i'll look for a flat", "when i am in london, i will look for a flat", "when i'm in london, i'll look for an apartment", "when i am in london, i will look for an apartment", "when i'm in london i'll look for a flat", "when i'm in london i'll look for an apartment"], "Après **when**, présent (I'm), même si le français dit « serai »."),
      ord("S'il ne répond pas, j'enverrai un e-mail.", "If he doesn't answer, I'll send an email.", "if + présent (doesn't answer), will dans la principale."),
      mcq('Choisis la phrase correcte :', ['If I will have time, I will help you.', 'If I have time, I will help you.', 'If I have time, I help you.'], 1, "**If + présent, will + verbe**.")
    ]
  }),

  unit({
    id: 'relatives',
    level: 'B1',
    title: 'Les pronoms relatifs',
    subtitle: 'Who, which, that, whose, where',
    rule: '**who** = personne, **which** = chose, **that** = les deux (phrases essentielles). **whose** = dont (possession). **where** = où. Le relatif complément peut être omis : the book (that) I read.',
    lesson: [
      {
        title: 'Les relatifs',
        text: "**who** pour une **personne** : the designer **who** made the logo.\n**which** pour une **chose** : the campaign **which** won the award.\n**that** pour les deux, très courant à l'oral.\n**whose** = dont (possession) : the client **whose** website crashed.\n**where** = où (un lieu) : the city **where** I live.",
        examples: [{ en: 'I know someone who works at Google.', fr: "Je connais quelqu'un qui travaille chez Google." }]
      },
      {
        title: 'On peut l\'enlever !',
        text: "Quand le relatif est **complément** (il est suivi d'un sujet), on peut l'omettre :\nThe report (**that**) **you** sent was great. → The report you sent was great.\nMais pas quand il est sujet : the man **who** called (obligatoire).",
        trap: "« what » n'est jamais un pronom relatif après un nom : the thing **that** I want (pas « the thing what I want »)."
      }
    ],
    exercises: [
      mcq('The woman ___ called you is my boss.', ['which', 'who', 'whose'], 1, "Personne + sujet → **who**."),
      mcq('This is the app ___ I use every day.', ['who', 'which', 'whose'], 1, "Chose → **which** (ou that)."),
      mcq('He is the client ___ company is in Berlin.', ['who', 'whose', 'which'], 1, "Possession (la société **du** client) → **whose**."),
      mcq('That is the office ___ I work.', ['which', 'where', 'who'], 1, "Lieu → **where**."),
      fill('I have a friend ___ lives in Dublin.', ['who', 'that'], "Personne → **who** (ou that)."),
      fill('The video ___ went viral was made by an intern.', ['that', 'which'], "Chose → **that** / which."),
      mcq('Quelle phrase est correcte ?', ['The book what I read was great.', 'The book I read was great.', 'The book who I read was great.'], 1, "Le relatif complément peut être **omis** ; « what » et « who » sont impossibles ici."),
      tr("C'est l'agence qui a créé notre logo.", ['this is the agency that created our logo', "it's the agency that created our logo", 'it is the agency that created our logo', 'this is the agency which created our logo', "it's the agency which created our logo", 'it is the agency which created our logo'], "Chose → **that / which**. créer → created (prétérit)."),
      tr("La ville où j'habite est petite.", ['the city where i live is small', 'the town where i live is small'], "Lieu → **where**."),
      ord("La personne dont je t'ai parlé est là.", 'The person I told you about is here.', "En anglais naturel : on omet le relatif et la préposition va à la fin (told you **about**).")
    ]
  }),

  unit({
    id: 'passive',
    level: 'B1',
    title: 'La voix passive',
    subtitle: 'Be + participe passé',
    rule: '**be (au bon temps) + participe passé**. Le complément d\'agent est introduit par **by**. « On » se traduit souvent par un passif : **English is spoken** here (on parle anglais ici).',
    lesson: [
      {
        title: 'La forme',
        text: "On garde le temps du verbe **be** et on ajoute le **participe passé** :\nPrésent : The posts **are scheduled** every Monday.\nPrétérit : The logo **was designed** by an agency.\nPresent perfect : The campaign **has been launched**.\nFutur : The results **will be published** tomorrow.",
        examples: [{ en: 'The website was created in 2020.', fr: 'Le site a été créé en 2020.' }]
      },
      {
        title: 'Pourquoi le passif ?',
        text: "Quand ce qui compte est l'**action** ou le **résultat**, pas qui l'a fait. Très courant en communication et dans les rapports.",
        trap: "Le « on » français (on m'a dit, on a lancé…) se traduit souvent par un passif : **I was told** = on m'a dit."
      }
    ],
    exercises: [
      mcq('The report ___ by Julie yesterday.', ['wrote', 'was written', 'is written'], 1, "Passif au prétérit : **was + participe passé** (written)."),
      mcq('English ___ all over the world.', ['speaks', 'is spoken', 'is speak'], 1, "Passif au présent : **is spoken** (speak → spoken)."),
      fill('The new product ___ next month. (launch, futur passif)', 'will be launched', "Passif au futur : **will be** + participe passé."),
      fill('These photos were taken ___ a professional.', 'by', "Le complément d'agent → **by**."),
      mcq('The meeting ___ cancelled.', ['has been', 'has', 'have been'], 0, "Present perfect passif : **has been** + participe passé."),
      fill('Our ads ___ (see) by 2 million people every month.', 'are seen', "Présent passif, pluriel : **are** + seen."),
      tr("On m'a dit de t'appeler.", ['i was told to call you'], "« On m'a dit » → passif : **I was told**."),
      tr('Le logo a été créé par une agence.', ['the logo was created by an agency', 'the logo was designed by an agency', 'the logo has been created by an agency'], "Passif au prétérit : **was created** + **by**."),
      ord('Les résultats seront publiés demain.', 'The results will be published tomorrow.', "Futur passif : will **be** published."),
      mcq('Choisis la phrase correcte :', ['The email was send.', 'The email was sent.', 'The email sent.'], 1, "Il faut le **participe passé** : send → sent.")
    ]
  }),

  unit({
    id: 'gerund-infinitive',
    level: 'B1',
    title: 'Verbe + -ing ou + to ?',
    subtitle: 'I enjoy working / I want to work',
    rule: '**+ -ing** après : enjoy, avoid, finish, mind, suggest, keep, et après **une préposition** (interested in work**ing**, look forward to meet**ing**). **+ to** après : want, need, decide, hope, plan, would like.',
    lesson: [
      {
        title: 'Verbes suivis de -ing',
        text: "**enjoy, avoid, finish, mind, suggest, keep, consider, can't stand** + verbe-**ing**.",
        examples: [{ en: 'I enjoy working with international teams.', fr: "J'aime travailler avec des équipes internationales." }]
      },
      {
        title: 'Verbes suivis de to',
        text: "**want, need, decide, hope, plan, agree, learn, would like, manage** + **to** + verbe.",
        examples: [{ en: "I'd like to apply for this position.", fr: "J'aimerais postuler à ce poste." }]
      },
      {
        title: 'Après une préposition : toujours -ing',
        text: "Après **in, on, at, of, about, for, without, before, after, by, to** (préposition) → **-ing**.\nI'm interested **in working** abroad. Thanks **for helping**.\nTrès utile en lettre de motivation : I look forward **to hearing** from you.",
        trap: "« I look forward to hear from you » est une faute très fréquente. Ici **to** est une préposition → hearing."
      }
    ],
    exercises: [
      mcq('I enjoy ___ new people.', ['meet', 'to meet', 'meeting'], 2, "**enjoy** est suivi de **-ing**."),
      mcq('She wants ___ in marketing.', ['work', 'to work', 'working'], 1, "**want** est suivi de **to** + verbe."),
      mcq('I look forward to ___ from you.', ['hear', 'hearing', 'heard'], 1, "Dans **look forward to**, to est une préposition → **-ing**."),
      fill("I'm interested in ___ (work) abroad.", 'working', "Après une préposition (**in**) → -ing."),
      fill('We decided ___ (launch) the product in May.', 'to launch', "**decide** + **to** + verbe."),
      fill("Have you finished ___ (write) the email?", 'writing', "**finish** + -ing."),
      mcq("Would you mind ___ the door?", ['close', 'to close', 'closing'], 2, "**mind** + -ing : Would you mind closing…?"),
      tr("J'aimerais travailler à l'étranger.", ["i would like to work abroad", "i'd like to work abroad"], "**would like** + **to** + verbe."),
      tr('Merci de m\'avoir aidé.', ['thanks for helping me', 'thank you for helping me'], "Après **for** (préposition) → -ing : thanks for helping."),
      ord("J'ai hâte de commencer.", "I'm looking forward to starting.", "look forward **to** + -ing."),
      mcq('He avoided ___ the question.', ['to answer', 'answering', 'answer'], 1, "**avoid** + -ing.")
    ]
  })
];
