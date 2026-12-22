import { fill, mcq, ord, tr, unit } from './build.js';

// Niveau C1 : nuance, style et anglais professionnel soutenu.
// Rappel : n'ajoute de nouveaux exercices qu'à la FIN d'une unité.

export const C1 = [
  unit({
    id: 'mixed-conditionals',
    level: 'C1',
    title: 'Les conditions mixtes',
    subtitle: 'Passé et présent dans la même phrase',
    rule: "On mélange les temps quand la cause et la conséquence ne sont pas au même moment. **If + had + participe, would + verbe** : passé → effet **maintenant**. **If + prétérit, would have + participe** : trait permanent → effet **dans le passé**.",
    lesson: [
      {
        title: 'Cause passée, effet présent',
        text: "Si j'**avais accepté** ce poste (passé), je **vivrais** à Dublin (maintenant).\nIf I **had accepted** that job, I **would live** in Dublin **now**.\nLe mot **now**, **today** ou **still** est un bon indice.",
        examples: [{ en: 'If you had listened, we wouldn’t be in this mess.', fr: 'Si tu avais écouté, on ne serait pas dans ce pétrin.' }]
      },
      {
        title: 'Cause permanente, effet passé',
        text: "Si je **parlais** mieux anglais (vrai en général), j'**aurais eu** le poste (passé).\nIf my English **were** better, I **would have got** the job.\nAutres façons de poser une condition : **provided that** (à condition que), **as long as** (tant que), **otherwise** (sinon), **but for** + nom (sans).",
        trap: "Ne choisis pas « 2e ou 3e conditionnel » pour toute la phrase. Pose la question **pour chaque moitié** : c'est vrai maintenant, ou c'était dans le passé ?"
      }
    ],
    exercises: [
      mcq('If I had studied law, I ___ a lawyer now.', ['would have been', 'would be', 'will be'], 1, "Effet **maintenant** → would + verbe de base."),
      mcq('If she weren’t so shy, she ___ at the meeting yesterday.', ['would speak', 'would have spoken', 'had spoken'], 1, "Effet **hier** → would have + participe."),
      fill("If we ___ (book) earlier, we wouldn't be standing here now.", 'had booked', "Cause passée → if + **had** + participe."),
      mcq('If I ___ better at maths, I would have chosen finance.', ['had been', 'were', 'would be'], 1, "Trait permanent → if + prétérit : **were**."),
      mcq('You can borrow the car ___ you bring it back tonight.', ['provided that', 'otherwise', 'but for'], 0, "à condition que → **provided that**."),
      fill('Hurry up, ___ we will miss the train. (sinon)', ['otherwise', 'or', 'or else'], "sinon → **otherwise**."),
      mcq('___ your help, we would have failed.', ['Unless', 'But for', 'As long as'], 1, "Sans ton aide → **But for** + nom (soutenu)."),
      mcq('« Si j’avais dormi, je ne serais pas si fatigué. »', ["If I had slept, I wouldn't be so tired.", "If I slept, I wouldn't have been so tired.", "If I had slept, I wouldn't have been so tired."], 0, "Cause passée (had slept), effet présent (**wouldn't be**)."),
      tr("Si j'avais accepté l'offre, je vivrais à Londres maintenant.", ['if i had accepted the offer, i would live in london now', "if i'd accepted the offer, i'd live in london now", 'if i had accepted the offer, i would be living in london now', "if i had accepted the offer, i'd be living in london now", 'if i had taken the offer, i would be living in london now'], "Passé → **had accepted** ; maintenant → **would live / be living**."),
      ord("Si tu avais un visa, tu serais déjà parti.", 'If you had a visa, you would have left already.', "Situation présente → **had** (prétérit) ; effet passé → **would have left**."),
      ord('Tant que vous êtes honnête, tout ira bien.', 'As long as you are honest, everything will be fine.', "tant que, du moment que → **as long as** + présent."),
      fill("If he had taken the job, he would still ___ working there.", 'be', "still = effet présent → would still **be** working.")
    ]
  }),

  unit({
    id: 'inversion',
    level: 'C1',
    title: "L'inversion pour insister",
    subtitle: 'Never have I seen…, Not only did we…',
    rule: "Si un mot **négatif ou restrictif** ouvre la phrase (never, rarely, not only, no sooner, only then, under no circumstances), on inverse comme dans une question : **auxiliaire + sujet + verbe**. Never **have I** seen…",
    lesson: [
      {
        title: 'Le principe',
        text: "Phrase normale : I **have** never **seen** such a result.\nPour insister : **Never have I seen** such a result.\nSans auxiliaire, on ajoute do/does/did : **Rarely does he** complain. **Not only did we** win, but we also broke a record.\nC'est un style **soutenu** : discours, présentations, articles.",
        examples: [
          { en: 'Not only is it cheaper, but it is also faster.', fr: "Non seulement c'est moins cher, mais c'est aussi plus rapide." },
          { en: 'Under no circumstances should you share this password.', fr: 'Vous ne devez en aucun cas partager ce mot de passe.' }
        ]
      },
      {
        title: 'No sooner, hardly, only',
        text: "**No sooner** had I sat down **than** the phone rang. (À peine… que)\n**Hardly** had we started **when** the power went out.\n**Only then did I** understand. **Only when** I arrived **did I** see the problem : l'inversion est dans la **deuxième** partie.",
        trap: "no sooner va avec **than**, hardly va avec **when**. Ne les mélange pas."
      }
    ],
    exercises: [
      mcq('Never ___ such a creative campaign.', ['I have seen', 'have I seen', 'I saw'], 1, "Never en tête → **have I** seen."),
      mcq('Not only ___ the pitch, but we also won the client’s trust.', ['we won', 'did we win', 'won we'], 1, "Prétérit → **did** + sujet + verbe de base."),
      fill('Rarely ___ she make mistakes.', 'does', "Présent simple, she → **does** she make."),
      mcq('No sooner had I left ___ it started to rain.', ['when', 'than', 'that'], 1, "No sooner… **than**."),
      mcq('Hardly had the meeting begun ___ the fire alarm went off.', ['than', 'when', 'as if'], 1, "Hardly… **when**."),
      fill('Only then ___ I realise my mistake.', 'did', "Only then en tête → **did I** realise."),
      mcq('Under no circumstances ___ this door.', ['you should open', 'should you open', 'open you should'], 1, "« en aucun cas » en tête → **should you** open."),
      mcq('Only when I read the contract ___ the problem.', ['I noticed', 'did I notice', 'noticed I'], 1, "Avec Only when, l'inversion est dans la **deuxième** partie."),
      tr("Je n'ai jamais vu un tel résultat. (commence par Never)", ['never have i seen such a result', 'never have i seen a result like this', 'never have i seen a result like that'], "Never + **have I seen**. un tel → **such a**."),
      ord("Non seulement il est rapide, mais il est aussi précis.", 'Not only is he fast, but he is also accurate.', "Avec be : Not only **is he**…, but he is **also**…"),
      ord('Ce n’est que plus tard que nous avons compris.', 'Only later did we understand.', "**Only later** + did + sujet + verbe."),
      mcq('Dans quelle situation l’inversion est-elle naturelle ?', ['Un SMS à un ami', 'Un discours de lancement', 'Une commande au café'], 1, "C'est un effet de style **soutenu** : discours, article, présentation.")
    ]
  }),

  unit({
    id: 'cleft-sentences',
    level: 'C1',
    title: 'Mettre en relief : it was… that, what I need is…',
    subtitle: "C'est… qui, ce que… c'est",
    rule: "**It is / was + élément + that / who…** = c'est… qui / que. **What + sujet + verbe + is…** = ce que… c'est. **All I want is…** = tout ce que je veux, c'est. Le verbe **do** insiste aussi : I **do** agree.",
    lesson: [
      {
        title: "C'est… qui, c'est… que",
        text: "Sam found the error. → **It was Sam who** found the error.\nWe launched in May. → **It was in May that** we launched.\nEn français, on le fait tout le temps. En anglais, on le garde pour **corriger** ou **insister** ; sinon, on appuie simplement sur le mot avec la voix.",
        examples: [{ en: "It's the tone that matters, not the length.", fr: "C'est le ton qui compte, pas la longueur." }]
      },
      {
        title: "Ce que… c'est",
        text: "**What** I like about this brand **is** its humour.\n**What** we need to do **is** (to) listen.\n**All** you have to do **is** click here.\n**The reason why** I'm calling **is that**…\nEt **do / does / did** pour insister : I **did** send it! (Je l'ai bien envoyé !)",
        trap: "« Ce que j'aime » = **what** I like, jamais « that I like » ni « this that I like »."
      }
    ],
    exercises: [
      mcq('___ the client wants is a simple message.', ['That', 'What', 'Which'], 1, "« Ce que » → **What**."),
      mcq('It was Marta ___ came up with the slogan.', ['who', 'which', 'what'], 0, "C'est Marta **qui** → who (ou that)."),
      fill('It was in 2024 ___ we met.', 'that', "It was + date + **that**."),
      mcq('All I need ___ five more minutes.', ['are', 'is', 'be'], 1, "All I need = tout ce dont j'ai besoin → singulier : **is**."),
      mcq('I ___ like your idea, but the budget is tight.', ['am', 'do', 'have'], 1, "Insister au présent → **do** + verbe."),
      fill('But I ___ send the email yesterday, I promise! (insistance)', 'did', "Insister au passé → **did** + verbe de base."),
      mcq('The reason ___ I’m calling is that we have a delay.', ['why', 'because', 'what'], 0, "La raison pour laquelle → **the reason why**."),
      tr("Ce que j'aime, c'est travailler en équipe.", ['what i like is working in a team', 'what i like is teamwork', 'what i like is working as a team', 'what i like is working as part of a team', 'what i like is to work in a team'], "**What** I like **is** + -ing."),
      tr("C'est le prix qui pose problème. (It's…)", ["it's the price that is the problem", 'it is the price that is the problem', "it's the price that's the problem", "it's the price that is a problem", 'it is the price that is a problem'], "**It's** + élément + **that**."),
      ord("Tout ce que tu as à faire, c'est écouter.", 'All you have to do is listen.', "**All** you have to do **is** + verbe."),
      ord("Ce qui m'a surpris, c'est sa réponse.", 'What surprised me was her answer.', "What est sujet : **What surprised me was**…"),
      mcq('Quelle phrase corrige une erreur sur la personne ?', ['Tom wrote the report.', 'It was Tom who wrote the report, not me.', 'The report was written.'], 1, "It was… who… sert à **corriger** ou à insister.")
    ]
  }),

  unit({
    id: 'participle-clauses',
    level: 'C1',
    title: 'Les propositions participiales',
    subtitle: 'Having finished…, Based in Dublin…',
    rule: "Pour alléger la phrase quand les deux parties ont **le même sujet** : **-ing** (actif, en même temps ou cause), **participe passé** (passif), **Having + participe** (action terminée avant). **Working** in Cork, I learned… / **Founded** in 1998, the agency…",
    lesson: [
      {
        title: 'Trois formes',
        text: "**-ing** : **Working** abroad, I became more confident. (En travaillant…)\n**participe passé** : **Based** in Leeds, the company employs 40 people. (Basée à…)\n**Having + participe** : **Having finished** my master's, I am looking for a VIE. (Ayant terminé…)\nNégation : **Not** knowing what to say, I smiled.",
        examples: [{ en: 'Having worked in an agency, I understand clients’ needs.', fr: "Ayant travaillé en agence, je comprends les besoins des clients." }]
      },
      {
        title: 'Le sujet doit être le même',
        text: "Celui qui fait l'action en -ing doit être le **sujet** de la phrase principale.\n✗ Walking to work, **the rain** started. (La pluie ne marche pas !)\n✓ Walking to work, **I** got caught in the rain.",
        trap: "C'est très élégant dans une lettre de motivation, mais vérifie toujours le sujet : « Having studied marketing, **I**… » et jamais « Having studied marketing, **my CV**… »."
      }
    ],
    exercises: [
      mcq('___ in 2010, the brand is now sold in 30 countries.', ['Creating', 'Created', 'Having create'], 1, "La marque **a été créée** (passif) → participe passé."),
      mcq('___ my studies, I moved to Ireland.', ['Having finished', 'Finished', 'Have finished'], 0, "Action terminée avant → **Having** + participe."),
      fill('Not ___ (know) the answer, I asked a colleague.', 'knowing', "Ne sachant pas → **Not knowing**."),
      mcq('Quelle phrase est correcte ?', ['Opening the file, the error appeared.', 'Opening the file, I saw the error.', 'Opening the file, there was an error.'], 1, "C'est **moi** qui ouvre le fichier → sujet I."),
      fill('___ (base) in Manchester, our team works with global brands.', 'based', "Basée à → **Based** in."),
      mcq('___ carefully, the data can be very useful.', ['Used', 'Using', 'Having used'], 0, "Les données **sont utilisées** (passif) → **Used**."),
      mcq('Anyone ___ to join should email HR.', ['wants', 'wanting', 'wanted'], 1, "Toute personne souhaitant = anyone who wants → anyone **wanting**."),
      mcq('The documents ___ yesterday are on your desk.', ['signing', 'signed', 'having signed'], 1, "which were signed → **signed**."),
      tr("Ayant vécu à l'étranger, je m'adapte facilement.", ['having lived abroad, i adapt easily', 'having lived abroad, i easily adapt', 'having lived abroad, i can adapt easily'], "Ayant + participe → **Having lived**."),
      ord('En travaillant avec des clients, j’ai appris à écouter.', 'Working with clients, I learned to listen.', "-ing en tête, même sujet **I**."),
      ord('Fondée à Londres, l’agence compte vingt employés.', 'Founded in London, the agency has twenty employees.', "Fondée (passif) → **Founded**."),
      mcq('Dans une lettre de motivation :', ['Having managed three campaigns, my skills are strong.', 'Having managed three campaigns, I have strong skills.', 'Have managed three campaigns, I have strong skills.'], 1, "C'est moi qui ai géré les campagnes → sujet **I**.")
    ]
  }),

  unit({
    id: 'impersonal-passive',
    level: 'C1',
    title: 'It is said that…, He is said to…',
    subtitle: "Rapporter ce qu'on dit, sans dire qui",
    rule: "« On dit que » → **It is said that** + phrase, ou **sujet + is said to + verbe**. Pour le passé : is said **to have + participe**. Verbes fréquents : say, think, believe, expect, know, report, estimate.",
    lesson: [
      {
        title: 'Deux constructions',
        text: "People say the company is in trouble.\n1. **It is said that** the company is in trouble.\n2. The company **is said to be** in trouble. (plus naturel)\nC'est la langue des journaux et des rapports : on donne l'information sans la garantir.",
        examples: [{ en: 'The market is expected to grow by 5%.', fr: 'On s’attend à ce que le marché progresse de 5 %.' }]
      },
      {
        title: 'Parler du passé',
        text: "Si l'action est **avant**, on utilise **to have + participe** :\nHe is believed **to have left** the country. (On pense qu'il a quitté le pays.)\nAction en cours : They are thought **to be working** on a new app.",
        trap: "**be supposed to** a deux sens : « on dit que » (It's supposed to be great) et surtout « être censé » (You're supposed to be at work!)."
      }
    ],
    exercises: [
      mcq('The brand ___ to be worth two billion dollars.', ['says', 'is said', 'is saying'], 1, "On dit que la marque vaut… → **is said** to be."),
      mcq('It ___ that remote work increases productivity.', ['believes', 'is believed', 'is believing'], 1, "On pense que → **It is believed** that."),
      fill('Sales are expected ___ rise next year.', 'to', "is/are expected **to** + verbe."),
      mcq('He is thought ___ the company last month.', ['to leave', 'to have left', 'leaving'], 1, "Action passée → **to have** + participe."),
      fill('The CEO is reported to ___ resigned.', 'have', "On rapporte qu'il a démissionné → to **have** resigned."),
      mcq('You ___ to be here at nine! It’s ten.', ['were supposed', 'supposed', 'are supposing'], 0, "Tu étais censé → **were supposed to**."),
      mcq('Reformule : « People know that she is demanding. »', ['She knows to be demanding.', 'She is known to be demanding.', 'It is known her demanding.'], 1, "sujet + **is known to be**."),
      mcq('They are believed ___ on a new product.', ['to be working', 'to working', 'that they work'], 0, "Action en cours → **to be** + -ing."),
      tr("On dit qu'il est très riche. (He…)", ['he is said to be very rich', "he's said to be very rich", 'he is said to be very wealthy'], "On dit qu'il est → **He is said to be**."),
      ord("On estime que le projet coûtera un million.", 'The project is estimated to cost one million.', "sujet + **is estimated to** + verbe."),
      ord("On s'attend à ce que les prix baissent.", 'Prices are expected to fall.', "sujet + **are expected to**."),
      mcq('Pourquoi un journaliste écrit-il « The firm is said to be for sale » ?', ['Il en est certain.', "Il rapporte une information sans la garantir.", "Il veut vendre l'entreprise."], 1, "**is said to** met de la distance avec l'information.")
    ]
  }),

  unit({
    id: 'subjunctive-rather',
    level: 'C1',
    title: "I suggest he be…, I'd rather you…",
    subtitle: 'Le subjonctif et les faux passés',
    rule: "Après **suggest, recommend, insist, demand, it is essential that** : sujet + **verbe de base**, même avec he/she (I suggest that he **call**). Après **I'd rather you**, **it's time you** : **prétérit**, avec un sens présent (I'd rather you **came**).",
    lesson: [
      {
        title: 'Le subjonctif anglais',
        text: "Il est simple : c'est la **base verbale**, sans -s, et **be** reste be.\nThe client insists that the logo **be** bigger. We recommend that she **take** the course.\nNégation : **not** + verbe : I suggest that he **not wait**.\nLes Britanniques disent aussi : that he **should** take.",
        examples: [{ en: 'It is essential that everyone be on time.', fr: "Il est essentiel que tout le monde soit à l'heure." }]
      },
      {
        title: 'Des passés qui parlent du présent',
        text: "**I'd rather** + verbe (moi) : I'd rather **stay**.\n**I'd rather you** + **prétérit** (toi) : I'd rather you **stayed**.\n**It's (high) time** + sujet + **prétérit** : It's time we **left**. (Il est temps qu'on parte.)\n**as if / as though** + prétérit : He talks as if he **were** the boss.",
        trap: "« I suggest you to go » est faux. → I suggest (that) you **go**, ou I suggest **going**."
      }
    ],
    exercises: [
      mcq('I suggest that she ___ a doctor.', ['sees', 'see', 'to see'], 1, "Après suggest that → **base verbale**, sans -s."),
      mcq('The client insisted that the video ___ shorter.', ['is', 'be', 'to be'], 1, "Subjonctif de be → **be**."),
      mcq('I’d rather you ___ me the truth.', ['tell', 'told', 'will tell'], 1, "I'd rather + **autre personne** → prétérit."),
      mcq('I’d rather ___ at home tonight.', ['stay', 'to stay', 'stayed'], 0, "Même personne → **verbe de base** sans to."),
      fill("It's high time we ___ (update) the website.", 'updated', "It's time + sujet + **prétérit**."),
      fill('It is vital that he ___ (be) informed.', 'be', "Subjonctif → **be** à toutes les personnes."),
      mcq('He spends money as if he ___ a millionaire.', ['is being', 'were', 'be'], 1, "Comme s'il était → as if + **were**."),
      mcq('Quelle phrase est correcte ?', ['I suggest you to apply early.', 'I suggest that you apply early.', 'I suggest you applying early.'], 1, "suggest (that) + sujet + **base verbale**."),
      tr("Il est temps que nous partions.", ["it's time we left", 'it is time we left', "it's time that we left", "it's time for us to leave", 'it is time for us to leave'], "It's time we **left** (prétérit, sens présent)."),
      tr("Je préférerais que tu m'appelles.", ["i'd rather you called me", 'i would rather you called me', "i'd prefer you to call me", 'i would prefer you to call me'], "I'd rather **you called** me."),
      ord("Je recommande qu'il prenne le train.", 'I recommend that he take the train.', "recommend that + **base verbale** : take, sans -s."),
      ord('Il est essentiel que tout soit prêt.', 'It is essential that everything be ready.', "Subjonctif → **be**.")
    ]
  }),

  unit({
    id: 'hedging',
    level: 'C1',
    title: 'Nuancer et rester diplomate',
    subtitle: 'It seems that…, We might want to…',
    rule: "Pour adoucir : **seem / appear to**, **tend to**, **might / could**, **slightly / rather / somewhat**, passé de politesse (**I was wondering if**), et négation douce (**not entirely convinced** plutôt que « wrong »).",
    lesson: [
      {
        title: 'Moins direct, plus professionnel',
        text: "Au Royaume-Uni et en Irlande surtout, une critique trop directe choque.\n« You're wrong. » → **I'm not entirely sure** that's right.\n« It's too expensive. » → It's **slightly** over our budget.\n« Change this. » → **You might want to** change this.\n« There is a problem. » → **There seems to be** a problem.",
        examples: [{ en: 'I was wondering if you could send me the figures.', fr: 'Je me demandais si vous pourriez m’envoyer les chiffres.' }]
      },
      {
        title: 'Prudence dans un rapport',
        text: "**tend to** : Users **tend to** skip long videos.\n**appear to / seem to** : The campaign **appears to** have worked.\n**be likely to** (il est probable que) : Costs **are likely to** rise.\n**to some extent** (dans une certaine mesure), **arguably** (on peut soutenir que).",
        trap: "« With all due respect » et « Quite good » peuvent être négatifs chez un Britannique. **Quite good** = « pas mal, sans plus »."
      }
    ],
    exercises: [
      mcq('La version la plus diplomate :', ["This doesn't work.", "I'm not entirely convinced this works.", 'This is bad.'], 1, "**not entirely convinced** adoucit la critique."),
      mcq('There ___ to be a mistake in the invoice.', ['looks', 'seems', 'is seeming'], 1, "Il semble y avoir → There **seems to be**."),
      fill('Young users ___ to prefer short videos. (ont tendance)', 'tend', "avoir tendance à → **tend to**."),
      mcq('I ___ if you had five minutes to talk.', ['was wondering', 'am wonder', 'wondered to'], 0, "Passé de politesse → **I was wondering if**."),
      mcq('Costs are ___ to increase next year.', ['probable', 'likely', 'maybe'], 1, "Il est probable que → **be likely to**. « probable to » n'existe pas."),
      fill('You might ___ to double-check the figures.', 'want', "Conseil très doux → **You might want to**."),
      mcq('« It’s slightly over budget » veut dire :', ['Le budget est respecté.', 'Ça dépasse un peu le budget.', 'Il n’y a pas de budget.'], 1, "**slightly** = légèrement. Souvent, c'est une façon polie de dire « trop cher »."),
      mcq('Un manager britannique te dit « It’s quite good ». Il pense sans doute :', ['Excellent !', 'Pas mal, mais peut mieux faire.', 'C’est très mauvais.'], 1, "Au Royaume-Uni, **quite good** reste tiède."),
      tr("Il semble y avoir un problème.", ['there seems to be a problem', 'there appears to be a problem', 'it seems there is a problem', "it seems there's a problem", 'it seems that there is a problem'], "**There seems to be** + nom."),
      tr("Je me demandais si vous pouviez m'aider.", ['i was wondering if you could help me', 'i was wondering whether you could help me'], "**I was wondering if you could** : la formule magique des e-mails."),
      ord('Je suis d’accord avec vous dans une certaine mesure.', 'I agree with you to some extent.', "dans une certaine mesure → **to some extent**."),
      ord('La campagne semble avoir bien fonctionné.', 'The campaign appears to have worked well.', "Passé → appears **to have** + participe.")
    ]
  }),

  unit({
    id: 'ellipsis-substitution',
    level: 'C1',
    title: 'Éviter les répétitions',
    subtitle: 'So, one, to, do so, the former',
    rule: "On remplace au lieu de répéter : **one / ones** (un nom), **so** (une phrase : I think **so**), **do so** (un verbe), **to** seul (I'd love **to**), l'**auxiliaire** seul (She **has**). À l'écrit : **the former** (le premier) et **the latter** (le second).",
    lesson: [
      {
        title: 'Remplacer un nom ou une phrase',
        text: "**one / ones** : I prefer the blue **one**. Which **ones** do you want?\n**so / not** : Is he coming? — I think **so**. / I hope **not**. / I don't think **so**.\n**that of / those of** : Our prices are lower than **those of** our competitors.",
        examples: [{ en: 'Is the client happy? — I hope so.', fr: "Le client est content ? — J'espère." }]
      },
      {
        title: 'Remplacer un verbe',
        text: "L'auxiliaire suffit : Have you finished? — Yes, I **have**. She earns more than I **do**.\n**to** seul : Do you want to come? — I'd love **to**.\n**do so** (soutenu) : If you wish to cancel, please **do so** before Friday.\n**the former… the latter** : Paid ads or influencers? **The latter** are cheaper.",
        trap: "« I think yes » et « I hope yes » sont faux. → I think **so**, I hope **so**. Et « I hope not » (pas « I don't hope so »)."
      }
    ],
    exercises: [
      mcq('« Will it rain? » — « I hope ___ . »', ['no', 'not', "don't"], 1, "J'espère que non → I hope **not**."),
      mcq('« Is she coming? » — « I think ___ . »', ['yes', 'so', 'it'], 1, "Je pense que oui → I think **so**."),
      fill('These shoes are too small. Do you have bigger ___ ?', 'ones', "Remplace un nom pluriel → **ones**."),
      mcq('« Would you like to join us? » — « I’d love ___ . »', ['to', 'it', 'so'], 0, "**to** seul remplace « to join you »."),
      fill('She works harder than I ___ .', 'do', "L'auxiliaire remplace le verbe : than I **do**."),
      mcq('If you wish to cancel, please ___ before Friday.', ['do so', 'make it', 'so do'], 0, "Reprendre une action, style soutenu → **do so**."),
      mcq('Our results are better than ___ of our competitors.', ['these', 'those', 'the ones who'], 1, "ceux de → **those of**."),
      mcq('We offer SEO and paid ads. ___ is slower but cheaper. (le premier)', ['The latter', 'The former', 'The last'], 1, "Le premier des deux → **the former**."),
      tr("Je ne pense pas.", ["i don't think so", 'i do not think so'], "Je ne pense pas (que oui) → I don't think **so**."),
      tr("Je préfère le rouge. (un objet)", ['i prefer the red one', 'i like the red one better'], "L'adjectif ne reste pas seul → the red **one**."),
      ord("J'ai déjà payé, mais elle ne l'a pas fait.", "I have already paid but she hasn't.", "L'auxiliaire seul → she **hasn't**."),
      ord('Tu peux partir si tu veux.', 'You can leave if you want to.', "**to** seul remplace « to leave ».")
    ]
  }),

  unit({
    id: 'nominalisation',
    level: 'C1',
    title: 'Écrire dense : les groupes nominaux',
    subtitle: 'A five-year growth strategy',
    rule: "L'anglais empile les noms **devant** le nom principal, qui est **toujours le dernier** : a **customer satisfaction survey** = une enquête de satisfaction client. Les noms placés devant restent au **singulier** : a **ten-page** report, a **two-hour** meeting.",
    lesson: [
      {
        title: 'Lire de droite à gauche',
        text: "Pars du **dernier** mot et remonte : **social media content strategy** → stratégie / de contenu / pour les réseaux sociaux.\nLe français fait l'inverse, avec des « de ».\nDevant un nom, un nombre + un nom prend un trait d'union et **pas de -s** : a **three-month** contract.",
        examples: [
          { en: 'a brand awareness campaign', fr: 'une campagne de notoriété de marque' },
          { en: 'a six-week training course', fr: 'une formation de six semaines' }
        ],
        trap: "« a two-years contract » est faux : devant le nom, tout reste au singulier → a two-**year** contract."
      },
      {
        title: 'Transformer un verbe en nom',
        text: "Pour un style de rapport : We **decided** quickly → **The decision was** quick. / Sales **grew** → sales **growth**.\ngrow → **growth** · analyse → **analysis** · improve → **improvement** · launch → **launch** · choose → **choice** · fail → **failure** · succeed → **success**.\nÀ doser : trop de noms rend le texte lourd."
      }
    ],
    exercises: [
      mcq('« une enquête de satisfaction client » :', ['a satisfaction customer survey', 'a customer satisfaction survey', 'a survey customer satisfaction'], 1, "Le nom principal (survey) est **le dernier**."),
      mcq('She has a ___ contract.', ['two-years', 'two-year', 'two years'], 1, "Devant un nom → singulier + trait d'union : **two-year**."),
      fill('We noticed strong ___ (grow) in March.', 'growth', "grow → **growth** (la croissance)."),
      mcq('A « product launch event » est :', ['un produit', 'un événement', 'un lancement raté'], 1, "Le dernier mot donne le sens principal : un **event** (de lancement de produit)."),
      fill('The ___ (fail) of the campaign surprised everyone.', 'failure', "fail → **failure** (l'échec)."),
      mcq('It’s a ___ drive from Cork to Dublin.', ['three-hours', 'three-hour', 'three hours'], 1, "trajet de trois heures → a **three-hour** drive."),
      mcq('« le taux d’engagement moyen » :', ['the average engagement rate', 'the rate average engagement', 'the engagement average rate'], 0, "adjectif + noms, et le nom principal (**rate**) à la fin."),
      fill('We need a careful ___ (analyse) of the data.', 'analysis', "to analyse → **analysis** (pluriel : analyses)."),
      tr('un rapport de dix pages', ['a ten-page report', 'a 10-page report', 'a ten page report', 'a 10 page report'], "Singulier devant le nom → a ten-**page** report."),
      tr('une stratégie de réseaux sociaux', ['a social media strategy'], "Le nom principal à la fin → a social media **strategy**."),
      ord("Notre campagne de notoriété a dépassé les attentes.", 'Our brand awareness campaign exceeded expectations.', "brand + awareness + **campaign** : de droite à gauche."),
      ord('Il a suivi une formation de six semaines.', 'He took a six-week training course.', "a **six-week** training course : pas de -s à week.")
    ]
  }),

  unit({
    id: 'linkers-c1',
    level: 'C1',
    title: 'Argumenter comme un pro',
    subtitle: 'Nevertheless, whereas, given that, thereby',
    rule: "**Nevertheless / Nonetheless,** = néanmoins. **whereas** = tandis que. **given that** = étant donné que. **thereby + -ing** = ce qui permet de. **as opposed to** + nom = par opposition à. **albeit** = bien que (+ adjectif). La ponctuation compte autant que le mot.",
    lesson: [
      {
        title: 'Concéder et opposer',
        text: "**Nevertheless,** / **Nonetheless,** (nouvelle phrase) : The budget was tiny. **Nevertheless**, we succeeded.\n**whereas** (au milieu) : TikTok is growing, **whereas** Facebook is stable.\n**albeit** + adjectif ou adverbe : It was a useful, **albeit** long, meeting.\n**However + adjectif** : **However hard** I try… (J'ai beau essayer…)",
        examples: [{ en: 'However small the budget is, quality matters.', fr: 'Aussi petit que soit le budget, la qualité compte.' }]
      },
      {
        title: 'Cause, but, conséquence',
        text: "**given that** / **seeing that** : étant donné que. **given** + nom : given the delay.\n**hence** + nom : le délai est court, **hence** the stress. (d'où)\n**thereby + -ing** : We automated reporting, **thereby saving** two days a month.\n**so as to** + verbe : afin de. **lest** (de peur que) est rare.",
        trap: "**on the contrary** corrige une idée fausse (« bien au contraire »). Pour comparer deux faits, dis **in contrast** ou **whereas**."
      }
    ],
    exercises: [
      mcq('The product is expensive. ___, it sells well.', ['Whereas', 'Nevertheless', 'Albeit'], 1, "Nouvelle phrase + virgule → **Nevertheless,**."),
      mcq('Email is formal, ___ chat is more relaxed.', ['whereas', 'nonetheless', 'hence'], 0, "Contraste entre deux faits → **whereas**."),
      fill('___ that we have no budget, we need a simple idea. (étant donné)', 'given', "étant donné que → **Given that**."),
      mcq('We cut two steps, ___ time.', ['thereby saving', 'thereby save', 'hence to save'], 0, "**thereby** + **-ing**."),
      mcq('It was an interesting, ___ expensive, trip.', ['although it', 'albeit', 'despite'], 1, "« bien que » + adjectif seul → **albeit**."),
      mcq('The deadline is tomorrow, ___ the stress.', ['hence', 'given', 'whereas'], 0, "d'où + nom → **hence**."),
      mcq('« Are you bored? » — « ___, I’m fascinated! »', ['In contrast', 'On the contrary', 'Whereas'], 1, "On corrige une idée fausse → **On the contrary**."),
      fill('___ hard I try, I can’t pronounce it. (J’ai beau essayer)', 'however', "**However** + adjectif/adverbe + sujet + verbe."),
      mcq('We rehearsed twice ___ avoid mistakes.', ['so as to', 'so that', 'thereby'], 0, "afin de + verbe → **so as to**."),
      tr("Étant donné le budget, c'est un bon résultat.", ["given the budget, it's a good result", 'given the budget, it is a good result', 'given the budget, this is a good result', "given the budget, that's a good result"], "étant donné + nom → **given** + nom, sans that."),
      ord('Le projet est risqué ; néanmoins, il vaut la peine.', 'The project is risky; nevertheless, it is worth it.', "**nevertheless** entre point-virgule et virgule."),
      ord('Nous privilégions la qualité par opposition à la quantité.', 'We favour quality as opposed to quantity.', "par opposition à → **as opposed to** + nom.")
    ]
  })
];
