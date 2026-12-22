import { fill, mcq, ord, tr, unit } from './build.js';

// Unités de grammaire V3, placées à la fin de B1 et de B2 (le C1 est dans c1.ts).
// Rappel : n'ajoute de nouveaux exercices qu'à la FIN d'une unité.

export const B1_NEXT = [
  unit({
    id: 'past-perfect',
    level: 'B1',
    title: 'Le past perfect : had + participe',
    subtitle: "Le passé d'avant le passé",
    rule: "**had + participe passé** : une action passée arrivée **avant** une autre action passée (≈ plus-que-parfait). When I arrived, the train **had left** = il était déjà parti.",
    lesson: [
      {
        title: 'Deux passés, un ordre',
        text: "Quand tu racontes au passé et que tu reviens **encore plus loin en arrière**, tu utilises **had + participe passé**. La forme est la même pour toutes les personnes.\nAction 1 (la plus ancienne) → **had left**. Action 2 → **arrived** (prétérit).",
        examples: [
          { en: 'The meeting had started when I arrived.', fr: 'La réunion avait commencé quand je suis arrivé.' },
          { en: "I didn't go because I had already seen the film.", fr: "Je n'y suis pas allé car j'avais déjà vu le film." }
        ],
        trap: "Compare : « When I arrived, she **left** » (elle est partie à ce moment-là) et « When I arrived, she **had left** » (elle n'était plus là)."
      },
      {
        title: 'Quand on peut s’en passer',
        text: "Avec **before** et **after**, l'ordre est déjà clair : le prétérit suffit souvent. After we **finished**, we went for a drink.\nMots fréquents avec had : **already**, **never… before**, **by the time** (le temps que), **just**.",
        examples: [{ en: 'By the time we got there, they had sold everything.', fr: "Le temps qu'on arrive, ils avaient tout vendu." }]
      }
    ],
    exercises: [
      mcq('When we got to the station, the train ___ . (déjà parti)', ['left', 'had left', 'has left'], 1, "Le départ est **avant** notre arrivée → **had left**."),
      fill('She was nervous because she had never ___ (fly) before.', 'flown', "had + participe passé : fly, flew, **flown**."),
      mcq('I ___ my phone at home, so I couldn’t call you.', ['had left', 'have left', 'was leaving'], 0, "L'oubli est antérieur à « je n'ai pas pu » → **had left**."),
      mcq('He told me he ___ the email two days earlier.', ['has sent', 'had sent', 'sends'], 1, "Discours indirect au passé + action antérieure → **had sent**."),
      fill('By the time the boss arrived, we ___ finished.', 'had', "**By the time** + prétérit, l'autre action au past perfect → **had** finished."),
      mcq('Laquelle veut dire « elle n’était plus là à mon arrivée » ?', ['When I arrived, she left.', 'When I arrived, she had left.', 'When I arrived, she was leaving.'], 1, "**had left** = déjà partie avant."),
      tr("J'avais oublié son nom.", ['i had forgotten his name', "i'd forgotten his name", 'i had forgotten her name'], "plus-que-parfait → **had** + forgotten."),
      tr("Le film avait déjà commencé.", ['the film had already started', 'the movie had already started', 'the film had already begun', 'the movie had already begun'], "**already** se place entre had et le participe."),
      ord("Je n'avais jamais travaillé dans une agence avant.", 'I had never worked in an agency before.', "had + **never** + participe… **before**."),
      ord('Elle était fatiguée parce qu’elle avait mal dormi.', 'She was tired because she had slept badly.', "La mauvaise nuit vient avant → **had slept**. L'adverbe se met à la fin."),
      fill('___ you met Tom before the party?', 'had', "Question : **Had** + sujet + participe."),
      mcq('First I had lunch, then I ___ the client.', ['had called', 'called', 'have called'], 1, "Les actions sont racontées **dans l'ordre** → simple prétérit.")
    ]
  }),

  unit({
    id: 'so-such',
    level: 'B1',
    title: 'So, such, too, enough',
    subtitle: 'Tellement, trop, assez',
    rule: "**so** + adjectif / adverbe (so good). **such (a)** + adjectif + nom (such a good idea). **too** + adjectif = trop. Adjectif + **enough** (good enough), mais **enough** + nom (enough time).",
    lesson: [
      {
        title: 'So ou such ?',
        text: "**so** va avec un adjectif **seul** : It's **so** expensive!\n**such** va avec un **nom** : It's **such an** expensive city! Au pluriel ou à l'indénombrable, pas de « a » : **such** nice people, **such** bad weather.\nException : **so much / so many** + nom.",
        examples: [
          { en: 'It was such a long day that I fell asleep at 9.', fr: "C'était une journée si longue que je me suis endormi à 21 h." },
          { en: 'She speaks so fast that I get lost.', fr: 'Elle parle si vite que je me perds.' }
        ]
      },
      {
        title: 'Too et enough',
        text: "**too** + adjectif = trop, et c'est un **problème** : It's **too** late.\nAdjectif + **enough** : I'm not **old enough**. **enough** + nom : I don't have **enough money**.\nLes deux se complètent avec **to** + verbe : too tired **to work**.",
        trap: "« very » n'est pas « trop ». This coffee is **very** hot (fort chaud). It's **too** hot **to** drink (je ne peux pas le boire)."
      }
    ],
    exercises: [
      mcq('It was ___ a good presentation!', ['so', 'such', 'too'], 1, "a + adjectif + **nom** → **such** a…"),
      mcq('Your English is ___ good now!', ['so', 'such', 'such a'], 0, "Adjectif seul (good) → **so**."),
      mcq('They are ___ nice people.', ['so', 'such a', 'such'], 2, "Nom pluriel → **such** sans « a »."),
      fill('There were so ___ people that we left.', 'many', "people se compte → so **many**."),
      mcq('He isn’t ___ to rent a car.', ['enough old', 'old enough', 'too old enough'], 1, "**enough** se place **après** l'adjectif."),
      fill("We don't have ___ time to finish today.", 'enough', "**enough** + nom."),
      mcq('This suitcase is ___ heavy for me to carry.', ['too', 'enough', 'such'], 0, "Trop, donc impossible → **too**."),
      tr("C'est une si belle ville !", ["it's such a beautiful city", 'it is such a beautiful city', "it's such a beautiful town", 'it is such a beautiful town'], "city est un nom → **such a** beautiful city."),
      tr('Je suis trop fatigué pour sortir.', ["i'm too tired to go out", 'i am too tired to go out'], "**too** + adjectif + **to** + verbe. Pas « for »."),
      ord('Le café était si chaud que je ne pouvais pas le boire.', "The coffee was so hot that I couldn't drink it.", "**so** + adjectif + **that**."),
      ord('Elle parle assez bien pour travailler à Londres.', 'She speaks well enough to work in London.', "adverbe + **enough** + to."),
      mcq('Quelle phrase indique un problème ?', ['The hotel is very cheap.', 'The hotel is too expensive.', 'The hotel is so nice.'], 1, "**too** = plus que ce qui est acceptable.")
    ]
  }),

  unit({
    id: 'tags-short-answers',
    level: 'B1',
    title: "N'est-ce pas ? Moi aussi !",
    subtitle: "Isn't it? So do I. Neither do I.",
    rule: "Question tag : on reprend l'**auxiliaire** à la forme **opposée** (You're French, **aren't you**? / She doesn't smoke, **does she**?). Moi aussi : **So** + auxiliaire + **I**. Moi non plus : **Neither** + auxiliaire + **I**.",
    lesson: [
      {
        title: 'Les question tags',
        text: "Le français a un seul « hein ? » ou « n'est-ce pas ? ». L'anglais reprend l'auxiliaire de la phrase, au contraire :\nphrase **positive** → tag **négatif** : It's cold, **isn't it**?\nphrase **négative** → tag **positif** : You can't come, **can you**?\nSans auxiliaire visible, on utilise do/does/did : She works here, **doesn't she**?",
        examples: [{ en: "You've met Aoife, haven't you?", fr: 'Tu as rencontré Aoife, non ?' }]
      },
      {
        title: 'Moi aussi, moi non plus',
        text: "On répond avec **le même auxiliaire** que l'autre personne :\nI'm tired. → **So am I**.\nI love it. → **So do I**.\nI don't know. → **Neither do I**.\nI haven't eaten. → **Neither have I**.\nÀ l'oral, **Me too** et **Me neither** marchent toujours.",
        trap: "L'ordre est inversé : « So **do I** », pas « So I do » (qui veut dire autre chose : « en effet »)."
      }
    ],
    exercises: [
      mcq('You’re from Strasbourg, ___ ?', ["aren't you", 'are you', "don't you"], 0, "Phrase positive avec **are** → tag négatif : aren't you?"),
      mcq('She lives in Cork, ___ ?', ["isn't she", "doesn't she", 'does she'], 1, "Présent simple → auxiliaire **does**, au négatif."),
      mcq('They didn’t call, ___ ?', ["didn't they", 'did they', 'do they'], 1, "Phrase négative → tag **positif** : did they?"),
      fill("You can drive, ___ you?", "can't", "can → **can't** you?"),
      mcq('« I love Dublin. » — « ___ »', ['So am I.', 'So do I.', 'Neither do I.'], 1, "love = présent simple → auxiliaire **do** : So do I."),
      mcq('« I’m not ready. » — « ___ »', ['So am I.', 'Neither do I.', 'Neither am I.'], 2, "Négatif avec **be** → Neither **am** I."),
      fill("« I haven't finished. » — « Neither ___ I. »", 'have', "On reprend l'auxiliaire → Neither **have** I."),
      mcq('It was a great event, ___ ?', ["wasn't it", 'was it', "didn't it"], 0, "was → **wasn't it**?"),
      tr("Il fait froid, n'est-ce pas ?", ["it's cold, isn't it", "it is cold, isn't it"], "Parfait pour le small talk : It's cold, **isn't it**?"),
      tr('« I went to Edinburgh last year. » Réponds « Moi aussi. » (So…)', ['so did i'], "Prétérit → auxiliaire **did** : So did I."),
      ord('Tu ne manges pas de viande, si ?', "You don't eat meat, do you?", "Phrase négative → tag positif **do you**?"),
      ord('Vous avez reçu mon message, non ?', "You have received my message, haven't you?", "have → **haven't you**?")
    ]
  })
];

export const B2_NEXT = [
  unit({
    id: 'relatives-2',
    level: 'B2',
    title: 'Relatives avec virgules, whose, which',
    subtitle: 'My boss, who is Irish, …',
    rule: "**Sans virgule** : l'information est indispensable (who / which / **that**). **Avec virgules** : l'information est en plus (who / which, **jamais that**). **whose** = dont (possession). **, which** peut reprendre toute la phrase (= ce qui).",
    lesson: [
      {
        title: 'Indispensable ou en plus ?',
        text: "The client **who called** is angry. → quel client ? Celui qui a appelé. Indispensable, **pas de virgule**.\nOur client, **who is based in Leeds**, is angry. → on sait déjà lequel. Information en plus, **virgules**.\nAprès une virgule, **that** est interdit et le pronom ne peut pas disparaître.",
        examples: [{ en: 'Dublin, which is quite expensive, attracts many graduates.', fr: 'Dublin, qui est assez chère, attire beaucoup de jeunes diplômés.' }]
      },
      {
        title: 'whose, which et les prépositions',
        text: "**whose** + nom : a brand **whose** values I share (dont je partage les valeurs).\n**, which** = « ce qui » : He replied in an hour, **which** surprised me.\nPréposition : à l'oral à la fin (the team I work **with**), à l'écrit avant (the team **with which** / **with whom** I work).",
        trap: "« ce qui » après une virgule → **which**, pas « what » : He was late, **which** annoyed everyone."
      }
    ],
    exercises: [
      mcq('My manager, ___ is from Belfast, speaks very fast.', ['that', 'who', 'which'], 1, "Information en plus (virgules), une personne → **who**. that est interdit ici."),
      mcq('She got the job, ___ was great news.', ['what', 'that', 'which'], 2, "On reprend toute la phrase (« ce qui ») → **which**."),
      mcq('It’s a company ___ products are known worldwide.', ['whose', 'which', 'who’s'], 0, "« dont les produits » → **whose** + nom."),
      fill('Our new office, ___ opened in May, is near the river.', 'which', "Chose + information en plus → **which**."),
      mcq('Où faut-il des virgules ?', ['The report that you sent is excellent.', 'Paris which is the capital is busy.', 'The man who called is my boss.'], 1, "On sait déjà quelle ville est Paris : l'information est **en plus** → Paris, which is the capital, is busy."),
      fill('This is the team ___ whom I work. (préposition)', 'with', "work **with** → style soutenu : **with whom**."),
      mcq('The candidates, most of ___ were French, spoke well.', ['who', 'whom', 'them'], 1, "Après une préposition ou une quantité (most of) → **whom**."),
      tr("Il est arrivé en retard, ce qui était gênant.", ['he arrived late, which was embarrassing', 'he was late, which was embarrassing', 'he arrived late, which was awkward', 'he was late, which was awkward', 'he came late, which was embarrassing'], "« ce qui » qui reprend toute la phrase → **, which**."),
      tr("C'est une marque dont j'aime le style.", ["it's a brand whose style i like", 'it is a brand whose style i like', "it's a brand whose style i love", 'it is a brand whose style i love'], "dont + possession → **whose** + nom, sans article."),
      ord("Ma sœur, qui vit à Galway, viendra me voir.", 'My sister, who lives in Galway, will visit me.', "Information en plus sur une personne → **, who …,**"),
      mcq('Dans quelle phrase peut-on supprimer le pronom ?', ['The email which arrived is spam.', 'The email which you sent is clear.', 'Your email, which I read, is clear.'], 1, "Le pronom est **complément** (you sent it) et il n'y a pas de virgule → The email you sent is clear."),
      ord('Le projet sur lequel je travaille est confidentiel.', 'The project I am working on is confidential.', "La préposition **on** reste à la fin, le pronom disparaît.")
    ]
  }),

  unit({
    id: 'future-2',
    level: 'B2',
    title: 'Will be doing, will have done',
    subtitle: 'Le futur continu et le futur antérieur',
    rule: "**will be + -ing** : action **en cours** à un moment du futur (This time tomorrow I'**ll be flying**). **will have + participe** : action **terminée avant** un moment du futur, souvent avec **by** (By Friday I'**ll have finished**).",
    lesson: [
      {
        title: 'will be + -ing',
        text: "Imagine une photo prise à un moment du futur : l'action est en train de se faire. At 10 tomorrow, I **will be presenting** to the client.\nC'est aussi une façon **polie** de demander les projets de quelqu'un, sans pression : **Will you be joining** us for lunch?",
        examples: [{ en: "Don't call at noon, I'll be having lunch.", fr: "N'appelle pas à midi, je serai en train de déjeuner." }]
      },
      {
        title: 'will have + participe',
        text: "On se place dans le futur et on regarde en arrière : ce sera **déjà fait**. Presque toujours avec **by** (d'ici) ou **by the time** (d'ici à ce que).\nBy June, I **will have completed** my master's.",
        trap: "« d'ici vendredi » = **by** Friday, pas « until Friday » (jusqu'à vendredi). Après **by the time**, on met le présent : by the time you **arrive**."
      }
    ],
    exercises: [
      mcq('This time next week, I ___ on a beach.', ['will lie', "'ll be lying", "'ll have lain"], 1, "En train de, à un moment du futur → **will be + -ing**."),
      mcq('By 2028, she ___ her studies.', ['will finish', 'will be finishing', 'will have finished'], 2, "**By** + terminé avant cette date → **will have finished**."),
      fill("I'll have sent the report ___ Friday. (d'ici)", 'by', "« d'ici » → **by**."),
      mcq('___ using the meeting room this afternoon? (poli)', ['Will you be', 'Will you have', 'Do you be'], 0, "Demander poliment un projet → **Will you be** + -ing?"),
      fill('By the time you wake up, I will have ___ (leave).', 'left', "will have + participe : leave → **left**."),
      mcq('By the time the client ___ , we’ll have prepared everything.', ['will arrive', 'arrives', 'arrived'], 1, "Après **by the time** → **présent**."),
      mcq('At 8 pm we ___ dinner, so call later.', ['will be having', 'will have had', 'have had'], 0, "Action en cours à 20 h → **will be having**."),
      tr("Demain à cette heure-ci, je serai en train de voyager.", ["this time tomorrow i'll be travelling", 'this time tomorrow i will be travelling', "this time tomorrow, i'll be travelling", "i'll be travelling this time tomorrow", 'i will be travelling this time tomorrow'], "**This time tomorrow** + will be + -ing."),
      tr("D'ici juin, j'aurai économisé assez d'argent.", ['by june, i will have saved enough money', "by june, i'll have saved enough money", 'i will have saved enough money by june', "i'll have saved enough money by june"], "D'ici → **by** ; j'aurai économisé → **will have saved**."),
      ord('Est-ce que vous participerez à la conférence ?', 'Will you be attending the conference?', "Question polie sur les projets → **Will you be** attending."),
      ord('Nous aurons terminé avant midi.', 'We will have finished before noon.', "Futur antérieur → **will have** + participe."),
      fill('In March, I will have ___ living here for a year.', 'been', "Durée vue depuis le futur → will have **been** + -ing.")
    ]
  }),

  unit({
    id: 'causatives',
    level: 'B2',
    title: 'Faire faire : have, get, make, let',
    subtitle: 'I had my CV corrected.',
    rule: "**have / get + chose + participe passé** = faire faire par quelqu'un (I **had my hair cut**). **make + personne + verbe** = obliger. **let + personne + verbe** = laisser. **get + personne + to + verbe** = convaincre.",
    lesson: [
      {
        title: 'Faire faire quelque chose',
        text: "Tu ne le fais pas toi-même, un professionnel s'en charge : **have + objet + participe passé**.\nI **had my CV translated**. (J'ai fait traduire mon CV.)\n**get** marche pareil, plus familier : I **got my phone repaired**.",
        examples: [{ en: 'We are having the website redesigned.', fr: 'Nous faisons refaire le site.' }],
        trap: "« J'ai fait réparer mon ordi » n'est pas « I made repair my computer ». → I **had** my laptop **repaired**."
      },
      {
        title: 'Faire faire à quelqu’un',
        text: "**make** + personne + verbe **sans to** : obliger, provoquer. The film **made me cry**.\n**let** + personne + verbe **sans to** : autoriser. **Let me check**.\n**have** + personne + verbe : demander à (hiérarchie). I'll **have Sam call** you.\n**get** + personne + **to** + verbe : convaincre. I **got them to agree**.\nAu passif, make reprend **to** : I **was made to** wait."
      }
    ],
    exercises: [
      mcq('I need to have my visa ___ .', ['renew', 'renewed', 'to renew'], 1, "have + objet + **participe passé**."),
      mcq('My boss let me ___ from home.', ['work', 'to work', 'working'], 0, "let + personne + **verbe sans to**."),
      mcq('How did you get him ___ ?', ['agree', 'to agree', 'agreed'], 1, "get + personne + **to** + verbe."),
      fill('That advert always makes me ___ (laugh).', 'laugh', "make + personne + **verbe de base**."),
      fill('We ___ our logo redesigned last year. (have)', 'had', "Au passé → **had** + objet + participe."),
      mcq('« J’ai fait couper mes cheveux » :', ['I cut my hair.', 'I had my hair cut.', 'I made cut my hair.'], 1, "Quelqu'un l'a fait pour moi → **had my hair cut**. « I cut my hair » = moi-même."),
      mcq('She was made ___ again.', ['start', 'to start', 'starting'], 1, "Au **passif**, make est suivi de **to**."),
      tr('Laisse-moi vérifier.', ['let me check', 'let me verify'], "Très utile en réunion : **Let me check**, sans to."),
      tr("J'ai fait traduire mon CV.", ['i had my cv translated', 'i got my cv translated', 'i had my resume translated', 'i got my resume translated'], "faire faire → **had / got** + objet + participe."),
      ord('Je vais demander à mon assistant de vous appeler.', "I'll have my assistant call you.", "**have** + personne + verbe de base."),
      ord('Ils ont convaincu le client de signer.', 'They got the client to sign.', "convaincre → **get** + personne + **to**."),
      mcq('Where can I ___ this printed?', ['get', 'let', 'make'], 0, "faire imprimer → **get** this printed.")
    ]
  }),

  unit({
    id: 'verb-patterns-2',
    level: 'B2',
    title: 'Stop to ou stop doing ?',
    subtitle: 'Verbes qui changent de sens, want someone to',
    rule: "**stop / remember / forget / try** changent de sens : **-ing** = l'action a lieu (ou a eu lieu) ; **to** = l'action est un but ou reste à faire. « Vouloir que quelqu'un fasse » → **want someone to do**.",
    lesson: [
      {
        title: 'Un verbe, deux sens',
        text: "**stop doing** = arrêter de : I stopped **smoking**. / **stop to do** = s'arrêter pour : I stopped **to smoke**.\n**remember doing** = se souvenir d'avoir fait. / **remember to do** = penser à faire.\n**forget doing** = oublier un souvenir. / **forget to do** = oublier de faire.\n**try doing** = tester une solution. / **try to do** = faire un effort.",
        examples: [
          { en: 'I remember sending it.', fr: "Je me souviens de l'avoir envoyé." },
          { en: 'Remember to send it.', fr: "Pense à l'envoyer." }
        ]
      },
      {
        title: 'Vouloir que quelqu’un fasse',
        text: "Pas de « that » en anglais : **want / need / expect / would like + personne + to + verbe**.\nI **want you to** listen. They **expect us to** be on time.\nAvec un pronom, forme complément : want **him** to…",
        trap: "« I want that you come » est une erreur typique des francophones. → I want **you to come**."
      }
    ],
    exercises: [
      mcq('« Je veux que tu viennes » :', ['I want that you come.', 'I want you to come.', 'I want you come.'], 1, "want + personne + **to** + verbe."),
      mcq('He stopped ___ a coffee, then drove on. (pour)', ['to get', 'getting', 'get'], 0, "S'arrêter **pour** faire → stop **to** get."),
      mcq('Please stop ___ ! I’m on the phone.', ['to talk', 'talking', 'talk'], 1, "Arrêter **de** → stop + **-ing**."),
      fill('Remember ___ (lock) the door when you leave.', 'to lock', "Penser à faire → remember **to** + verbe."),
      fill('I remember ___ (meet) her in 2023.', 'meeting', "Souvenir d'un fait passé → remember + **-ing**."),
      mcq('The Wi-Fi is down? Try ___ the router.', ['restarting', 'to have restarted', 'restart to'], 0, "Tester une solution → try + **-ing**."),
      mcq('We expect them ___ by Monday.', ['reply', 'to reply', 'replying'], 1, "expect + personne + **to** + verbe."),
      tr("J'ai oublié d'envoyer la facture.", ['i forgot to send the invoice'], "Oublier de faire → forget **to**."),
      tr("Mon manager veut que je présente le projet.", ['my manager wants me to present the project', 'my boss wants me to present the project'], "wants **me to** present. Pas de « that »."),
      ord('Nous voudrions que vous rejoigniez l’équipe.', 'We would like you to join the team.', "would like + personne + **to**."),
      ord("Je n'oublierai jamais mon arrivée à Londres.", 'I will never forget arriving in London.', "Oublier un souvenir → forget + **-ing**."),
      mcq('I tried ___ the box, but it was too heavy.', ['to lift', 'lift', 'to lifting'], 0, "Faire un effort, sans réussir → try **to**.")
    ]
  })
];
