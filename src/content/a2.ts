import { fill, mcq, ord, tr, unit } from './build.js';

export const A2 = [
  unit({
    id: 'past-simple',
    level: 'A2',
    title: 'Le prétérit (past simple)',
    subtitle: 'Les actions terminées',
    rule: 'Action **terminée** à un moment précis du passé (yesterday, last week, in 2020, ago). Verbes réguliers : + **-ed** (worked). Irréguliers à apprendre : go → **went**, have → **had**, make → **made**… Même forme pour toutes les personnes.',
    lesson: [
      {
        title: 'Quand l\'utiliser ?',
        text: "Le prétérit traduit le **passé composé** et le **passé simple** français quand l'action est **finie** et **datée** : yesterday, last week, in 2022, two days **ago**.",
        examples: [
          { en: 'I finished the report yesterday.', fr: "J'ai fini le rapport hier." },
          { en: 'We launched the campaign last month.', fr: 'Nous avons lancé la campagne le mois dernier.' }
        ],
        trap: "« J'ai fini » ne se traduit **pas** par « I have finished » quand il y a un moment précis (yesterday…). On dit **I finished**."
      },
      {
        title: 'Verbes réguliers',
        text: "On ajoute **-ed** : work → work**ed**, call → call**ed**.\nVerbe en -e : + **d** (like → like**d**). Consonne + y : **-ied** (study → stud**ied**). Verbe court consonne-voyelle-consonne : on double (stop → sto**pp**ed, plan → pla**nn**ed).\nLa forme est la même pour tout le monde : I worked, she worked, they worked.",
        examples: [{ en: 'She planned the event.', fr: "Elle a organisé l'événement." }]
      },
      {
        title: 'Les irréguliers les plus utiles',
        text: "be → **was/were** · have → **had** · do → **did** · go → **went** · make → **made** · get → **got** · see → **saw** · say → **said** · take → **took** · come → **came** · give → **gave** · know → **knew** · think → **thought** · buy → **bought** · send → **sent** · meet → **met** · write → **wrote** · leave → **left** · begin → **began** · find → **found**.",
        trap: "**was** pour I/he/she/it, **were** pour you/we/they : We **were** late."
      },
      {
        title: 'ago = il y a',
        text: "**ago** se place **après** la durée : two years **ago** = il y a deux ans.",
        examples: [{ en: 'I moved to Strasbourg three years ago.', fr: "J'ai emménagé à Strasbourg il y a trois ans." }]
      }
    ],
    exercises: [
      fill('I ___ (call) the client yesterday.', 'called', "Verbe régulier : call + **-ed**. yesterday → prétérit."),
      fill('She ___ (go) to London last week.', 'went', "**go** est irrégulier : go → **went**."),
      fill('We ___ (have) a great meeting this morning.', 'had', "have → **had** (irrégulier). La matinée est finie → prétérit."),
      fill('They ___ (study) marketing in Paris.', 'studied', "Consonne + y → **-ied** : studied."),
      mcq('I ___ tired yesterday.', ['was', 'were', 'am'], 0, "Passé de be avec **I** → **was**."),
      mcq('You ___ right!', ['was', 'were', 'is'], 1, "Passé de be avec **you** → **were** (même au singulier)."),
      fill('He ___ (send) me the brief two days ago.', 'sent', "send → **sent** (irrégulier). ago → prétérit."),
      mcq('« J\'ai fini hier » :', ['I have finished yesterday.', 'I finished yesterday.', 'I finish yesterday.'], 1, "Moment précis et terminé (yesterday) → **prétérit** : I finished. Le present perfect est impossible avec yesterday."),
      fill('The meeting ___ (stop) at 6.', 'stopped', "stop : consonne-voyelle-consonne → on double le p : **stopped**."),
      tr("J'ai rencontré mon manager il y a deux ans.", ['i met my manager two years ago', 'i met my manager 2 years ago'], "meet → **met**. « il y a deux ans » = two years **ago** (après la durée)."),
      tr('Elle a écrit un article.', ['she wrote an article'], "write → **wrote** (irrégulier). article commence par une voyelle → **an**."),
      ord("Nous avons acheté un nouvel ordinateur l'année dernière.", 'We bought a new computer last year.', "buy → **bought**. last year → prétérit.")
    ]
  }),

  unit({
    id: 'past-did',
    level: 'A2',
    title: 'Prétérit : négation et questions',
    subtitle: "Didn't, Did you…?",
    rule: 'Négation : **didn\'t + verbe de base** (I didn\'t go). Question : **Did + sujet + verbe de base** (Did you see…?). La marque du passé est sur **did**, le verbe reste à la base. Exception : to be → wasn\'t / Were you…?',
    lesson: [
      {
        title: 'did porte le passé',
        text: "Comme au présent avec do/does, le prétérit utilise un auxiliaire : **did**. Il est le même pour toutes les personnes.\nComme **did** porte déjà le passé, le verbe principal revient à sa **forme de base**.",
        examples: [
          { en: "I didn't see the email.", fr: "Je n'ai pas vu l'e-mail." },
          { en: 'Did you finish the slides?', fr: 'Tu as fini les slides ?' }
        ],
        trap: "« I didn't saw » et « Did you went » sont faux : le passé serait marqué deux fois."
      },
      {
        title: 'Avec un mot interrogatif',
        text: "**Mot interrogatif + did + sujet + verbe de base** : Where **did** you **go**? What **did** she **say**?",
        examples: [{ en: 'What did the client say?', fr: "Qu'est-ce que le client a dit ?" }]
      },
      {
        title: 'Exception : to be',
        text: "Avec **was/were**, pas de did : I **wasn't** there. **Were** you at the office?"
      }
    ],
    exercises: [
      mcq("I didn't ___ the news.", ['saw', 'see', 'seen'], 1, "Après **didn't**, verbe de base : see."),
      mcq('___ you go to the conference?', ['Do', 'Did', 'Were'], 1, "Question au passé avec un verbe d'action (go) → **Did**."),
      mcq('Did she ___ the contract?', ['signed', 'sign', 'signs'], 1, "Après **did**, verbe de base : sign."),
      fill('We ___ (ne pas) have time yesterday.', ["didn't", 'did not'], "Négation au passé → **didn't** + have."),
      fill('Where ___ you buy that jacket?', 'did', "Mot interrogatif + **did** + sujet + verbe de base."),
      mcq('___ you at the party last night?', ['Did', 'Was', 'Were'], 2, "Avec **to be**, pas de did : **Were** you…?"),
      mcq('Choisis la phrase correcte :', ["He didn't came.", "He didn't come.", "He don't came."], 1, "**didn't** + verbe de base : He didn't come."),
      tr("Je ne l'ai pas compris.", ["i didn't understand it", "i did not understand it", "i didn't understand him", "i didn't understand her"], "Négation au prétérit : **didn't** + understand (base)."),
      tr("Qu'est-ce qu'il a dit ?", ['what did he say'], "What + **did** + he + **say** (base, pas said)."),
      ord('Tu as aimé la présentation ?', 'Did you like the presentation?', "Question au passé : **Did** + you + like (base)."),
      tr("Elle n'était pas au bureau.", ["she wasn't at the office", "she was not at the office", "she wasn't in the office", "she was not in the office"], "Avec to be au passé : **wasn't**, sans did.")
    ]
  }),

  unit({
    id: 'comparatives',
    level: 'A2',
    title: 'Comparatifs et superlatifs',
    subtitle: 'Plus… que, le plus…',
    rule: 'Adjectif court : + **-er than** / **the** + **-est** (cheaper than, the cheapest). Adjectif long : **more … than** / **the most …**. Irréguliers : good → **better** → **the best**, bad → **worse** → **the worst**.',
    lesson: [
      {
        title: 'Adjectifs courts (1 syllabe, ou 2 en -y)',
        text: "Comparatif : **-er + than** : cheap → cheap**er than**.\nSuperlatif : **the + -est** : the cheap**est**.\nEn -y : happy → happ**ier**, the happ**iest**. Consonne doublée : big → bi**gg**er.",
        examples: [{ en: 'TikTok is bigger than Snapchat in France.', fr: 'TikTok est plus gros que Snapchat en France.' }]
      },
      {
        title: 'Adjectifs longs',
        text: "**more + adjectif + than** : more expensive than.\n**the most + adjectif** : the most important.",
        examples: [{ en: 'This is the most important campaign of the year.', fr: "C'est la campagne la plus importante de l'année." }],
        trap: "On ne combine jamais les deux : « more cheaper » est faux."
      },
      {
        title: 'Les irréguliers',
        text: "good → **better** → **the best**\nbad → **worse** → **the worst**\nfar → **further** → **the furthest**",
        examples: [{ en: 'Your idea is better than mine.', fr: 'Ton idée est meilleure que la mienne.' }]
      },
      {
        title: 'Aussi… que',
        text: "**as + adjectif + as** : as good **as**. Négation : not as… as.",
        examples: [{ en: "It's not as easy as it looks.", fr: "Ce n'est pas aussi facile que ça en a l'air." }]
      }
    ],
    exercises: [
      mcq('London is ___ than Strasbourg.', ['big', 'bigger', 'more big'], 1, "Adjectif court : **-er** (avec consonne doublée) : bigger than."),
      mcq('This solution is ___ than the other one.', ['more expensive', 'expensiver', 'most expensive'], 0, "Adjectif long (ex-pen-sive) → **more** expensive than."),
      mcq('She is the ___ person in the team.', ['more creative', 'most creative', 'creativest'], 1, "Superlatif d'un adjectif long → **the most** creative."),
      fill('This is the ___ (good) pizza in town.', 'best', "good est irrégulier : good → better → **the best**."),
      fill("Today's weather is ___ (bad) than yesterday.", 'worse', "bad est irrégulier : bad → **worse** → the worst."),
      fill('My new job is ___ (easy) than my old one.', 'easier', "Adjectif en -y → **-ier** : easier."),
      mcq('Choisis la phrase correcte :', ['It is more cheaper.', 'It is cheaper.', 'It is more cheap.'], 1, "Adjectif court → **cheaper**. Jamais more + -er ensemble."),
      mcq('Your English is as good ___ mine.', ['than', 'as', 'that'], 1, "Égalité : **as** good **as**."),
      tr('Instagram est plus populaire que Facebook chez les jeunes.', ['instagram is more popular than facebook with young people', 'instagram is more popular than facebook among young people', 'instagram is more popular than facebook for young people'], "popular est long → **more** popular **than**."),
      tr("C'est le meilleur jour de ma vie.", ["it's the best day of my life", 'it is the best day of my life', 'this is the best day of my life'], "Superlatif de good → **the best**. « de ma vie » = **of** my life."),
      ord('Ce rapport est plus long que le précédent.', 'This report is longer than the previous one.', "long est court → long**er than**.")
    ]
  }),

  unit({
    id: 'future',
    level: 'A2',
    title: 'Le futur : will / going to',
    subtitle: 'Décisions, prévisions, projets',
    rule: '**will + verbe** : décision prise sur le moment, promesse, prévision. **be going to + verbe** : projet déjà décidé, ou prévision basée sur un indice visible. **Présent continu** : rendez-vous planifié.',
    lesson: [
      {
        title: 'will',
        text: "**will + verbe de base** (contracté **'ll**, négation **won't**). On l'utilise pour :\nune **décision spontanée** : I'll call him now.\nune **promesse** ou une offre : I'll help you.\nune **prévision** / opinion : I think it **will** work.",
        examples: [{ en: "Don't worry, I'll send it today.", fr: "T'inquiète, je l'envoie aujourd'hui." }]
      },
      {
        title: 'be going to',
        text: "**am/is/are going to + verbe** pour un **projet déjà décidé** avant de parler, ou quand on **voit** que quelque chose va arriver.",
        examples: [
          { en: "I'm going to apply for a VIE next year.", fr: "Je vais postuler pour un VIE l'année prochaine." },
          { en: "Look at the sky. It's going to rain.", fr: 'Regarde le ciel. Il va pleuvoir.' }
        ]
      },
      {
        title: 'Rendez-vous : présent continu',
        text: "Pour un rendez-vous fixé dans l'agenda, on utilise souvent le présent continu : I'**m meeting** the client on Friday.",
        trap: "Après **will**, jamais de to ni de -s : she will **go** (pas « will goes » ni « will to go »)."
      }
    ],
    exercises: [
      mcq('The phone is ringing. — OK, I ___ answer it.', ["'ll", "'m going to", 'am'], 0, "Décision **sur le moment** → **will** ('ll)."),
      mcq("I've decided. I ___ learn Spanish next year.", ['will', 'am going to', 'learn'], 1, "Projet **déjà décidé** → **be going to**."),
      mcq('She will ___ the report tomorrow.', ['sends', 'send', 'to send'], 1, "Après **will**, verbe de base sans to : will send."),
      fill("I promise I ___ be late. (négation)", ["won't", 'will not'], "Promesse au négatif → **won't** (will not)."),
      mcq('Look at those clouds! It ___ rain.', ['will', 'is going to', 'rains'], 1, "Prévision basée sur un **indice visible** → **is going to**."),
      fill('We ___ (meet) the client on Friday at 10.', ["are meeting", "'re meeting", 'are going to meet', 'will meet'], "Rendez-vous planifié → présent continu (**are meeting**) le plus naturel."),
      mcq('I think social media ___ change a lot.', ['is changing', 'will', 'will change'], 2, "Prévision / opinion (I think) → **will change**."),
      tr("Je vais t'aider.", ["i'll help you", 'i will help you', "i'm going to help you", 'i am going to help you'], "Offre spontanée → **I'll** help you (going to est aussi accepté)."),
      tr("Je vais postuler pour un VIE.", ["i'm going to apply for a vie", 'i am going to apply for a vie', 'i will apply for a vie'], "Projet décidé → **going to** apply. postuler **pour** = apply **for**."),
      ord('Elle ne viendra pas demain.', "She won't come tomorrow.", "Négation de will → **won't** + verbe de base."),
      mcq('Choisis la phrase correcte :', ['He will calls you.', 'He will call you.', 'He will to call you.'], 1, "will + **verbe de base** : He will call you.")
    ]
  }),

  unit({
    id: 'quantifiers',
    level: 'A2',
    title: 'Much, many, a lot of, few, little',
    subtitle: 'Les quantités',
    rule: '**many / few** + dénombrable (people, emails). **much / little** + indénombrable (money, time, information). **a lot of** marche avec les deux. **How many / How much ?**',
    lesson: [
      {
        title: 'Dénombrable ou indénombrable ?',
        text: "**Dénombrable** : on peut compter (one email, two emails).\n**Indénombrable** : on ne peut pas compter directement, pas de pluriel : money, time, information, advice, news, work, feedback.",
        trap: "**information**, **advice**, **news**, **feedback** n'ont jamais de -s en anglais : some information, a piece of advice."
      },
      {
        title: 'Les mots de quantité',
        text: "**many** (beaucoup) + dénombrable : many clients.\n**much** (beaucoup) + indénombrable : much time (surtout négations/questions).\n**a lot of** : les deux, très courant dans les phrases affirmatives.\n**a few** (quelques) + dénombrable / **a little** (un peu) + indénombrable.",
        examples: [
          { en: "We don't have much time.", fr: "On n'a pas beaucoup de temps." },
          { en: 'How many followers do you have?', fr: "Combien d'abonnés tu as ?" }
        ]
      }
    ],
    exercises: [
      mcq('How ___ money do we have for the campaign?', ['many', 'much', 'few'], 1, "money est **indénombrable** → How **much**."),
      mcq('How ___ people work here?', ['much', 'many', 'little'], 1, "people est **dénombrable** (pluriel) → How **many**."),
      mcq("I don't have ___ time today.", ['many', 'much', 'few'], 1, "time est indénombrable → **much**."),
      mcq('She gave me some good ___ .', ['advices', 'advice', 'an advice'], 1, "**advice** est indénombrable : pas de -s, pas de « an »."),
      fill('There are a ___ problems, but nothing serious.', 'few', "quelques + dénombrable (problems) → a **few**."),
      fill('Can I have a ___ milk?', 'little', "un peu + indénombrable (milk) → a **little**."),
      mcq('We received ___ feedback from users.', ['a lot of', 'many', 'a few'], 0, "feedback est indénombrable : **a lot of** fonctionne (many et a few non)."),
      tr("Combien d'abonnés as-tu ?", ['how many followers do you have', 'how many subscribers do you have'], "followers est dénombrable → How **many**. Question → **do** you have."),
      tr("J'ai besoin de plus d'informations.", ['i need more information'], "**information** ne prend jamais de -s en anglais."),
      ord("Nous n'avons pas beaucoup d'argent.", "We don't have much money.", "money indénombrable + négation → **much**.")
    ]
  }),

  unit({
    id: 'frequency',
    level: 'A2',
    title: 'Adverbes de fréquence et ordre des mots',
    subtitle: 'Always, usually, never…',
    rule: 'L\'adverbe de fréquence se place **avant le verbe** (I **often** work late) mais **après to be** (She is **always** late). Ordre de base : **Sujet + Verbe + Complément**, on ne sépare pas le verbe de son complément.',
    lesson: [
      {
        title: 'Les adverbes',
        text: "**always** (toujours) · **usually** (d'habitude) · **often** (souvent) · **sometimes** (parfois) · **rarely** (rarement) · **never** (jamais).",
        examples: [{ en: 'I usually start work at 9.', fr: "D'habitude, je commence le travail à 9 h." }]
      },
      {
        title: 'Leur place',
        text: "**Avant** le verbe principal : I **never** drink coffee.\n**Après** to be : He is **never** late.\n**Entre** l'auxiliaire et le verbe : I have **never** been to London.",
        trap: "Le français dit « je bois souvent du café ». En anglais, l'adverbe va **avant** le verbe : I **often** drink coffee (pas « I drink often coffee »)."
      },
      {
        title: 'Ne pas séparer le verbe et le complément',
        text: "En anglais, rien ne se glisse entre le verbe et son complément d'objet : I speak English **very well** (pas « I speak very well English »)."
      }
    ],
    exercises: [
      mcq('Choisis la phrase correcte :', ['I drink often coffee.', 'I often drink coffee.', 'Often I drink coffee.'], 1, "L'adverbe se place **avant** le verbe principal : I often drink."),
      mcq('Choisis la phrase correcte :', ['She always is on time.', 'She is always on time.', 'She is on time always.'], 1, "Avec **to be**, l'adverbe se place **après** : She is always on time."),
      mcq('Choisis la phrase correcte :', ['He speaks very well English.', 'He speaks English very well.', 'He very well speaks English.'], 1, "On ne sépare pas le verbe (speaks) de son complément (English)."),
      ord('Je ne travaille jamais le dimanche.', 'I never work on Sundays.', "**never** avant le verbe work. Pas de « don't » avec never (déjà négatif)."),
      ord('Il est souvent en retard.', 'He is often late.', "Avec to be, l'adverbe vient **après** is."),
      tr("D'habitude, je prends le train.", ['i usually take the train', 'usually i take the train', 'usually, i take the train'], "**usually** se place avant le verbe : I usually take the train."),
      mcq("I don't never eat meat.", ['Correct', 'Incorrect : I never eat meat.', 'Incorrect : I never don\'t eat meat.'], 1, "**never** est déjà négatif : pas de double négation en anglais. I never eat meat."),
      tr('Elle va parfois à Londres.', ['she sometimes goes to london', 'sometimes she goes to london', 'sometimes, she goes to london'], "sometimes avant le verbe. she → go**es**."),
      ord("J'ai toujours voulu vivre à l'étranger.", 'I have always wanted to live abroad.', "Avec un auxiliaire (have), l'adverbe se met **entre** l'auxiliaire et le verbe.")
    ]
  }),

  unit({
    id: 'modals',
    level: 'A2',
    title: 'Must, have to, should',
    subtitle: "L'obligation et le conseil",
    rule: '**must / have to** = obligation. **don\'t have to** = pas obligé (absence d\'obligation). **mustn\'t** = interdit. **should** = conseil (tu devrais). Tous + verbe de base (sauf have **to**).',
    lesson: [
      {
        title: 'Obligation',
        text: "**must + verbe** : obligation forte, souvent personnelle ou écrite (règlement).\n**have to + verbe** : obligation venant de l'extérieur, très courant à l'oral. Il se conjugue : she **has to**, I **had to** (passé).",
        examples: [{ en: 'I have to finish this before 5.', fr: 'Je dois finir ça avant 17 h.' }]
      },
      {
        title: 'Le piège : mustn\'t ≠ don\'t have to',
        text: "**mustn't** = c'est **interdit** : You mustn't smoke here.\n**don't have to** = ce n'est **pas obligatoire** : You don't have to come (tu peux, mais pas obligé).",
        trap: "C'est une grosse source de malentendus. « You don't have to wear a suit » = pas besoin de costume, ce n'est pas une interdiction."
      },
      {
        title: 'Le conseil : should',
        text: "**should + verbe** = « tu devrais ». Négation : **shouldn't**.",
        examples: [{ en: 'You should update your LinkedIn profile.', fr: 'Tu devrais mettre à jour ton profil LinkedIn.' }]
      }
    ],
    exercises: [
      mcq("You ___ smoke in the office. It's forbidden.", ["don't have to", "mustn't", "shouldn't to"], 1, "Interdiction → **mustn't**."),
      mcq("It's Saturday, I ___ work today. I can sleep!", ["mustn't", "don't have to", "must"], 1, "Pas d'obligation → **don't have to**. (mustn't voudrait dire « interdit de travailler »)."),
      mcq('You look tired. You ___ go to bed.', ['should', 'must to', 'have'], 0, "Conseil → **should** + verbe de base."),
      fill('She ___ (devoir) wear a uniform at work.', 'has to', "Obligation extérieure, she → **has to**."),
      fill('Yesterday I ___ (devoir) stay late.', 'had to', "Le passé de have to → **had to** (must n'a pas de passé)."),
      mcq('Choisis la phrase correcte :', ['You should to call her.', 'You should call her.', 'You should calling her.'], 1, "should + **verbe de base**, sans to."),
      tr('Tu devrais apprendre l\'anglais.', ['you should learn english'], "Conseil → **should** + learn."),
      tr("Tu n'es pas obligé de venir.", ["you don't have to come", 'you do not have to come'], "Absence d'obligation → **don't have to**."),
      ord('Nous devons envoyer le rapport aujourd\'hui.', 'We have to send the report today.', "Obligation → **have to** + verbe."),
      mcq('Do I ___ bring my laptop?', ['must', 'have to', 'should to'], 1, "Question d'obligation → Do I **have to**…?")
    ]
  })
];
