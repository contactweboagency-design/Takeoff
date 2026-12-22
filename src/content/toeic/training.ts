import { blocks, cloze, gap, photo, q, read, reply, speech, talk } from './build.js';

/** Entraînement par partie : correction immédiate. Ces questions ne sont pas dans les examens blancs. */
export const TRAINING = blocks('train', [
  photo('desk', 'A woman is working on a laptop.', ['A woman is closing a window.', 'A woman is standing on a desk.', 'A woman is packing a suitcase.'], "Elle est assise et tape : **is working on a laptop**. Méfie-toi des phrases qui reprennent un mot de l'image (desk) avec une action fausse."),
  photo('bikes', 'Some bicycles are parked in a row.', ['A man is repairing a bicycle.', 'Some people are riding along a path.', 'A bicycle is being loaded onto a truck.'], "Personne sur l'image : toutes les phrases avec une personne ou « **is being** » sont fausses."),
  photo('warehouse', 'A man is pushing a cart.', ['A man is opening a drawer.', 'Boxes are being thrown away.', 'A man is climbing the shelves.'], "**push** = pousser, **a cart** = un chariot."),
  photo('terrace', 'The tables are unoccupied.', ['Customers are ordering food.', 'A waiter is wiping a table.', 'The umbrellas are being folded.'], "**unoccupied** = libre, inoccupé. L'image ne montre personne."),

  reply('When does the training session start?', 'At half past nine.', ['In the main hall.', 'Yes, it was useful.'], "**When** = quand → une heure. « In the main hall » répond à Where."),
  reply('Who approved the new budget?', 'The finance director did.', ['About ten thousand euros.', 'It’s been improved.'], "**Who** → une personne. Piège : improved ressemble à approved."),
  reply('Would you like some help with those boxes?', 'That would be great, thanks.', ['They’re in the mailbox.', 'I liked it a lot.'], "Une proposition → accepter ou refuser. Piège : **mailbox** répète le son de boxes."),
  reply('Why was the flight delayed?', 'Because of heavy fog.', ['For about two hours.', 'At gate fourteen.'], "**Why** → une cause : **because of** + nom. « For two hours » répond à How long."),
  reply('Has the client signed the contract yet?', 'I’m still waiting to hear from her.', ['A two-year contract.', 'Yes, turn at the sign.'], "Réponse **indirecte**, très fréquente au TOEIC : « j'attends encore de ses nouvelles » = pas encore."),
  reply('Should we take a taxi or walk?', 'It’s only five minutes on foot.', ['Yes, we should.', 'The taxes are high.'], "Question avec **or** : jamais yes/no. « À cinq minutes à pied » = marchons."),
  reply('Where can I find the extra paper?', 'Try the cupboard by the printer.', ['Every Monday morning.', 'No, it’s not my paper.'], "**Where** → un lieu : le placard près de l'imprimante."),
  reply('You sent the invoice, didn’t you?', 'Yes, first thing this morning.', ['No, I don’t have a voice.', 'It was sent by plane.'], "Question tag : on répond comme à une question normale. **first thing** = dès l'ouverture."),

  talk(`W: Hi, Daniel. Is the projector in room four working? I have a client presentation at two.
M: I'm afraid it's still broken. The technician is coming tomorrow morning.
W: That's a problem. I can't show the designs without a screen.
M: Why don't you use room seven? It's smaller, but it has a brand-new screen.
W: Perfect. I'll email the client the new room number right away.`, [
    q('What is the problem?', 'Some equipment is not working.', ['A client is late.', 'A room is too noisy.', 'A design is unfinished.'], "« the projector… it's **still broken** » : equipment = matériel, terme général pour projector."),
    q('What does the man suggest?', 'Using a different room', ['Calling the technician', 'Postponing the meeting', 'Printing the designs'], "« **Why don't you** use room seven? » : formule classique pour suggérer."),
    q('What will the woman do next?', 'Contact the client', ['Repair the screen', 'Visit room four', 'Finish a report'], "« I'll **email the client** » : la dernière réplique répond souvent à « next ».")
  ]),
  talk(`M: Good morning. I ordered a pair of running shoes online last week, but I received the wrong size.
W: I'm sorry about that. Do you have your order number?
M: Yes, it's on this receipt. I need a size forty-three.
W: Let me check. We don't have that size here, but I can have it delivered to your home by Thursday, free of charge.
M: That works for me. I have a race on Saturday.`, [
    q('Why is the man at the store?', 'He received an incorrect item.', ['He wants a refund.', 'He lost his receipt.', 'He is looking for a job.'], "« I received the **wrong size** » → an incorrect item. Il ne demande pas de remboursement (refund)."),
    q('What does the woman offer?', 'Free delivery', ['A discount', 'A different colour', 'A gift card'], "« delivered to your home…, **free of charge** » = gratuitement."),
    q('What will the man do on Saturday?', 'Take part in a race', ['Return to the store', 'Start a new job', 'Travel for work'], "« I have a **race** on Saturday ».")
  ]),

  speech('Announcement', `Attention, shoppers. Greenfield Market will be closing in fifteen minutes.
Please bring your final purchases to the checkouts at the front of the store.
Remember that tomorrow is a public holiday, so we will open at eleven instead of eight.
And don't miss our bakery offer: buy two loaves of bread and get a third one free. Thank you for shopping with us.`, [
    q('Where is the announcement being made?', 'In a supermarket', ['In an airport', 'In a library', 'In a bank'], "**shoppers**, **checkouts** (caisses), **bakery** : un supermarché."),
    q('What will be different tomorrow?', 'The opening time', ['The location of the checkouts', 'The price of bread', 'The number of staff'], "« we will open at eleven **instead of** eight »."),
    q('How can customers get a free item?', 'By buying two loaves of bread', ['By arriving early', 'By filling in a form', 'By spending fifty euros'], "« **buy two** loaves of bread and get a third one free ».")
  ]),
  speech('Voicemail', `Hello, this is Marcus Bell from Bell Interiors, calling for Ms Ortega.
The desks you ordered arrived this morning, but one of them was damaged during transport.
I've already asked the supplier for a replacement, and it should be here on Tuesday.
We can deliver the other five tomorrow, or everything together next week.
Please call me back at this number to let me know which you prefer.`, [
    q('What is the problem?', 'A piece of furniture is damaged.', ['An invoice is wrong.', 'A delivery van broke down.', 'An order was cancelled.'], "« one of them (**desks**) was **damaged** » → furniture = mobilier."),
    q('How many desks are ready to be delivered?', 'Five', ['One', 'Two', 'Six'], "« We can deliver **the other five** tomorrow »."),
    q('What should Ms Ortega do?', 'Return the call', ['Visit the shop', 'Contact the supplier', 'Pay a deposit'], "« Please **call me back** ».")
  ], 'B'),

  gap('All employees must wear ___ badge at all times.', 'their', ['them', 'theirs', 'they'], "Devant un nom → adjectif possessif : **their** badge.", 'pronouns'),
  gap('The new software is ___ than the previous version.', 'faster', ['fast', 'fastest', 'most fast'], "**than** annonce un comparatif → **faster**.", 'comparatives'),
  gap('Ms Khan has worked in this department ___ 2019.', 'since', ['for', 'during', 'by'], "Point de départ + present perfect → **since**.", 'for-since'),
  gap('The report must be ___ before Friday.', 'submitted', ['submit', 'submitting', 'submits'], "Modal + be + **participe passé** : passif.", 'passive'),
  gap('Our sales team responds ___ to every request.', 'quickly', ['quick', 'quicker', 'quickness'], "On décrit un verbe (responds) → **adverbe** en -ly."),
  gap('___ the bad weather, the event was well attended.', 'Despite', ['Although', 'Because', 'Even'], "Suivi d'un **nom** → Despite. Although veut un sujet + verbe.", 'linkers'),
  gap('We look forward to ___ from you.', 'hearing', ['hear', 'heard', 'be heard'], "look forward **to** + **-ing**.", 'gerund-infinitive'),
  gap('If you ___ any questions, please contact the front desk.', 'have', ['will have', 'had had', 'having'], "if + **présent**, impératif.", 'first-conditional'),
  gap('The company offers an ___ range of services.', 'extensive', ['extend', 'extensively', 'extension'], "Entre an et un nom (range) → **adjectif** : extensive."),
  gap('Mr Doyle, ___ joined us in May, will lead the project.', 'who', ['which', 'whose', 'whom'], "Une personne, sujet du verbe joined → **who**.", 'relatives'),
  gap('Please return the form ___ 30 June at the latest.', 'by', ['until', 'since', 'in'], "Date limite → **by**. until = jusqu'à (action qui dure)."),
  gap('Customers can choose ___ a refund or a replacement.', 'either', ['both', 'neither', 'whether'], "**either** A **or** B = soit A, soit B."),

  cloze({ kind: 'E-mail', title: 'Subject: Office kitchen', body: ['Dear all,', 'The kitchen on the second floor will be [1] from Monday to Wednesday next week. New cupboards are being installed, and the old fridge will be [2]. [3], please use the kitchen on the first floor.', 'Please take your food home on Friday. [4] Thank you for your patience.', 'Orla, Office Manager'] }, [
    q('Trou [1]', 'closed', ['close', 'closing', 'closely'], "be + adjectif/participe : la cuisine sera **fermée** → closed."),
    q('Trou [2]', 'replaced', ['reminded', 'returned to', 'reached'], "Question de vocabulaire : un vieux frigo est **remplacé**."),
    q('Trou [3]', 'In the meantime', ['As a result of', 'On the contrary', 'For example'], "En attendant → **In the meantime**."),
    q('Trou [4]', 'Anything left in the fridge will be thrown away.', ['The café opens at eight every day.', 'Our new clients enjoyed the lunch.', 'You can order cupboards online.'], "La phrase explique **pourquoi** reprendre sa nourriture vendredi. Cherche le lien logique avec la phrase d'avant.")
  ]),

  read([{ kind: 'Annonce', title: 'Harbour Gym: staff discount', body: ['Employees of Tideway Ltd can now join Harbour Gym for £25 a month instead of £40. The offer includes all group classes, but not personal training.', 'To register, bring your staff card to the gym reception before 31 October. The first week is free.'] }], [
    q('What is NOT included in the offer?', 'Personal training', ['Group classes', 'A free week', 'A reduced price'], "« but **not personal training** ». Attention aux questions avec NOT."),
    q('What must employees show?', 'Their staff card', ['A medical certificate', 'A payslip', 'A photo'], "« bring your **staff card** ».")
  ]),
  read([{ kind: 'Conversation (messages)', title: 'Ben Foley et Aisha Noor', body: ['Ben Foley (9:02): Aisha, are you at the venue yet? The caterers just called. They can’t find the entrance.', 'Aisha Noor (9:04): I’m on the train. I’ll be there in twenty minutes. Tell them to use the back door on Mill Street.', 'Ben Foley (9:05): Will do. Do they need a code?', 'Aisha Noor (9:06): No, Luis is already there. He’ll let them in.', 'Ben Foley (9:07): You’re a lifesaver.'] }], [
    q('Why did the caterers call?', 'They could not find the way in.', ['They were running late.', 'They needed a payment.', 'They forgot some food.'], "« They can't find **the entrance** »."),
    q('Who will open the door?', 'Luis', ['Ben', 'Aisha', 'The caterers'], "« Luis is already there. **He'll let them in** »."),
    q('At 9:07, what does Ben mean when he writes “You’re a lifesaver”?', 'He is grateful for her help.', ['He thinks she is in danger.', 'He wants to call a doctor.', 'He disagrees with her.'], "**You're a lifesaver** = tu me sauves la vie, merci !")
  ]),
  read([{ kind: 'Article', title: 'Local bakery goes green', body: ['Crumb & Co, the family bakery on Station Road, has stopped using plastic packaging. Since January, all its bread has been sold in paper bags made from recycled material.', '“Our customers asked for it,” says owner Helen Price. “At first I was worried about the cost, but sales have actually gone up by 12 percent.”', 'The bakery now plans to open a second shop in Weston next spring.'] }], [
    q('What is the article mainly about?', 'A change in packaging', ['A new recipe', 'A price increase', 'A family argument'], "Idée principale : la fin de l'emballage plastique."),
    q('What was Ms Price concerned about?', 'How much the change would cost', ['What customers would say', 'Where to open a shop', 'How to hire staff'], "« I was worried about **the cost** »."),
    q('What will probably happen next spring?', 'A second location will open.', ['Prices will go down.', 'The shop will move to Station Road.', 'Paper bags will be removed.'], "« plans to **open a second shop** in Weston next spring »."),
    q('The word “actually” is closest in meaning to', 'in fact', ['currently', 'recently', 'slowly'], "Faux ami : **actually** = en fait. Actuellement = currently.")
  ])
]);
