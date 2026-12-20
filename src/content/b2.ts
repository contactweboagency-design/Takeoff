import { fill, mcq, ord, tr, unit } from './build.js';

export const B2 = [
  unit({
    id: 'conditionals-2-3',
    level: 'B2',
    title: 'Conditions irréelles (2e et 3e)',
    subtitle: 'If I were… / If I had known…',
    rule: '**If + prétérit, would + verbe** : hypothèse imaginaire (≈ si + imparfait, conditionnel). **If + had + participe, would have + participe** : regret sur le passé. Jamais would après if.',
    lesson: [
      {
        title: 'Le 2e conditionnel : imaginer',
        text: "**If + prétérit, would + verbe de base**. Pour une situation **imaginaire** ou peu probable, maintenant ou dans le futur.\nIf I **had** more money, I **would travel** more.\nAvec be, on utilise souvent **were** à toutes les personnes : If I **were** you, I would accept.",
        examples: [{ en: 'If I lived in London, I would work in an agency.', fr: "Si j'habitais à Londres, je travaillerais dans une agence." }]
      },
      {
        title: 'Le 3e conditionnel : refaire le passé',
        text: "**If + had + participe passé, would have + participe passé**. Pour un passé qui ne s'est **pas** produit (regret, reproche).\nIf I **had known**, I **would have come**.",
        examples: [{ en: 'If we had started earlier, we would have finished on time.', fr: 'Si on avait commencé plus tôt, on aurait fini à temps.' }]
      },
      {
        title: 'La correspondance avec le français',
        text: "si + **imparfait** → if + **prétérit** / conditionnel présent → **would** + verbe.\nsi + **plus-que-parfait** → if + **had** + participe / conditionnel passé → **would have** + participe.",
        trap: "Comme en français (« si j'aurais » est faux), on ne met **jamais would** juste après if."
      }
    ],
    exercises: [
      mcq('If I ___ rich, I would buy a house in Bali.', ['am', 'were', 'would be'], 1, "Hypothèse imaginaire → if + prétérit. Avec be : **were**."),
      mcq('If she had more time, she ___ a new language.', ['will learn', 'would learn', 'learns'], 1, "2e conditionnel → **would** + verbe de base."),
      mcq('If I ___ about the party, I would have come.', ['knew', 'had known', 'would know'], 1, "Regret sur le passé (3e conditionnel) → if + **had** + participe passé."),
      fill("If you had asked me, I ___ you. (help, 3 mots)", 'would have helped', "3e conditionnel → **would have** + participe passé."),
      fill('If I ___ you, I would accept the offer.', 'were', "Conseil : **If I were you**…"),
      mcq('What would you do if you ___ the lottery?', ['win', 'won', 'will win'], 1, "Situation imaginaire → if + **prétérit** : won."),
      mcq('Choisis la phrase correcte :', ['If I would have time, I would call.', 'If I had time, I would call.', 'If I have time, I would call.'], 1, "**If + prétérit, would + verbe**."),
      tr("Si j'habitais à Londres, je travaillerais dans une agence.", ["if i lived in london, i would work in an agency", "if i lived in london, i'd work in an agency", "if i lived in london i would work in an agency", "if i lived in london i'd work in an agency", "if i lived in london, i would work for an agency", "if i lived in london, i'd work for an agency"], "si + imparfait → if + **prétérit** (lived) ; conditionnel → **would** work."),
      tr("Si j'avais su, je serais venu.", ['if i had known, i would have come', "if i'd known, i would have come", "if i had known, i'd have come", "if i'd known, i'd have come", 'if i had known i would have come'], "si + plus-que-parfait → if + **had known** ; conditionnel passé → **would have come**."),
      ord('À ta place, je ne dirais rien.', "If I were you, I wouldn't say anything.", "**If I were you** = à ta place. Négation : **wouldn't** + verbe."),
      fill("We would have won the pitch if we ___ (prepare) more.", 'had prepared', "Partie avec if au 3e conditionnel → **had** + participe passé.")
    ]
  }),

  unit({
    id: 'reported-speech',
    level: 'B2',
    title: 'Le discours indirect',
    subtitle: 'He said that…',
    rule: 'Après un verbe au passé (said, told), on « recule » d\'un temps : présent → **prétérit**, will → **would**, prétérit → **had + participe**. **say** (something) / **tell** (someone) something. Question indirecte : ordre **sujet + verbe** (She asked where I **lived**).',
    lesson: [
      {
        title: 'Le recul des temps',
        text: "Quand le verbe d'introduction est au passé, les temps reculent :\n« I **am** tired » → She said she **was** tired.\n« I **will** call » → He said he **would** call.\n« We **launched** it » → They said they **had launched** it.\n« I **can** help » → She said she **could** help.",
        examples: [{ en: 'The client said the budget was too small.', fr: 'Le client a dit que le budget était trop petit.' }]
      },
      {
        title: 'say ou tell ?',
        text: "**say** + ce qui est dit : She **said** (that) she was busy.\n**tell** + **la personne** : She **told me** (that) she was busy.",
        trap: "« She said me » est faux. Avec une personne → **told me**."
      },
      {
        title: 'Les questions indirectes',
        text: "Dans une question rapportée, on reprend l'ordre **affirmatif** (sujet + verbe), sans do/did :\n« Where do you live? » → He asked me where **I lived**.\n« Do you speak English? » → She asked **if** I spoke English.",
        trap: "Utile en entretien : Can you tell me what **the salary is**? (pas « what is the salary »)."
      }
    ],
    exercises: [
      mcq('« I am busy. » → She said she ___ busy.', ['is', 'was', 'were'], 1, "Recul des temps : présent (am) → **prétérit** (was)."),
      mcq('« I will send it. » → He said he ___ send it.', ['will', 'would', 'can'], 1, "will → **would**."),
      mcq('She ___ me that she was leaving.', ['said', 'told', 'say'], 1, "Avec la personne (me) → **told** me."),
      mcq('He ___ that the meeting was cancelled.', ['told', 'said', 'told to'], 1, "Sans personne directement après → **said** (that)."),
      fill('« We finished it. » → They said they ___ finished it.', 'had', "prétérit → **had** + participe passé."),
      mcq('He asked me where ___ .', ['did I live', 'I lived', 'do I live'], 1, "Question indirecte → ordre sujet + verbe, sans did : where **I lived**."),
      fill('She asked ___ I spoke English.', ['if', 'whether'], "Question fermée (oui/non) rapportée → **if** (ou whether)."),
      tr("Il m'a dit qu'il était malade.", ['he told me he was sick', 'he told me that he was sick', 'he told me he was ill', 'he told me that he was ill'], "Avec une personne → **told me** ; recul : is → was."),
      tr("Elle a dit qu'elle appellerait demain.", ["she said she would call tomorrow", "she said that she would call tomorrow", "she said she'd call tomorrow", "she said she would call the next day", "she said that she would call the next day"], "will → **would** au discours indirect."),
      ord('Pouvez-vous me dire où est la gare ?', 'Can you tell me where the station is?', "Question indirecte → ordre affirmatif : where the station **is**.")
    ]
  }),

  unit({
    id: 'linkers',
    level: 'B2',
    title: 'Les mots de liaison',
    subtitle: 'However, although, despite…',
    rule: '**although / even though** + sujet + verbe. **despite / in spite of** + nom ou -ing. **however** en début de phrase avec une virgule. **so** = donc (conséquence), **because** = parce que, **because of** + nom.',
    lesson: [
      {
        title: 'Exprimer une opposition',
        text: "**but** (mais) relie deux parties d'une phrase.\n**However,** (cependant) commence une nouvelle phrase, suivi d'une virgule.\n**although / even though** (bien que) + **sujet + verbe** : Although **it was** late, we continued.\n**despite / in spite of** (malgré) + **nom ou -ing** : **Despite the rain**, … / Despite **being** tired, …",
        trap: "« Despite it was late » est faux : après despite, pas de sujet + verbe. Dis **Although** it was late, ou **Despite** the late hour."
      },
      {
        title: 'Cause et conséquence',
        text: "**because** + sujet + verbe : because the budget was small.\n**because of** + nom : because of the budget.\n**so** (donc) : The budget was small, **so** we used organic content.\n**therefore** (par conséquent), plus formel.",
        examples: [{ en: 'Sales increased because of the new campaign.', fr: 'Les ventes ont augmenté grâce à la nouvelle campagne.' }]
      },
      {
        title: 'Ajouter une idée',
        text: "**also**, **moreover / furthermore** (de plus, à l'écrit), **in addition**. Très utiles pour structurer un mail ou une présentation."
      }
    ],
    exercises: [
      mcq('___ it was raining, we went out.', ['Despite', 'Although', 'However'], 1, "Suivi de sujet + verbe (it was raining) → **Although**."),
      mcq('___ the rain, we went out.', ['Despite', 'Although', 'Because'], 0, "Suivi d'un **nom** (the rain) → **Despite**."),
      mcq('The idea was good. ___, the budget was too small.', ['Although', 'Despite', 'However'], 2, "Nouvelle phrase + virgule → **However,**."),
      mcq('The event was cancelled ___ the storm.', ['because', 'because of', 'so'], 1, "Suivi d'un nom (the storm) → **because of**."),
      fill('I was tired, ___ I went to bed early.', 'so', "Conséquence → **so** (donc)."),
      fill('In spite ___ the delay, the client was happy.', 'of', "**in spite of** + nom."),
      mcq('Despite ___ experience, he got the job.', ['he had no', 'having no', 'he has no'], 1, "Après **despite** → nom ou **-ing** : despite having no experience."),
      tr("Bien qu'il soit jeune, il est très compétent.", ['although he is young, he is very competent', "although he's young, he's very competent", 'even though he is young, he is very competent', "even though he's young, he's very competent", 'although he is young, he is very skilled', "although he's young, he's very skilled"], "bien que + sujet + verbe → **although** (pas de subjonctif en anglais)."),
      tr('Malgré le budget, la campagne a été un succès.', ['despite the budget, the campaign was a success', 'in spite of the budget, the campaign was a success', 'despite the budget, the campaign was successful'], "malgré + nom → **despite** / in spite of."),
      ord('Les ventes ont augmenté grâce à la nouvelle stratégie.', 'Sales increased because of the new strategy.', "grâce à / à cause de + nom → **because of**.")
    ]
  })
];
