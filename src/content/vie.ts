import { fill, mcq, ord, tr, unit } from './build.js';

// Parcours VIE : le vocabulaire et les tournures du marketing et de la communication
// en anglais, pour l'entretien et le poste. Mêmes règles que la grammaire :
// n'ajoute de nouveaux exercices qu'à la FIN d'une unité.

export const VIE_UNITS = [
  unit({
    id: 'vie-marketing-words',
    module: 'vie',
    level: 'A2',
    title: 'Les mots du marketing',
    subtitle: 'Brand, target, campaign, awareness…',
    rule: "Le vocabulaire de base : **brand** (marque), **target / target audience** (cible), **campaign** (campagne), **brand awareness** (notoriété), **customer** (client d'un produit) / **client** (client d'une agence), **competitor** (concurrent), **launch** (lancer, lancement), **budget**, **goal** (objectif).",
    lesson: [
      {
        title: 'Les essentiels',
        text: "**brand** : marque · **branding** : l'identité de marque\n**target audience** : la cible · **to target** : cibler\n**campaign** : campagne · **to launch a campaign** : lancer une campagne\n**brand awareness** : notoriété · **reach** : portée, toucher\n**competitor** : concurrent · **market share** : part de marché\n**goal / objective** : objectif · **strategy** : stratégie",
        examples: [
          { en: 'Our target audience is young professionals aged 25 to 35.', fr: 'Notre cible, ce sont les jeunes actifs de 25 à 35 ans.' },
          { en: 'We launched a campaign to increase brand awareness.', fr: 'Nous avons lancé une campagne pour augmenter la notoriété.' }
        ]
      },
      {
        title: 'Client ou customer ?',
        text: "**client** : le client d'une agence ou d'un service (on travaille **pour** lui).\n**customer** : celui qui achète un produit dans un magasin ou en ligne.\n**consumer** : le consommateur en général.",
        trap: "Faux ami : **une agence de pub** se dit an **advertising agency**, et **la publicité** (le message) se dit an **ad** / an **advert**. « Publicity » veut plutôt dire « le fait qu'on parle de vous dans les médias »."
      }
    ],
    exercises: [
      mcq('« La cible » d’une campagne se dit :', ['the target audience', 'the goal public', 'the cible'], 0, "La cible → **target audience** (ou simplement target)."),
      mcq('« La notoriété de la marque » :', ['brand notoriety', 'brand awareness', 'brand fame'], 1, "Notoriété → **brand awareness**. « Notoriety » veut dire « mauvaise réputation » : faux ami !"),
      mcq("L'entreprise qui vend la même chose que vous :", ['a competitor', 'a concurrent', 'a partner'], 0, "Concurrent → **competitor**. « Concurrent » en anglais veut dire « simultané »."),
      mcq("Nos clients (de l'agence) sont satisfaits :", ['Our customers are satisfied.', 'Our clients are satisfied.', 'Our consumers are satisfied.'], 1, "Le client d'une agence → **client**. Customer = celui qui achète un produit."),
      fill('We are going to ___ a new campaign next month. (lancer)', 'launch', "Lancer → **launch**."),
      fill('Our main ___ is to increase sales by 10%. (objectif)', ['goal', 'objective', 'aim'], "Objectif → **goal** ou objective."),
      mcq('« Une publicité » sur Instagram :', ['a publicity', 'an ad', 'a pub'], 1, "Une pub → **an ad** (advertisement). « Publicity » = être dans les médias."),
      tr('Nous ciblons les étudiants.', ['we target students', 'we are targeting students', "we're targeting students", 'our target is students', 'our target audience is students'], "Cibler → **to target**."),
      tr("C'est notre plus gros concurrent.", ["it is our biggest competitor", "it's our biggest competitor", 'this is our biggest competitor', 'they are our biggest competitor', "they're our biggest competitor"], "Concurrent → **competitor**. Superlatif de big → the **biggest**."),
      ord('Nous voulons augmenter la notoriété de la marque.', 'We want to increase brand awareness.', "augmenter → **increase** ; notoriété → **brand awareness**.")
    ]
  }),

  unit({
    id: 'vie-social-media',
    module: 'vie',
    level: 'A2',
    title: 'Réseaux sociaux et contenu',
    subtitle: 'Post, engagement, followers, reach…',
    rule: "**post** (publication / publier), **to schedule** (programmer), **engagement** (interactions), **followers** (abonnés), **reach** (portée), **content creator**, **community manager**, **a reel / a story**, **a caption** (légende), **a hashtag**, **to go viral**.",
    lesson: [
      {
        title: 'Le vocabulaire du community manager',
        text: "**to post / a post** : publier / une publication\n**to schedule a post** : programmer une publication\n**a caption** : la légende d'un post\n**followers** : les abonnés · **to grow the community** : faire grandir la communauté\n**engagement rate** : taux d'engagement · **likes, comments, shares**\n**reach** (personnes touchées) · **impressions** (affichages)\n**user-generated content (UGC)** : contenu créé par les utilisateurs",
        examples: [
          { en: 'I schedule our posts every Monday.', fr: 'Je programme nos publications chaque lundi.' },
          { en: 'The reel reached 50,000 people.', fr: 'Le reel a touché 50 000 personnes.' }
        ]
      },
      {
        title: 'Parler de ses missions',
        text: "I **manage** the social media accounts of three clients.\nI **create content** for Instagram and LinkedIn.\nI **analyse the performance** of our posts.",
        trap: "« Les réseaux sociaux » = **social media** (indénombrable, sans s) ou **social networks**. On dit **on** Instagram, pas « in Instagram »."
      }
    ],
    exercises: [
      mcq('« Programmer une publication » :', ['to program a post', 'to schedule a post', 'to plan a publication'], 1, "Programmer (date et heure) → **schedule**."),
      mcq('« Les abonnés » d’un compte :', ['the subscribers', 'the followers', 'the abonnes'], 1, "Sur Instagram, LinkedIn, TikTok → **followers**."),
      mcq('« La légende » sous une photo :', ['the legend', 'the caption', 'the title'], 1, "Légende → **caption**. « Legend » = une légende (mythe) : faux ami."),
      fill('I manage the social ___ accounts of our clients.', 'media', "Les réseaux sociaux → **social media**."),
      fill('Our engagement ___ increased by 20%. (taux)', 'rate', "Taux d'engagement → **engagement rate**."),
      mcq('Le post a été partagé partout, il est devenu :', ['viral', 'famous', 'popular'], 0, "Devenir viral → **to go viral**."),
      mcq('Choisis la phrase correcte :', ['I post in Instagram every day.', 'I post on Instagram every day.', 'I post at Instagram every day.'], 1, "Sur un réseau → **on** Instagram."),
      tr('Je crée du contenu pour LinkedIn.', ['i create content for linkedin', 'i make content for linkedin', 'i produce content for linkedin'], "Créer du contenu → **create content** (content est indénombrable : pas de « contents »)."),
      tr('Je gère les réseaux sociaux de trois clients.', ["i manage the social media of three clients", "i manage three clients' social media", 'i manage social media for three clients', "i manage the social media accounts of three clients", "i manage social media accounts for three clients"], "Gérer → **manage** ; réseaux sociaux → **social media**."),
      ord('Le reel a touché cinquante mille personnes.', 'The reel reached fifty thousand people.', "Toucher (des personnes) → **reach**, au prétérit : reached.")
    ]
  }),

  unit({
    id: 'vie-numbers-kpi',
    module: 'vie',
    level: 'B1',
    title: 'Chiffres, KPI et résultats',
    subtitle: 'Increase, decrease, by 20 %, ROI…',
    rule: "Pour parler des résultats : **increase / rise** (augmenter), **decrease / drop** (baisser), **by** + écart (increased **by** 20 %), **to** + arrivée (rose **to** 5,000). **KPI** (indicateur clé), **ROI** (retour sur investissement), **conversion rate**, **click-through rate (CTR)**. En anglais, la virgule des milliers est **,** et la décimale **.** : 1,500.5.",
    lesson: [
      {
        title: 'Monter et descendre',
        text: "**increase / rise / grow** : augmenter · **decrease / fall / drop** : baisser\n**by** = de (l'écart) : Sales increased **by** 15%.\n**to** = à (le résultat) : Sales increased **to** 2 million.\n**from … to** : from 2% to 5%.\nNoms : **an increase in** sales, **a drop in** traffic.",
        examples: [
          { en: 'Our conversion rate increased by 2 points.', fr: 'Notre taux de conversion a augmenté de 2 points.' },
          { en: 'The cost per click dropped from 1.20 to 0.80 euros.', fr: 'Le coût par clic est passé de 1,20 à 0,80 euro.' }
        ]
      },
      {
        title: 'Les indicateurs',
        text: "**KPI** (key performance indicator) : indicateur clé\n**ROI** (return on investment) : retour sur investissement\n**conversion rate** : taux de conversion · **CTR** : taux de clic\n**leads** : prospects · **traffic** : trafic du site\n**to measure / to track** : mesurer, suivre",
        trap: "Pour un pourcentage : **20 percent** (ou 20%), sans « of ». Et 1,5 se dit **one point five** (1.5) : en anglais la virgule devient un point."
      }
    ],
    exercises: [
      mcq('Sales increased ___ 15% last quarter.', ['of', 'by', 'to'], 1, "L'écart → **by** : increased by 15%."),
      mcq('Traffic rose from 2,000 ___ 5,000 visits.', ['to', 'by', 'at'], 0, "from … **to** … : le point d'arrivée."),
      mcq('« Une baisse du trafic » :', ['a drop of traffic', 'a drop in traffic', 'a drop on traffic'], 1, "Nom + **in** : a drop **in** traffic, an increase **in** sales."),
      mcq('« Retour sur investissement » :', ['ROI', 'KPI', 'CTR'], 0, "ROI = **return on investment**."),
      fill('We need to ___ the results of the campaign. (mesurer)', ['measure', 'track'], "Mesurer → **measure** (ou track)."),
      fill('The conversion ___ is 3%. (taux)', 'rate', "Taux de conversion → **conversion rate**."),
      mcq('Comment dit-on 2,5 % en anglais ?', ['two comma five percent', 'two point five percent', 'two and five percent'], 1, "La virgule décimale devient un **point** : two point five percent."),
      tr('Nos ventes ont augmenté de 10 %.', ['our sales increased by 10%', 'our sales increased by 10 percent', 'our sales have increased by 10%', 'our sales have increased by 10 percent', 'our sales rose by 10%', 'our sales went up by 10%'], "augmenter de → **increase by**."),
      tr('Le coût par clic a baissé.', ['the cost per click decreased', 'the cost per click dropped', 'the cost per click went down', 'the cost per click has decreased', 'the cost per click has dropped', 'the cost per click fell'], "Baisser → **decrease / drop / go down**."),
      ord('Nous suivons nos KPI chaque semaine.', 'We track our KPIs every week.', "Suivre (des chiffres) → **track**. Pluriel : KPIs.")
    ]
  }),

  unit({
    id: 'vie-interview',
    module: 'vie',
    level: 'B1',
    title: "Les phrases clés de l'entretien",
    subtitle: 'Se présenter, ses qualités, sa motivation',
    rule: "Les tournures qui reviennent : **I'm currently** + -ing (en ce moment), **I have experience in** + -ing / nom, **I'm responsible for** + -ing, **One of my strengths is…**, **I'm looking for** (je cherche), **I'd like to** (j'aimerais), **I'm available from** (disponible à partir de).",
    lesson: [
      {
        title: 'Présenter son parcours',
        text: "I'm **currently doing** a master's degree in digital marketing.\nI'm **on a work-study programme** (en alternance) at a communication agency.\nI **have two years of experience in** social media management.\nI'm **responsible for** creating content and analysing results.",
        examples: [
          { en: "I'm currently doing a master's in digital marketing.", fr: 'Je fais actuellement un master en marketing digital.' },
          { en: "I'm responsible for managing our clients' social media.", fr: 'Je suis responsable de la gestion des réseaux sociaux de nos clients.' }
        ]
      },
      {
        title: 'Qualités et motivation',
        text: "**One of my strengths is** that I'm creative / organised / adaptable.\n**I'm good at** + -ing : I'm good at working in a team.\n**I'm looking for** an international experience.\n**I'd like to** develop my skills abroad.\n**I'm available from** September.",
        trap: "« Alternance » se dit **work-study programme** (UK) ou **apprenticeship**, pas « alternation ». Et « actuellement » = **currently**, pas « actually » (qui veut dire « en fait »)."
      }
    ],
    exercises: [
      mcq('« Actuellement, je fais un master » :', ["Actually, I'm doing a master's.", "I'm currently doing a master's.", "Now I make a master's."], 1, "Actuellement → **currently**. « Actually » = en fait : faux ami classique."),
      mcq('« Je suis en alternance » :', ["I'm in alternation.", "I'm on a work-study programme.", "I'm in alternance."], 1, "Alternance → **work-study programme** (ou apprenticeship)."),
      mcq("I'm responsible for ___ the content calendar.", ['manage', 'managing', 'to manage'], 1, "Après une préposition (**for**) → **-ing** : managing."),
      mcq("I'm good ___ working under pressure.", ['in', 'at', 'for'], 1, "Être bon en / doué pour → **good at** + -ing."),
      fill("One of my ___ is that I adapt quickly. (forces)", 'strengths', "Mes forces → my **strengths** (une force : a strength)."),
      fill("I'm ___ for an international position. (je cherche)", 'looking', "Chercher → **I'm looking for**."),
      fill("I'm available ___ September. (à partir de)", 'from', "Disponible à partir de → available **from**."),
      tr("J'ai deux ans d'expérience en marketing digital.", ["i have two years of experience in digital marketing", "i've got two years of experience in digital marketing", "i have two years' experience in digital marketing", "i have 2 years of experience in digital marketing"], "**I have** + durée + **of experience in** + domaine. Pas « I am two years »."),
      tr("J'aimerais développer mes compétences à l'étranger.", ["i would like to develop my skills abroad", "i'd like to develop my skills abroad", 'i would like to improve my skills abroad', "i'd like to improve my skills abroad"], "J'aimerais → **I'd like to** ; compétences → **skills** ; à l'étranger → **abroad** (sans préposition)."),
      ord('Je suis responsable de la création de contenu.', "I'm responsible for creating content.", "**responsible for** + -ing.")
    ]
  }),

  unit({
    id: 'vie-emails',
    module: 'vie',
    level: 'B1',
    title: 'Écrire un e-mail pro',
    subtitle: 'Ouvrir, demander, relancer, conclure',
    rule: "Structure : **Dear** + nom / **Hi** + prénom → **I'm writing to** + verbe (raison) → la demande polie : **Could you…?** / **I would be grateful if you could…** → **Please find attached** (ci-joint) → **I look forward to hearing from you.** → **Best regards,** / **Kind regards,**",
    lesson: [
      {
        title: 'Ouvrir et expliquer la raison',
        text: "Formel : **Dear Ms Smith,** / **Dear Hiring Manager,** · Plus simple : **Hi Sarah,**\n**I'm writing to** apply for… / ask about… / follow up on…\n**Following our call,** … (suite à notre appel)\n**I hope you're well.** (formule courante, plus naturelle que « I hope you are fine »)",
        examples: [
          { en: "I'm writing to apply for the marketing VIE position.", fr: 'Je vous écris pour postuler au VIE marketing.' },
          { en: 'Following our call, please find attached the presentation.', fr: 'Suite à notre appel, vous trouverez ci-joint la présentation.' }
        ]
      },
      {
        title: 'Demander poliment et conclure',
        text: "**Could you** send me the brief? · **Would it be possible to** move the meeting?\n**I would be grateful if you could** … (très poli)\n**Please let me know if** you have any questions.\n**I look forward to hearing from you.** · **Best regards, / Kind regards,**",
        trap: "Pas de « Cordialement » traduit mot à mot (« Cordially »). On écrit **Best regards,** ou **Kind regards,**. Et « ci-joint » = **attached** : Please find attached… (pas « joined »)."
      }
    ],
    exercises: [
      mcq('Pour commencer un e-mail de candidature (nom inconnu) :', ['Hello Sir,', 'Dear Hiring Manager,', 'Hey you,'], 1, "Destinataire inconnu → **Dear Hiring Manager,**."),
      mcq('« Je vous écris pour… » :', ['I write you for…', "I'm writing to…", 'I am writing for to…'], 1, "**I'm writing to** + verbe : I'm writing to apply for…"),
      mcq('« Vous trouverez ci-joint mon CV » :', ['Please find joined my CV.', 'Please find attached my CV.', 'You will find here my CV.'], 1, "Ci-joint → **attached** : Please find attached my CV."),
      mcq('« Cordialement, » :', ['Cordially,', 'Best regards,', 'Friendly,'], 1, "La formule standard → **Best regards,** (ou Kind regards,)."),
      fill('I look forward to ___ from you. (hear)', 'hearing', "**look forward to + -ing** : hearing."),
      fill('___ our call, here is the presentation. (suite à)', 'Following', "Suite à → **Following**."),
      fill('I would be grateful if you ___ send me the brief.', 'could', "Très poli → I would be grateful if you **could**…"),
      tr('Pourriez-vous m’envoyer le brief ?', ['could you send me the brief', 'could you please send me the brief', 'would you send me the brief', 'can you send me the brief'], "Demande polie → **Could you** + verbe ?"),
      tr("N'hésitez pas à me contacter si vous avez des questions.", ['please let me know if you have any questions', "don't hesitate to contact me if you have any questions", 'do not hesitate to contact me if you have any questions', 'feel free to contact me if you have any questions'], "Formule courante → **Please let me know if you have any questions** (ou Don't hesitate to contact me…)."),
      ord('Je vous écris pour postuler au poste.', "I'm writing to apply for the position.", "**I'm writing to** + **apply for** (postuler à).")
    ]
  }),

  unit({
    id: 'vie-linkedin',
    module: 'vie',
    level: 'B1',
    title: 'LinkedIn : profil et posts',
    subtitle: 'Headline, about, réseauter, partager une réussite',
    rule: "Le **headline** (titre) résume qui tu es : *Digital Marketing Student | Social Media & Content*. Dans un post : une **accroche**, ce que tu as fait (**I'm proud to share that…**, **I had the chance to…**), ce que tu as appris (**I learned that…**), un remerciement (**Thanks to…**), une question pour engager.",
    lesson: [
      {
        title: 'Le profil',
        text: "**headline** : le titre sous ton nom · **about** : le résumé · **open to work** : disponible\nExemple : *Master's student in Digital Marketing | Social media, content & branding | Looking for a VIE in an English-speaking country*",
        examples: [{ en: "I'm passionate about branding and storytelling.", fr: "Je suis passionné par le branding et le storytelling." }]
      },
      {
        title: 'Les tournures des posts',
        text: "**I'm thrilled / proud to share that** I've joined… (Je suis ravi / fier d'annoncer…)\n**I had the chance to** work on… (J'ai eu la chance de…)\n**Here's what I learned:** … (Voici ce que j'ai appris)\n**A huge thank you to** … (Un grand merci à…)\n**What about you?** / **What do you think?** (pour faire réagir)\n**Feel free to reach out!** (N'hésitez pas à me contacter)",
        trap: "« Je suis fier de » = **proud of** + nom / **proud to** + verbe (pas « proud for »). Et « réseauter » = **to network**."
      }
    ],
    exercises: [
      mcq('Le titre sous ton nom sur LinkedIn s’appelle :', ['the headline', 'the header', 'the title name'], 0, "Le titre du profil → **headline**."),
      mcq("I'm proud ___ share that I joined a new agency.", ['for', 'to', 'of'], 1, "**proud to** + verbe (proud of + nom)."),
      mcq('« J’ai eu la chance de travailler sur… » :', ['I had the luck to work on…', 'I had the chance to work on…', 'I got the chance of work on…'], 1, "**I had the chance to** + verbe : formule très courante sur LinkedIn."),
      mcq('« N’hésitez pas à me contacter » (LinkedIn) :', ['Feel free to reach out!', "Don't hesitate me!", 'Contact me freely!'], 0, "**Feel free to reach out!** (reach out = prendre contact)."),
      fill("I'm passionate ___ branding and storytelling.", 'about', "Passionné par → **passionate about**."),
      fill("Here's what I ___ from this project: (learn, prétérit)", ['learned', 'learnt'], "Voici ce que j'ai appris → what I **learned**."),
      fill('A huge thank ___ to my team!', 'you', "Un grand merci → **A huge thank you** to…"),
      tr('Je cherche un VIE dans un pays anglophone.', ["i am looking for a vie in an english-speaking country", "i'm looking for a vie in an english-speaking country", "i am looking for a vie in an english speaking country", "i'm looking for a vie in an english speaking country"], "Je cherche → **I'm looking for** ; anglophone → **English-speaking**."),
      tr("J'aime réseauter.", ['i like networking', 'i love networking', 'i enjoy networking', 'i like to network', 'i love to network'], "Réseauter → **to network** ; après like/love/enjoy → **-ing** : networking."),
      ord("Je suis fier d'annoncer que j'ai obtenu mon diplôme.", "I'm proud to announce that I graduated.", "**proud to** + verbe ; obtenir son diplôme → **graduate**.")
    ]
  })
];
