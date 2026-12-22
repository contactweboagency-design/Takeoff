import { blocks, cloze, gap, photo, q, read, reply, speech, talk } from './build.js';

/** Examen blanc 2 : 45 questions d'écoute + 45 de lecture, un peu plus difficile. */
export const MOCK2 = blocks('mock2', [
  photo('chef', 'A cook is stirring a pot.', ['A cook is washing the dishes.', 'A cook is serving a customer.', 'Vegetables are being delivered.'], "**stir** = remuer, **a pot** = une casserole."),
  photo('busstop', 'People are waiting at a bus stop.', ['People are getting off a bus.', 'A bus is stopped in traffic.', 'People are crossing the road.'], "Ils **attendent** : aucun bus sur l'image, donc « getting off » et « a bus is » sont faux."),
  photo('bookshelf', 'A woman is reaching for a book.', ['A woman is paying for a book.', 'Some shelves are being assembled.', 'A woman is reading at a table.'], "**reach for** = tendre la main vers."),

  reply('Who’s going to replace Ms Adler when she retires?', 'They haven’t decided yet.', ['Two new tyres.', 'At the end of the year.'], "**Who** → « ce n'est pas encore décidé ». Piège : tyres / retires."),
  reply('How long will the renovation take?', 'At least three months.', ['It’s fifteen metres.', 'By the contractor.'], "**How long** peut être une durée ou une longueur : ici, une **durée**."),
  reply('Would you mind closing the window?', 'Not at all.', ['Yes, it’s mine.', 'The store closes at six.'], "**Would you mind** = est-ce que ça te dérange → « pas du tout » = je le fais."),
  reply('I can’t open the attachment you sent me.', 'Let me send it again as a PDF.', ['The shop opens at nine.', 'I’m very attached to it.'], "C'est une **affirmation** : la réponse propose une solution."),
  reply('Weren’t you supposed to be in Berlin today?', 'My trip was cancelled.', ['Yes, I suppose it is.', 'By an early train.'], "« Tu n'étais pas censé être à Berlin ? » → explication."),
  reply('Which supplier did we choose in the end?', 'The one from Leeds.', ['Until the end of May.', 'More office supplies.'], "**Which** → **the one** from… Piège : supplier / supplies."),
  reply('Do you know if the bank is open on Saturdays?', 'Only in the morning.', ['On the river bank.', 'I opened it already.'], "Question indirecte : la vraie question porte sur le samedi."),
  reply('Why don’t we invite the interns to the dinner?', 'I’ve already asked them.', ['Because it was cold.', 'It’s an internal memo.'], "**Why don't we** = une suggestion, pas une cause !"),
  reply('How was the candidate’s portfolio?', 'I haven’t had a chance to look at it.', ['On the first floor.', 'By portable phone.'], "Réponse indirecte : « je n'ai pas eu le temps de regarder »."),
  reply('Has anyone turned in the survey results?', 'Check with Naomi.', ['Turn left at the corner.', 'It resulted in a tie.'], "« Vois avec Naomi » = je ne sais pas, elle sait. **turn in** = rendre."),
  reply('The shuttle leaves from the north exit, right?', 'It used to, but not anymore.', ['Yes, turn right.', 'It was an exciting trip.'], "« Avant oui, plus maintenant » : **used to**. Piège : right (n'est-ce pas / droite)."),
  reply('Are we printing the programme in colour?', 'That depends on the budget.', ['A light blue shirt.', 'About sixty pages.'], "Ni oui ni non : « ça **dépend** du budget »."),

  talk(`W: Hello, Mr Farrell. I'm calling about the article you're writing for our magazine. How is it going?
M: Well, I've interviewed two of the three chefs, but the third one keeps postponing.
W: We go to print on the twentieth. Could you do it with only two?
M: I'd rather not. She's the most interesting of the three. Can you give me until the fifteenth?
W: All right, but if she cancels again, we'll run it without her. And don't forget the photos.`, [
    q('Who most likely is the man?', 'A journalist', ['A chef', 'A photographer', 'A printer'], "« the **article you're writing** », « I've interviewed » : un journaliste."),
    q('What is causing a delay?', 'An interview keeps being postponed.', ['The photos are missing.', 'The printer is broken.', 'The magazine is too long.'], "« the third one **keeps postponing** »."),
    q('What does the woman say she will do if the chef cancels again?', 'Publish the article without her', ['Cancel the article', 'Find a new writer', 'Delay the magazine'], "« we'll **run it without her** » : run = publier.")
  ]),
  talk(`M: The figures for our loyalty programme are in. Fewer than one in ten members used their points last year.
W: That's disappointing. Do they even know they have points?
M: Apparently not. When we surveyed them, most people said they'd forgotten about it.
W: Then the programme isn't the problem. The communication is. What if we sent a reminder each time someone reached a hundred points?
M: I like it. It's simple, and we already have their email addresses.`, [
    q('What are the speakers discussing?', 'A customer loyalty programme', ['A staff survey', 'A price increase', 'A new website'], "« our **loyalty programme** » = programme de fidélité."),
    q('What did the survey show?', 'Members had forgotten about the programme.', ['Members wanted cheaper products.', 'Members disliked emails.', 'Members had too many points.'], "« most people said they'd **forgotten about it** »."),
    q('What does the woman propose?', 'Sending automatic messages', ['Ending the programme', 'Giving more points', 'Creating a new card'], "« What if we sent a **reminder** each time… »")
  ]),
  talk(`W: Hi, I'm here to pick up my car. The name's Osei. It was in for new brakes.
M: Yes, the brakes are done. But while we were working on it, we noticed that two of your tyres are badly worn.
W: Is it dangerous?
M: Not yet, but I wouldn't take it on the motorway in the rain. We could change them today for a hundred and eighty pounds.
W: I'm driving to Scotland tomorrow, so I'd better have it done. Can I wait here?
M: Sure, it'll take about forty minutes. There's a café next door.`, [
    q('Where are the speakers?', 'At a garage', ['At a car rental agency', 'At a café', 'At a train station'], "**brakes** (freins), **tyres** (pneus), pick up my car : un garage."),
    q('What additional problem did the man find?', 'Some tyres are in poor condition.', ['The brakes are missing.', 'A window is broken.', 'The engine is too hot.'], "« two of your tyres are **badly worn** » = très usés."),
    q('Why does the woman accept the offer?', 'She has a long trip tomorrow.', ['It is free of charge.', 'She wants to sell the car.', 'She has no time today.'], "« I'm **driving to Scotland tomorrow**, so I'd better have it done ».")
  ]),
  talk(`M: Leila, congratulations! I heard you got the transfer to the Toronto office.
W: Thanks! I'm thrilled, although I'm a bit stressed about finding somewhere to live.
M: When do you start?
W: On the first of September. The company pays for a hotel for two weeks, but after that I'm on my own.
M: You should talk to Greg in accounting. He lived there for five years, and I think his sister rents out rooms.
W: Really? I'll go and see him right now.`, [
    q('Why does the man congratulate the woman?', 'She is moving to another office.', ['She bought a house.', 'She got married.', 'She won a contract.'], "« you got the **transfer** to the Toronto office »."),
    q('What is the woman worried about?', 'Accommodation', ['The language', 'The weather', 'Her salary'], "« finding **somewhere to live** » → accommodation = logement."),
    q('Why should the woman speak to Greg?', 'He may know someone with rooms to rent.', ['He organises the transfers.', 'He is moving to Toronto too.', 'He works at a hotel.'], "« I think **his sister rents out rooms** »."),
  ]),
  talk(`W: Welcome to Fairmont Library. How can I help?
M: I'd like to borrow a camera. I heard that you lend equipment now.
W: We do, but you need to be a member, and it's limited to three days.
M: I've been a member for years. Here's my card.
W: Hmm, it expired in June. It's no problem, I can renew it if you have proof of address.
M: Would an electricity bill on my phone be all right?
W: That's fine.`, [
    q('What does the man want to do?', 'Borrow some equipment', ['Return a book', 'Apply for a job', 'Buy a camera'], "« I'd like to **borrow** a camera ». borrow = emprunter, lend = prêter."),
    q('What is the problem?', 'His card is no longer valid.', ['The camera is broken.', 'The library is closing.', 'He forgot his phone.'], "« it **expired** in June »."),
    q('What will the man show the woman?', 'A bill', ['A passport', 'A photograph', 'A receipt for the camera'], "« an **electricity bill** on my phone ».")
  ]),
  talk(`M: I've just read the reviews of our summer menu. The vegetable curry is a huge success.
W: I'm not surprised. We run out of it almost every night.
M: On the other hand, hardly anybody orders the fish. We throw away a lot of it.
W: Let's take it off the menu, then. We could offer a second vegetarian dish instead.
M: Good thinking. I'll ask the kitchen for ideas, and we can taste them on Monday, when we're closed.`, [
    q('Where do the speakers most likely work?', 'At a restaurant', ['At a fish market', 'At a cooking school', 'At a farm'], "**menu**, **orders**, **the kitchen** : un restaurant."),
    q('What is said about the fish dish?', 'Few customers choose it.', ['It is too spicy.', 'It is sold out every night.', 'It is the cheapest dish.'], "« **hardly anybody** orders the fish » = presque personne."),
    q('What will happen on Monday?', 'New dishes will be tasted.', ['The restaurant will reopen.', 'A chef will be hired.', 'Fish will be delivered.'], "« we can **taste them** on Monday ».")
  ]),

  speech('Voicemail', `Hi Jonas, it's Meredith from Human Resources.
I'm looking at your leave request for the last two weeks of August.
The problem is that both Karim and Lucy are away then too, and we need at least one person on the support desk.
Could you possibly take the first two weeks instead?
If not, come and see me before Thursday, and we'll try to work something out.`, [
    q('Why is the speaker calling?', 'To discuss a holiday request', ['To offer a promotion', 'To announce a training course', 'To invite him to a party'], "« your **leave request** » = demande de congés."),
    q('What is the problem?', 'Too many colleagues will be absent.', ['The form is incomplete.', 'The office will be closed.', 'The support desk is moving.'], "« Karim and Lucy are **away then too** »."),
    q('What does the speaker suggest?', 'Choosing different dates', ['Working from home', 'Hiring a replacement', 'Asking Karim for help'], "« Could you possibly take the **first two weeks instead**? »")
  ]),
  speech('Conference speaker', `Good morning, and thank you for coming so early.
When I opened my first shop, I made every mistake you can imagine. I ordered too much, I hired too fast, and I never listened to my customers.
Eighteen months later, I was bankrupt.
Today, I'd like to talk about what I learned from that failure, because it's the reason my second company now has stores in eleven countries.
There'll be time for questions at the end, so please write them down as we go along.`, [
    q('What is the main topic of the talk?', 'Learning from mistakes', ['Opening an online shop', 'Travelling abroad', 'Hiring young people'], "« what I **learned from that failure** »."),
    q('What happened to the speaker’s first shop?', 'It failed.', ['It was sold for a high price.', 'It expanded to eleven countries.', 'It was destroyed by a fire.'], "« I was **bankrupt** » = en faillite. Les onze pays, c'est la deuxième entreprise."),
    q('What are listeners asked to do?', 'Write down their questions', ['Turn off their phones', 'Introduce themselves', 'Move to the front'], "« please **write them down** ».")
  ], 'B'),
  speech('News report', `And now for local news. The Queen's Bridge will finally reopen to traffic next Monday, two months later than planned.
Engineers discovered unexpected damage during the works, which explains the delay.
City officials say the bridge is now safe for at least fifty years.
To celebrate, it will be open to pedestrians only this Sunday, with live music and food stalls.
Drivers are advised to use the tunnel until then.`, [
    q('Why did the works take longer than expected?', 'Additional damage was found.', ['The city ran out of money.', 'The weather was bad.', 'Engineers were on strike.'], "« Engineers discovered **unexpected damage** »."),
    q('What will happen on Sunday?', 'People will be able to walk on the bridge.', ['The tunnel will close.', 'Cars will use the bridge.', 'A new bridge will be announced.'], "« open to **pedestrians only** » = piétons."),
    q('What should drivers do until Monday?', 'Take the tunnel', ['Use the bridge slowly', 'Stay at home', 'Take the bus'], "« Drivers are advised to **use the tunnel** ».")
  ]),
  speech('Trainer', `All right, everyone, before we open the doors, a few reminders for today's sale.
First, all items with a red sticker are thirty percent off, but the ones with a blue sticker are full price.
Second, we don't exchange sale items, so tell customers before they pay.
Finally, it's going to be busy, so take your breaks in turns: team A at eleven, team B at noon.
And please smile. It's going to be a long day, but the staff party tonight will be worth it!`, [
    q('Who is the speaker addressing?', 'Shop employees', ['Customers', 'Journalists', 'Party guests'], "« before we **open the doors** », « tell customers » : des vendeurs."),
    q('What is true about items with a red sticker?', 'They are discounted.', ['They are full price.', 'They can be exchanged.', 'They are sold out.'], "« red sticker are **thirty percent off** »."),
    q('What will take place this evening?', 'A staff event', ['A second sale', 'A training course', 'An inventory'], "« the **staff party** tonight ».")
  ]),

  gap('By the time the auditors arrived, we ___ all the files.', 'had prepared', ['have prepared', 'prepare', 'will prepare'], "**By the time** + prétérit → action antérieure au **past perfect**.", 'past-perfect'),
  gap('The board insisted that the proposal ___ revised.', 'be', ['is', 'was being', 'been'], "insist that + **base verbale** : be.", 'subjunctive-rather'),
  gap('Ms Grant is responsible for ___ new employees.', 'training', ['train', 'to train', 'trained'], "Préposition (for) + **-ing**.", 'gerund-infinitive'),
  gap('The results were ___ better than we had expected.', 'far', ['very', 'more', 'so'], "bien meilleurs → **far** / much + comparatif. Jamais very.", 'comparatives'),
  gap('___ having little experience, she was offered the position.', 'Despite', ['Although', 'However', 'Whereas'], "Suivi de **-ing** → Despite.", 'linkers'),
  gap('The factory has reduced its energy ___ by a quarter.', 'consumption', ['consume', 'consumer', 'consuming'], "its + (energy) + **nom** : la consommation. consumer = consommateur."),
  gap('Not only ___ the deadline, but they also stayed within budget.', 'did they meet', ['they met', 'they did meet', 'met they'], "Not only en tête → **inversion** : did they meet.", 'inversion'),
  gap('Our contract is due to ___ at the end of the month.', 'expire', ['expired', 'expiring', 'expiry'], "be due **to** + verbe de base : arriver à échéance."),
  gap('Several items on the invoice ___ incorrectly priced.', 'were', ['was', 'has been', 'is'], "Le sujet est **Several items** (pluriel), pas invoice → were."),
  gap('Please complete the form in ___ and return it to reception.', 'full', ['fully', 'fill', 'fullness'], "Expression figée : **in full** = entièrement."),
  gap('The new guidelines will take ___ on 1 July.', 'effect', ['affect', 'place of', 'part'], "**take effect** = entrer en vigueur. affect est un verbe."),
  gap('We need someone ___ can speak at least two languages.', 'who', ['which', 'whose', 'what'], "Une personne, sujet de can → **who**.", 'relatives'),
  gap('The seminar has been postponed ___ further notice.', 'until', ['by', 'since', 'within'], "**until further notice** = jusqu'à nouvel ordre."),
  gap('Mr Baker had his presentation ___ by a colleague.', 'checked', ['check', 'to check', 'checking'], "**have** + objet + **participe passé** : faire vérifier.", 'causatives'),
  gap('Staff members may work remotely, ___ they inform their manager.', 'provided that', ['in spite of', 'due to', 'as well as'], "à condition que + sujet + verbe → **provided that**.", 'mixed-conditionals'),

  cloze({ kind: 'E-mail', title: 'Subject: Your application', body: ['Dear Ms Benali,', 'Thank you for your interest in the position of Junior Copywriter. We were very [1] by your portfolio, in particular your campaign for the city museum.', 'We would like to invite you to an interview on 12 May at our London office. [2] If you are unable to travel, we can arrange a video call [3].', 'During the interview, you will be asked to complete a short writing exercise. There is no need to prepare anything, but please bring [4] of your work that you are proud of.', 'Kind regards, Oliver Marsh'] }, [
    q('Trou [1]', 'impressed', ['impressive', 'impressing', 'impression'], "On décrit ce que **ressentent** les gens → **-ed** : impressed. impressive décrit la chose."),
    q('Trou [2]', 'We will, of course, cover your travel costs.', ['The museum is closed on Mondays.', 'Your application has been rejected.', 'We no longer have an office in London.'], "La phrase d'avant parle de venir à Londres, celle d'après de **travel** : on parle du trajet."),
    q('Trou [3]', 'instead', ['however', 'although', 'despite'], "à la place, en fin de phrase → **instead**."),
    q('Trou [4]', 'a piece', ['some pieces of', 'any', 'much'], "« **a piece** of your work **that** you are proud of » : une réalisation. work est indénombrable, on compte avec a piece of.", 'quantifiers')
  ]),
  cloze({ kind: 'Communiqué', title: 'Norvane opens in Lisbon', body: ['Norvane, the Danish furniture brand, [1] its first store in Portugal next month. The 900-square-metre shop will be located in the centre of Lisbon.', '“Portugal has always been one of our [2] markets online,” said CEO Mette Dahl. “Opening a store was the natural next step.” [3]', 'The company, [4] was founded in 1987, currently operates 64 stores in nine countries.'] }, [
    q('Trou [1]', 'will be opening', ['opened', 'has opened', 'would have opened'], "**next month** → futur. will be + -ing pour un projet déjà organisé.", 'future-2'),
    q('Trou [2]', 'strongest', ['strongly', 'strength', 'strengthen'], "one of our + **superlatif** + nom pluriel.", 'comparatives'),
    q('Trou [3]', 'The store is expected to create about forty jobs.', ['Furniture can be difficult to clean.', 'The Danish language is hard to learn.', 'Ms Dahl left the company in 1987.'], "Une info logique sur **l'ouverture du magasin**. Les autres phrases n'ont pas de lien."),
    q('Trou [4]', 'which', ['who', 'that', 'whose'], "Information en plus entre virgules, une entreprise → **which**. that est interdit après une virgule.", 'relatives-2')
  ]),

  read([{ kind: 'SMS', title: 'Parcel service', body: ['Your parcel 88-204 could not be delivered today because nobody was home. It is now waiting at the Elm Street pick-up point. Please collect it within ten days and bring some identification. After that, it will be returned to the sender.'] }], [
    q('Why was the parcel not delivered?', 'The person was not at home.', ['The address was wrong.', 'The parcel was damaged.', 'The driver was late.'], "« because **nobody was home** »."),
    q('What will happen after ten days?', 'The parcel will be sent back.', ['The parcel will be destroyed.', 'A new delivery will be made.', 'A fee will be charged.'], "« it will be **returned to the sender** » = l'expéditeur.")
  ]),
  read([{ kind: 'Conversation (messages)', title: 'Équipe événementiel', body: ['Hugo Lam (14:10): Bad news. The outdoor cinema people say there’s an 80% chance of rain tomorrow night.', 'Fiona Shaw (14:12): Can we move it inside? What about the school gym?', 'Hugo Lam (14:13): I called. It’s free, but it only holds 120. We’ve sold 150 tickets.', 'Fiona Shaw (14:15): Then let’s do two screenings. One at seven, one at half past nine.', 'Hugo Lam (14:16): That could work. I’ll ask the ticket holders to choose.', 'Fiona Shaw (14:17): I’m on it. I have the mailing list open.'] }], [
    q('What is the problem with the original plan?', 'The weather is expected to be bad.', ['Not enough tickets were sold.', 'The film is not available.', 'The gym is already booked.'], "« an **80% chance of rain** »."),
    q('Why can’t everyone go to the gym at the same time?', 'It is too small.', ['It closes at seven.', 'It is too expensive.', 'It has no screen.'], "« it **only holds 120** » pour 150 billets."),
    q('At 14:17, what does Ms Shaw mean by “I’m on it”?', 'She will contact the ticket holders herself.', ['She is already at the gym.', 'She is on the mailing list.', 'She does not agree.'], "**I'm on it** = je m'en occupe.")
  ]),
  read([{ kind: 'Lettre', title: 'Northern Museums Trust', body: ['Dear Dr Adeyemi,', 'On behalf of the Northern Museums Trust, I would like to thank you for your generous donation of forty photographs taken by your grandfather in the 1930s.', 'Our specialists have examined the collection and believe that it is of great historical value. Several pictures show the old harbour before it was destroyed, and we have no other images of it. After careful restoration, which should take about six months, the photographs will be displayed in our Leeds gallery.', 'We would be honoured if you would say a few words at the opening evening next spring. My assistant will contact you shortly to discuss possible dates.', 'Yours sincerely,', 'Margaret Lowe, Director'] }], [
    q('What is the main purpose of the letter?', 'To thank someone for a gift', ['To request a payment', 'To sell some photographs', 'To complain about a delay'], "« **thank you for your generous donation** »."),
    q('Why are the photographs important?', 'They show a place that no longer exists.', ['They were taken by a famous artist.', 'They are the oldest in the museum.', 'They are in perfect condition.'], "« the old harbour **before it was destroyed** »."),
    q('What will happen before the exhibition?', 'The pictures will be restored.', ['The harbour will be rebuilt.', 'The gallery will be sold.', 'Dr Adeyemi will take new photos.'], "« After careful **restoration** »."),
    q('What is Dr Adeyemi invited to do?', 'Give a short speech', ['Join the staff', 'Restore the pictures', 'Choose a new director'], "« **say a few words** at the opening evening ».")
  ]),
  read([{ kind: 'Article', title: 'The second life of office chairs', body: ['When a bank renovates its headquarters, what happens to three thousand chairs? Until recently, most of them were thrown away. Belfast start-up Reseat has built a business on the answer.', 'The company collects used furniture for free, repairs it in its own workshop and sells it to small businesses at around 60 percent of the original price. “Large firms save the cost of disposal, small firms get quality furniture, and nothing is wasted,” explains co-founder Niamh Doran.', 'The idea was not an instant success. In the first year, customers were reluctant to buy second-hand products. Ms Doran’s solution was to offer a five-year guarantee, longer than that of many new chairs. Orders tripled within months.', 'Reseat employs 28 people, half of whom had been unemployed for over a year. A second workshop is planned in Glasgow.'] }], [
    q('What does Reseat do?', 'It repairs and sells used furniture.', ['It designs new offices.', 'It lends money to small firms.', 'It rents chairs to banks.'], "« collects used furniture…, **repairs** it… and **sells** it »."),
    q('Why do large firms work with Reseat?', 'They avoid paying for disposal.', ['They get new chairs.', 'They receive a guarantee.', 'They become owners of the company.'], "« Large firms **save the cost of disposal** » : se débarrasser des meubles coûte cher."),
    q('The word “reluctant” in paragraph 3 is closest in meaning to', 'unwilling', ['excited', 'unable', 'quick'], "**reluctant** = réticent → unwilling (pas disposé à)."),
    q('How did the company increase its sales?', 'By offering a long guarantee', ['By lowering its prices', 'By opening in Glasgow', 'By advertising on television'], "« to offer a **five-year guarantee**… Orders tripled »."),
  ]),
  read([
    { kind: 'Programme', title: 'Digital Marketing Day, Bristol: Thursday 18 June', body: ['9:30 Keynote: The end of cookies (Main Hall), Prof. Ellen Voss', '11:00 Workshop A: Writing for short videos (Room 2), Jamal Reid', '11:00 Workshop B: Reading your data (Room 5), Ines Costa', '12:30 Lunch', '14:00 Panel: Brands and influencers (Main Hall)', '15:30 Workshop A, repeated (Room 2), Jamal Reid', 'Workshops are limited to 25 participants. Please sign up at the welcome desk.'] },
    { kind: 'E-mail', title: 'From: Pavel Horak. To: Sunita Rao', body: ['Hi Sunita,', 'My train only arrives in Bristol at half past ten, so I will miss Professor Voss. Could you take notes for me?', 'I’d like to attend both workshops. I’ll start with the one on data and catch the other one in the afternoon. Could you sign me up when you get there? They fill up quickly.', 'I have to leave right after that to catch my train at 17:15. See you at lunch!', 'Pavel'] }
  ], [
    q('Which session will Mr Horak miss?', 'The keynote', ['The panel', 'Workshop B', 'Lunch'], "Il arrive à 10 h 30 ; la conférence du Prof. Voss est à **9 h 30**."),
    q('Where will Mr Horak be at 11:00?', 'In Room 5', ['In Room 2', 'In the Main Hall', 'On a train'], "« I'll start with the one **on data** » → Workshop B, **Room 5**. Il faut croiser les deux textes."),
    q('Who will lead the last session he attends?', 'Jamal Reid', ['Ines Costa', 'Ellen Voss', 'Sunita Rao'], "L'après-midi, il suit Workshop A, répété à 15 h 30 par **Jamal Reid**."),
    q('What does Mr Horak ask Ms Rao to do at the welcome desk?', 'Register him for workshops', ['Collect his train ticket', 'Order his lunch', 'Meet Professor Voss'], "« Could you **sign me up** when you get there? »"),
    q('What is suggested about the workshops?', 'They are popular.', ['They are expensive.', 'They are only for students.', 'They take place online.'], "« They **fill up quickly** » et sont limités à 25 personnes.")
  ]),
  read([{ kind: 'Garantie', title: 'Kettle warranty', body: ['This product is guaranteed for two years from the date of purchase. The guarantee does not cover damage caused by incorrect use or by hard water. To make a claim, return the kettle to the store with the original receipt. Do not try to repair it yourself, as this will cancel the guarantee.'] }], [
    q('What must a customer bring to make a claim?', 'Proof of purchase', ['The original box', 'A photo of the kettle', 'A repair bill'], "« with the original **receipt** » → proof of purchase = preuve d'achat."),
    q('What will cancel the guarantee?', 'Attempting to repair the product', ['Using it every day', 'Buying it online', 'Waiting one year'], "« Do not try to **repair it yourself**, as this will cancel the guarantee »."),
    q('How long does the guarantee last?', 'Two years', ['One year', 'Five years', 'For life'], "« guaranteed for **two years** »."),
  ]),
  read([{ kind: 'Panneau', title: 'Staff car park', body: ['Permit holders only between 7 a.m. and 6 p.m. Visitors may park here in the evening and at weekends. Vehicles without a permit will be removed at the owner’s expense.'] }], [
    q('When may visitors use the car park?', 'On Saturday morning', ['On Monday at noon', 'On Friday at 9 a.m.', 'Never'], "« Visitors may park here in the evening and **at weekends** ».")
  ])
]);
