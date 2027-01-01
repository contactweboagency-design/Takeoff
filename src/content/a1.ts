import { fill, mcq, ord, tr, unit } from './build.js';
import { PRONOUN_TABLE } from './pronouns.js';

export const A1 = [
  unit({
    id: 'to-be',
    level: 'A1',
    title: 'Le verbe « to be »',
    subtitle: 'Être : am, is, are',
    rule: 'I **am** · he/she/it **is** · we/you/they **are**. Négation : am/is/are + **not**. Question : on inverse → **Are you** ready?',
    lesson: [
      {
        title: 'Les trois formes',
        text: "« To be » veut dire **être**. Au présent, il n'a que trois formes et elles dépendent du sujet :\n**I am** (je suis)\n**he / she / it is** (il / elle est)\n**we / you / they are** (nous sommes, tu es / vous êtes, ils sont).",
        examples: [
          { en: 'I am a marketing student.', fr: 'Je suis étudiant en marketing.' },
          { en: 'She is a designer.', fr: 'Elle est designer.' },
          { en: 'They are in London.', fr: 'Ils sont à Londres.' }
        ]
      },
      {
        title: 'Les contractions',
        text: "À l'oral et dans les messages, on contracte presque toujours : **I'm**, **you're**, **he's**, **she's**, **it's**, **we're**, **they're**.",
        examples: [{ en: "I'm French and I'm 23.", fr: "Je suis français et j'ai 23 ans." }],
        trap: "Pour l'âge, l'anglais utilise **être**, pas avoir : « I **am** 23 » et jamais « I have 23 ». Pareil pour avoir faim / froid / raison : I'm hungry, I'm cold, you're right."
      },
      {
        title: 'Négation et question',
        text: "**Négation** : on ajoute **not** après le verbe → I'm not, he **isn't**, they **aren't**.\n**Question** : on met le verbe **devant** le sujet → **Is** she ready? **Are** you French?",
        examples: [
          { en: "He isn't in the office today.", fr: "Il n'est pas au bureau aujourd'hui." },
          { en: 'Are you available tomorrow?', fr: 'Es-tu disponible demain ?' }
        ]
      }
    ],
    exercises: [
      mcq('She ___ my manager.', ['am', 'is', 'are'], 1, "Avec **she** (elle), on utilise **is**. Règle : he / she / it → is."),
      mcq('We ___ ready for the meeting.', ['is', 'am', 'are'], 2, "Avec **we** (nous), c'est **are**. Règle : we / you / they → are."),
      mcq('I ___ a student at ISCOM.', ['am', 'is', 'are'], 0, "**I** va toujours avec **am** : I am (I'm)."),
      fill('They ___ from Canada.', 'are', "**They** (ils/elles) → **are**. They are from Canada = Ils viennent du Canada."),
      fill('The campaign ___ very successful.', 'is', "« The campaign » = **it** (une chose au singulier) → **is**."),
      mcq('Comment dit-on « J\'ai 24 ans » ?', ['I have 24 years.', 'I am 24.', 'I have 24.'], 1, "En anglais, l'âge se dit avec **to be** : I **am** 24 (years old). « I have 24 years » est une traduction mot à mot du français : c'est faux."),
      fill("He ___ not at home.", 'is', "Négation de to be : **is + not** (contracté : isn't). He is not at home."),
      mcq('___ you free on Friday?', ['Do', 'Are', 'Is'], 1, "Question avec to be : on met **Are** devant **you**. Pas besoin de « do » avec to be."),
      tr('Elle est fatiguée.', ["she is tired", "she's tired"], "Elle = **she** → **is**. « fatigué » = tired. She's tired."),
      tr("Nous ne sommes pas en retard.", ["we are not late", "we aren't late", "we're not late"], "Nous = we → **are**, négation → **are not** (aren't). « en retard » = late."),
      ord('Est-ce que ton patron est sympa ?', 'Is your boss nice?', "Question avec to be : **verbe d'abord**, puis le sujet : Is + your boss + nice?"),
      tr("J'ai raison.", ["i am right", "i'm right"], "« Avoir raison » se dit **to be right** en anglais : I'm right. Encore un cas où le français dit « avoir » et l'anglais « être ».")
    ]
  }),

  unit({
    id: 'articles',
    level: 'A1',
    title: 'Les articles a / an / the',
    subtitle: 'Un, une, le, la, les',
    rule: '**a** devant un son consonne, **an** devant un son voyelle (a job, an idea, an hour). **the** = le/la/les pour une chose précise. Pas d\'article pour une généralité au pluriel : I love **dogs**.',
    lesson: [
      {
        title: 'a / an = un, une',
        text: "**a** et **an** veulent dire « un » ou « une ». Le choix dépend du **son** qui suit, pas de la lettre :\n**a** devant un son consonne : a job, a university (on dit « you »)\n**an** devant un son voyelle : an idea, an email, an hour (le h ne se prononce pas).",
        examples: [
          { en: 'I have an interview tomorrow.', fr: "J'ai un entretien demain." },
          { en: 'She works for a big agency.', fr: 'Elle travaille pour une grande agence.' }
        ]
      },
      {
        title: 'the = le, la, les',
        text: "**the** s'utilise pour une chose **précise**, déjà connue. Il est identique au singulier et au pluriel.",
        examples: [{ en: 'The meeting is at 10.', fr: 'La réunion est à 10 h.' }]
      },
      {
        title: 'Les métiers',
        text: "Pour dire un métier, l'anglais met toujours **a / an** : I'm **a** student, she's **an** engineer.",
        trap: "En français on dit « je suis étudiant » sans article. En anglais, l'article est obligatoire : I'm **a** student."
      },
      {
        title: 'Les généralités',
        text: "Pour parler d'une chose **en général** au pluriel ou d'une notion, l'anglais ne met **pas** d'article : I like **coffee**. **Social media** is important.",
        trap: "« J'aime **le** marketing » → I like marketing (sans the). Le français met un article partout, l'anglais non."
      }
    ],
    exercises: [
      mcq('I have ___ idea.', ['a', 'an', 'the'], 1, "**idea** commence par un son voyelle → **an** idea."),
      mcq("She's ___ graphic designer.", ['a', 'an', '(rien)'], 0, "Pour un métier, on met **a/an**. « graphic » commence par un son consonne → **a**."),
      mcq('I need ___ hour to finish.', ['a', 'an', 'the'], 1, "Dans **hour**, le h ne se prononce pas : le son est une voyelle → **an** hour."),
      mcq('He studies at ___ university in Leeds.', ['a', 'an', 'the'], 0, "**university** se prononce « you-niversity » : son consonne → **a** university."),
      mcq('I love ___ music.', ['the', 'a', '(rien)'], 2, "Généralité (la musique en général) → **pas d'article** en anglais : I love music."),
      fill("Can you send me ___ email?", 'an', "**email** commence par un son voyelle (i) → **an** email."),
      fill('___ report on your desk is for you.', 'The', "On parle d'un rapport **précis** (celui sur ton bureau) → **The**."),
      tr("Je suis étudiant.", ["i am a student", "i'm a student"], "Avec un métier ou un statut, l'anglais exige **a** : I'm **a** student."),
      tr("J'aime le marketing.", ["i like marketing", "i love marketing"], "Le marketing en général → **pas d'article** : I like marketing."),
      ord("C'est une excellente opportunité.", "It's an excellent opportunity.", "**excellent** commence par un son voyelle → **an** excellent opportunity."),
      fill("She's ___ honest person.", 'an', "Le h de **honest** est muet → son voyelle → **an** honest person.")
    ]
  }),

  unit({
    id: 'plurals-this',
    level: 'A1',
    title: 'Pluriels et this / that',
    subtitle: 'Ce, cette, ces',
    rule: 'Pluriel : + **s** (jobs), + **es** après s/sh/ch/x (boxes), y → **ies** (companies). Irréguliers : man → **men**, person → **people**, child → **children**. **this/these** = proche, **that/those** = loin.',
    lesson: [
      {
        title: 'Former le pluriel',
        text: "En général on ajoute **-s** : a client → two client**s**.\nAprès **s, sh, ch, x** on ajoute **-es** : box → box**es**, brush → brush**es**.\nConsonne + **y** → **-ies** : company → compan**ies**. (mais day → days)",
        examples: [{ en: 'We have three new clients.', fr: 'Nous avons trois nouveaux clients.' }]
      },
      {
        title: 'Les pluriels irréguliers',
        text: "Certains mots changent complètement : man → **men**, woman → **women**, person → **people**, child → **children**, foot → **feet**.",
        trap: "**people** est déjà un pluriel : People **are** nice (pas « peoples »)."
      },
      {
        title: 'this, that, these, those',
        text: "**this** (ce…-ci, singulier) et **these** (ces…-ci, pluriel) pour ce qui est **proche**.\n**that** (ce…-là) et **those** (ces…-là) pour ce qui est **loin**.",
        examples: [
          { en: 'This slide is great.', fr: 'Cette slide est super.' },
          { en: 'Those people are from the agency.', fr: "Ces gens-là sont de l'agence." }
        ]
      },
      {
        title: "L'adjectif ne s'accorde pas",
        text: "En anglais, l'adjectif reste **invariable** et se place **avant** le nom : a **big** project → two **big** projects.",
        trap: "Jamais « bigs projects ». L'adjectif ne prend jamais de -s."
      }
    ],
    exercises: [
      mcq('Pluriel de « company » :', ['companys', 'companies', 'companyes'], 1, "Consonne + y → **-ies** : company → companies."),
      mcq('Pluriel de « person » :', ['persons', 'peoples', 'people'], 2, "Le pluriel courant de person est **people** (irrégulier)."),
      mcq('Pluriel de « box » :', ['boxs', 'boxes', 'boxies'], 1, "Après **x**, on ajoute **-es** : boxes."),
      mcq('___ shoes here are mine.', ['This', 'These', 'That'], 1, "Pluriel + proche (here) → **These**."),
      mcq('Look at ___ building over there!', ['this', 'these', 'that'], 2, "Singulier + loin (over there) → **that**."),
      fill('I have two ___. (child)', 'children', "Pluriel irrégulier : child → **children**."),
      fill('We need three new ___. (strategy)', 'strategies', "Consonne + y → **ies** : strategy → strategies."),
      mcq('Choisis la bonne phrase :', ['They are bigs brands.', 'They are big brands.', 'They are brands bigs.'], 1, "L'adjectif est **invariable** et se place **avant** le nom : big brands."),
      tr('Ces idées sont intéressantes.', ['these ideas are interesting', 'those ideas are interesting'], "Ces = **these** (ou those), pluriel. L'adjectif **interesting** ne s'accorde pas."),
      ord('Cette femme est ma cheffe.', 'This woman is my boss.', "**this** + nom singulier. woman (pluriel : women)."),
      fill('There are many ___ in the office. (woman)', 'women', "Pluriel irrégulier : woman → **women**.")
    ]
  }),

  unit({
    id: 'present-simple',
    level: 'A1',
    title: 'Le présent simple',
    subtitle: 'Habitudes et vérités',
    rule: 'Habitudes, vérités générales. Le verbe ne change pas, **sauf** à he/she/it : on ajoute **-s** (she work**s**, he watch**es**, it stud**ies**). have → **has**.',
    lesson: [
      {
        title: 'Quand l\'utiliser ?',
        text: "Le présent simple sert pour les **habitudes**, ce qu'on fait régulièrement, et les **vérités** générales.",
        examples: [
          { en: 'I work in marketing.', fr: 'Je travaille dans le marketing.' },
          { en: 'The agency opens at 9.', fr: "L'agence ouvre à 9 h." }
        ]
      },
      {
        title: 'Le -s de la 3e personne',
        text: "Le verbe est le même pour tout le monde (I work, you work, we work, they work), **sauf** avec **he / she / it** où on ajoute **-s** : she work**s**.\nAprès s, sh, ch, x, o : **-es** (he watch**es**, she go**es**, he do**es**).\nConsonne + y : **-ies** (study → she stud**ies**).\n**have** devient **has**.",
        examples: [
          { en: 'She manages the social media accounts.', fr: 'Elle gère les comptes réseaux sociaux.' },
          { en: 'He has two meetings today.', fr: "Il a deux réunions aujourd'hui." }
        ],
        trap: "C'est **la** faute la plus fréquente : « he work » est faux. Pense « he, she, it : le S est là »."
      },
      {
        title: 'Et pas « I am working » !',
        text: "Pour une habitude, on n'utilise **pas** la forme en -ing. « Je travaille à Strasbourg » (en général) = I **work** in Strasbourg, pas « I am working ».",
        trap: "Le présent français se traduit souvent par le présent simple, mais seulement si c'est une habitude ou une vérité."
      }
    ],
    exercises: [
      mcq('She ___ in Paris.', ['live', 'lives', 'living'], 1, "**she** → on ajoute **-s** : she lives."),
      mcq('They ___ coffee every morning.', ['drinks', 'drink', 'drinking'], 1, "Avec **they**, pas de -s : they drink. Le -s est seulement pour he/she/it."),
      fill('He ___ (watch) Netflix every evening.', 'watches', "he + verbe terminé par **ch** → **-es** : watches."),
      fill('My sister ___ (study) law.', 'studies', "« My sister » = she. Consonne + y → **-ies** : studies."),
      fill('Our client ___ (have) a big budget.', 'has', "Avec he/she/it, **have** devient **has**."),
      mcq('Choisis la phrase correcte :', ['He work for Google.', 'He works for Google.', 'He is work for Google.'], 1, "he → **works**. « He is work » mélange to be et le verbe : c'est faux."),
      fill('The shop ___ (close) at 7 pm.', 'closes', "« The shop » = it → **closes**. Vérité / horaire → présent simple."),
      mcq('« Je travaille à Strasbourg » (en général) :', ['I am working in Strasbourg.', 'I work in Strasbourg.', 'I works in Strasbourg.'], 1, "C'est une situation habituelle → présent simple **I work**. Pas de -s avec I."),
      tr('Elle parle trois langues.', ['she speaks three languages', 'she speaks 3 languages'], "she → speak**s**. Vérité générale → présent simple."),
      tr('Il va à la salle de sport le lundi.', ['he goes to the gym on mondays', 'he goes to the gym on monday', 'he goes to the gym every monday'], "go + he → **goes** (verbe en -o → -es). « le lundi » (habitude) = on Mondays."),
      ord('Mon manager écrit beaucoup d\'e-mails.', 'My manager writes a lot of emails.', "« My manager » = he/she → write**s**."),
      fill('It ___ (rain) a lot in London.', 'rains', "**it** → -s : it rains.")
    ]
  }),

  unit({
    id: 'do-does',
    level: 'A1',
    title: 'Négation et questions avec do / does',
    subtitle: "Don't, doesn't, Do you…?",
    rule: 'Négation : **don\'t / doesn\'t** + verbe sans -s. Question : **Do / Does** + sujet + verbe sans -s. Le -s passe sur **does** : She **doesn\'t** work (pas « doesn\'t works »).',
    lesson: [
      {
        title: "L'auxiliaire do",
        text: "Au présent simple, pour dire « ne… pas » ou poser une question, l'anglais a besoin d'un **auxiliaire** : **do** (ou **does** avec he/she/it).",
        examples: [
          { en: "I don't like meetings.", fr: "Je n'aime pas les réunions." },
          { en: 'Do you speak English?', fr: 'Tu parles anglais ?' }
        ]
      },
      {
        title: 'Le -s se déplace',
        text: "Avec he/she/it, le **-s** va sur l'auxiliaire : **does**. Le verbe principal revient donc à sa forme de base.\nShe work**s** → She **does**n't work → **Does** she work?",
        trap: "« She doesn't works » est faux : il y aurait deux -s. Un seul suffit, et il est sur **does**."
      },
      {
        title: 'Les questions avec un mot interrogatif',
        text: "Ordre : **Mot interrogatif + do/does + sujet + verbe**.\nWhere **do** you work? What **does** she do? How much **does** it cost?",
        examples: [{ en: 'What do you do?', fr: 'Tu fais quoi dans la vie ?' }],
        trap: "Ne dis pas « Where you work? ». Sans **do**, la question est incorrecte. (Exception : avec **to be** → Where **are** you?)"
      }
    ],
    exercises: [
      mcq('She ___ like spicy food.', ["don't", "doesn't", "isn't"], 1, "she → **doesn't** (does + not). Le verbe like reste sans -s."),
      mcq('___ you work on Saturdays?', ['Does', 'Are', 'Do'], 2, "Question au présent simple avec **you** → **Do** you work…?"),
      mcq('Does he ___ a car?', ['has', 'have', 'having'], 1, "Après **does**, le verbe reprend sa forme de base : have (et pas has)."),
      mcq('Choisis la phrase correcte :', ["He doesn't works here.", "He don't work here.", "He doesn't work here."], 2, "he → **doesn't** + verbe **sans -s** : He doesn't work here."),
      fill('We ___ use Instagram for this brand.', ["don't", 'do not'], "we → **don't** (do not) + verbe."),
      fill('___ your company have an office in Dublin?', 'Does', "« your company » = it → **Does**. Puis have sans -s."),
      fill('Where ___ she live?', 'does', "Mot interrogatif + **does** (she) + verbe de base : Where does she live?"),
      tr("Je ne comprends pas.", ["i don't understand", "i do not understand"], "Négation au présent simple : **don't** + verbe de base."),
      tr('Est-ce que tu parles anglais ?', ['do you speak english'], "« Est-ce que » = **Do** au début de la question. Do you speak English?"),
      ord('Que fait-elle dans la vie ?', 'What does she do?', "Mot interrogatif (**What**) + **does** + she + **do** (le verbe faire)."),
      tr("Il n'aime pas son travail.", ["he doesn't like his job", "he does not like his job", "he doesn't like his work"], "he → **doesn't** + like (sans -s). « son » (à lui) = **his**."),
      mcq('Where ___ ?', ['you work', 'do you work', 'you do work'], 1, "Ordre de la question : Where + **do** + you + work.")
    ]
  }),

  unit({
    id: 'pronouns',
    level: 'A1',
    title: 'Pronoms et possessifs',
    subtitle: 'I / me / my / mine, his / her',
    rule: 'Sujet : I, you, he, she, it, we, they. Complément : me, you, him, her, it, us, them. Possessif : my, your, **his** (à lui), **her** (à elle), its, our, their. Le possessif dépend du **possesseur**, pas de l\'objet.',
    lesson: [
      {
        title: 'Le tableau complet',
        text: "Chaque ligne est une personne, chaque colonne est une place dans la phrase. Chaque case est expliquée dans **Vocabulaire → Pronoms et petits mots**.",
        table: PRONOUN_TABLE
      },
      {
        title: 'Sujet ou complément',
        text: "Le **sujet** fait l'action : **I**, you, **he**, **she**, it, **we**, **they**.\nLe **complément** la reçoit : **me**, you, **him**, **her**, it, **us**, **them**.",
        examples: [
          { en: 'She calls him every day.', fr: "Elle l'appelle tous les jours." },
          { en: 'Can you help me?', fr: "Tu peux m'aider ?" }
        ]
      },
      {
        title: 'His ou her ?',
        text: "Les possessifs : my, your, **his**, **her**, its, our, their.\nEn anglais, on choisit **his** ou **her** selon le **propriétaire** : his = à lui, her = à elle.",
        examples: [
          { en: 'Marie and her brother.', fr: 'Marie et son frère.' },
          { en: 'Tom and his mother.', fr: 'Tom et sa mère.' }
        ],
        trap: "En français, « son/sa » s'accorde avec l'objet. En anglais, c'est le propriétaire qui compte : Marie → **her** brother (même si brother est masculin)."
      },
      {
        title: 'mine, yours…',
        text: "Pour dire « le mien, le tien… » : **mine**, **yours**, **his**, **hers**, **ours**, **theirs**. Ils remplacent le nom.",
        examples: [{ en: 'This laptop is mine.', fr: 'Cet ordinateur est le mien.' }]
      },
      {
        title: "its ou it's ?",
        text: "**its** = son/sa pour une chose (the brand and **its** logo). **it's** = it is.",
        trap: "Pas d'apostrophe dans le possessif **its**."
      }
    ],
    exercises: [
      mcq('Sarah loves ___ job.', ['his', 'her', 'its'], 1, "Le propriétaire est **Sarah** (une femme) → **her** job."),
      mcq('Paul calls ___ mother every Sunday.', ['her', 'his', 'their'], 1, "Le propriétaire est **Paul** → **his** mother, même si mother est féminin."),
      mcq('Can you send ___ the file?', ['I', 'my', 'me'], 2, "Complément (on m'envoie quelque chose) → **me**."),
      mcq('The brand changed ___ logo.', ["it's", 'its', 'his'], 1, "Possessif d'une chose → **its** (sans apostrophe). it's = it is."),
      fill('I know ___. She works with me. (elle)', 'her', "Complément féminin → **her**."),
      fill('This is not my phone, it\'s ___. (le sien, à lui)', 'his', "Le sien (à lui) → **his**."),
      fill('We love ___ new office. (notre)', 'our', "notre (à nous) → **our**. Ne pas confondre avec are."),
      mcq('___ are my colleagues.', ['Them', 'They', 'Their'], 1, "Sujet pluriel → **They**."),
      tr('Elle travaille avec eux.', ['she works with them'], "Complément pluriel → **them**. she → work**s**."),
      tr('Julie et son mari.', ['julie and her husband'], "Propriétaire = Julie (elle) → **her** husband."),
      ord("Ce n'est pas le mien.", "It's not mine.", "le mien → **mine** (remplace le nom)."),
      fill('Our clients love ___ products. (leurs)', 'their', "leurs → **their**. Attention : their ≠ there ≠ they're.")
    ]
  }),

  unit({
    id: 'there-is',
    level: 'A1',
    title: 'There is / there are, some / any',
    subtitle: 'Il y a…',
    rule: '**There is** + singulier, **There are** + pluriel. **some** dans les phrases affirmatives, **any** dans les négations et questions.',
    lesson: [
      {
        title: 'Il y a',
        text: "« Il y a » se dit **there is** (+ singulier) ou **there are** (+ pluriel).",
        examples: [
          { en: "There's a problem with the website.", fr: 'Il y a un problème avec le site.' },
          { en: 'There are ten people in the team.', fr: "Il y a dix personnes dans l'équipe." }
        ],
        trap: "Ne traduis pas « il y a » par « it has ». Et « il y a 2 ans » (dans le passé) se dit **2 years ago**, c'est autre chose."
      },
      {
        title: 'Négation et question',
        text: "There **isn't** / There **aren't**. Question : **Is there…? Are there…?**",
        examples: [{ en: 'Is there a meeting today?', fr: "Il y a une réunion aujourd'hui ?" }]
      },
      {
        title: 'some et any',
        text: "Pour une quantité indéfinie (du, de la, des) :\n**some** dans les phrases **affirmatives** : There are **some** emails.\n**any** dans les **négations** et **questions** : There aren't **any** emails. Are there **any** questions?",
        trap: "Exception : pour proposer ou demander poliment, on garde some : Would you like **some** coffee?"
      }
    ],
    exercises: [
      mcq('___ a new intern in the team.', ['There is', 'There are', 'It has'], 0, "Singulier (a new intern) → **There is**."),
      mcq('___ three meetings today.', ['There is', 'There are', 'They are'], 1, "Pluriel (three meetings) → **There are**."),
      mcq("There aren't ___ chairs left.", ['some', 'any', 'a'], 1, "Phrase **négative** → **any**."),
      mcq('There are ___ good ideas in this brief.', ['some', 'any', 'a'], 0, "Phrase **affirmative** → **some**."),
      mcq('Are there ___ questions?', ['some', 'any', 'an'], 1, "**Question** → **any**."),
      fill('___ there a printer here?', 'Is', "Question avec un singulier (a printer) → **Is** there…?"),
      fill("There ___ any milk in the fridge.", ["isn't", 'is not'], "milk est indénombrable (singulier) + négation → **isn't**."),
      tr("Il y a un problème.", ["there is a problem", "there's a problem"], "« Il y a » + singulier → **There is**."),
      tr("Il n'y a pas de café.", ["there isn't any coffee", "there is no coffee", "there's no coffee", "there is not any coffee"], "Négation + indénombrable : There **isn't any** coffee (ou There's **no** coffee)."),
      ord('Est-ce qu\'il y a des restaurants près d\'ici ?', 'Are there any restaurants near here?', "Question + pluriel → **Are there any**…?"),
      mcq('Would you like ___ tea?', ['any', 'some', 'a'], 1, "Pour **proposer** quelque chose, on utilise **some** même dans une question.")
    ]
  }),

  unit({
    id: 'present-continuous',
    level: 'A1',
    title: 'Le présent continu (be + -ing)',
    subtitle: 'Ce qui se passe maintenant',
    rule: '**am/is/are + verbe-ing** pour une action **en cours** maintenant ou temporaire. Présent simple = habitude, présent continu = maintenant. Certains verbes (know, like, want, need) ne se mettent presque jamais en -ing.',
    lesson: [
      {
        title: 'Former le présent continu',
        text: "**be** (am / is / are) + verbe + **-ing**.\nI'**m working**. She'**s calling** a client. They'**re having** lunch.\nOrthographe : make → mak**ing** (e final disparaît), run → ru**nn**ing (consonne doublée), lie → l**y**ing.",
        examples: [{ en: "I'm working on a new campaign.", fr: 'Je travaille sur une nouvelle campagne (en ce moment).' }]
      },
      {
        title: 'Simple ou continu ?',
        text: "**Présent simple** = habitude, en général : I **work** from home on Fridays.\n**Présent continu** = maintenant, en ce moment, temporaire : I'**m working** from home **today**.\nMots indices : now, right now, at the moment, today, this week → continu. every day, usually, often → simple.",
        trap: "Le français utilise le même présent pour les deux (« je travaille »). L'anglais distingue : regarde si c'est une habitude ou une action en cours."
      },
      {
        title: 'Les verbes d\'état',
        text: "Les verbes qui expriment un état (pas une action) restent au présent simple : **know, understand, like, love, want, need, believe, mean**.",
        examples: [{ en: 'I know the answer.', fr: 'Je connais la réponse.' }],
        trap: "« I am knowing » est faux. On dit I **know**."
      }
    ],
    exercises: [
      mcq('Be quiet, I ___ on the phone!', ['speak', 'am speaking', 'speaks'], 1, "Action en cours **maintenant** → présent continu : I am speaking."),
      mcq('She usually ___ the bus to work.', ['takes', 'is taking', 'take'], 0, "**usually** = habitude → présent simple : she takes."),
      mcq('Look! It ___ .', ['snows', 'is snowing', 'snowing'], 1, "« Look! » = ça se passe maintenant → it **is snowing**. Il faut toujours **be** avant -ing."),
      fill('They ___ (have) lunch right now.', ["are having", "'re having"], "right now → présent continu : they **are having**. (have + -ing → having, le e disparaît)"),
      fill('I ___ (write) the report at the moment.', ["am writing", "'m writing"], "at the moment → **am writing**. write → writ**ing** (le e disparaît)."),
      mcq('I ___ what you mean.', ['am understanding', 'understand', 'understanding'], 1, "**understand** est un verbe d'état : pas de -ing. I understand."),
      mcq('Choisis la phrase correcte :', ['He working today.', 'He is working today.', 'He is work today.'], 1, "Présent continu = **is** + working. Les deux parties sont obligatoires."),
      fill('We ___ (run) late, sorry!', ["are running", "'re running"], "run → ru**nn**ing (consonne doublée). We are running late = on est en retard."),
      tr('Je travaille sur un nouveau projet en ce moment.', ["i'm working on a new project at the moment", "i am working on a new project at the moment", "i'm working on a new project right now", "i am working on a new project right now", "i'm currently working on a new project", "i am currently working on a new project"], "« en ce moment » → présent continu : I'm working… travailler **sur** = work **on**."),
      tr("Elle a besoin d'aide.", ["she needs help"], "**need** est un verbe d'état → présent simple : she need**s** help."),
      ord('Qu\'est-ce que tu fais ?', 'What are you doing?', "Question au présent continu : What + **are** + you + **doing**?"),
      mcq('I ___ in Strasbourg, but this month I ___ in Lyon.', ['live / am living', 'am living / live', 'live / live'], 0, "Situation générale → **live** ; situation temporaire (this month) → **am living**.")
    ]
  }),

  unit({
    id: 'can',
    level: 'A1',
    title: 'Can / can\'t',
    subtitle: 'Savoir, pouvoir',
    rule: '**can + verbe de base** pour toutes les personnes (she **can** speak, pas « cans » ni « can to »). Négation : **can\'t** / cannot. Question : **Can you…?**',
    lesson: [
      {
        title: 'Un verbe qui ne change jamais',
        text: "**can** exprime la capacité (savoir faire), la possibilité et la permission. Il est identique à toutes les personnes et il est suivi du verbe **sans to**.",
        examples: [
          { en: 'She can speak Spanish.', fr: 'Elle sait parler espagnol.' },
          { en: 'You can use my laptop.', fr: 'Tu peux utiliser mon ordinateur.' }
        ],
        trap: "Jamais « she cans », jamais « can to speak », jamais « can speaks »."
      },
      {
        title: 'Négation et question',
        text: "Négation : **can't** (ou cannot, en un mot). Question : on inverse → **Can** you help me?\nPour être plus poli : **Could** you help me?",
        examples: [{ en: "I can't come to the meeting.", fr: 'Je ne peux pas venir à la réunion.' }]
      }
    ],
    exercises: [
      mcq('He ___ play the guitar.', ['cans', 'can', 'can to'], 1, "**can** ne prend jamais de -s et n'est jamais suivi de to : he **can** play."),
      mcq('She can ___ three languages.', ['speaks', 'to speak', 'speak'], 2, "Après **can**, verbe de base : can **speak**."),
      fill('I ___ (ne peux pas) come tomorrow, sorry.', ["can't", 'cannot'], "Négation de can → **can't** (cannot)."),
      mcq('___ you send me the file, please?', ['Do', 'Can', 'Are'], 1, "Demande → **Can** you…? (ou Could you…? plus poli)."),
      tr('Tu peux m\'aider ?', ['can you help me', 'could you help me'], "Question avec can : **Can** + you + verbe de base. m'aider = help **me**."),
      tr('Je ne sais pas nager.', ["i can't swim", 'i cannot swim'], "« savoir faire » une compétence → **can**. Négation → can't."),
      ord('Est-ce que je peux travailler de chez moi demain ?', 'Can I work from home tomorrow?', "Question : **Can** + I + verbe de base."),
      mcq('Choisis la phrase correcte :', ['We can to start now.', 'We can start now.', 'We can starting now.'], 1, "can + verbe de base, sans to : We can start now."),
      fill('___ I ask a question?', ['Can', 'Could', 'May'], "Demander la permission → **Can** I…? (ou Could / May, plus polis).")
    ]
  }),

  unit({
    id: 'prepositions-time',
    level: 'A1',
    title: 'In / on / at (le temps)',
    subtitle: 'Les dates et les heures',
    rule: '**at** + heure (at 9 am, at night). **on** + jour / date (on Monday, on 3 May). **in** + mois, année, saison, partie de journée (in July, in 2027, in the morning).',
    lesson: [
      {
        title: 'Du plus précis au plus large',
        text: "**at** → un moment précis : at 10 o'clock, at noon, at night, at the weekend (UK).\n**on** → un jour : on Monday, on my birthday, on 14 July.\n**in** → une période plus longue : in March, in 2027, in summer, in the morning / afternoon / evening.",
        examples: [
          { en: 'The meeting is on Tuesday at 3 pm.', fr: 'La réunion est mardi à 15 h.' },
          { en: 'I start my internship in September.', fr: 'Je commence mon stage en septembre.' }
        ],
        trap: "En français on dit « lundi » sans préposition. En anglais il faut **on** : on Monday."
      },
      {
        title: 'Sans préposition',
        text: "Avec **next, last, this, every, tomorrow, yesterday**, pas de préposition : I'll call you **next** week (pas « in next week »).",
        examples: [{ en: 'See you tomorrow morning.', fr: 'À demain matin.' }]
      }
    ],
    exercises: [
      mcq('The call is ___ 4 pm.', ['in', 'on', 'at'], 2, "Heure précise → **at** 4 pm."),
      mcq('My birthday is ___ June.', ['in', 'on', 'at'], 0, "Mois → **in** June (in July, in December…)."),
      mcq('We have a meeting ___ Monday.', ['in', 'on', 'at'], 1, "Jour → **on** Monday."),
      mcq('I work better ___ the morning.', ['in', 'on', 'at'], 0, "Partie de la journée → **in** the morning (mais **at** night)."),
      fill('The event is ___ 12 March.', 'on', "Date précise (un jour) → **on** 12 March."),
      fill('I was born ___ 2003.', 'in', "Année → **in** 2003."),
      fill("I don't sleep well ___ night.", 'at', "Exception à retenir : **at** night."),
      mcq('I will see you ___ next week.', ['in', 'on', '(rien)'], 2, "Avec **next**, pas de préposition : see you next week."),
      tr('Je commence lundi.', ['i start on monday', "i'm starting on monday", 'i am starting on monday'], "Jour → **on** Monday. En anglais la préposition est obligatoire."),
      tr('Le magasin ouvre à 9 h.', ['the shop opens at 9', 'the shop opens at 9 am', "the shop opens at 9 o'clock", 'the store opens at 9', 'the store opens at 9 am'], "Heure → **at** 9. Horaire → présent simple : opens."),
      ord('Je pars en vacances en août.', "I'm going on holiday in August.", "Mois → **in** August.")
    ]
  })
];
