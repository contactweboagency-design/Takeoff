import { blocks, cloze, gap, photo, q, read, reply, speech, talk } from './build.js';

/** Examen blanc 1 : 45 questions d'écoute + 45 de lecture. */
export const MOCK1 = blocks('mock1', [
  photo('handshake', 'Two people are shaking hands.', ['Two people are exchanging documents.', 'A man is waving from a window.', 'Two people are sitting side by side.'], "**shake hands** = se serrer la main."),
  photo('ladder', 'A man is painting a wall.', ['A man is hanging a picture.', 'A ladder is lying on the floor.', 'A man is carrying a bucket outside.'], "Il est sur l'échelle et **peint** le mur. L'échelle est debout, pas posée au sol (lying)."),
  photo('boats', 'Some boats are tied to a dock.', ['Passengers are boarding a ferry.', 'A boat is sailing under a bridge.', 'Some people are fishing from a pier.'], "**tied to a dock** = amarrés à un quai. Il n'y a personne sur l'image."),

  reply('Where is the nearest post office?', 'Just across the street.', ['By express mail.', 'It closes at five.'], "**Where** → un lieu : juste en face."),
  reply('How many people are coming to the workshop?', 'About thirty, I think.', ['It’s a shop for workers.', 'Next Wednesday.'], "**How many** → un nombre."),
  reply('Could you send me the sales figures?', 'Sure, I’ll do it after lunch.', ['She bought a statue.', 'They’re on sale.'], "**Could you** → une demande : on accepte. Piège : sale / sales."),
  reply('Isn’t Mr Tanaka in charge of this project?', 'Not anymore. It’s Linda now.', ['There’s no extra charge.', 'The projector is new.'], "**in charge of** = responsable de. « Plus maintenant, c'est Linda »."),
  reply('What did you think of the candidate?', 'She seemed very experienced.', ['On a hard chair.', 'I’ll have the same.'], "**What did you think of** → une opinion."),
  reply('Do you want to meet in person or online?', 'Whichever is easier for you.', ['Yes, I met him.', 'The line is busy.'], "Question avec or → « ce qui t'arrange le mieux » (**whichever**)."),
  reply('Why isn’t the heating on?', 'It’s being repaired.', ['It was a long meeting.', 'Put it on the desk.'], "« Il est en réparation » : cause sans because. Piège : heating / meeting."),
  reply('When will the packages be delivered?', 'They should be here by noon.', ['To the third floor.', 'He lives nearby.'], "**When** → by noon (d'ici midi)."),
  reply('Let’s order some food for the team.', 'Good idea. How about pizza?', ['In alphabetical order.', 'The team won.'], "**Let's** → une suggestion. Piège : order (commander / ordre)."),
  reply('Whose jacket is this?', 'I think it’s Peter’s.', ['It’s quite warm.', 'He’s at the gym.'], "**Whose** = à qui → génitif : Peter's."),
  reply('Have you finished reading the contract?', 'I’m on the last page.', ['A red cover.', 'Yes, I contacted them.'], "Réponse indirecte : « j'en suis à la dernière page » = presque."),
  reply('How do I get to the conference centre?', 'I can give you a lift.', ['It starts at ten.', 'About two hundred seats.'], "**give a lift** = déposer en voiture : une aide pour y aller."),

  talk(`M: Hi, Grace. I just saw the schedule for the trade fair. Our stand is right next to the entrance!
W: I know, it's great. But it means we'll have many more visitors than last year. Two people won't be enough.
M: You're right. Shall I ask Tom and Priya to join us?
W: Priya is on leave that week. Ask Tom, and I'll check with the interns.
M: OK. We also need more brochures. I'll call the printer this afternoon.`, [
    q('What are the speakers preparing for?', 'A trade fair', ['A job interview', 'A holiday', 'An office move'], "« the schedule for the **trade fair** » = salon professionnel."),
    q('What is the woman concerned about?', 'The number of staff', ['The location of the stand', 'The cost of the event', 'The date of the event'], "« Two people **won't be enough** »."),
    q('What will the man do this afternoon?', 'Contact a printer', ['Meet the interns', 'Go on leave', 'Design a stand'], "« I'll **call the printer** this afternoon ».")
  ]),
  talk(`W: Hello, I have a reservation under the name Walsh. Two nights.
M: Welcome, Ms Walsh. I see you booked a standard room, but we've had a problem with the plumbing on that floor.
W: Oh no. Do you have anything else?
M: Yes, we've moved you to a suite with a sea view, at no extra cost.
W: That's wonderful! Is breakfast still included?
M: It is. It's served from seven to ten on the terrace.`, [
    q('Where does the conversation take place?', 'At a hotel', ['At a restaurant', 'At a travel agency', 'At a plumbing company'], "**reservation**, **nights**, **suite** : un hôtel."),
    q('Why did the man change the room?', 'There was a technical problem.', ['The woman asked for a view.', 'The woman arrived late.', 'The room was too small.'], "« a problem with the **plumbing** » = plomberie."),
    q('What does the woman ask about?', 'Breakfast', ['Parking', 'The swimming pool', 'Internet access'], "« Is **breakfast** still included? »")
  ]),
  talk(`M: Dr Lind's office, good morning.
W: Hi, I have an appointment tomorrow at three, but something has come up at work. Could I move it?
M: Let me see. We have a slot on Thursday at nine or on Friday at half past four.
W: I start work at eight thirty on Thursdays, so Friday would be better.
M: Friday it is. Please arrive ten minutes early, as we need to update your file.`, [
    q('Why is the woman calling?', 'To reschedule an appointment', ['To cancel a delivery', 'To ask for test results', 'To apply for a job'], "« Could I **move** it? » → reschedule = reporter."),
    q('When will the woman come?', 'On Friday at 4:30', ['On Thursday at 9:00', 'Tomorrow at 3:00', 'On Friday at 9:00'], "« Friday at **half past four** » puis « Friday it is »."),
    q('Why should she arrive early?', 'Her information must be updated.', ['The office closes early.', 'Parking is difficult.', 'She has to pay first.'], "« we need to **update your file** » = dossier.")
  ]),
  talk(`W: Alex, have you looked at the feedback on our new app?
M: Yes. People love the design, but many say it takes too long to open.
W: That worries me. If it's slow, they'll simply delete it.
M: The developers think the images are too heavy. They can fix it, but it will take about ten days.
W: Then let's delay the advertising campaign until it's done. There's no point in attracting people to a slow app.`, [
    q('What do users dislike about the app?', 'It is slow to start.', ['It is ugly.', 'It is expensive.', 'It has too many ads.'], "« it **takes too long to open** »."),
    q('What is causing the problem?', 'The size of the images', ['A lack of developers', 'Old telephones', 'A bad internet connection'], "« the **images are too heavy** »."),
    q('What does the woman decide to do?', 'Postpone a campaign', ['Hire a new designer', 'Delete the app', 'Lower the price'], "« let's **delay** the advertising campaign » → postpone.")
  ]),
  talk(`M: Excuse me, is this the platform for the 10:15 to Cardiff?
W: It was, but it's been changed. It now leaves from platform six.
M: Oh, thanks. I wouldn't have noticed. Is it on time?
W: The board says it's running twelve minutes late, so you have time to get a coffee.
M: Good, because I haven't bought my ticket yet. Where are the machines?
W: By the main entrance, next to the newsagent's.`, [
    q('What has changed?', 'The platform', ['The destination', 'The ticket price', 'The type of train'], "« It now leaves from **platform six** »."),
    q('What does the woman say about the train?', 'It is delayed.', ['It is full.', 'It has been cancelled.', 'It has already left.'], "« it's **running twelve minutes late** »."),
    q('What does the man need to do?', 'Buy a ticket', ['Collect his luggage', 'Meet a friend', 'Buy a newspaper'], "« I **haven't bought my ticket** yet ».")
  ]),
  talk(`W: Raj, the client called. They want the video in Spanish as well.
M: In Spanish? The deadline is Friday! We'd need a translator and a new voice.
W: I told them it would cost extra, and they agreed. They also accepted a new deadline: next Wednesday.
M: That changes everything. I know a freelance translator in Madrid. She's fast and reliable.
W: Great. Send me her rates, and I'll add them to the quote.`, [
    q('What does the client want?', 'Another version of a video', ['A lower price', 'A shorter video', 'A meeting in Madrid'], "« They want the video **in Spanish as well** »."),
    q('What did the client agree to?', 'Paying more', ['Coming to the office', 'Finding a translator', 'Changing the voice'], "« it would **cost extra**, and they agreed »."),
    q('What does the woman ask the man to send?', "A freelancer's prices", ['A finished video', 'A list of clients', 'A travel plan'], "« Send me her **rates** » = tarifs.")
  ]),

  speech('Announcement', `Good afternoon, passengers. This is the captain speaking.
We're now beginning our descent into Copenhagen, where the local time is ten past four.
The weather is cloudy, with a temperature of eight degrees.
Because of strong winds, the landing may be a little bumpy, so please return to your seats and fasten your seat belts.
Passengers connecting to Oslo should go directly to gate B12.`, [
    q('Who is speaking?', 'A pilot', ['A tour guide', 'A weather reporter', 'A security guard'], "« This is the **captain** speaking »."),
    q('What are passengers asked to do?', 'Sit down', ['Turn off the lights', 'Show their passports', 'Close the windows'], "« please **return to your seats** »."),
    q('What should passengers travelling to Oslo do?', 'Go to a specific gate', ['Wait on the plane', 'Collect their bags', 'Call the airline'], "« go directly to **gate B12** ».")
  ], 'B'),
  speech('Radio advertisement', `Are you tired of spending your Sundays doing laundry?
FreshBox collects your clothes from your door, washes them, and brings them back within twenty-four hours.
There's no contract, and you only pay for what you use.
Download our app today, enter the code SUNDAY, and your first wash is half price.
FreshBox: take your weekend back.`, [
    q('What is being advertised?', 'A laundry service', ['A clothing shop', 'A cleaning product', 'A weekend trip'], "**laundry** = la lessive ; « collects your clothes, washes them »."),
    q('What is said about the service?', 'No contract is required.', ['It is only for companies.', 'It takes three days.', 'It is closed on Sundays.'], "« There's **no contract** »."),
    q('How can listeners get a discount?', 'By using a code in an app', ['By calling the station', 'By visiting a shop', 'By inviting a friend'], "« Download our app, **enter the code** SUNDAY ».")
  ]),
  speech('Meeting', `Before we finish, I have some good news about the office.
As you know, we've been looking for a bigger place since the spring, and we've finally signed a lease for a building on Canal Street.
We'll be moving in the first week of March.
Each of you will receive three boxes for your personal things. Please label them with your name and your team.
If you have any questions, talk to Imran. He's organising the whole move.`, [
    q('What is the main topic of the talk?', 'An office move', ['A new product', 'A staff party', 'A change of manager'], "« We'll be **moving** in the first week of March »."),
    q('What should listeners write on their boxes?', 'Their name and team', ['Their new address', 'The date', 'A phone number'], "« **label** them with your name and your team » : label = étiqueter."),
    q('Who is Imran?', 'The person organising the move', ['The owner of the building', 'A new client', 'A delivery driver'], "« He's **organising the whole move** ».")
  ]),
  speech('Tour guide', `Welcome to the Hartley Chocolate Museum. My name is Elsie, and I'll be your guide this morning.
The visit takes about an hour, and we'll start in the old kitchen, where the first bars were made in 1902.
Please don't touch the machines, as some of them are still hot.
You can take photos everywhere except in the laboratory.
At the end, there's a tasting in the shop, so I hope you haven't had a big breakfast!`, [
    q('How long is the visit?', 'About one hour', ['Half an hour', 'Two hours', 'All morning'], "« The visit takes about **an hour** »."),
    q('Where is photography not allowed?', 'In the laboratory', ['In the old kitchen', 'In the shop', 'Near the entrance'], "« everywhere **except** in the laboratory »."),
    q('What will happen at the end?', 'Visitors will taste chocolate.', ['A film will be shown.', 'Breakfast will be served.', 'A machine will be started.'], "« there's a **tasting** » = dégustation.")
  ]),

  gap('Ms Rossi ___ the Milan office twice a year.', 'visits', ['visit', 'visiting', 'is visited'], "Habitude, Ms Rossi = she → présent simple + **-s**.", 'present-simple'),
  gap('The new brochure is both attractive ___ informative.', 'and', ['or', 'but', 'nor'], "**both** A **and** B."),
  gap('Applications received ___ the deadline will not be considered.', 'after', ['during', 'while', 'until'], "Logique : les candidatures reçues **après** la date limite."),
  gap('The marketing department is looking for a highly ___ designer.', 'creative', ['create', 'creation', 'creatively'], "Adverbe (highly) + **adjectif** + nom."),
  gap('Mr Olsen was ___ to regional manager last month.', 'promoted', ['promote', 'promoting', 'promotion'], "was + **participe passé** (passif) : il a été promu.", 'passive'),
  gap('We apologise ___ any inconvenience caused by the works.', 'for', ['about', 'of', 'to'], "apologise **for** something. À apprendre par cœur pour les e-mails."),
  gap('Neither the manager nor the assistants ___ available today.', 'are', ['is', 'be', 'was'], "Avec neither… nor, le verbe s'accorde avec le plus proche : assistants → **are**."),
  gap('Please turn off the lights ___ you leave the office.', 'before', ['during', 'despite', 'because of'], "Suivi de sujet + verbe → **before**. during et despite veulent un nom."),
  gap('Sales have increased ___ since the campaign began.', 'considerably', ['considerable', 'consider', 'consideration'], "On décrit le verbe increased → **adverbe** : considerably."),
  gap('The hotel ___ conference took place has been renovated.', 'where the', ['which the', 'who the', 'whose the'], "Un lieu → **where** (= in which).", 'relatives'),
  gap('If the shipment ___ late, we would have called you.', 'had been', ['was', 'has been', 'would be'], "would have called → 3e conditionnel : if + **had been**.", 'conditionals-2-3'),
  gap('Employees are encouraged ___ public transport.', 'to use', ['using', 'use', 'used'], "encourage someone **to** + verbe, même au passif.", 'verb-patterns-2'),
  gap('The price includes breakfast ___ not lunch.', 'but', ['so', 'either', 'unless'], "Opposition simple → **but**.", 'linkers'),
  gap('This is the ___ effective campaign we have ever run.', 'most', ['more', 'much', 'very'], "« we have ever run » → superlatif : **the most** effective.", 'comparatives'),
  gap('The technician will come ___ Tuesday afternoon.', 'on', ['in', 'at', 'to'], "Un jour, même avec afternoon → **on**.", 'prepositions-time'),

  cloze({ kind: 'Lettre', title: 'Brightwell Energy', body: ['Dear Mr Novak,', 'Thank you for choosing Brightwell Energy. Your contract [1] on 1 February. From that date, you will receive one bill every month.', 'You can pay by card or by bank transfer. [2]', 'If you are planning [3] house, please let us know at least two weeks in advance so that we can transfer your contract [4] your new address.', 'Yours sincerely, Customer Service'] }, [
    q('Trou [1]', 'will begin', ['began', 'has begun', 'beginning'], "La suite est au futur (« you will receive ») → **will begin**.", 'future'),
    q('Trou [2]', 'Both options are free of charge.', ['Your house has three floors.', 'We are sorry you are leaving.', 'The weather will be cold.'], "**Both options** reprend « by card or by bank transfer »."),
    q('Trou [3]', 'to move', ['moving', 'move', 'moved'], "plan **to** + verbe. move house = déménager.", 'gerund-infinitive'),
    q('Trou [4]', 'to', ['at', 'by', 'from'], "transfer something **to** : mouvement vers la nouvelle adresse.")
  ]),
  cloze({ kind: 'Note de service', title: 'Travel expenses', body: ['To: All staff', 'Starting next month, travel expenses must be submitted [1] our new online tool. Paper forms will no longer be [2].', 'The tool is easy to use: simply take a photo of your receipt and add a short description. [3] Refunds will then be paid within five working days.', 'A short training video is [4] on the staff website.'] }, [
    q('Trou [1]', 'through', ['between', 'among', 'above'], "au moyen de, via → **through**."),
    q('Trou [2]', 'accepted', ['accept', 'acceptable to', 'accepting'], "Passif : be + **participe passé**. Les formulaires papier ne seront plus acceptés.", 'passive'),
    q('Trou [3]', 'Your manager will receive the request automatically.', ['The cafeteria has a new menu.', 'Photos of the party are online.', 'Please book your holidays early.'], "« **then** be paid » : il faut l'étape juste avant le remboursement."),
    q('Trou [4]', 'available', ['availability', 'avail', 'availably'], "be + **adjectif** : disponible → available.")
  ]),

  read([{ kind: 'Avis', title: 'Notice to residents', body: ['The lift in Building C will be out of service on Tuesday 14 May between 9 a.m. and 1 p.m. for its yearly safety inspection. Residents who need help with the stairs can call the caretaker on 555 0132 before Monday evening.'] }], [
    q('Why will the lift be unavailable?', 'It will be inspected.', ['It is being replaced.', 'It is too old.', 'It was damaged.'], "« for its yearly **safety inspection** »."),
    q('Who should call the caretaker?', 'People who have difficulty with stairs', ['People who own a car', 'People who live in Building A', 'People who are on holiday'], "« Residents who **need help with the stairs** ».")
  ]),
  read([{ kind: 'E-mail', title: 'Subject: Your order 4471', body: ['Dear Ms Laurent,', 'Thank you for your order of 200 cotton tote bags. Unfortunately, the green fabric you selected is out of stock until 20 June.', 'We can offer you two solutions. Either we print your bags on dark blue fabric and ship them this week, or you wait for the green fabric. If you decide to wait, we will take 10 percent off the total price.', 'Please reply by Wednesday so that we can organise production.', 'Best regards,', 'Tomasz Zielinski, Printline'] }], [
    q('What is the problem with the order?', 'A colour is not available.', ['The bags are too small.', 'The payment failed.', 'The logo is unclear.'], "« the green fabric… is **out of stock** »."),
    q('What will Ms Laurent receive if she waits?', 'A discount', ['Blue bags', 'A free sample', 'Extra bags'], "« we will take **10 percent off** »."),
    q('What is she asked to do?', 'Answer before a certain day', ['Send a new logo', 'Call the factory', 'Return the bags'], "« Please **reply by Wednesday** ».")
  ]),
  read([{ kind: 'Offre d’emploi', title: 'Social Media Assistant, Lumen Travel (Cork)', body: ['Lumen Travel organises small-group trips across Ireland. We are looking for a Social Media Assistant for a twelve-month contract.', 'You will write posts, answer comments and help our photographer during trips (about one weekend a month). You must speak French or German fluently and have a good level of English. Experience in tourism is a plus but not required.', 'We offer a salary of €2,300 a month, a bus pass and one free trip per year. Send your CV and three examples of your work to jobs@lumentravel.example before 5 April.'] }], [
    q('How long is the contract?', 'One year', ['One month', 'Six months', 'Two years'], "« a **twelve-month** contract »."),
    q('What is required for the job?', 'Speaking French or German', ['Experience in tourism', 'A driving licence', 'Owning a camera'], "« You **must** speak French or German ». L'expérience est « a plus but **not required** »."),
    q('What is suggested about the job?', 'It sometimes involves working at weekends.', ['It is fully remote.', 'It begins on 5 April.', 'It requires living in Germany.'], "« about **one weekend a month** »."),
    q('What should applicants send with their CV?', 'Samples of their work', ['A photo', 'A bus pass', 'A letter from a teacher'], "« three **examples of your work** » → samples.")
  ]),
  read([{ kind: 'Article', title: 'Fewer meetings, better work?', body: ['Last autumn, the design firm Oakley & Finn tried an experiment: no meetings on Tuesdays and Thursdays for three months. Employees could still talk to each other, but nothing could be scheduled in advance.', 'The results surprised the management. Projects were completed 18 percent faster, and the number of late-night emails fell by a third. However, not everyone was satisfied. Several new employees said that they felt isolated and did not know whom to ask for help.', 'The company has therefore decided to keep the rule, but with one change. New recruits now have a mentor, whom they meet every Tuesday morning. “It’s the only exception,” says director Carla Finn, “and it’s the most useful half hour of the week.”'] }], [
    q('What was the experiment?', 'Banning scheduled meetings on two days a week', ['Working four days a week', 'Closing the office on Tuesdays', 'Stopping all emails'], "« **no meetings** on Tuesdays and Thursdays »."),
    q('What was one positive result?', 'Work was finished more quickly.', ['More clients signed contracts.', 'Salaries increased.', 'The office was quieter at night.'], "« completed **18 percent faster** »."),
    q('Who had a problem with the rule?', 'Recently hired staff', ['The management', 'The clients', 'The mentors'], "« Several **new employees**… felt isolated »."),
    q('What change was made?', 'New employees were given a mentor.', ['Meetings were moved to Mondays.', 'Emails were limited.', 'The rule was cancelled.'], "« New recruits now have a **mentor** ».")
  ]),
  read([
    { kind: 'Page web', title: 'Riverside Hall: room hire', body: ['Garden Room: up to 20 people, £60 per half day', 'Oak Room: up to 50 people, £110 per half day', 'Main Hall: up to 150 people, £240 per half day', 'Projector and Wi-Fi are included. Catering must be ordered at least seven days in advance. Cancellations made less than 48 hours before the event are not refunded.'] },
    { kind: 'E-mail', title: 'From: Dana Reeves. To: Riverside Hall', body: ['Hello,', 'I would like to hire a room for a training day on Friday 9 October, from 9 a.m. to 5 p.m. We will be 35 people. We would also like sandwiches and coffee at noon.', 'Last year we used the Garden Room, but our group has grown since then! Could you please send me a quote before the end of the week? Today is Monday 5 October, so I know this is short notice.', 'Dana Reeves, Northway Consulting'] }
  ], [
    q('Which room is most suitable for Ms Reeves’s group?', 'The Oak Room', ['The Garden Room', 'The Main Hall', 'None of them'], "**35 personnes** : trop pour la Garden Room (20), et l'Oak Room va jusqu'à 50. Il faut croiser les deux textes."),
    q('How much will the room probably cost for the day?', '£220', ['£110', '£60', '£240'], "Une journée = **deux demi-journées** : 2 × 110 = 220."),
    q('What problem will Ms Reeves probably have?', 'It is too late to order food.', ['There is no projector.', 'The hall is closed on Fridays.', 'She cannot use the Wi-Fi.'], "La restauration se commande **sept jours avant** ; il n'en reste que quatre (du 5 au 9)."),
    q('What is suggested about Ms Reeves?', 'She has hired a room there before.', ['She works at Riverside Hall.', 'She wants to cancel an event.', 'She is a new trainer.'], "« **Last year** we used the Garden Room »."),
    q('In the e-mail, the phrase “short notice” means', 'little time to prepare', ['a brief message', 'a small sign', 'a quick answer'], "**at short notice** = au dernier moment, avec peu de délai.")
  ]),
  read([{ kind: 'Carte de réduction', title: 'Page & Bean bookshop café', body: ['Buy nine coffees and get the tenth one free! Ask for a stamp each time you order. Card valid until 31 December. Not valid for cold drinks. One card per customer.'] }], [
    q('How can customers get a free coffee?', 'By collecting stamps', ['By buying a book', 'By ordering a cold drink', 'By coming in January'], "« Ask for a **stamp** each time » : neuf tampons, le dixième café est offert."),
    q('What is true about the card?', 'It has an expiry date.', ['It can be shared by a family.', 'It works for all drinks.', 'It costs nine pounds.'], "« **valid until** 31 December » = date d'expiration."),
    q('For which drink can the card NOT be used?', 'Iced tea', ['Espresso', 'Hot coffee', 'Hot latte'], "« Not valid for **cold drinks** ».")
  ]),
  read([{ kind: 'Message', title: 'Phone message for Mr Ito', body: ['While you were out: Sarah Green from Apex Printing called at 11:20. The posters are ready, but they are the wrong size. She needs to know if you still want them. Please call her back before 3 p.m.'] }], [
    q('What does Ms Green need?', 'A decision', ['A payment', 'An address', 'A new poster design'], "« She needs to **know if you still want them** » : elle attend sa décision.")
  ])
]);
