import { fill, mcq, ord, tr, type Draft } from './build.js';

/**
 * Série 2 « Pour aller plus loin » de chaque unité de grammaire.
 * Identifiants à part (« unité#x1 », « unité#x2 »…) : la série 1 peut encore grandir sans rien décaler.
 * Ici aussi, n'ajoute de nouveaux exercices qu'à la FIN d'une liste.
 */
export const EXTRA: Record<string, Draft[]> = {
  // ---------- A1 ----------
  'to-be': [
    mcq('My colleagues ___ very friendly.', ['is', 'are', 'am'], 1, "My colleagues = they (pluriel) → **are**."),
    mcq('Comment dit-on « J’ai froid » ?', ['I have cold.', 'I am cold.', 'I do cold.'], 1, "Le froid, la faim, la peur se disent avec **be** : I **am** cold."),
    fill('___ your sister at home today?', 'is', "Question avec be : on inverse. Your sister = she → **Is** your sister…?"),
    tr('Nous ne sommes pas prêts.', ["we aren't ready", 'we are not ready', "we're not ready"], "Négation de be : **are not** (aren't). Pas de « do »."),
    ord('Est-ce que tes clients sont contents ?', 'Are your clients happy?', "Question avec be : **Are** + sujet + adjectif.")
  ],
  articles: [
    mcq('She works in ___ European company.', ['a', 'an', '(rien)'], 0, "European se prononce « you-ropean » : son de consonne → **a** European."),
    mcq('It takes ___ hour by train.', ['a', 'an', 'the'], 1, "Le **h** de hour est muet : on entend une voyelle → **an** hour."),
    fill('I bought a jacket. ___ jacket is blue.', 'the', "La deuxième fois, on sait de quelle veste on parle → **the**."),
    tr('Les chiens sont intelligents. (en général)', ['dogs are intelligent', 'dogs are smart', 'dogs are clever'], "Une généralité au pluriel → **pas d'article** : Dogs are…"),
    mcq('He is ___ best designer in the agency.', ['a', 'an', 'the'], 2, "Il n'y a qu'un « meilleur » → **the** best.")
  ],
  'plurals-this': [
    mcq('There are three ___ in the office.', ['womans', 'womens', 'women'], 2, "Pluriel irrégulier : woman → **women**."),
    fill('Look at ___ people over there! (là-bas, pluriel)', 'those', "Loin + pluriel → **those**. People est un pluriel."),
    mcq('The ___ are on the shelf.', ['boxs', 'boxes', 'boxies'], 1, "Après x, s, sh, ch → **-es** : boxes."),
    tr('Ces photos sont magnifiques. (près de moi)', ['these photos are beautiful', 'these pictures are beautiful', 'these photos are gorgeous', 'these photos are wonderful'], "Près + pluriel → **these**. L'adjectif ne prend pas de -s."),
    ord('Cette idée est meilleure que celles-là.', 'This idea is better than those.', "**This** + singulier (près), **those** = celles-là (loin, pluriel).")
  ],
  'present-simple': [
    mcq('My manager ___ to London every month.', ['fly', 'flies', 'flys'], 1, "he/she/it → -s. Consonne + y → **-ies** : flies."),
    fill('The shop ___ (close) at 8 pm.', 'closes', "The shop = it → verbe + **-s** : closes."),
    mcq('Water ___ at 100 degrees.', ['boils', 'is boiling', 'boil'], 0, "Une vérité générale → **présent simple** : boils."),
    tr('Elle étudie le marketing à Strasbourg.', ['she studies marketing in strasbourg'], "she + study → **studies** (y devient ies). Devant une ville : **in**."),
    ord('Mes parents habitent près de la mer.', 'My parents live near the sea.', "My parents = they → pas de **-s** : live. « Près de » = near, sans « of ».")
  ],
  'do-does': [
    mcq('What time ___ the meeting start?', ['do', 'does', 'is'], 1, "The meeting = it → **does** + verbe de base."),
    fill("He ___ eat meat. (négation)", ["doesn't", 'does not'], "he → **doesn't** + verbe de base (eat, sans -s)."),
    mcq('Do your friends speak French? — Yes, they ___ .', ['speak', 'do', 'are'], 1, "Réponse courte : on reprend l'auxiliaire → Yes, they **do**."),
    tr("Est-ce qu'elle parle espagnol ?", ['does she speak spanish'], "**Does** + she + verbe de base : speak, sans -s."),
    ord("Pourquoi est-ce que tu n'aimes pas cette idée ?", "Why don't you like this idea?", "Mot interrogatif + **don't** + sujet + verbe.")
  ],
  pronouns: [
    mcq('Is this your phone? — Yes, it’s ___ .', ['my', 'mine', 'me'], 1, "Sans nom derrière → **mine** (le mien). my + nom."),
    fill('Can you help ___ ? We are lost.', 'us', "Complément de « we » → **us**."),
    mcq('The company changed ___ logo.', ["it's", 'its', 'their is'], 1, "Possession d'une chose → **its**, sans apostrophe. it's = it is."),
    tr('Je lui ai parlé (à lui) hier.', ['i talked to him yesterday', 'i spoke to him yesterday', 'i spoke with him yesterday', 'i talked with him yesterday'], "« lui » (un homme), complément → **him**. Et on dit talk **to** someone."),
    ord('Leur bureau est plus grand que le nôtre.', 'Their office is bigger than ours.', "**their** + nom ; **ours** = le nôtre, sans nom.")
  ],
  'there-is': [
    mcq('___ any questions?', ['Is there', 'Are there', 'There are'], 1, "questions = pluriel, et c'est une question → **Are there**."),
    fill("There isn't ___ coffee left.", 'any', "Phrase négative → **any**."),
    mcq('There ___ a lot of people at the event yesterday.', ['was', 'were', 'are'], 1, "people = pluriel, hier → There **were**."),
    tr("Il y a un problème avec l'imprimante.", ['there is a problem with the printer', "there's a problem with the printer"], "« Il y a » + singulier → **There is**."),
    ord('Il n’y a pas assez de chaises dans la salle.', "There aren't enough chairs in the room.", "chairs = pluriel → There **aren't**. « assez de » = enough.")
  ],
  'present-continuous': [
    mcq('Shh! The boss ___ on the phone.', ['talks', 'is talking', 'talk'], 1, "Ça se passe maintenant → **is talking**."),
    fill('We ___ (work) from home this week.', ['are working', "'re working"], "Situation temporaire (this week) → **are working**."),
    mcq('I ___ what you mean.', ['am understanding', 'understand', 'understands'], 1, "understand, know, want, like décrivent un état → **pas de -ing**."),
    tr("Qu'est-ce que tu fais ? (en ce moment)", ['what are you doing', 'what are you doing now', 'what are you doing right now'], "Action en cours → What **are** you **doing**?"),
    ord('Elle ne travaille pas aujourd’hui.', "She isn't working today.", "Négation : **isn't** + -ing.")
  ],
  can: [
    mcq('She can ___ three languages.', ['speaks', 'to speak', 'speak'], 2, "can + **verbe de base**, sans to et sans -s."),
    fill("Sorry, I ___ hear you. The line is bad. (négation)", ["can't", 'cannot'], "Impossibilité → **can't**. On l'utilise avec hear, see, feel."),
    mcq('Au téléphone, plus poli que « Can you… » :', ['Do you repeat, please?', 'Could you repeat, please?', 'You can repeat, please?'], 1, "**Could you…?** est la version polie de Can you…?"),
    tr("Est-ce que je peux utiliser ton ordinateur ?", ['can i use your computer', 'could i use your computer', 'may i use your computer', 'can i use your laptop', 'could i use your laptop'], "Permission → **Can I** + verbe de base."),
    ord('Il sait nager mais il ne sait pas conduire.', "He can swim but he can't drive.", "« savoir faire » = **can**, pas « know ».")
  ],
  'prepositions-time': [
    mcq('I start my new job ___ 5 January.', ['in', 'on', 'at'], 1, "Une date précise → **on**."),
    fill("Let's meet ___ noon.", 'at', "Une heure précise, noon ou midnight → **at**."),
    mcq('We were in Dublin ___ Easter.', ['at', 'in', 'on'], 0, "Une fête, une période courte → **at** Easter, **at** Christmas."),
    tr('Je suis né en juillet.', ['i was born in july'], "Un mois → **in**. « Je suis né » = I **was** born."),
    ord('La réunion est le lundi matin.', 'The meeting is on Monday morning.', "Un jour, même avec « matin » → **on**.")
  ],
  'wh-questions': [
    mcq('___ is that woman? — She’s our new client.', ['Who', 'What', 'Which'], 0, "On parle d'une personne → **Who**."),
    mcq('___ bag is this? — It’s mine.', ["Who's", 'Whose', 'Who'], 1, "À qui → **Whose** + nom. Who's = who is."),
    fill('How ___ do you go to the gym? — Twice a week.', 'often', "La réponse est une fréquence → How **often**."),
    tr("Pourquoi est-ce qu'il est en retard ?", ['why is he late'], "Why + **is** + sujet. Avec be, pas de do."),
    ord('Combien de temps dure le vol ?', 'How long does the flight take?', "Une durée → **How long** + does + sujet + take.")
  ],
  'prepositions-place': [
    mcq('Our office is ___ the third floor.', ['in', 'at', 'on'], 2, "Un étage → **on** the third floor."),
    mcq('I met her ___ a conference.', ['at', 'on', 'to'], 0, "Un événement → **at** a conference, at a party."),
    fill('The café is ___ to the bank. (à côté)', 'next', "à côté de → **next to**."),
    tr('Je suis à la maison.', ["i'm at home", 'i am at home', "i'm home", 'i am home'], "à la maison → **at home**, sans « the »."),
    ord('Il y a un miroir sur le mur.', 'There is a mirror on the wall.', "Une surface, même verticale → **on**.")
  ],
  // ---------- A2 ----------
  'past-simple': [
    fill('She ___ (leave) the company in 2024.', 'left', "leave → **left**. En 2024 : moment terminé."),
    mcq('How long ___ the flight last night?', ['did', 'was', 'were'], 1, "Avec be au passé, the flight = it → **was**."),
    fill('I ___ (think) it was a good idea.', 'thought', "think → **thought** (irrégulier)."),
    tr('Ils ont dépensé tout le budget.', ['they spent the whole budget', 'they spent all the budget', 'they spent the entire budget'], "spend → **spent**. dépenser = spend."),
    ord('J’ai commencé mon alternance il y a deux ans.', 'I started my apprenticeship two years ago.', "« il y a » + durée → durée + **ago**, avec le prétérit.")
  ],
  'past-did': [
    mcq('Who ___ you at the airport? — My flatmate.', ['did meet', 'met', 'did met'], 1, "who est le sujet : **pas de did** → Who met you?"),
    fill('Did they ___ (win) the pitch?', 'win', "Après did → **verbe de base** : win, pas won."),
    mcq('Did you enjoy the film? — No, I ___ .', ["didn't", "wasn't", "don't"], 0, "Réponse courte avec l'auxiliaire du passé → **didn't**."),
    tr("À quelle heure est-ce que tu es arrivé ?", ['what time did you arrive', 'when did you arrive', 'at what time did you arrive', 'what time did you get here', 'what time did you get there'], "**did** + sujet + verbe de base : arrive."),
    ord('Pourquoi n’ont-ils pas répondu au client ?', "Why didn't they reply to the client?", "Why + **didn't** + sujet + verbe. répondre à = reply **to**.")
  ],
  comparatives: [
    mcq('This is ___ interesting article I have read this year.', ['the more', 'the most', 'most'], 1, "Superlatif d'un adjectif long → **the most** interesting."),
    fill('The earlier we start, the ___ (soon) we finish.', 'sooner', "Plus… plus… → **the** + comparatif, **the** + comparatif."),
    mcq('Rent is ___ in Dublin than in Strasbourg.', ['much higher', 'more higher', 'very higher'], 0, "« beaucoup plus » → **much** + comparatif. Jamais very ou more devant -er."),
    tr('Ce projet est moins cher que le premier.', ['this project is less expensive than the first one', 'this project is cheaper than the first one', 'this project is less expensive than the first', 'this project is cheaper than the first'], "moins → **less** + adjectif long + than."),
    ord('Son anglais devient de mieux en mieux.', 'Her English is getting better and better.', "« de plus en plus » → comparatif **and** comparatif.")
  ],
  future: [
    mcq('The plane ___ at 6:45 tomorrow morning.', ['leaves', 'will leaves', 'is leave'], 0, "Un horaire officiel (train, avion) → **présent simple**."),
    fill("I'll call you when I ___ (arrive).", 'arrive', "Après **when** au futur, l'anglais met le **présent**, jamais will."),
    mcq('What ___ this weekend? (projets)', ['do you do', 'are you doing', 'will you doing'], 1, "Projets déjà organisés → **présent continu**."),
    tr('Je pense que ça va marcher.', ['i think it will work', "i think it'll work", "i think it's going to work", 'i think it is going to work', 'i think that it will work'], "Prévision avec I think → **will** (going to passe aussi)."),
    ord('Nous n’allons pas renouveler le contrat.', 'We are not going to renew the contract.', "Décision déjà prise → **be going to** au négatif.")
  ],
  quantifiers: [
    mcq('We have ___ time, so let’s be quick.', ['a little', 'little', 'few'], 1, "**little** sans « a » = presque pas. a little = un peu, c'est positif."),
    fill('There are too ___ tabs open.', 'many', "tabs se compte → too **many**."),
    mcq('___ of the team works remotely.', ['Most', 'The most', 'Many'], 0, "« la plupart de » → **Most** of the… (sans the devant most)."),
    tr("J'ai trop de travail.", ['i have too much work', "i've got too much work"], "work est indénombrable → too **much**."),
    ord('Il nous reste très peu de places.', 'We have very few seats left.', "seats se compte → **few**. « il nous reste » = we have… **left**.")
  ],
  frequency: [
    mcq('How ___ do you check your emails?', ['often', 'many', 'usually'], 0, "La fréquence → **How often**."),
    ord('Nous nous voyons deux fois par mois.', 'We see each other twice a month.', "deux fois = **twice**, « par mois » = **a** month. Ça se met en fin de phrase."),
    mcq('Choisis la phrase correcte :', ['I have never tried it.', 'I never have tried it.', 'I have tried never it.'], 0, "L'adverbe se glisse **entre** have et le participe."),
    tr('Je mange rarement au restaurant.', ['i rarely eat out', 'i rarely eat at a restaurant', 'i rarely eat at restaurants', 'i rarely eat in restaurants', 'i seldom eat out', 'i rarely eat at the restaurant'], "**rarely** se place avant le verbe."),
    fill('She hardly ___ complains. (presque jamais)', 'ever', "presque jamais → **hardly ever**.")
  ],
  modals: [
    mcq('Passengers ___ show their passport at the gate.', ['must', 'should to', 'have'], 0, "Règle officielle → **must** + verbe de base."),
    fill("You ___ eat so much sugar. (conseil, négation)", ["shouldn't", 'should not'], "Conseil négatif → **shouldn't** + verbe de base."),
    mcq('Did you ___ wait long?', ['have to', 'had to', 'must'], 0, "Après did, base verbale → **have to**. must n'a pas de passé."),
    tr('Nous ne devons pas partager ce fichier. (interdit)', ["we mustn't share this file", 'we must not share this file', "we can't share this file", 'we cannot share this file'], "Interdiction → **mustn't**. don't have to voudrait dire « pas obligé »."),
    ord('Est-ce que je devrais lui écrire maintenant ?', 'Should I write to him now?', "Conseil en question : **Should** + sujet + verbe, sans do.")
  ],
  'possessive-s': [
    mcq('My ___ office is upstairs. (un seul patron)', ["boss's", "bosses'", 'boss'], 0, "Un seul possesseur → **'s**, même si le mot finit par s : boss's."),
    mcq('The ___ toys are everywhere.', ["childrens'", "children's", 'childrens'], 1, "Pluriel sans -s (children) → **'s**."),
    fill("I need a two ___ break. (week, avec apostrophe)", ["weeks'", 'weeks’'], "Une durée prend aussi le génitif : two weeks**'** break."),
    tr('La voiture de mes parents est rouge.', ["my parents' car is red"], "Possesseur au pluriel en -s → **s'** : my parents' car."),
    ord('Le frère de Paul travaille à Londres.', "Paul's brother works in London.", "Possesseur + 's + chose possédée, sans « the ».")
  ],
  'phrasal-verbs': [
    mcq('Can you ___ me up at the airport?', ['take', 'pick', 'look'], 1, "aller chercher quelqu'un → **pick up**."),
    mcq('Choisis la phrase correcte :', ['Turn off it, please.', 'Turn it off, please.', 'Turn it, off please.'], 1, "Avec un **pronom**, on le met au milieu : turn **it** off."),
    fill("We've run ___ of coffee. (plus de café)", 'out', "ne plus avoir de → **run out of**."),
    mcq('They put ___ the launch until March.', ['off', 'on', 'up'], 0, "repousser → **put off** (= postpone)."),
    ord('J’ai hâte de vous rencontrer.', 'I look forward to meeting you.', "**look forward to** + verbe en **-ing**.")
  ],
  // ---------- B1 ----------
  'present-perfect': [
    mcq('This is the first time I ___ sushi.', ['eat', 'have eaten', 'am eating'], 1, "« C'est la première fois que » → **present perfect**, alors que le français met le présent."),
    fill('How many emails have you ___ (send) today?', 'sent', "Today n'est pas fini → present perfect : have… **sent**."),
    mcq('Where is Sam? — He ___ to the bank. He’ll be back soon.', ['has been', 'has gone', 'went been'], 1, "Il y est encore → **has gone**. has been = il en est revenu."),
    tr("Est-ce que tu as déjà vécu à l'étranger ?", ['have you ever lived abroad'], "Expérience de vie, en question → Have you **ever** + participe."),
    ord('Ils viennent de signer le contrat.', 'They have just signed the contract.', "« venir de » → have **just** + participe passé.")
  ],
  'for-since': [
    mcq('I haven’t seen her ___ the conference.', ['for', 'since', 'from'], 1, "Un point de départ → **since**."),
    mcq('It’s been two years ___ we launched the brand.', ['since', 'for', 'that'], 0, "« ça fait… que » → It's been… **since**."),
    fill('He worked in Paris ___ five years, then he moved to Cork.', 'for', "Une durée → **for**. C'est fini, donc prétérit."),
    tr("Je la connais depuis l'école.", ['i have known her since school', "i've known her since school"], "know est un état → **have known**, + **since** + point de départ."),
    ord('Depuis combien de temps habites-tu ici ?', 'How long have you lived here?', "Depuis combien de temps → **How long** + have + sujet + participe.")
  ],
  'past-continuous': [
    fill('While I ___ (wait), I read the brief.', 'was waiting', "**While** + action en cours → was waiting."),
    mcq('What ___ at 9 last night?', ['did you do', 'were you doing', 'have you done'], 1, "Action en cours à un moment précis du passé → **were you doing**."),
    mcq('She ___ her keys while she was running.', ['lost', 'was losing', 'has lost'], 0, "Action courte pendant l'action longue → **prétérit** : lost."),
    tr('Il pleuvait quand nous sommes arrivés.', ['it was raining when we arrived', 'it was raining when we got there', 'it was raining when we got here'], "Décor → **was raining** ; événement → **arrived**."),
    ord('Je ne faisais pas attention.', "I wasn't paying attention.", "« faire attention » = **pay** attention. Négation : wasn't + -ing.")
  ],
  'first-conditional': [
    mcq('We won’t get the contract ___ we lower our price.', ['if', 'unless', 'when'], 1, "**unless** = à moins que, sauf si."),
    fill("I'll wait here until you ___ (come) back.", 'come', "Après until, when, as soon as → **présent**, pas will."),
    mcq('If you heat ice, it ___ .', ['melts', 'would melt', 'melted'], 0, "Vérité générale → présent **des deux côtés**."),
    tr("Appelle-moi si tu as besoin d'aide.", ['call me if you need help', 'call me if you need any help', 'call me if you need some help', 'phone me if you need help'], "Impératif + if + **présent**."),
    ord('Si le client accepte, nous commencerons lundi.', 'If the client agrees, we will start on Monday.', "if + **présent**, will + verbe. the client = it/he → agree**s**.")
  ],
  relatives: [
    mcq('That’s the woman ___ son works with me.', ['who', 'whose', 'which'], 1, "« dont le fils » (possession) → **whose**."),
    mcq('Quel mot est impossible ici ? The book ___ I bought is great.', ['what', 'which', 'that'], 0, "**what** ne reprend jamais un nom. On dit which, that, ou rien."),
    fill('Is there a café ___ I can work?', 'where', "Un lieu → **where**."),
    tr('Je ne comprends pas ce que tu dis.', ["i don't understand what you say", "i don't understand what you're saying", "i don't understand what you are saying"], "« ce que » → **what**, pas « that »."),
    ord('Le collègue à qui j’ai parlé est irlandais.', 'The colleague I talked to is Irish.', "La préposition va **à la fin** et who peut disparaître : the colleague I talked **to**.")
  ],
  passive: [
    mcq('The new logo ___ by an Irish studio last year.', ['designed', 'was designed', 'is designed'], 1, "Passé + passif → **was** + participe."),
    fill('The results will ___ announced tomorrow.', 'be', "Passif au futur → will **be** + participe."),
    mcq('The bug ___ yet.', ["hasn't been fixed", "hasn't fixed", "isn't fixed been"], 0, "Passif au present perfect → has **been** + participe."),
    tr('On parle anglais ici.', ['english is spoken here'], "Le « on » français se rend souvent par un **passif** : English **is spoken**."),
    ord('On m’a dit d’attendre ici.', 'I was told to wait here.', "« On m'a dit » → **I was told**. La personne devient sujet.")
  ],
  'gerund-infinitive': [
    mcq('She suggested ___ the budget.', ['to review', 'reviewing', 'review'], 1, "suggest + **-ing**."),
    mcq('He refused ___ the invoice.', ['paying', 'to pay', 'pay'], 1, "refuse + **to** + verbe."),
    fill('Thank you for ___ (help) me.', 'helping', "Après une préposition (for) → **-ing**."),
    tr("Je n'ai pas les moyens d'acheter une voiture.", ["i can't afford to buy a car", 'i cannot afford to buy a car', "i can't afford a car", 'i cannot afford a car'], "avoir les moyens de → can afford **to** + verbe."),
    ord('Ça vaut la peine d’essayer.', "It's worth trying.", "**be worth** + -ing.")
  ],
  'used-to': [
    mcq('Did you ___ play an instrument?', ['used to', 'use to', 'using to'], 1, "Après did, base verbale → **use to**, sans d."),
    mcq('I’m used to ___ early. (j’ai l’habitude)', ['get up', 'getting up', 'got up'], 1, "**be used to** + -ing = avoir l'habitude. À ne pas confondre avec used to + verbe."),
    fill('There ___ to be a cinema here.', 'used', "Il y avait avant (plus maintenant) → There **used to** be."),
    tr("Avant, je détestais l'anglais.", ['i used to hate english'], "État du passé qui a changé → **used to** + verbe."),
    ord('Tu vas t’habituer à l’accent.', 'You will get used to the accent.', "s'habituer à → **get used to** + nom ou -ing.")
  ],
  'modals-probability': [
    mcq('The lights are off. They ___ be at home.', ["mustn't", "can't", 'might'], 1, "Déduction négative presque sûre → **can't be**. mustn't = interdiction."),
    mcq('Take a jacket. It ___ be cold tonight.', ['might', 'must to', 'can'], 0, "C'est possible, pas sûr → **might**."),
    fill("You've worked all day. You ___ be exhausted.", 'must', "Déduction presque sûre → **must** be."),
    tr('Il est peut-être en réunion.', ['he might be in a meeting', 'he may be in a meeting', 'he could be in a meeting', 'maybe he is in a meeting', "maybe he's in a meeting", 'perhaps he is in a meeting', "perhaps he's in a meeting"], "peut-être → **might / may / could** + be."),
    ord('Elle ne viendra peut-être pas à la soirée.', 'She might not come to the party.', "Négation : **might not** + verbe de base.")
  ],
  // ---------- B2 ----------
  'conditionals-2-3': [
    mcq('What ___ if you lost your job?', ['will you do', 'would you do', 'did you do'], 1, "if + prétérit (lost) → **would**."),
    fill("If I had saved more, I ___ (can) have travelled. (1 mot)", 'could', "« j'aurais pu » → **could** have + participe."),
    mcq('___ I known, I would have helped. (soutenu)', ['Had', 'If', 'Have'], 0, "À l'écrit, on peut supprimer if et inverser : **Had I known**…"),
    tr("Qu'est-ce que tu ferais à ma place ?", ['what would you do if you were me', 'what would you do in my place', 'what would you do in my position', 'what would you do in my shoes'], "à ma place → if you **were me**, ou in my shoes."),
    ord('Si nous avions eu plus de temps, nous aurions gagné.', 'If we had had more time, we would have won.', "Plus-que-parfait de have → **had had**. Conditionnel passé → would have won.")
  ],
  'reported-speech': [
    mcq('« Don’t open it! » → She told me ___ it.', ["don't open", 'not to open', 'to not opened'], 1, "Ordre négatif rapporté → **not to** + verbe."),
    fill("« Send it now. » → He asked me ___ send it immediately.", 'to', "Demande rapportée → ask someone **to** + verbe."),
    mcq('« I saw her yesterday. » → He said he had seen her ___ .', ['yesterday', 'the day before', 'tomorrow'], 1, "Le repère change aussi : yesterday → **the day before**."),
    tr("Elle m'a demandé si j'étais disponible.", ['she asked me if i was available', 'she asked me whether i was available', 'she asked if i was available', 'she asked me if i was free'], "Question oui/non → **if / whether** + ordre normal."),
    ord('Il a promis de rappeler le client.', 'He promised to call the client back.', "**promise to** + verbe. call back se sépare : call the client **back**.")
  ],
  linkers: [
    mcq('Take notes ___ you forget something.', ['in case', 'unless', 'despite'], 0, "au cas où → **in case** + présent."),
    fill('Sales are up in Spain, ___ they are falling in Italy. (alors que, w…)', ['whereas', 'while'], "Contraste entre deux faits → **whereas** ou while."),
    mcq('We moved the date ___ everyone could attend.', ['so that', 'because of', 'in order'], 0, "But + sujet + verbe → **so that**. in order demande to + verbe."),
    tr("Malgré mes efforts, je n'ai pas réussi.", ["despite my efforts, i didn't succeed", "in spite of my efforts, i didn't succeed", 'despite my efforts, i failed', 'in spite of my efforts, i failed', "despite my efforts, i didn't manage"], "malgré + nom → **despite** / in spite of."),
    ord('Même si c’est cher, ça vaut le coup.', "Even though it's expensive, it's worth it.", "**Even though** + sujet + verbe.")
  ],
  'present-perfect-continuous': [
    mcq('Your eyes are red. ___ ?', ['Did you cry', 'Have you been crying', 'Do you cry'], 1, "Trace visible d'une activité récente → **have been + -ing**."),
    mcq('I ___ three reports this morning.', ['have been writing', 'have written', 'am writing'], 1, "On compte le résultat (three) → present perfect **simple**."),
    fill('She has ___ working on this since May.', 'been', "have/has + **been** + -ing."),
    tr("Ça fait une heure que j'attends.", ["i've been waiting for an hour", 'i have been waiting for an hour', "i've been waiting for one hour", 'i have been waiting for one hour'], "Activité qui dure encore → **have been waiting for**."),
    ord('Ils cherchent un appartement depuis des mois.', 'They have been looking for a flat for months.', "Activité + durée → **have been looking**… **for** months.")
  ],
  'modals-past': [
    mcq('I can’t find my wallet. I ___ left it at the café.', ['must have', 'should have', 'must'], 0, "Déduction sur le passé → **must have** + participe."),
    mcq('You ___ have told me! I was worried.', ['should', 'must', 'can'], 0, "Reproche → **should have** + participe."),
    fill("He can't ___ finished already. It's too early.", 'have', "Impossible au passé → can't **have** + participe."),
    tr("J'aurais dû t'écouter.", ['i should have listened to you', "i should've listened to you"], "j'aurais dû → **should have** + participe. écouter = listen **to**."),
    ord('Nous aurions pu rater le train.', 'We could have missed the train.', "aurions pu → **could have** + participe.")
  ],
  wish: [
    mcq('I wish I ___ harder at school.', ['worked', 'had worked', 'would work'], 1, "Regret sur le passé → wish + **had** + participe."),
    mcq('I wish you ___ interrupting me!', ['stopped to', 'would stop', 'will stop'], 1, "Agacement, on veut que l'autre change → wish + **would**."),
    fill('If ___ I had more time!', 'only', "Si seulement → **If only** + prétérit."),
    tr("Dommage que je ne parle pas allemand. (I wish…)", ['i wish i spoke german', 'i wish i could speak german'], "Regret sur le présent → wish + **prétérit**, et la phrase devient positive."),
    ord('Si seulement je l’avais su plus tôt.', 'If only I had known earlier.', "Regret sur le passé → If only + **had known**.")
  ]
};
