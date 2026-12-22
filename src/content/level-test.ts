import { PLACEMENT } from './placement.js';

/**
 * Test de niveau complet : 6 compétences, de A1 à C1.
 * Grammaire, vocabulaire, lecture et écoute : QCM adaptatifs, par blocs de 3 questions d'un même niveau.
 * Écriture et oral : une production libre, évaluée par l'IA.
 * Plusieurs versions par niveau, pour que le test du mois suivant ne repose pas les mêmes questions.
 */
export type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export const CEFR: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export type Skill = 'grammar' | 'vocab' | 'reading' | 'listening' | 'writing' | 'speaking';
export type QuizSkill = Exclude<Skill, 'writing' | 'speaking'>;
export const SKILLS: Skill[] = ['grammar', 'vocab', 'reading', 'listening', 'writing', 'speaking'];

export const SKILL_LABEL: Record<Skill, string> = {
  grammar: 'Grammaire',
  vocab: 'Vocabulaire',
  reading: 'Lecture',
  listening: 'Écoute',
  writing: 'Écriture',
  speaking: 'Oral'
};

export interface TestQuestion {
  id: string;
  prompt: string;
  /** La bonne réponse est toujours en premier ici ; les options sont mélangées à l'affichage. */
  options: string[];
  explain: string;
  /** Texte à lire (lecture). */
  text?: string;
  /** Texte lu par la voix, jamais affiché pendant le test (écoute). */
  audio?: string;
}

export const BLOCK = 3;

type Q = [prompt: string, good: string, bad: string[], explain: string];
type L = [audio: string, prompt: string, good: string, bad: string[], explain: string];
interface Passage {
  text: string;
  questions: Q[];
}

const build = (skill: QuizSkill, level: Cefr, list: Q[], extra: (i: number) => Partial<TestQuestion> = () => ({})): TestQuestion[] =>
  list.map(([prompt, good, bad, explain], i) => ({ id: `test-${skill}#${level}-${i + 1}`, prompt, options: [good, ...bad], explain, ...extra(i) }));

// ---------- Grammaire (les 6 questions du premier test + de nouvelles) ----------

const GRAMMAR_MORE: Record<Cefr, Q[]> = {
  A1: [
    ['There ___ two meeting rooms on this floor.', 'are', ['is', 'have', 'be'], 'Deux salles = pluriel → there **are**.'],
    ['He ___ like meetings.', "doesn't", ["don't", "isn't", 'not'], "Négation au présent simple avec he → **doesn't** + verbe de base."],
    ['My birthday is ___ June.', 'in', ['on', 'at', 'to'], 'Devant un mois → **in**.']
  ],
  A2: [
    ['What ___ when I called you?', 'were you doing', ['did you do', 'are you doing', 'you were doing'], 'Action en cours à un moment du passé → **were you doing**.'],
    ['This is the ___ hotel in the city.', 'cheapest', ['most cheap', 'cheaper', 'more cheap'], 'Superlatif d’un adjectif court → **the cheapest**.'],
    ["There isn't ___ milk left.", 'any', ['some', 'no', 'many'], 'Phrase négative → **any**.']
  ],
  B1: [
    ["She's the colleague ___ helped me with the report.", 'who', ['which', 'whose', 'what'], 'On parle d’une personne, sujet du verbe → **who**.'],
    ['I ___ smoke, but I stopped two years ago.', 'used to', ['use to', 'was used to', 'am used to'], 'Habitude passée qui est terminée → **used to**.'],
    ['He asked me ___ the file again.', 'to send', ['send', 'sending', 'that I send'], 'ask + personne + **to** + verbe.']
  ],
  B2: [
    ['By the time we arrived, the presentation ___ .', 'had already started', ['has already started', 'already starts', 'would already start'], 'Une action avant une autre dans le passé → past perfect : **had started**.'],
    ['You ___ have told me earlier! Now it is too late.', 'should', ['must', 'can', 'will'], 'Reproche sur le passé → **should have** + participe.'],
    ["I'm not used to ___ up so early.", 'getting', ['get', 'got', 'be getting'], 'be used to + **-ing** (to est ici une préposition).']
  ],
  C1: [
    ['Not only ___ the deadline, but they also went over budget.', 'did they miss', ['they missed', 'they did miss', 'missed they'], 'Après « Not only » en tête de phrase, on inverse → **did they miss**.'],
    ['___ I known about the delay, I would have warned the client.', 'Had', ['If', 'Have', 'Should'], '« Had I known » = « If I had known », en plus soutenu.'],
    ['The board insisted that he ___ present at the meeting.', 'be', ['is', 'was being', 'will be'], 'insist / recommend / demand that… → subjonctif : verbe de base, **be**.'],
    ["It's high time we ___ our strategy.", 'rethought', ['rethink', 'have rethought', 'will rethink'], "It's high time + prétérit, pour dire que ça aurait déjà dû être fait."],
    ['___ having little experience, she handled the crisis brilliantly.', 'Despite', ['Although', 'Even though', 'However'], 'Devant une forme en -ing → **Despite**.'],
    ['Rarely ___ such a creative campaign.', 'have I seen', ['I have seen', 'I saw', 'did I saw'], 'Adverbe négatif en tête de phrase → inversion : **have I seen**.'],
    ['He is said ___ the company in the 1990s.', 'to have founded', ['to found', 'having founded', 'that he founded'], 'Rumeur sur une action passée → is said **to have** + participe.'],
    ['I would rather you ___ this to anyone for now.', "didn't mention", ["don't mention", "won't mention", 'not mention'], 'would rather + autre personne → prétérit, même pour parler du présent.'],
    ['The report, ___ findings surprised everyone, was published in May.', 'whose', ['which', 'of which the', 'that its'], 'Possession dans une relative → **whose** + nom.']
  ]
};

const placementGrammar = (level: Cefr): Q[] =>
  PLACEMENT.filter((q) => q.level === level).map((q) => [q.prompt, q.options[q.answer], q.options.filter((_, i) => i !== q.answer), q.explain]);

// ---------- Vocabulaire ----------

const VOCAB: Record<Cefr, Q[]> = {
  A1: [
    ['« Monday » veut dire :', 'lundi', ['mardi', 'dimanche', 'mois'], '**Monday** = lundi.'],
    ['Comment dit-on « une facture » au restaurant (UK) ?', 'the bill', ['the menu', 'the note', 'the ticket'], 'Au Royaume-Uni on demande **the bill** ; aux États-Unis, the check.'],
    ['The opposite of “cheap” is:', 'expensive', ['small', 'free', 'easy'], '**expensive** = cher, le contraire de cheap.'],
    ['I ___ breakfast at 7 every day.', 'have', ['make up', 'drink', 'am'], 'On dit **have** breakfast : prendre son petit déjeuner.'],
    ['Your mother’s brother is your:', 'uncle', ['cousin', 'nephew', 'grandfather'], '**uncle** = oncle.'],
    ['« Un bureau » (le meuble) se dit :', 'a desk', ['an office', 'a chair', 'a shelf'], '**desk** = le meuble ; **office** = la pièce ou le lieu de travail.'],
    ['You sleep in a:', 'bedroom', ['kitchen', 'bathroom', 'garden'], '**bedroom** = chambre.'],
    ['« Gagner » un match se dit :', 'to win', ['to earn', 'to lose', 'to play'], 'On **win** un match, on **earn** de l’argent.'],
    ['It is cold. Put on your:', 'coat', ['shorts', 'sandals', 'sunglasses'], '**coat** = manteau.']
  ],
  A2: [
    ['Can you ___ me your pen, please? I will give it back.', 'lend', ['borrow', 'rent', 'take'], '**lend** = prêter ; borrow = emprunter.'],
    ['I missed my train, so I was:', 'late', ['early', 'on time', 'ready'], '**late** = en retard.'],
    ['We need to ___ a decision today.', 'make', ['do', 'have', 'put'], 'On dit **make** a decision, jamais do.'],
    ['« Un collègue » se dit :', 'a coworker', ['a customer', 'a supplier', 'a boss'], '**coworker** ou colleague = collègue.'],
    ['The shop gives you money back. You get a:', 'refund', ['receipt', 'discount', 'change'], '**refund** = remboursement ; receipt = ticket de caisse.'],
    ['Please fill ___ this form.', 'in', ['on', 'up to', 'at'], '**fill in** a form = remplir un formulaire.'],
    ['« Un entretien d’embauche » se dit :', 'a job interview', ['a job meeting', 'an appointment', 'an exam'], '**job interview** = entretien d’embauche.'],
    ['He is very ___ : he always says hello and helps people.', 'friendly', ['lonely', 'rude', 'lazy'], '**friendly** = sympathique.'],
    ['I am looking ___ my keys. I can’t find them.', 'for', ['after', 'at', 'to'], '**look for** = chercher ; look after = s’occuper de.']
  ],
  B1: [
    ['We need to ___ the meeting until next week. Everyone is ill.', 'postpone', ['cancel out', 'attend', 'advance'], '**postpone** = reporter à plus tard.'],
    ['« Actually » veut dire :', 'en fait', ['actuellement', 'activement', 'finalement'], 'Faux ami : **actually** = en fait ; actuellement = currently.'],
    ['Our sales have ___ by 20% this year. Great news!', 'increased', ['dropped', 'decreased', 'fallen'], '**increase** = augmenter.'],
    ['I’m calling to follow ___ on my application.', 'up', ['on', 'out', 'over'], '**follow up on** = relancer, faire le suivi.'],
    ['She is ___ for the whole marketing budget.', 'responsible', ['charged', 'reliable', 'available'], '**responsible for** = responsable de ; reliable = fiable.'],
    ['The people a campaign wants to reach are the:', 'target audience', ['stakeholders', 'staff', 'suppliers'], '**target audience** = public cible.'],
    ['He gave ___ smoking last year.', 'up', ['away', 'in', 'back'], '**give up** = arrêter, abandonner.'],
    ['Could you ___ me of the date? I forgot it.', 'remind', ['remember', 'recall', 'memorise'], '**remind** quelqu’un = lui rappeler ; remember = se souvenir.'],
    ['« Une réussite » dans un CV se dit :', 'an achievement', ['a success story', 'a chance', 'a realisation'], '**achievement** = réussite, résultat obtenu.']
  ],
  B2: [
    ['We should ___ the pros and cons before signing.', 'weigh up', ['weigh down', 'hold up', 'make out'], '**weigh up** = peser le pour et le contre.'],
    ['Eventually, they accepted our offer. « Eventually » =', 'finalement', ['éventuellement', 'immédiatement', 'rarement'], 'Faux ami : **eventually** = finalement, au bout du compte.'],
    ['The deadline is very ___ , so we must work fast.', 'tight', ['strict up', 'narrow', 'thin'], 'On dit a **tight** deadline : un délai serré.'],
    ['The new policy will ___ all employees.', 'affect', ['effect', 'infect', 'afford'], '**affect** est le verbe ; effect est le nom.'],
    ['He came ___ with a brilliant slogan.', 'up', ['out', 'over', 'along'], '**come up with** = trouver, imaginer une idée.'],
    ['Customers who stay for years show strong brand:', 'loyalty', ['awareness', 'royalty', 'reliability'], '**loyalty** = fidélité ; awareness = notoriété.'],
    ['I’d like to ___ your attention to this chart.', 'draw', ['pull', 'take', 'put'], '**draw attention to** = attirer l’attention sur.'],
    ['The results fell ___ of our expectations.', 'short', ['low', 'down', 'under'], '**fall short of** = ne pas être à la hauteur de.'],
    ['We’re all on the same ___ about the budget.', 'page', ['line', 'book', 'side up'], '**on the same page** = d’accord, sur la même longueur d’onde.']
  ],
  C1: [
    ['Her explanation was so ___ that nobody asked a question.', 'thorough', ['through', 'vague', 'throughout'], '**thorough** = complet, approfondi.'],
    ['The CEO tried to ___ the seriousness of the problem.', 'downplay', ['overtake', 'undergo', 'uphold'], '**downplay** = minimiser.'],
    ['The two studies reach ___ different conclusions.', 'strikingly', ['hardly', 'barely', 'scarcely'], '**strikingly** = de façon frappante. Les trois autres veulent dire « à peine ».'],
    ['We need to ___ the most of this opportunity.', 'make', ['take', 'do', 'get up'], '**make the most of** = profiter au maximum de.'],
    ['The project was ___ by a lack of funding.', 'hampered', ['enhanced', 'fostered', 'hammered'], '**hamper** = entraver, gêner.'],
    ['His argument is ___ : it sounds good but it is wrong.', 'misleading', ['compelling', 'straightforward', 'mistaking'], '**misleading** = trompeur ; compelling = convaincant.'],
    ['They are reluctant to change. « Reluctant » =', 'réticents', ['pressés', 'ravis', 'incapables'], '**reluctant** = réticent.'],
    ['The merger is still ___ : nothing has been signed.', 'up in the air', ['down to earth', 'over the moon', 'under the weather'], '**up in the air** = pas encore décidé.'],
    ['Her role ___ managing a team of ten.', 'entails', ['consists', 'retails', 'composes'], '**entail** = impliquer. « Consist » demanderait « of ».']
  ]
};

// ---------- Lecture : 2 textes par niveau, 3 questions chacun ----------

const READING: Record<Cefr, Passage[]> = {
  A1: [
    {
      text: 'Hi Luc,\nWelcome to the team! Your first day is Monday. Please come to the office at 9:30, not 9:00. The office is on the second floor, next to the bank. Lunch is at 12:30 and it is free on Mondays.\nSee you soon,\nEmma',
      questions: [
        ['What time does Luc start on Monday?', '9:30', ['9:00', '12:30', '2:00'], '« come to the office at **9:30**, not 9:00 ».'],
        ['Where is the office?', 'Next to the bank', ['In the bank', 'On the first floor', 'Next to a restaurant'], '« **next to the bank** » = à côté de la banque.'],
        ['On Mondays, lunch is:', 'free', ['at 9:30', 'expensive', 'closed'], '« it is **free** on Mondays » : gratuit.']
      ]
    },
    {
      text: 'CITY GYM\nOpen every day from 7 am to 10 pm. On Sundays we close at 6 pm.\nStudents pay £15 a month. Adults pay £25.\nThe swimming pool is closed this week.',
      questions: [
        ['It is Sunday, 8 pm. The gym is:', 'closed', ['open', 'free', 'full'], 'Le dimanche, elle ferme à 18 h (**6 pm**).'],
        ['How much does a student pay each month?', '£15', ['£25', '£40', '£10'], '« Students pay **£15** a month ».'],
        ['What can you NOT do this week?', 'Swim', ['Train in the morning', 'Pay', 'Come on Saturday'], '« The **swimming pool** is closed this week ».']
      ]
    }
  ],
  A2: [
    {
      text: "Last month I moved to Dublin for a six-month internship. At first, I was worried because I didn't know anyone. But my flatmates were really kind: they showed me the city and helped me open a bank account. The weather is worse than in France, but the people are friendlier than I expected. The only problem is the rent. It costs me almost half of my salary!",
      questions: [
        ['Why was the writer worried at first?', "He didn't know anybody", ["He didn't have a flat", 'He had lost his job', 'The weather was bad'], '« because I **didn’t know anyone** ».'],
        ['What did the flatmates do?', 'They helped with the bank', ['They paid the rent', 'They found him a job', 'They moved to France'], '« helped me **open a bank account** ».'],
        ['What is the main problem now?', 'The rent is too high', ['The people are unfriendly', 'The internship is too long', 'He misses France'], '« The only problem is **the rent** ».']
      ]
    },
    {
      text: 'From: Mark\nSubject: Friday\nHi all,\nWe were going to meet on Friday at 2, but Sarah has to see a client then. Can we meet on Thursday at the same time instead? Room 4 is being painted, so we will use the kitchen. Please bring your ideas for the summer campaign. If you cannot come, call me. I will not have time to read emails this week.',
      questions: [
        ['When will the new meeting be?', 'Thursday at 2', ['Friday at 2', 'Thursday at 4', 'Friday at 4'], 'Jeudi, « **at the same time** » : donc à 14 h.'],
        ['Why did the date change?', 'Sarah is not free on Friday', ['Mark is on holiday', 'Room 4 is too small', 'The client is late'], '« Sarah **has to see a client** then ».'],
        ["If you can't come, you should:", 'phone Mark', ['email Mark', 'tell Sarah', 'go to room 4'], '« **call me**. I will not have time to read emails ».']
      ]
    }
  ],
  B1: [
    {
      text: 'When Lena started her online shop, she spent most of her budget on advertising. The ads brought thousands of visitors, yet very few of them bought anything. Instead of spending more, she decided to call twenty people who had left without ordering. Most of them told her the same thing: they only discovered the delivery costs on the last page, and they felt tricked. She now shows the full price from the start. She has fewer visitors than before because she cut her ads, but her sales have doubled.',
      questions: [
        ["What was the problem with Lena's ads?", 'Visitors came but did not buy', ['Nobody saw them', 'They were too expensive to run', 'They showed the wrong product'], '« thousands of visitors, **yet very few of them bought** anything ».'],
        ['Why did people leave the site?', 'The delivery costs appeared too late', ['The products were too expensive', 'The site was too slow', 'They could not call anyone'], '« they only discovered the **delivery costs on the last page** ».'],
        ['What is true today?', 'Fewer people visit, but more buy', ['More people visit and buy', 'She spends more on ads', 'Delivery is free'], '« **fewer visitors** than before… but her **sales have doubled** ».']
      ]
    },
    {
      text: "Many companies now offer “flexible Fridays”: employees may leave at noon if their work is done. Managers say it makes their company more attractive to young graduates. However, a recent survey of our readers shows a different side. Nearly a third said they had never actually left early, because colleagues in other offices kept sending them requests. As one reader put it: “My Friday isn't flexible. It's just a normal day that I feel guilty about.”",
      questions: [
        ['With “flexible Fridays”, employees can leave early:', 'when they have finished their work', ['every week, whatever happens', 'only if they are young graduates', 'if they start at noon'], '« **if their work is done** ».'],
        ['Why do some people never leave early?', 'Other offices still need them', ['Their manager refuses', 'They like their job', 'They are paid more'], '« colleagues in other offices **kept sending them requests** ».'],
        ['The quoted reader thinks the idea is:', 'good in theory but not real', ['very relaxing', 'unfair to managers', 'useful for graduates'], 'Pour lui, c’est « **just a normal day** » avec de la culpabilité en plus.']
      ]
    }
  ],
  B2: [
    {
      text: "Brands love to claim that they “listen to their community”. In practice, listening is often reduced to counting: likes, shares, mentions. The trouble with numbers is not that they are wrong, but that they flatter us. A post that outrages people may generate as many comments as one that delights them, and a dashboard will happily add both to the same total. This is not an argument for abandoning metrics. It is an argument for reading a hundred comments, slowly, before opening the spreadsheet.",
      questions: [
        ['According to the author, the main weakness of metrics is that they:', 'hide the difference between good and bad reactions', ['are usually false', 'cost too much to collect', 'are too slow to produce'], 'Un tableau de bord additionne la colère et l’enthousiasme dans **le même total**.'],
        ['What does the author recommend?', 'Reading real comments first', ['Giving up metrics', 'Buying a better dashboard', 'Posting more often'], '« reading a hundred comments, slowly, **before** opening the spreadsheet ».'],
        ['The tone towards brands is:', 'critical', ['admiring', 'neutral', 'enthusiastic'], '« love to claim », les guillemets, « reduced to counting » : le ton est **critique**.']
      ]
    },
    {
      text: "I had always assumed that moving abroad would make me more independent. Oddly enough, it did the opposite. At home I could deal with a leaking tap, a tax form or a rude landlord without a second thought. In Leeds, I had to ask for help with all three within a fortnight. What surprised me was how little people minded. If anything, asking seemed to turn acquaintances into friends far more quickly than any party had. I have since gone back to fixing my own taps, but I have kept the habit of asking.",
      questions: [
        ['What did the writer expect before leaving?', 'To rely less on other people', ['To make friends at parties', 'To have housing problems', 'To come home quickly'], '« would make me **more independent** ».'],
        ['How did people react to requests for help?', "They didn't mind at all", ['They were annoyed', 'They were surprised', 'They asked for money'], '« how **little** people **minded** » : ça ne les dérangeait presque pas.'],
        ['What has changed for good?', 'The writer still asks for help', ['The writer never does repairs', 'The writer avoids parties', 'The writer lives alone'], '« I have **kept the habit of asking** ».']
      ]
    }
  ],
  C1: [
    {
      text: "The case for the four-day week is usually made in the language of productivity: people do as much in four days as in five, so everybody wins. It is a shrewd argument, and quite possibly a trap. If the shorter week must be earned by matching the output of the longer one, then it is not so much a gift of time as a compression of it, and the first bad quarter will be reason enough to take it back. Those who want Fridays off might do better to defend them for what they are: a different answer to the question of what work is for.",
      questions: [
        ['Why does the author call the productivity argument “a trap”?', 'It makes the free day conditional on results', ['It is based on false data', 'It only benefits managers', 'It increases the number of hours'], 'Au premier mauvais trimestre, on pourra **reprendre** ce jour : il dépend des résultats.'],
        ['“A compression of it” suggests that employees:', 'do the same work in less time', ['work fewer tasks', 'are paid less', 'get more holidays'], 'Le temps n’est pas offert, il est **comprimé** : autant de travail en moins de jours.'],
        ['What does the author suggest?', 'Defending the idea on principle', ['Giving up the idea', 'Measuring output better', 'Working longer on four days'], '« defend them **for what they are** » : une autre idée de ce à quoi sert le travail.']
      ]
    },
    {
      text: "Translators are routinely praised for being invisible, which is a curious thing to praise anyone for. The compliment implies that a good translation is a clean window: you look through it, not at it. Yet every sentence involves a choice that somebody, somewhere, will find unforgivable. To call the result transparent is to pretend that nobody chose. I suspect the metaphor survives less because it is accurate than because it is convenient: a window, after all, seldom asks to have its name on the cover, let alone to be paid for it.",
      questions: [
        ['What is the author’s main objection to the “window” image?', "It hides the translator's choices", ['It makes translations harder to read', 'It is too poetic', 'It flatters translators too much'], '« to pretend that **nobody chose** ».'],
        ['Who does the metaphor suit, according to the last sentence?', 'Those who would rather not credit or pay translators', ['Readers who dislike windows', 'Translators who want fame', 'Authors who translate themselves'], 'Une fenêtre ne demande ni son **nom sur la couverture**, ni à être **payée**.'],
        ['“Let alone” could be replaced by:', 'and even less', ['except', 'in order', 'as well as'], '**let alone** = et encore moins, sans parler de.']
      ]
    }
  ]
};

// ---------- Écoute : 6 extraits par niveau, lus par la voix de l'appareil ----------

const LISTENING: Record<Cefr, L[]> = {
  A1: [
    ["Hello, my name is Kate. I'm from Canada and I work in a hotel.", 'Where does Kate work?', 'In a hotel', ['In a hospital', 'In a school', 'In Canada'], '« I work in a **hotel** ».'],
    ['The train to London leaves at quarter past eight.', 'What time does the train leave?', '8:15', ['8:45', '7:45', '8:30'], '**quarter past** eight = 8 h 15.'],
    ["I'd like a cup of tea and a sandwich, please.", 'What does the person want?', 'Tea and a sandwich', ['Coffee and a sandwich', 'Tea and a cake', 'Only a sandwich'], '« a cup of **tea** and a **sandwich** ».'],
    ['My phone number is oh seven seven, four one three.', 'What is the number?', '077 413', ['077 430', '067 413', '077 314'], 'En anglais, le zéro se dit souvent **oh**.'],
    ["It's cold today, so take your jacket.", 'What should you take?', 'A jacket', ['An umbrella', 'A bag', 'A hat'], '« take your **jacket** ».'],
    ["My sister is thirteen and my brother is thirty.", 'How old is the brother?', '30', ['13', '3', '33'], '**thirty** (30) a l’accent au début ; thir**teen** (13), à la fin.']
  ],
  A2: [
    ["We went to the beach on Saturday, but it rained, so we had lunch in a small café instead.", 'What did they do in the end?', 'They ate in a café', ['They swam', 'They stayed at home', 'They had a picnic'], '« we had lunch in a small café **instead** » : à la place.'],
    ["Hi, it's Tom. I can't come at five. Is half past six okay for you?", 'When does Tom want to meet?', '6:30', ['5:00', '5:30', '7:30'], '**half past six** = 6 h 30.'],
    ["You can't park here, but there's a car park behind the station. It's free after seven.", 'Where can you park?', 'Behind the station', ['In front of the station', 'Here, after seven', 'Next to the park'], '« **behind** the station » = derrière.'],
    ["The blue shirt is nicer, but I'll take the white one because it's cheaper.", 'Why does she choose the white shirt?', 'It costs less', ['It is nicer', 'It is bigger', 'There is no blue one'], '« because it’s **cheaper** ».'],
    ["Sorry I'm late. I got up on time but I missed the bus and had to walk.", 'Why is he late?', 'He missed the bus', ['He got up late', 'He had an accident', 'He forgot the meeting'], '« I **missed the bus** ».'],
    ["Turn left at the bank, go past the school, and the museum is on your right.", 'Where is the museum?', 'After the school, on the right', ['Opposite the bank', 'Before the school', 'On the left'], '« go **past** the school… on your **right** ».']
  ],
  B1: [
    ["Thanks for calling. All our advisers are busy at the moment. If you'd rather not wait, leave your number and we'll call you back within the hour.", "What can you do if you don't want to wait?", 'Leave your number', ['Call back in an hour', 'Send an email', 'Go to the shop'], '« **leave your number** and we’ll call you back ».'],
    ["I was going to take the job in Manchester, but then Dublin offered me the same salary with an extra week off, so that settled it.", 'Why did she choose Dublin?', 'More holidays', ['A better salary', 'A bigger team', 'A shorter journey'], '« the same salary with **an extra week off** ».'],
    ["The presentation itself went well. It was the questions at the end that I wasn't ready for.", 'What was difficult?', 'Answering questions', ['Speaking in public', 'Preparing the slides', 'Finishing on time'], '« It was **the questions** at the end… ».'],
    ["Could you send me the figures before lunch? Actually, no rush, tomorrow morning is fine.", 'When does he need the figures?', 'Tomorrow morning', ['Before lunch', 'After lunch', 'Right now'], 'Il se corrige : « **Actually**, no rush, tomorrow morning is fine ».'],
    ["We've had twice as many visitors as last year, even though we spent less on advertising.", 'What happened this year?', 'More visitors with less advertising', ['More visitors and more advertising', 'Fewer visitors', 'The same as last year'], '**twice as many** = deux fois plus ; **even though** = bien que.'],
    ["If I'd known it was your birthday, I would've brought a cake!", 'What do we understand?', "She didn't know about the birthday", ['She brought a cake', 'It is her birthday', 'She forgot the cake at home'], "« If I'd known » : elle **ne savait pas**."]
  ],
  B2: [
    ["To be honest, I wouldn't say the launch was a failure. It just didn't live up to what we'd promised the client.", 'What does the speaker mean?', 'The results were below expectations', ['The launch was cancelled', 'The client was delighted', 'The launch failed completely'], "**not live up to** = ne pas être à la hauteur de."],
    ["I see where you're coming from, but I'm afraid the budget just won't stretch that far.", 'The speaker is:', 'refusing politely', ['agreeing', 'asking for more details', 'complaining about a mistake'], '« I see where you’re coming from, **but I’m afraid**… » : un refus poli.'],
    ["He's supposed to be running the meeting, but he hasn't even read the brief. I might as well do it myself.", 'How does the speaker feel?', 'Annoyed', ['Grateful', 'Nervous', 'Proud'], '« supposed to », « hasn’t even » et « I might as well do it myself » montrent son **agacement**.'],
    ["We ended up going with the second agency, not because they were cheaper, but because they'd clearly done their homework.", 'Why did they choose the second agency?', 'It was better prepared', ['It was cheaper', 'It was their second meeting', 'It was closer'], '**do one’s homework** = s’être bien préparé.'],
    ["You should have seen her face when I told her. She'd been convinced they were going to turn her down.", 'What happened to her?', 'She was accepted', ['She was rejected', 'She refused an offer', 'She lost her job'], '**turn down** = refuser. Elle était persuadée d’être refusée, et sa surprise montre le contraire.'],
    ["Unless we hear back by noon, we'll have to assume they're not interested and move on.", 'What happens if there is no answer by noon?', 'They will look elsewhere', ['They will call again', 'They will wait another day', 'They will lower the price'], '**unless** = sauf si ; **move on** = passer à autre chose.']
  ],
  C1: [
    ["I'm not saying the report is wrong. I'm saying that whoever wrote it had made up their mind long before they looked at the data.", 'What is the speaker criticising?', 'The author was biased', ['The data is false', 'The report is too long', 'The report came too late'], '« had **made up their mind** long before » : la conclusion était décidée d’avance.'],
    ["She's hardly what you'd call a team player, but when things go south, she's the one you want in the room.", 'What does the speaker think of her?', 'Difficult, but excellent in a crisis', ['Friendly but not useful', 'Good with teams', 'Always absent when needed'], '**hardly** = guère ; **go south** = mal tourner.'],
    ["Granted, the numbers look good. But strip out the one-off contract and we've barely grown at all.", 'What is the real situation?', 'Growth is very weak', ['Growth is excellent', 'The contract was lost', 'The numbers are missing'], '**strip out** = retirer ; **one-off** = exceptionnel ; **barely** = à peine.'],
    ["Had it not been for Priya's phone call, we'd have walked straight into that one.", 'What did Priya do?', 'She helped them avoid a mistake', ['She made a mistake', 'She called too late', 'She walked into the room'], '**Had it not been for** = sans. Grâce à son appel, ils ont évité le piège.'],
    ["By all means bring it up at the meeting, just don't hold your breath.", 'What does the speaker expect?', 'Nothing will change', ['The meeting will be cancelled', 'The idea will be accepted', 'The meeting will be long'], "**don't hold your breath** = n'y compte pas trop."],
    ["It's not so much the money that bothers me as the fact that nobody thought to mention it.", 'What bothers the speaker most?', 'Not having been told', ['The cost', 'Being badly paid', 'Forgetting to mention it'], '**not so much A as B** = moins A que B. Ce qui gêne : que **personne n’ait prévenu**.']
  ]
};

const passages = (level: Cefr): TestQuestion[] =>
  READING[level].flatMap((p, k) => p.questions.map(([prompt, good, bad, explain], i) => ({ id: `test-reading#${level}-${k * BLOCK + i + 1}`, prompt, options: [good, ...bad], explain, text: p.text })));

const each = (fn: (l: Cefr) => TestQuestion[]) => Object.fromEntries(CEFR.map((l) => [l, fn(l)])) as Record<Cefr, TestQuestion[]>;

export const QUIZ_BANK: Record<QuizSkill, Record<Cefr, TestQuestion[]>> = {
  grammar: each((l) => build('grammar', l, [...placementGrammar(l), ...GRAMMAR_MORE[l]])),
  vocab: each((l) => build('vocab', l, VOCAB[l])),
  reading: each(passages),
  listening: each((l) =>
    build('listening', l, LISTENING[l].map(([, p, g, b, e]) => [p, g, b, e] as Q), (i) => ({ audio: LISTENING[l][i][0] }))
  )
};

/** Les 3 questions d'un niveau pour la version `form` du test (0, 1, 2… : une version par test passé). */
export function questionBlock(skill: QuizSkill, level: Cefr, form: number): TestQuestion[] {
  const bank = QUIZ_BANK[skill][level];
  const start = (((form * BLOCK) % bank.length) + bank.length) % bank.length;
  return bank.slice(start, start + BLOCK);
}

// ---------- Productions libres (évaluées par l'IA) ----------

export interface OpenPrompt {
  id: string;
  skill: 'writing' | 'speaking';
  /** Ce que Luc doit faire, en français. */
  brief: string;
  /** La question, en anglais. */
  en: string;
  hint: string;
}

const open = (skill: OpenPrompt['skill'], n: number, brief: string, en: string, hint: string): OpenPrompt => ({ id: `${skill}-${n}`, skill, brief, en, hint });

/** Écriture : une consigne par version. */
export const WRITING_PROMPTS: OpenPrompt[] = [
  open('writing', 1, "Écris un message à Emma, ta future collègue à l'étranger. Présente-toi, raconte ce que tu fais en ce moment, une expérience passée, et ce que tu espères de ce départ.", 'Write to Emma, your future colleague abroad: who you are, what you do now, one past experience, and what you hope for.', '60 à 150 mots. Écris avec tes mots, sans traducteur.'),
  open('writing', 2, "Raconte un projet ou un travail dont tu es fier : ce que tu devais faire, ce qui a été difficile, et ce que tu ferais autrement aujourd'hui.", 'Describe a project you are proud of: your task, what was difficult, and what you would do differently today.', '60 à 150 mots. Écris avec tes mots, sans traducteur.'),
  open('writing', 3, "Donne ton avis : faut-il passer moins de temps sur les réseaux sociaux ? Explique pourquoi, avec un exemple personnel, et dis ce que tu comptes changer ou garder.", 'Give your opinion: should we spend less time on social media? Explain why, with a personal example, and say what you plan to change or keep.', '60 à 150 mots. Écris avec tes mots, sans traducteur.')
];

/** Oral : deux questions par version, une facile puis une plus ouverte. */
export const SPEAKING_PROMPTS: [OpenPrompt, OpenPrompt][] = [
  [
    open('speaking', 1, 'Présente-toi : ton prénom, ta ville, tes études, tes loisirs.', 'Tell me about yourself.', 'Parle 20 à 40 secondes.'),
    open('speaking', 2, "Pourquoi veux-tu travailler à l'étranger, et qu'est-ce qui te fait un peu peur ?", 'Why do you want to work abroad, and what worries you about it?', 'Parle 30 à 60 secondes. Donne des raisons et un exemple.')
  ],
  [
    open('speaking', 3, 'Raconte une journée normale au travail ou en cours.', 'Describe a normal day at work or at school.', 'Parle 20 à 40 secondes.'),
    open('speaking', 4, 'Raconte un problème que tu as rencontré dans un projet et comment tu l’as réglé.', 'Tell me about a problem you had in a project and how you solved it.', 'Parle 30 à 60 secondes. Commence par le contexte, puis la solution.')
  ],
  [
    open('speaking', 5, 'Raconte ton week-end dernier et ce que tu vas faire le week-end prochain.', 'What did you do last weekend, and what are you going to do next weekend?', 'Parle 20 à 40 secondes.'),
    open('speaking', 6, 'Une marque te demande si elle doit travailler avec des influenceurs. Que lui conseilles-tu ?', 'A brand asks you if it should work with influencers. What would you advise?', 'Parle 30 à 60 secondes. Donne le pour, le contre et ton avis.')
  ]
];

export const OPEN_PROMPT_BY_ID: Record<string, OpenPrompt> = Object.fromEntries([...WRITING_PROMPTS, ...SPEAKING_PROMPTS.flat()].map((p) => [p.id, p]));
