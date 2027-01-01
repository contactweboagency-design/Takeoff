import { fill, mcq, ord, tr, unit, wordUnit } from './build.js';
import type { LessonSection, Word } from './types';

// Pronoms et petits mots (A1 → A2) : à voir avant la grammaire.
// Règle des identifiants : ajoute les nouveaux mots EN FIN de la dernière liste d'une unité,
// et jamais d'exercice au milieu de `extra` (les exercices de mots viennent après).

const w = (en: string, fr: string, emoji: string, ex: string, exFr: string, note?: string): Word => ({ en, fr, emoji, ex, exFr, ...(note ? { note } : {}) });

/** Le tableau complet, repris dans le bilan et dans la leçon de grammaire sur les pronoms. */
export const PRONOUN_TABLE: NonNullable<LessonSection['table']> = {
  head: ['Qui fait', 'Qui reçoit', 'À qui + nom', 'À qui, seul', 'Soi-même'],
  rows: [
    ['I', 'me', 'my', 'mine', 'myself'],
    ['you', 'you', 'your', 'yours', 'yourself'],
    ['he', 'him', 'his', 'his', 'himself'],
    ['she', 'her', 'her', 'hers', 'herself'],
    ['it', 'it', 'its', '', 'itself'],
    ['we', 'us', 'our', 'ours', 'ourselves'],
    ['they', 'them', 'their', 'theirs', 'themselves']
  ]
};

export const PRONOUN_UNITS = [
  wordUnit({
    id: 'pro-subject',
    level: 'A1',
    title: 'I, you, he, she, it, we, they',
    subtitle: 'Je, tu, il, elle… : qui fait l’action',
    rule: "**I** je · **you** tu, vous · **he** il (homme) · **she** elle (femme) · **it** il, elle (chose) · **we** nous, on · **they** ils, elles. Ils se placent **avant le verbe** et on ne les enlève jamais.",
    intro: "Ces sept mots disent **qui fait l'action**. Ils viennent juste avant le verbe : **I** work, **she** works.",
    groups: [
      {
        title: 'Une seule personne ou une chose',
        words: [
          w('I', 'je', '🙋', 'I work in Strasbourg.', 'Je travaille à Strasbourg.', "Toujours en **majuscule**, même au milieu d'une phrase."),
          w('you', 'tu, vous', '👉', 'You speak English.', 'Tu parles anglais. / Vous parlez anglais.', "Un seul mot pour **tu** et pour **vous**. L'anglais ne fait pas la différence."),
          w('he', 'il (un homme)', '👨', 'He is my manager.', 'Il est mon responsable.'),
          w('she', 'elle (une femme)', '👩', 'She lives in Dublin.', 'Elle habite à Dublin.'),
          w('it', 'il, elle (une chose)', '📦', 'My phone is old but it works.', 'Mon téléphone est vieux mais il marche.')
        ],
        trap: "En anglais, les choses n'ont pas de genre. Une table, un téléphone, une réunion : toujours **it**, jamais « he » ni « she »."
      },
      {
        title: 'Plusieurs',
        words: [
          w('we', 'nous, on', '👥', 'We start at nine.', 'On commence à neuf heures.'),
          w('they', 'ils, elles', '👨‍👩‍👧', 'They are my friends.', 'Ce sont mes amis.', "Pour des personnes **et** pour des choses, au masculin et au féminin.")
        ]
      }
    ],
    lesson: [
      {
        title: 'Comment choisir ?',
        text: "Remplace le nom dans ta tête :\n**Paul** → he\n**Sarah** → she\n**the meeting** → it\n**Paul and Sarah** → they\n**the meetings** → they\n**Paul and I** → we",
        examples: [
          { en: 'Sarah is French. She is from Lyon.', fr: 'Sarah est française. Elle vient de Lyon.' },
          { en: 'The keys are here. They are on the table.', fr: 'Les clés sont ici. Elles sont sur la table.' }
        ]
      },
      {
        title: 'Et « on » ?',
        text: "« On » = nous → **we** : On mange à midi = **We** eat at twelve.\n« On » = les gens en général → **you** ou **people** : On peut payer par carte = **You** can pay by card.",
        trap: "On n'enlève jamais le pronom. « Is raining » est faux : **It** is raining (Il pleut). Et on ne le double pas : « My sister she works » est faux → My sister works."
      }
    ],
    extra: [
      mcq('Sarah is a designer. ___ works in London.', ['She', 'He', 'It'], 0, "Sarah est une femme → **She**."),
      mcq('The meeting is long. ___ starts at two.', ['It', 'She', 'They'], 0, "Une réunion est une chose → **It**, même si « réunion » est féminin en français."),
      mcq('Paul and Emma are here. ___ are my friends.', ['They', 'We', 'He'], 0, "Paul et Emma = ils → **They**."),
      mcq('Emma and I work together. ___ are a team.', ['We', 'They', 'I'], 0, "Emma et moi = nous → **We**."),
      mcq('The shoes are nice but ___ are expensive.', ['they', 'it', 'she'], 0, "Plusieurs choses → **they**. They marche aussi pour les objets."),
      fill('___ is raining. (il)', 'It', "La météo prend toujours **it** : It is raining. Le « il » de « il pleut » n'est pas un homme, donc pas « he »."),
      mcq('Quelle phrase est juste ?', ['My brother works here.', 'My brother he works here.', 'My brother it works here.'], 0, "Le sujet est déjà là (My brother). On ne le répète pas avec **he**."),
      fill('My brother and ___ live in Paris. (je)', 'I', "Je → **I**, toujours en majuscule : My brother and I live in Paris."),
      tr('Elles sont à Londres.', ['they are in london'], "Elles = **they**. L'anglais ne distingue pas « ils » et « elles »."),
      tr('On est en retard.', ['we are late'], "Ici « on » = nous → **We** are late.")
    ]
  }),

  wordUnit({
    id: 'pro-object',
    level: 'A1',
    title: 'Me, you, him, her, it, us, them',
    subtitle: 'Me, le, la, lui, leur… : qui reçoit l’action',
    rule: "**me** me, moi · **you** te, toi, vous · **him** le, lui (homme) · **her** la, lui (femme) · **it** le, la (chose) · **us** nous · **them** les, leur, eux. Ils se placent **après le verbe** ou après un petit mot (to, for, with…).",
    intro: "Ces mots disent **qui reçoit l'action**. En français ils sont souvent avant le verbe (« je **l'**appelle »). En anglais ils sont **toujours après** : I call **him**.",
    groups: [
      {
        title: 'Une seule personne ou une chose',
        words: [
          w('me', 'me, moi', '🙋', 'Can you help me?', "Tu peux m'aider ?"),
          w('you', 'te, toi, vous', '👉', 'I love you.', "Je t'aime.", "Le même mot que pour « tu » et « vous »."),
          w('him', 'le, lui (un homme)', '👨', 'I call him every day.', "Je l'appelle tous les jours."),
          w('her', 'la, lui (une femme)', '👩', 'I work with her.', 'Je travaille avec elle.'),
          w('it', 'le, la (une chose)', '📦', 'I like it.', "Je l'aime bien.")
        ]
      },
      {
        title: 'Plusieurs',
        words: [
          w('us', 'nous (après le verbe)', '👥', 'They know us.', 'Ils nous connaissent.'),
          w('them', 'les, leur, eux, elles', '👨‍👩‍👧', 'I see them on Monday.', 'Je les vois lundi.', "Pour des personnes **et** pour des choses.")
        ]
      }
    ],
    lesson: [
      {
        title: 'Avant le verbe ou après ?',
        text: "**Avant** le verbe, celui qui agit : I, he, she, we, they.\n**Après** le verbe, celui qui reçoit : me, him, her, us, them.",
        examples: [
          { en: 'She calls him.', fr: "Elle l'appelle." },
          { en: 'He calls her.', fr: "Il l'appelle." },
          { en: 'They help us and we help them.', fr: 'Ils nous aident et nous les aidons.' }
        ],
        trap: "« Je **les** vois » → I see **them**, et pas « I them see ». Dis d'abord le verbe, puis la personne."
      },
      {
        title: 'Après un petit mot',
        text: "Après **to, for, with, from, about**, on prend la même série : with **me**, for **him**, to **them**.",
        examples: [
          { en: 'This email is for her.', fr: 'Cet e-mail est pour elle.' },
          { en: 'Listen to me.', fr: 'Écoute-moi.' }
        ]
      },
      {
        title: 'Le cas de « lui » et « leur »',
        text: "« Je **lui** parle » : lui est un homme ? → I talk to **him**. Une femme ? → I talk to **her**.\n« Je **leur** parle » → I talk to **them**.",
        trap: "« Je leur parle » : ici, « leur » est après **qui reçoit**, donc **them**. On garde **their** pour « leur maison » : their house."
      }
    ],
    extra: [
      mcq('This is Paul. I work with ___.', ['him', 'he', 'his'], 0, "Après **with**, on prend la série qui reçoit → **him**."),
      mcq('Where is Emma? I can’t see ___.', ['her', 'she', 'him'], 0, "Emma est une femme, et elle est après le verbe → **her**."),
      mcq('I have two cats. I love ___.', ['them', 'they', 'their'], 0, "Après le verbe, plusieurs → **them**. « They » serait avant le verbe."),
      mcq('___ help ___ every day. (Ils nous aident)', ['They / us', 'Them / we', 'They / we'], 0, "Avant le verbe : **They**. Après le verbe : **us**."),
      fill('Can you call ___ tomorrow? (me)', 'me', "Après le verbe → **me** : Can you call me tomorrow?"),
      fill('I like this song. Do you like ___? (la chanson)', 'it', "Une chanson est une chose → **it**."),
      tr('Je les connais.', ['i know them'], "« les » → **them**, après le verbe : I know them."),
      tr('Elle travaille avec nous.', ['she works with us'], "Après **with** → **us**."),
      mcq('« Je leur parle » :', ['I talk to them.', 'I talk to their.', 'I them talk.'], 0, "« leur » reçoit l'action → **them**, après to."),
      ord('Il nous appelle le lundi.', 'He calls us on Mondays.', "Sujet + verbe + **us** : en anglais « nous » passe après le verbe.")
    ]
  }),

  wordUnit({
    id: 'pro-possessive',
    level: 'A1',
    title: 'My, your, his, her, its, our, their',
    subtitle: 'Mon, ton, son, notre, leur : à qui c’est',
    rule: "**my** mon, ma, mes · **your** ton, votre · **his** son (à lui) · **her** son (à elle) · **its** son (à une chose) · **our** notre · **their** leur. Toujours **suivis d'un nom**. Ils ne changent jamais au pluriel : **my** cat, **my** cats.",
    intro: "Ces mots disent **à qui** est la chose. Il y a toujours un nom juste après : **my** phone, **their** house.",
    groups: [
      {
        title: 'À une personne ou une chose',
        words: [
          w('my', 'mon, ma, mes', '🙋', 'My phone is new.', 'Mon téléphone est neuf.', "Un seul mot pour mon, ma et mes."),
          w('your', 'ton, ta, tes, votre, vos', '👉', 'What is your name?', 'Comment tu t’appelles ?'),
          w('his', 'son, sa, ses (à lui)', '👨', 'Tom loves his job.', 'Tom adore son travail.'),
          w('her', 'son, sa, ses (à elle)', '👩', 'Emma loves her job.', 'Emma adore son travail.'),
          w('its', 'son, sa, ses (à une chose)', '🏢', 'The company changed its name.', "L'entreprise a changé son nom.", "Sans apostrophe.")
        ]
      },
      {
        title: 'À plusieurs',
        words: [
          w('our', 'notre, nos', '👥', 'This is our office.', "C'est notre bureau."),
          w('their', 'leur, leurs', '👨‍👩‍👧', 'They love their house.', 'Ils adorent leur maison.')
        ]
      }
    ],
    lesson: [
      {
        title: 'His ou her : regarde le propriétaire',
        text: "En français, « son » ou « sa » dépend de la **chose**. En anglais, **his** ou **her** dépend de la **personne** à qui c'est.\nÀ un homme → **his**. À une femme → **her**.",
        examples: [
          { en: 'Tom and his sister.', fr: 'Tom et sa sœur.' },
          { en: 'Emma and her brother.', fr: 'Emma et son frère.' }
        ],
        trap: "« Tom et **sa** sœur » → « sa » te fait penser à une fille, mais le propriétaire est Tom → **his** sister."
      },
      {
        title: 'Jamais de -s',
        text: "« Mes amis » → **my** friends. « Leurs amis » → **their** friends. C'est le nom qui prend le -s, pas le possessif."
      },
      {
        title: 'Le corps',
        text: "L'anglais met un possessif là où le français met le, la, les : I wash **my** hands.",
        examples: [{ en: 'She closes her eyes.', fr: 'Elle ferme les yeux.' }]
      }
    ],
    extra: [
      mcq('Paul is here with ___ wife.', ['his', 'her', 'him'], 0, "C'est la femme **de Paul**, un homme → **his**. On regarde le propriétaire."),
      mcq('Emma calls ___ father on Sundays.', ['her', 'his', 'she'], 0, "C'est le père **d'Emma**, une femme → **her**."),
      mcq('My parents sold ___ car.', ['their', 'them', 'they'], 0, "La voiture de mes parents = leur voiture. Il y a un nom après → **their**."),
      mcq('We like ___ new office.', ['our', 'us', 'we'], 0, "Notre bureau → **our**, car un nom suit."),
      mcq('« Mes collègues » :', ['my colleagues', 'mys colleagues', 'me colleagues'], 0, "**my** ne change jamais. Seul le nom prend un -s."),
      fill('What is ___ job? (ton)', 'your', "ton → **your**, devant le nom job."),
      fill('They live with ___ children. (leurs)', 'their', "leurs → **their**, sans -s devant un nom."),
      tr('Emma et son mari.', ['emma and her husband'], "Le mari d'Emma, une femme → **her** husband."),
      tr("C'est notre idée.", ["it is our idea", 'this is our idea', "that is our idea"], "notre → **our** + nom."),
      ord('Tom travaille avec sa sœur.', 'Tom works with his sister.', "La sœur de Tom, un homme → **his** sister.")
    ]
  }),

  wordUnit({
    id: 'pro-they',
    level: 'A1',
    title: 'They, them, their : ne plus les confondre',
    subtitle: 'Et aussi theirs, they’re et there',
    rule: "**they** + verbe = ils, elles · verbe + **them** = les, leur, eux · **their** + nom = leur, leurs · **theirs** tout seul = le leur · **they're** = they are · **there** = là, ou « il y a » (there is).",
    intro: "Ils se ressemblent, mais chacun a **sa place** dans la phrase. Regarde ce qu'il y a avant et après, et tu sauras lequel choisir.",
    groups: [
      {
        title: 'Les quatre de la famille « ils »',
        words: [
          w('they', 'ils, elles', '🏃', 'They work here.', 'Ils travaillent ici.', "Juste **avant le verbe**."),
          w('them', 'les, leur, eux', '📞', 'I call them.', 'Je les appelle.', "**Après le verbe**, ou après to, for, with."),
          w('their', 'leur, leurs (devant un nom)', '🏠', 'I like their house.', "J'aime leur maison.", "Toujours un **nom juste après**."),
          w('theirs', 'le leur, la leur, les leurs', '🔑', 'This house is theirs.', 'Cette maison est la leur.', "**Tout seul**, sans nom après.")
        ]
      },
      {
        title: 'Deux mots qui sonnent pareil',
        text: "**their**, **they're** et **there** se prononcent pareil. À l'écrit, il faut les distinguer.",
        words: [
          w("they're", 'ils sont, elles sont', '✂️', "They're late.", 'Ils sont en retard.', "C'est **they are** en plus court. Remplace par « they are » : si ça marche, c'est lui."),
          w('there', 'là, là-bas', '📍', 'The office is there.', 'Le bureau est là.', "On y voit **here** (ici) : t**here** parle d'un lieu. Et **there is / there are** = il y a.")
        ]
      }
    ],
    lesson: [
      {
        title: 'La méthode en 3 questions',
        text: "1. Il y a un **nom juste après** ? → **their** (their car)\n2. Il y a un **verbe juste après** ? → **they** (they work)\n3. C'est **après le verbe** ou après to, for, with ? → **them** (I see them)",
        examples: [
          { en: 'They love their dogs and they walk with them.', fr: 'Ils adorent leurs chiens et ils marchent avec eux.' }
        ]
      },
      {
        title: '« leur » a deux traductions',
        text: "« **leur** maison » : un nom suit → **their** house.\n« je **leur** parle » : un verbe suit → I talk to **them**.",
        trap: "C'est l'erreur numéro un, parce que le français utilise le même mot. Demande-toi : est-ce que « leur » est collé à un nom ?"
      },
      {
        title: 'They pour une seule personne',
        text: "Quand on ne sait pas si c'est un homme ou une femme, l'anglais dit **they**. C'est courant, surtout au travail.",
        examples: [{ en: 'Someone called. They want to talk to you.', fr: "Quelqu'un a appelé. Cette personne veut te parler." }]
      }
    ],
    extra: [
      mcq('___ live in Canada.', ['They', 'Them', 'Their'], 0, "Un **verbe** suit (live) → **They**."),
      mcq('I know ___ very well.', ['them', 'they', 'their'], 0, "On est **après le verbe** (know) → **them**."),
      mcq('___ car is red.', ['Their', 'They', 'Them'], 0, "Un **nom** suit (car) → **Their**."),
      mcq('I work with ___.', ['them', 'they', 'their'], 0, "Après **with** → **them**."),
      mcq('___ very happy today.', ["They're", 'Their', 'There'], 0, "On peut dire « They are very happy » → **They're**."),
      mcq('___ is a problem.', ['There', 'Their', "They're"], 0, "« Il y a » → **There** is."),
      mcq('___ love ___ jobs.', ['They / their', 'Their / they', 'They / them'], 0, "Un verbe suit (love) → **They**. Un nom suit (jobs) → **their**."),
      fill('The clients are here. Can you call ___? (les)', 'them', "Après le verbe → **them**."),
      fill('My neighbours sold ___ house. (leur)', 'their', "Un nom suit (house) → **their**."),
      fill("It's not our car, it's ___. (la leur)", 'theirs', "Pas de nom après → **theirs**, avec un -s."),
      tr('Je leur parle.', ['i talk to them', 'i speak to them', 'i am talking to them', 'i am speaking to them'], "« leur » est collé à un verbe → **them** : I talk to them."),
      tr("J'aime leur maison.", ['i like their house', 'i love their house', 'i like their home', 'i love their home'], "« leur » est collé à un nom → **their** house."),
      ord('Ils aiment leurs collègues.', 'They like their colleagues.', "**They** avant le verbe, **their** devant le nom.")
    ]
  }),

  wordUnit({
    id: 'pro-mine',
    level: 'A1',
    title: 'Mine, yours, his, hers, ours, theirs',
    subtitle: 'Le mien, le tien, le nôtre : sans nom après',
    rule: "**my** + nom, mais **mine** tout seul : It's **my** bag → It's **mine**. **yours** le tien, le vôtre · **his** le sien (à lui) · **hers** le sien (à elle) · **ours** le nôtre · **theirs** le leur. Pas de « the » devant, pas d'apostrophe.",
    intro: "Ces mots remplacent « mon sac », « ta voiture »… pour ne pas répéter le nom. Ils sont **tout seuls**, sans nom après.",
    groups: [
      {
        title: 'À qui c’est ?',
        words: [
          w('mine', 'le mien, la mienne, à moi', '🙋', 'This bag is mine.', 'Ce sac est à moi.'),
          w('yours', 'le tien, le vôtre, à toi', '👉', 'Is this phone yours?', 'Ce téléphone est à toi ?'),
          w('his', 'le sien, à lui', '👨', 'The blue car is his.', 'La voiture bleue est à lui.', "Le même mot devant un nom et tout seul."),
          w('hers', 'le sien, à elle', '👩', 'The red car is hers.', 'La voiture rouge est à elle.'),
          w('ours', 'le nôtre, à nous', '👥', 'This table is ours.', 'Cette table est à nous.'),
          w('theirs', 'le leur, à eux', '👨‍👩‍👧', 'The big house is theirs.', 'La grande maison est à eux.')
        ]
      }
    ],
    lesson: [
      {
        title: 'Un nom après, ou pas ?',
        text: "Avec un nom : **my** bag, **your** bag, **her** bag, **our** bag, **their** bag.\nSans nom : **mine**, **yours**, **hers**, **ours**, **theirs**.\nÀ part mine et his, on ajoute simplement un **-s**.",
        examples: [
          { en: "It's not my coat. It's hers.", fr: "Ce n'est pas mon manteau. C'est le sien." },
          { en: 'Your office is big. Ours is small.', fr: 'Votre bureau est grand. Le nôtre est petit.' }
        ],
        trap: "« Le mien » ne se dit pas « the mine ». On dit juste **mine**. Et « c'est à moi » → It's **mine**, pas « it's to me »."
      },
      {
        title: 'Un ami à moi',
        text: "« Un de mes amis » se dit souvent a friend of **mine**.",
        examples: [{ en: 'He is a friend of mine.', fr: "C'est un ami à moi." }]
      }
    ],
    extra: [
      mcq('This is not your coffee, it’s ___.', ['mine', 'my', 'me'], 0, "Pas de nom après → **mine**."),
      mcq('Is this ___ bag?', ['your', 'yours', 'you'], 0, "Un nom suit (bag) → **your**, sans -s."),
      mcq('My desk is here. ___ is over there. (le sien, à elle)', ['Hers', 'Her', 'She'], 0, "Pas de nom après → **Hers**."),
      mcq('« C’est à nous » :', ["It's ours.", "It's our.", "It's to us."], 0, "« à nous », sans nom → **ours**."),
      fill('Your phone is new. ___ is old. (le mien)', 'Mine', "Le mien → **Mine**, sans « the »."),
      fill('These keys are not ours, they are ___. (les leurs)', 'theirs', "Les leurs, sans nom après → **theirs**."),
      tr("C'est à moi.", ["it is mine", 'this is mine', 'that is mine'], "« à moi » → **mine**."),
      ord('Ce bureau est à elle.', 'This office is hers.', "« à elle », sans nom après → **hers**."),
      mcq('She is a friend of ___.', ['mine', 'me', 'my'], 0, "Un ami à moi = a friend of **mine**.")
    ]
  }),

  wordUnit({
    id: 'pro-apostrophe',
    level: 'A1',
    title: 'Its ou it’s ? Your ou you’re ?',
    subtitle: 'Les paires qui se prononcent pareil',
    rule: "L'apostrophe remplace une lettre du **verbe être** : **it's** = it is · **you're** = you are · **he's** = he is · **who's** = who is. Sans apostrophe, c'est **à qui** : **its**, **your**, **his**, **whose**.",
    intro: "Un seul test : remplace par la forme longue (**it is**, **you are**…). Si la phrase reste juste, il faut l'apostrophe.",
    groups: [
      {
        title: 'Avec apostrophe : le verbe être',
        words: [
          w("it's", "c'est, il est (une chose)", '✂️', "It's a good idea.", "C'est une bonne idée.", "= **it is**."),
          w("you're", 'tu es, vous êtes', '✂️', "You're right.", 'Tu as raison.', "= **you are**."),
          w("he's", 'il est (un homme)', '✂️', "He's at work.", 'Il est au travail.', "= **he is**."),
          w("who's", 'qui est ?', '✂️', "Who's your manager?", 'Qui est ton responsable ?', "= **who is**.")
        ]
      },
      {
        title: 'Sans apostrophe : à qui c’est',
        words: [
          w('its', 'son, sa (à une chose)', '🏢', 'I like this brand and its logo.', "J'aime cette marque et son logo."),
          w('your', 'ton, ta, votre', '👉', 'Your English is good.', 'Ton anglais est bon.'),
          w('his', 'son, sa (à lui)', '👨', 'His office is upstairs.', "Son bureau est à l'étage."),
          w('whose', 'à qui ?', '❓', 'Whose bag is this?', 'À qui est ce sac ?')
        ]
      }
    ],
    lesson: [
      {
        title: 'Le test',
        text: "« ___ late » → « **You are** late » marche → **You're** late.\n« ___ phone » → « You are phone » ne veut rien dire → **Your** phone.",
        examples: [
          { en: "You're late and your phone is off.", fr: 'Tu es en retard et ton téléphone est éteint.' },
          { en: "It's a brand with its own style.", fr: "C'est une marque avec son propre style." }
        ],
        trap: "On dit Luc**'s** phone avec une apostrophe, donc on a envie d'écrire « it's logo ». Mais les possessifs n'en ont **jamais** : its, hers, ours, yours, theirs."
      },
      {
        title: 'Our et are, his et is',
        text: "**our** (notre) et **are** (sommes, êtes, sont) se ressemblent à l'oreille. **our** est suivi d'un nom : our team. **are** est le verbe : we are.\n**his** commence par un **h** soufflé, **is** non : his job is good.",
        examples: [{ en: 'We are proud of our work.', fr: 'Nous sommes fiers de notre travail.' }]
      }
    ],
    extra: [
      mcq('___ very cold today.', ["It's", 'Its', 'His'], 0, "« It is very cold » marche → **It's**."),
      mcq('The dog is eating ___ dinner.', ['its', "it's", 'he’s'], 0, "« It is dinner » ne marche pas. Le dîner du chien → **its**."),
      mcq('___ a great designer. (tu es)', ["You're", 'Your', 'Yours'], 0, "« You are a great designer » marche → **You're**."),
      mcq('Where is ___ passport?', ['your', "you're", 'you'], 0, "Un nom suit (passport) → **your**."),
      mcq('___ phone is this?', ['Whose', "Who's", 'Who'], 0, "« À qui est ce téléphone ? » → **Whose**. « Who is phone » ne marche pas."),
      mcq('___ that woman?', ["Who's", 'Whose', 'His'], 0, "« Who is that woman? » marche → **Who's**."),
      mcq('We love ___ jobs.', ['our', 'are', 'we'], 0, "Nos métiers → **our** + nom. **are** est le verbe être."),
      fill('The company and ___ clients. (ses)', 'its', "Les clients de l'entreprise, une chose → **its**, sans apostrophe."),
      tr('Tu es en retard.', ['you are late'], "Tu es → **You're** (You are) late.")
    ]
  }),

  wordUnit({
    id: 'pro-this',
    level: 'A1',
    title: 'This, that, these, those, one',
    subtitle: 'Ce, cette, ces, celui-ci, celui-là',
    rule: "**Un seul** : **this** (près) / **that** (loin). **Plusieurs** : **these** (près) / **those** (loin). **one** évite de répéter le nom : the blue **one** = le bleu ; au pluriel, the blue **ones**.",
    intro: "Deux questions suffisent : il y en a **un ou plusieurs** ? C'est **près ou loin** de moi ?",
    groups: [
      {
        title: 'Près ou loin',
        words: [
          w('this', 'ce, cette (près de moi)', '👇', 'This coffee is good.', 'Ce café est bon.'),
          w('that', 'ce, cette (loin de moi)', '👉', 'That building is old.', 'Ce bâtiment là-bas est vieux.'),
          w('these', 'ces (près de moi)', '👇', 'These shoes are new.', 'Ces chaussures sont neuves.', "Le son est plus long que dans **this** : « thîz »."),
          w('those', 'ces (loin de moi)', '👉', 'Those people are tourists.', 'Ces gens là-bas sont des touristes.')
        ]
      },
      {
        title: 'Ne pas répéter le nom',
        words: [
          w('this one', 'celui-ci, celle-ci', '☝️', 'I want this one.', 'Je veux celui-ci.'),
          w('that one', 'celui-là, celle-là', '👆', 'That one is too expensive.', 'Celui-là est trop cher.'),
          w('which one', 'lequel, laquelle', '🤔', 'Which one do you prefer?', 'Lequel préfères-tu ?')
        ]
      }
    ],
    lesson: [
      {
        title: 'Aussi pour « ça » et « c’est »',
        text: "**This is** présente quelqu'un ou quelque chose : This is Emma = Voici Emma.\n**That** reprend ce qu'on vient de dire : That's a good idea! = C'est une bonne idée !",
        examples: [
          { en: 'This is my colleague Emma.', fr: 'Voici ma collègue Emma.' },
          { en: "That's true.", fr: "C'est vrai." }
        ]
      },
      {
        title: 'One et ones',
        text: "« Le bleu », « la grande » : en anglais, un adjectif ne reste pas seul. On ajoute **one**, ou **ones** au pluriel.",
        examples: [
          { en: 'I prefer the blue one.', fr: 'Je préfère le bleu.' },
          { en: 'The small ones are cheaper.', fr: 'Les petits sont moins chers.' }
        ],
        trap: "« Je prends la grande » → I'll take the big **one**, pas « the big »."
      }
    ],
    extra: [
      mcq('___ bag here is heavy.', ['This', 'These', 'Those'], 0, "Un seul, tout près (here) → **This**."),
      mcq('Look at ___ birds over there!', ['those', 'this', 'these'], 0, "Plusieurs, loin (over there) → **those**."),
      mcq('___ biscuits here are for you.', ['These', 'This', 'That'], 0, "Plusieurs, tout près → **These**."),
      mcq('Hi Paul, ___ is my wife, Emma.', ['this', 'these', 'those'], 0, "Pour présenter quelqu'un → **this is**."),
      mcq('I like the red jacket, but not the black ___.', ['one', 'ones', 'it'], 0, "« la noire » → the black **one** (un seul vêtement)."),
      fill('The red shoes or the black ___? (les noires)', 'ones', "Plusieurs chaussures → **ones**."),
      tr("C'est une bonne idée.", ["that is a good idea", "it is a good idea", 'this is a good idea'], "**That's** reprend ce qu'on vient de dire."),
      ord('Je veux celui-là.', 'I want that one.', "celui-là → **that one**."),
      mcq('___ is your car, the red one or the blue one?', ['Which', 'This', 'These'], 0, "On choisit entre deux → **Which**.")
    ]
  }),

  wordUnit({
    id: 'pro-question',
    level: 'A1',
    title: 'Who, what, which, where, when, why, how',
    subtitle: 'Les mots pour poser une question',
    rule: "**who** qui · **what** quoi, que · **which** lequel · **where** où · **when** quand · **why** pourquoi · **how** comment · **how much / how many** combien. Le mot de question vient **en premier**.",
    intro: "Le mot de question se met toujours **au début**, même quand le français le met à la fin : « Tu habites où ? » → **Where** do you live?",
    groups: [
      {
        title: 'Les indispensables',
        words: [
          w('who', 'qui', '🧑', 'Who is she?', 'Qui est-elle ?', "Pour une **personne**. Se prononce « hou »."),
          w('what', 'quoi, que, quel', '❓', 'What do you want?', 'Que veux-tu ?', "Pour une **chose**."),
          w('where', 'où', '📍', 'Where is the station?', 'Où est la gare ?'),
          w('when', 'quand', '📅', 'When do you start?', 'Quand commences-tu ?'),
          w('why', 'pourquoi', '🤔', 'Why are you late?', 'Pourquoi es-tu en retard ?', "On répond avec **because** (parce que)."),
          w('how', 'comment', '🛠️', 'How are you?', 'Comment vas-tu ?'),
          w('which', 'lequel, quel (parmi plusieurs)', '👆', 'Which bus goes to the airport?', "Quel bus va à l'aéroport ?"),
          w('how many', 'combien (on peut compter)', '🔢', 'How many people work here?', 'Combien de personnes travaillent ici ?'),
          w('how much', "combien (prix, argent, temps)", '💷', 'How much is it?', "C'est combien ?")
        ]
      }
    ],
    lesson: [
      {
        title: 'Who, which et that au milieu d’une phrase',
        text: "« La femme **qui** travaille ici » : le mot « qui » relie deux idées.\nUne personne → **who** : the woman **who** works here.\nUne chose → **which** ou **that** : the phone **that** works.",
        examples: [
          { en: 'I know a man who lives in Dublin.', fr: 'Je connais un homme qui habite à Dublin.' },
          { en: 'I have a phone that works well.', fr: "J'ai un téléphone qui marche bien." }
        ],
        trap: "Jamais **what** ici : « the phone what works » est faux. Et pas **who** pour une chose."
      },
      {
        title: 'Where, were, wear',
        text: "**where** = où (on y voit **here**, ici).\n**were** = étions, étiez, étaient (le passé de are).\n**wear** = porter un vêtement."
      }
    ],
    extra: [
      mcq('___ is your manager? — Her name is Kate.', ['Who', 'What', 'Where'], 0, "La réponse est une **personne** → **Who**."),
      mcq('___ do you live? — In Lyon.', ['Where', 'When', 'Who'], 0, "La réponse est un **lieu** → **Where**."),
      mcq('___ does it start? — At ten.', ['When', 'Where', 'Why'], 0, "La réponse est une **heure** → **When**."),
      mcq('___ are you tired? — Because I work a lot.', ['Why', 'How', 'What'], 0, "La réponse commence par Because → **Why**."),
      mcq('I have a friend ___ speaks five languages.', ['who', 'which', 'what'], 0, "« un ami **qui** parle » : une personne → **who**."),
      mcq('This is the bus ___ goes to the airport.', ['that', 'who', 'what'], 0, "« le bus **qui** va » : une chose → **that** (ou which)."),
      fill('___ old are you? (quel âge)', 'How', "Quel âge → **How old**. Mot à mot : « comment vieux »."),
      tr('Où es-tu ?', ['where are you'], "où → **Where**, puis le verbe, puis le sujet."),
      ord('Que veux-tu ?', 'What do you want?', "**What** en premier, puis do + you + verbe.")
    ]
  }),

  wordUnit({
    id: 'pro-quantity',
    level: 'A2',
    title: 'All, every, each, both, some, any, other',
    subtitle: 'Tout, chaque, les deux, autre…',
    rule: "**all** + pluriel = tous les · **every / each** + singulier = chaque · **both** = les deux · **some** = du, des (phrase positive) · **any** = question ou négation · **no** = aucun · **another** + singulier = un autre · **other** + pluriel = d'autres.",
    intro: "Ces petits mots viennent **devant un nom**. Le plus important : savoir si le nom reste au singulier ou passe au pluriel.",
    groups: [
      {
        title: 'Tout et chaque',
        words: [
          w('all', 'tout, tous, toutes (+ pluriel)', '💯', 'All my friends speak English.', 'Tous mes amis parlent anglais.', "+ nom au **pluriel**."),
          w('each', 'chaque, chacun (un par un)', '☝️', 'Each person has a desk.', 'Chaque personne a un bureau.', "+ nom au **singulier**."),
          w('both', 'les deux', '✌️', 'Both offices are closed.', 'Les deux bureaux sont fermés.'),
          w('every', 'chaque, tous les', '🔁', 'I read every day.', 'Je lis tous les jours.', "+ nom au **singulier** : every day, pas « every days ».")
        ]
      },
      {
        title: 'Une quantité',
        words: [
          w('some', 'du, de la, des, quelques', '🥛', 'I need some water.', "J'ai besoin d'eau.", "Dans une phrase **positive**."),
          w('any', 'du, des (dans une question)', '❔', 'Do you have any questions?', 'As-tu des questions ?', "Dans une **question**, ou avec **not** : I don't have any time."),
          w('no', 'aucun, pas de', '🚫', 'I have no time.', "Je n'ai pas le temps.")
        ]
      },
      {
        title: 'Autre',
        words: [
          w('another', 'un autre, encore un', '➕', 'Can I have another coffee?', 'Je peux avoir un autre café ?', "En un seul mot, + nom au **singulier**."),
          w('other', "autre, d'autres", '🔀', 'I have other ideas.', "J'ai d'autres idées.")
        ]
      }
    ],
    lesson: [
      {
        title: 'All ou every ?',
        text: "« Tous les jours » = **every day** (chaque jour, singulier).\n« Toute la journée » = **all day**.",
        examples: [
          { en: 'I work every day.', fr: 'Je travaille tous les jours.' },
          { en: 'I work all day.', fr: 'Je travaille toute la journée.' }
        ],
        trap: "« Tous les matins » → **every** morning. Le français est au pluriel, l'anglais reste au **singulier**."
      },
      {
        title: 'Some, any, no',
        text: "Positif : I have **some** time.\nQuestion : Do you have **any** time?\nNégatif : I don't have **any** time = I have **no** time.",
        trap: "Une seule négation par phrase : « I don't have no time » est faux."
      }
    ],
    extra: [
      mcq('I drink coffee ___ morning.', ['every', 'all', 'both'], 0, "Tous les matins → **every** morning, au singulier."),
      mcq('I have two sisters. ___ live in Nantes.', ['Both', 'Every', 'Another'], 0, "Elles sont deux → **Both** (les deux)."),
      mcq("I don't have ___ money.", ['any', 'no', 'some'], 0, "Il y a déjà une négation (don't) → **any**."),
      mcq('I have ___ good news!', ['some', 'any', 'each'], 0, "Phrase positive → **some**."),
      mcq('Can I ask ___ question?', ['another', 'other', 'others'], 0, "Un nom au singulier (question) → **another**."),
      mcq('Choisis la bonne forme :', ['every week', 'every weeks', 'all week (= chaque semaine)'], 0, "**every** + singulier : every week. « All week » veut dire toute la semaine."),
      fill('I worked ___ day, from 8 am to 8 pm. (toute la journée)', 'all', "Toute la journée → **all** day."),
      tr("Je n'ai pas le temps.", ['i have no time', "i do not have time", "i do not have any time", "i do not have the time"], "I have **no** time, ou I don't have **any** time."),
      ord('Tous mes collègues parlent anglais.', 'All my colleagues speak English.', "**All** + my + pluriel.")
    ]
  }),

  wordUnit({
    id: 'pro-someone',
    level: 'A2',
    title: 'Someone, anything, nobody, everywhere…',
    subtitle: 'Quelqu’un, quelque chose, personne, partout',
    rule: "Début + fin : **some** / **any** / **no** / **every** + **one** (personne), **thing** (chose), **where** (lieu). Le verbe est au **singulier** : Everyone **is** here. Jamais deux négations : I don't know **anyone**.",
    intro: "Ce sont des mots à assembler. La fin dit de quoi on parle : **-one** ou **-body** = une personne, **-thing** = une chose, **-where** = un lieu.",
    groups: [
      {
        title: 'Une personne',
        words: [
          w('someone', "quelqu'un", '🧑', 'Someone is at the door.', "Quelqu'un est à la porte.", "**somebody** veut dire la même chose."),
          w('anyone', "quelqu'un (dans une question)", '❔', 'Does anyone speak French?', "Est-ce que quelqu'un parle français ?", "Avec **not**, il veut dire **personne** : I don't know anyone."),
          { ...w('everyone', 'tout le monde', '👨‍👩‍👧‍👦', 'Everyone is ready.', 'Tout le monde est prêt.', "Verbe au **singulier** : everyone **is**."), alt: ['everybody'] },
          w('nobody', 'personne (sujet)', '🚫', 'Nobody knows the answer.', 'Personne ne connaît la réponse.', "**no one** veut dire la même chose, en deux mots.")
        ]
      },
      {
        title: 'Une chose',
        words: [
          w('something', 'quelque chose', '🎁', 'I have something for you.', "J'ai quelque chose pour toi."),
          { ...w('anything', 'quelque chose (dans une question)', '❔', 'Do you need anything?', "As-tu besoin de quelque chose ?", "Avec **not**, il veut dire **rien** : I don't see anything."), alt: ['something'] },
          w('everything', 'tout (toutes les choses)', '💯', 'Everything is fine.', 'Tout va bien.'),
          w('nothing', 'rien', '🫙', 'There is nothing in the fridge.', "Il n'y a rien dans le frigo.")
        ]
      },
      {
        title: 'Un lieu',
        words: [
          w('somewhere', 'quelque part', '🗺️', 'My keys are somewhere in the house.', 'Mes clés sont quelque part dans la maison.'),
          w('everywhere', 'partout', '🌍', 'I looked everywhere.', "J'ai cherché partout.")
        ]
      }
    ],
    lesson: [
      {
        title: 'Une seule négation',
        text: "« Je **ne** connais **personne** » : le français a deux mots négatifs, l'anglais un seul.\nI **don't** know **anyone**. (not + any-)\nI know **no one**. (no-, sans not)",
        examples: [
          { en: "I don't see anything.", fr: 'Je ne vois rien.' },
          { en: 'Nobody called.', fr: "Personne n'a appelé." }
        ],
        trap: "« I don't know nobody » est faux : deux négations."
      },
      {
        title: 'Everyone is, pas « are »',
        text: "Tout le monde **est** : comme en français, le verbe reste au singulier. Everyone **likes** pizza.\nPour reprendre, on dit souvent **their** : Everyone has **their** own style.",
        examples: [{ en: 'Everyone has their own laptop.', fr: 'Chacun a son propre ordinateur.' }]
      }
    ],
    extra: [
      mcq('___ is at the door.', ['Someone', 'Something', 'Somewhere'], 0, "Une personne → **-one** : Someone."),
      mcq("I don't know ___ here.", ['anyone', 'nobody', 'no one'], 0, "Il y a déjà **don't** → **anyone**. Une seule négation."),
      mcq('Everyone ___ happy.', ['is', 'are', 'be'], 0, "**Everyone** prend un verbe au singulier → **is**."),
      mcq("I'm hungry. Is there ___ to eat?", ['anything', 'anyone', 'nothing'], 0, "Une chose, dans une question → **anything**."),
      mcq('___ came to the meeting. We were alone.', ['Nobody', 'Anybody', 'Everybody'], 0, "Nous étions seuls → personne n'est venu → **Nobody**."),
      fill('I looked ___ for my keys. (partout)', 'everywhere', "partout → **everywhere** (chaque lieu)."),
      tr('Tout le monde est ici.', ['everyone is here', 'everybody is here'], "Tout le monde → **Everyone** + verbe au singulier."),
      tr('Je ne vois rien.', ["i do not see anything", 'i see nothing', 'i cannot see anything', 'i can see nothing'], "not + **anything**, ou **nothing** sans not."),
      ord("J'ai quelque chose pour toi.", 'I have something for you.', "quelque chose → **something**.")
    ]
  }),

  wordUnit({
    id: 'pro-self',
    level: 'A2',
    title: 'Myself, yourself, themselves, each other',
    subtitle: 'Moi-même, toi-même, l’un l’autre',
    rule: "**-self** au singulier (my**self**, your**self**, him**self**, her**self**, it**self**), **-selves** au pluriel (our**selves**, your**selves**, them**selves**). **by myself** = tout seul. **each other** = l'un l'autre. Attention : se lever = **get up**, sans -self.",
    intro: "On les utilise quand la personne fait l'action **sur elle-même** : I cut **myself** (je me suis coupé).",
    groups: [
      {
        title: 'Au singulier',
        words: [
          w('myself', 'moi-même, me', '🙋', 'I made it myself.', "Je l'ai fait moi-même."),
          w('yourself', 'toi-même, te', '👉', 'Did you hurt yourself?', "Tu t'es fait mal ?"),
          w('himself', 'lui-même, se', '👨', 'He cut himself.', "Il s'est coupé.", "**him** + self, pas « hisself »."),
          w('herself', 'elle-même, se', '👩', 'She taught herself English.', "Elle a appris l'anglais toute seule."),
          w('itself', 'lui-même, se (une chose)', '🤖', 'The door closes by itself.', 'La porte se ferme toute seule.')
        ]
      },
      {
        title: 'Au pluriel',
        words: [
          w('ourselves', 'nous-mêmes, nous', '👥', 'We introduced ourselves.', 'Nous nous sommes présentés.'),
          w('yourselves', 'vous-mêmes, vous (plusieurs)', '👉', 'Help yourselves!', 'Servez-vous !'),
          w('themselves', 'eux-mêmes, se', '👨‍👩‍👧', 'They enjoyed themselves.', 'Ils se sont bien amusés.', "**them** + selves, pas « theirselves »."),
          { ...w('each other', "l'un l'autre, se (entre eux)", '🤝', 'They help each other.', "Ils s'aident l'un l'autre."), alt: ['one another'] }
        ]
      }
    ],
    lesson: [
      {
        title: 'Le « se » français disparaît souvent',
        text: "Beaucoup de verbes avec « se » en français n'ont **rien** en anglais :\nse lever → **get up**\nse laver → **wash**\ns'habiller → **get dressed**\nse dépêcher → **hurry up**\nse souvenir → **remember**\nse détendre → **relax**",
        examples: [{ en: 'I get up at seven and I get dressed.', fr: "Je me lève à sept heures et je m'habille." }],
        trap: "« I wake up myself » est faux. Je me réveille → **I wake up**."
      },
      {
        title: 'Themselves ou each other ?',
        text: "They love **themselves** = chacun s'aime soi-même.\nThey love **each other** = ils s'aiment, l'un aime l'autre."
      },
      {
        title: 'By myself',
        text: "**by** + -self = tout seul, sans aide ou sans compagnie.",
        examples: [{ en: 'I live by myself.', fr: 'Je vis tout seul.' }]
      }
    ],
    extra: [
      mcq('Be careful! Don’t cut ___.', ['yourself', 'you', 'yours'], 0, "Tu te coupes toi-même → **yourself**."),
      mcq('She looked at ___ in the mirror.', ['herself', 'himself', 'hers'], 0, "Elle se regarde elle-même → **herself**."),
      mcq('« Je me lève à 7 heures » :', ['I get up at seven.', 'I get up myself at seven.', 'I get me up at seven.'], 0, "Se lever → **get up**, sans rien de plus."),
      mcq('Tom and Emma love ___. They are getting married.', ['each other', 'themselves', 'their'], 0, "L'un aime l'autre → **each other**."),
      mcq('The children made dinner ___.', ['themselves', 'theirselves', 'themself'], 0, "Pluriel → **themselves** (them + selves)."),
      fill('I did it by ___. (tout seul, moi)', 'myself', "Tout seul → by **myself**."),
      fill('He introduced ___ to the team. (se présenter, lui)', 'himself', "Il se présente lui-même → **himself**."),
      tr('Je vis tout seul.', ['i live alone', 'i live by myself', 'i live on my own'], "tout seul → **by myself** (ou alone)."),
      ord("Nous nous aidons l'un l'autre.", 'We help each other.', "l'un l'autre → **each other**.")
    ]
  }),

  unit({
    id: 'pro-review',
    module: 'library',
    level: 'A1',
    title: 'Le tableau complet et le grand mélange',
    subtitle: 'Toute la famille I, me, my, mine, myself',
    rule: "**Avant le verbe** : I, he, she, we, they. **Après le verbe** : me, him, her, us, them. **Devant un nom** : my, his, her, our, their. **Tout seul** : mine, his, hers, ours, theirs.",
    lesson: [
      {
        title: 'Le tableau à garder',
        text: "Chaque ligne est une personne, chaque colonne est une **place** dans la phrase.",
        table: PRONOUN_TABLE
      },
      {
        title: 'Une phrase pour chaque colonne',
        text: "**They** work. Avant le verbe.\nI know **them**. Après le verbe.\n**Their** car is red. Devant un nom.\nThe car is **theirs**. Tout seul.\nThey did it **themselves**. Eux-mêmes.",
        examples: [
          { en: 'She called me about my project.', fr: "Elle m'a appelé au sujet de mon projet." },
          { en: 'We gave them our address and they gave us theirs.', fr: 'Nous leur avons donné notre adresse et ils nous ont donné la leur.' }
        ]
      },
      {
        title: 'Her, his, it : les mots à deux places',
        text: "**her** : après le verbe (I know **her**) et devant un nom (**her** job).\n**his** : devant un nom (**his** job) et tout seul (it's **his**).\n**you** et **it** : avant et après le verbe.",
        trap: "Si tu hésites, regarde **le mot juste après**. Un nom ? → my, your, his, her, our, their. Un verbe ? → I, you, he, she, we, they. Rien ou un petit mot ? → me, him, us, them, ou mine, ours, theirs pour dire à qui c'est."
      }
    ],
    exercises: [
      mcq('___ are from Spain.', ['They', 'Them', 'Their'], 0, "Avant le verbe → **They**."),
      mcq('Can you help ___ with this?', ['us', 'we', 'our'], 0, "Après le verbe → **us**."),
      mcq('Tom lost ___ keys.', ['his', 'him', 'he'], 0, "Devant un nom (keys), à Tom → **his**."),
      mcq('I sent ___ an email. (à eux)', ['them', 'their', 'they'], 0, "Après le verbe → **them**."),
      mcq('This seat is ___.', ['mine', 'my', 'me'], 0, "Rien après → **mine**."),
      mcq('Emma and ___ husband live in Dublin.', ['her', 'his', 'she'], 0, "Le mari d'Emma, une femme → **her**."),
      mcq('The clients like ___ new website.', ['their', 'them', "they're"], 0, "Devant un nom (website) → **their**."),
      mcq('___ late again!', ["You're", 'Your', 'Yours'], 0, "« You are late » marche → **You're**."),
      mcq('The agency changed ___ logo.', ['its', "it's", 'his'], 0, "L'agence est une chose, et un nom suit → **its**."),
      mcq('Between you and ___, I don’t like it.', ['me', 'I', 'my'], 0, "Après **between** (un petit mot) → **me**."),
      fill('___ and I work together. (elle)', 'She', "Avant le verbe → **She**."),
      fill('I don’t know ___. (lui, un homme)', 'him', "Après le verbe → **him**."),
      fill('They invited us to ___ wedding. (leur)', 'their', "Devant un nom (wedding) → **their**."),
      fill('Our house is small. ___ is bigger. (la leur)', 'Theirs', "Rien après, c'est « à qui » → **Theirs**."),
      fill('___ a good idea. (c’est)', ["It's", "That's", 'This is'], "C'est → **It's** (it is), avec l'apostrophe."),
      tr('Elle leur parle.', ['she talks to them', 'she speaks to them', 'she is talking to them', 'she is speaking to them'], "« leur » est collé à un verbe → **them**."),
      tr('Ce sont leurs enfants.', ['they are their children', 'these are their children', 'those are their children', 'they are their kids', 'these are their kids', 'those are their kids'], "« leurs » est collé à un nom → **their** children."),
      tr('Il nous connaît.', ['he knows us'], "nous, après le verbe → **us**."),
      ord('Ils adorent leur travail.', 'They love their job.', "**They** avant le verbe, **their** devant le nom."),
      ord('Mon frère travaille avec elle.', 'My brother works with her.', "**My** devant un nom, **her** après with.")
    ]
  })
];
