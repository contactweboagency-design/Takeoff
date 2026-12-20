import { fill, mcq, tr, wordUnit } from './build.js';

// Vocabulaire par thème, faux amis et mots de liaison.
// Règle des identifiants : ajoute les nouveaux mots EN FIN de la dernière liste d'une unité.

export const THEME_UNITS = [
  wordUnit({
    id: 'voc-work',
    level: 'A1',
    title: 'Au travail',
    subtitle: 'Meeting, deadline, colleague, salary…',
    rule: "Les mots du bureau : **meeting** (réunion), **deadline** (date limite), **colleague** (collègue), **manager** (responsable), **salary** (salaire), **day off** (jour de congé).",
    intro: "Touche le haut-parleur pour entendre chaque mot. Ces mots reviennent dans les cartes mémoire.",
    groups: [
      {
        title: 'Le bureau et l’équipe',
        words: [
          { en: 'a meeting', fr: 'une réunion', emoji: '👥', ex: 'We have a meeting at 10.', exFr: 'On a une réunion à 10 h.' },
          { en: 'a colleague', fr: 'un ou une collègue', emoji: '🧑‍💼', ex: 'My colleague is from Dublin.', exFr: 'Ma collègue vient de Dublin.' },
          { en: 'a manager', fr: 'un ou une responsable', emoji: '👩‍💼', ex: 'My manager is very nice.', exFr: 'Ma responsable est très sympa.', note: "On dit aussi **boss**, plus familier." },
          { en: 'a team', fr: 'une équipe', emoji: '🤝', ex: 'I work in the marketing team.', exFr: "Je travaille dans l'équipe marketing." },
          { en: 'a desk', fr: 'un bureau (le meuble)', emoji: '🖥️', ex: 'My desk is next to the window.', exFr: 'Mon bureau est à côté de la fenêtre.', note: "Le bureau (la pièce, le lieu) se dit **office**." },
          { en: 'an office', fr: 'un bureau (le lieu)', emoji: '🏢', ex: 'The office is closed on Sunday.', exFr: 'Le bureau est fermé le dimanche.' }
        ]
      },
      {
        title: 'Le temps et l’argent',
        words: [
          { en: 'a deadline', fr: 'une date limite', emoji: '⏰', ex: 'The deadline is on Friday.', exFr: 'La date limite, c’est vendredi.' },
          { en: 'a task', fr: 'une tâche', emoji: '✅', ex: 'I have three tasks today.', exFr: "J'ai trois tâches aujourd'hui." },
          { en: 'a salary', fr: 'un salaire', emoji: '💶', ex: 'The salary is paid every month.', exFr: 'Le salaire est versé chaque mois.' },
          { en: 'a contract', fr: 'un contrat', emoji: '📄', ex: 'I signed my contract yesterday.', exFr: "J'ai signé mon contrat hier." },
          { en: 'a day off', fr: 'un jour de congé', emoji: '🌴', ex: 'Tomorrow is my day off.', exFr: 'Demain, c’est mon jour de congé.' },
          { en: 'to work from home', fr: 'télétravailler', emoji: '🏠', ex: 'I work from home on Mondays.', exFr: 'Je télétravaille le lundi.', note: "En abrégé : **WFH**." }
        ]
      }
    ],
    extra: [mcq('« Ce bureau est à moi » (le meuble) :', ['This desk is mine.', 'This office is mine.', 'This bureau is mine.'], 0, "Le meuble → **desk**. La pièce ou le lieu → **office**. « Bureau » existe en anglais mais veut dire « agence, service officiel ».")]
  }),

  wordUnit({
    id: 'voc-travel',
    level: 'A1',
    title: 'En voyage',
    subtitle: 'Flight, luggage, delay, gate…',
    rule: "À l'aéroport et à la gare : **flight** (vol), **luggage** (bagages, sans s), **delay** (retard), **gate** (porte d'embarquement), **platform** (quai), **return ticket** (aller-retour).",
    groups: [
      {
        title: 'À l’aéroport',
        words: [
          { en: 'a flight', fr: 'un vol', emoji: '✈️', ex: 'My flight is at 7 am.', exFr: 'Mon vol est à 7 h.' },
          { en: 'a passport', fr: 'un passeport', emoji: '🛂', ex: 'Can I see your passport, please?', exFr: 'Je peux voir votre passeport, s’il vous plaît ?' },
          { en: 'luggage', fr: 'les bagages', emoji: '🧳', ex: 'I have a lot of luggage.', exFr: "J'ai beaucoup de bagages.", note: "Indénombrable : jamais « luggages ». Une valise = **a suitcase**." },
          { en: 'a boarding pass', fr: "une carte d'embarquement", emoji: '🎫', ex: 'Here is your boarding pass.', exFr: "Voici votre carte d'embarquement." },
          { en: 'a gate', fr: "une porte d'embarquement", emoji: '🚪', ex: 'The flight leaves from gate 12.', exFr: 'Le vol part de la porte 12.' },
          { en: 'a delay', fr: 'un retard', emoji: '⏳', ex: 'There is a two-hour delay.', exFr: 'Il y a deux heures de retard.', note: "Être en retard (personne) = **to be late**." }
        ]
      },
      {
        title: 'À la gare',
        words: [
          { en: 'a ticket', fr: 'un billet', emoji: '🎟️', ex: 'I need a ticket to London.', exFr: "J'ai besoin d'un billet pour Londres." },
          { en: 'a return ticket', fr: 'un aller-retour', emoji: '🔁', ex: 'A return ticket, please.', exFr: 'Un aller-retour, s’il vous plaît.', note: "Aller simple = **a single** (UK) ou **a one-way ticket** (US). Aux US, aller-retour = **round-trip**." },
          { en: 'a platform', fr: 'un quai', emoji: '🚉', ex: 'The train leaves from platform 4.', exFr: 'Le train part du quai 4.' },
          { en: 'departures', fr: 'les départs', emoji: '🛫', ex: 'Check the departures board.', exFr: 'Regarde le tableau des départs.' },
          { en: 'arrivals', fr: 'les arrivées', emoji: '🛬', ex: 'I will wait for you at arrivals.', exFr: "Je t'attendrai aux arrivées." },
          { en: 'to miss a train', fr: 'rater un train', emoji: '🏃', ex: 'I missed my train this morning.', exFr: "J'ai raté mon train ce matin.", note: "**to miss** = rater, et aussi « manquer à quelqu'un » : I miss you." }
        ]
      }
    ],
    extra: [fill('I have two big ___ . (valises)', ['suitcases'], "Une valise → **a suitcase**, deux valises → **suitcases**. « Luggage » est indénombrable : on ne peut pas le compter.")]
  }),

  wordUnit({
    id: 'voc-home',
    level: 'A2',
    title: 'Le logement',
    subtitle: 'Rent, landlord, deposit, bills…',
    rule: "Pour louer : **rent** (loyer / louer), **landlord** (propriétaire), **deposit** (caution), **bills** (factures, charges), **furnished** (meublé), **flatmate** (colocataire).",
    groups: [
      {
        title: 'Louer un appartement',
        words: [
          { en: 'a flat / an apartment', fr: 'un appartement', emoji: '🏢', ex: 'I am looking for a flat in Dublin.', exFr: 'Je cherche un appartement à Dublin.', note: "**flat** en Grande-Bretagne et en Irlande, **apartment** aux États-Unis et au Canada." },
          { en: 'the rent', fr: 'le loyer', emoji: '💸', ex: 'The rent is 900 euros a month.', exFr: 'Le loyer est de 900 euros par mois.', note: "**to rent** = louer." },
          { en: 'a landlord', fr: 'un propriétaire (qui loue)', emoji: '🧔', ex: 'The landlord lives next door.', exFr: 'Le propriétaire habite à côté.', note: "Une propriétaire peut se dire **landlady**." },
          { en: 'a deposit', fr: 'une caution', emoji: '🔐', ex: 'The deposit is one month of rent.', exFr: "La caution, c'est un mois de loyer." },
          { en: 'a lease', fr: 'un bail', emoji: '📝', ex: 'The lease is for twelve months.', exFr: 'Le bail est de douze mois.' },
          { en: 'furnished', fr: 'meublé', emoji: '🛋️', ex: 'Is the flat furnished?', exFr: "L'appartement est meublé ?" }
        ]
      },
      {
        title: 'Vivre sur place',
        words: [
          { en: 'bills', fr: 'les factures, les charges', emoji: '🧾', ex: 'Are bills included?', exFr: 'Les charges sont comprises ?', note: "Électricité, gaz, internet : **utilities**." },
          { en: 'a flatmate', fr: 'un ou une colocataire', emoji: '🧑‍🤝‍🧑', ex: 'I live with two flatmates.', exFr: "J'habite avec deux colocs.", note: "Aux US : **roommate**." },
          { en: 'a neighbourhood', fr: 'un quartier', emoji: '🏘️', ex: 'It is a quiet neighbourhood.', exFr: "C'est un quartier calme.", note: "Orthographe US : **neighborhood**." },
          { en: 'a bedroom', fr: 'une chambre', emoji: '🛏️', ex: 'The flat has two bedrooms.', exFr: "L'appartement a deux chambres." },
          { en: 'the heating', fr: 'le chauffage', emoji: '🔥', ex: 'The heating does not work.', exFr: 'Le chauffage ne marche pas.' },
          { en: 'to move in', fr: 'emménager', emoji: '📦', ex: 'I move in on the first of March.', exFr: "J'emménage le 1er mars.", note: "Déménager (partir) = **to move out**." }
        ]
      }
    ],
    extra: [mcq('« Les charges sont comprises ? » :', ['Are bills included?', 'Are charges included?', 'Are the costs inside?'], 0, "Les charges → **bills** (ou utilities). « Charges » en anglais = des frais facturés ou des accusations.")]
  }),

  wordUnit({
    id: 'voc-bank',
    level: 'A2',
    title: 'La banque et l’argent',
    subtitle: 'Account, cash, transfer, fee…',
    rule: "**bank account** (compte), **cash** (espèces), **transfer** (virement), **fee** (frais), **cash machine / ATM** (distributeur), **balance** (solde), **receipt** (ticket de caisse).",
    groups: [
      {
        title: 'À la banque',
        words: [
          { en: 'a bank account', fr: 'un compte bancaire', emoji: '🏦', ex: 'I want to open a bank account.', exFr: 'Je veux ouvrir un compte bancaire.' },
          { en: 'a card', fr: 'une carte bancaire', emoji: '💳', ex: 'Can I pay by card?', exFr: 'Je peux payer par carte ?' },
          { en: 'cash', fr: 'les espèces, le liquide', emoji: '💵', ex: 'I have no cash on me.', exFr: "Je n'ai pas de liquide sur moi." },
          { en: 'a transfer', fr: 'un virement', emoji: '🔄', ex: 'I made a transfer to my landlord.', exFr: "J'ai fait un virement à mon propriétaire." },
          { en: 'a fee', fr: 'des frais', emoji: '🪙', ex: 'Is there a fee for this card?', exFr: 'Il y a des frais pour cette carte ?' },
          { en: 'the balance', fr: 'le solde', emoji: '📊', ex: 'I check my balance on the app.', exFr: "Je regarde mon solde sur l'appli." }
        ]
      },
      {
        title: 'Payer au quotidien',
        words: [
          { en: 'a cash machine / an ATM', fr: 'un distributeur de billets', emoji: '🏧', ex: 'Is there a cash machine near here?', exFr: 'Il y a un distributeur près d’ici ?', note: "**cash machine** au Royaume-Uni, **ATM** aux États-Unis." },
          { en: 'a PIN', fr: 'un code secret', emoji: '🔢', ex: 'Enter your PIN, please.', exFr: 'Tapez votre code, s’il vous plaît.' },
          { en: 'a receipt', fr: 'un ticket de caisse, un reçu', emoji: '🧾', ex: 'Do you want the receipt?', exFr: 'Vous voulez le ticket ?', note: "Prononciation : « ri-SIIT », le p ne se dit pas." },
          { en: 'change', fr: 'la monnaie (rendue)', emoji: '🪙', ex: 'Keep the change.', exFr: 'Gardez la monnaie.' },
          { en: 'savings', fr: 'les économies', emoji: '🐷', ex: 'I have some savings for the trip.', exFr: "J'ai des économies pour le voyage." },
          { en: 'to save money', fr: 'économiser', emoji: '💰', ex: 'I want to save money this year.', exFr: 'Je veux économiser cette année.' }
        ]
      }
    ],
    extra: [mcq('« Je peux payer en liquide ? » :', ['Can I pay in cash?', 'Can I pay in liquid?', 'Can I pay with species?'], 0, "Le liquide, les espèces → **cash**. Payer en liquide → **pay in cash** ; par carte → **pay by card**.")]
  }),

  wordUnit({
    id: 'voc-health',
    level: 'A2',
    title: 'La santé',
    subtitle: 'Doctor, appointment, prescription…',
    rule: "**GP** (médecin généraliste, UK), **appointment** (rendez-vous), **prescription** (ordonnance), **pharmacy / chemist** (pharmacie), **I have a headache** (j'ai mal à la tête), **I feel sick** (j'ai la nausée).",
    groups: [
      {
        title: 'Chez le médecin',
        words: [
          { en: 'a doctor / a GP', fr: 'un médecin (généraliste)', emoji: '🩺', ex: 'I need to see a doctor.', exFr: "J'ai besoin de voir un médecin.", note: "**GP** = General Practitioner, le généraliste au Royaume-Uni et en Irlande." },
          { en: 'an appointment', fr: 'un rendez-vous', emoji: '📅', ex: 'I would like to make an appointment.', exFr: "J'aimerais prendre rendez-vous.", note: "Un rendez-vous amoureux = **a date**." },
          { en: 'a prescription', fr: 'une ordonnance', emoji: '📋', ex: 'The doctor gave me a prescription.', exFr: "Le médecin m'a fait une ordonnance." },
          { en: 'a pharmacy / a chemist', fr: 'une pharmacie', emoji: '💊', ex: 'Is the pharmacy open on Sunday?', exFr: 'La pharmacie est ouverte le dimanche ?', note: "**chemist's** au Royaume-Uni, **drugstore** aux États-Unis." },
          { en: 'health insurance', fr: 'une assurance santé', emoji: '🛡️', ex: 'Do you have health insurance?', exFr: 'Vous avez une assurance santé ?' },
          { en: 'an emergency', fr: 'une urgence', emoji: '🚑', ex: 'It is an emergency!', exFr: "C'est une urgence !", note: "Les urgences (le service) = **A&E** (UK) ou **the ER** (US)." }
        ]
      },
      {
        title: 'Dire où on a mal',
        words: [
          { en: 'a headache', fr: 'un mal de tête', emoji: '🤕', ex: 'I have a headache.', exFr: "J'ai mal à la tête." },
          { en: 'a sore throat', fr: 'un mal de gorge', emoji: '😷', ex: 'I have a sore throat.', exFr: "J'ai mal à la gorge." },
          { en: 'a cold', fr: 'un rhume', emoji: '🤧', ex: 'I think I have a cold.', exFr: "Je crois que j'ai un rhume." },
          { en: 'a fever', fr: 'de la fièvre', emoji: '🌡️', ex: 'She has a fever.', exFr: 'Elle a de la fièvre.' },
          { en: 'a painkiller', fr: 'un antidouleur', emoji: '💊', ex: 'Can I have a painkiller?', exFr: 'Je peux avoir un antidouleur ?' },
          { en: 'to feel sick', fr: 'avoir la nausée', emoji: '🤢', ex: 'I feel sick.', exFr: "J'ai mal au cœur.", note: "Au Royaume-Uni, **sick** = nauséeux. Être malade en général = **to be ill** (UK) ou **sick** (US)." }
        ]
      }
    ],
    extra: [mcq('« J’ai mal au dos » :', ['I have a backache.', 'I have bad at the back.', 'I am sick of my back.'], 0, "Avoir mal à… → **I have a …ache** (headache, backache, stomachache) ou **my back hurts**.")]
  }),

  wordUnit({
    id: 'voc-going-out',
    level: 'A2',
    title: 'Les sorties',
    subtitle: 'Bill, tip, booking, gig…',
    rule: "Au resto et en soirée : **to book a table** (réserver), **the bill** (l'addition, UK) / **the check** (US), **a tip** (pourboire), **starter** (entrée), **main course** (plat), **a gig** (un concert).",
    groups: [
      {
        title: 'Au restaurant',
        words: [
          { en: 'to book a table', fr: 'réserver une table', emoji: '📞', ex: 'I would like to book a table for two.', exFr: "J'aimerais réserver une table pour deux." },
          { en: 'the menu', fr: 'la carte', emoji: '📜', ex: 'Can we see the menu, please?', exFr: 'On peut voir la carte ?', note: "Faux ami : un « menu » à prix fixe se dit **a set menu**." },
          { en: 'a starter', fr: 'une entrée', emoji: '🥗', ex: 'I will have soup as a starter.', exFr: 'Je prendrai une soupe en entrée.', note: "Aux US : **appetizer**. Et « entrée » en anglais américain = le plat principal !" },
          { en: 'a main course', fr: 'un plat principal', emoji: '🍝', ex: 'What do you want for the main course?', exFr: 'Tu veux quoi en plat ?' },
          { en: 'the bill', fr: "l'addition", emoji: '🧾', ex: 'Can we have the bill, please?', exFr: "L'addition, s'il vous plaît.", note: "Aux US : **the check**." },
          { en: 'a tip', fr: 'un pourboire', emoji: '💵', ex: 'We left a tip.', exFr: 'On a laissé un pourboire.', note: "Aux US, le pourboire est presque obligatoire (souvent 15 à 20 %)." }
        ]
      },
      {
        title: 'Sortir le soir',
        words: [
          { en: 'a pub', fr: 'un pub, un bar', emoji: '🍺', ex: 'Let’s meet at the pub after work.', exFr: 'On se retrouve au pub après le boulot.' },
          { en: 'a round', fr: 'une tournée', emoji: '🍻', ex: 'It’s my round!', exFr: "C'est ma tournée !", note: "Au Royaume-Uni et en Irlande, chacun paie une tournée à son tour." },
          { en: 'a gig', fr: 'un concert', emoji: '🎸', ex: 'We are going to a gig tonight.', exFr: 'On va à un concert ce soir.' },
          { en: 'a party', fr: 'une fête, une soirée', emoji: '🎉', ex: 'There is a party on Saturday.', exFr: 'Il y a une soirée samedi.' },
          { en: 'to hang out', fr: 'traîner ensemble, passer du temps', emoji: '😎', ex: 'We hang out on weekends.', exFr: 'On se voit le week-end.' },
          { en: 'to go out', fr: 'sortir', emoji: '🌃', ex: 'Do you want to go out tonight?', exFr: 'Tu veux sortir ce soir ?' }
        ]
      }
    ],
    extra: [tr("L'addition, s'il vous plaît.", ['can we have the bill please', 'could we have the bill please', 'can i have the bill please', 'could i have the bill please', 'the bill please', 'can we get the check please', 'the check please', 'can i get the check please'], "L'addition → **the bill** (UK) / **the check** (US). On demande poliment avec **Can / Could we have…?**")]
  })
];

export const FALSE_FRIEND_UNITS = [
  wordUnit({
    id: 'voc-false-friends-1',
    level: 'A2',
    title: 'Faux amis (1)',
    subtitle: 'Actually, eventually, library, sensible…',
    rule: "Ils ressemblent à du français mais n'ont pas le même sens : **actually** = en fait, **eventually** = finalement, **library** = bibliothèque, **sensible** = raisonnable, **to attend** = assister à.",
    intro: "Le grand classique des Français. Chaque mot : ce qu'il veut vraiment dire, et comment dire le mot français auquel il ressemble.",
    groups: [
      {
        title: 'Les plus fréquents',
        words: [
          { en: 'actually', fr: 'en fait, en réalité', emoji: '🤔', ex: 'Actually, I am from Lyon, not Paris.', exFr: 'En fait, je viens de Lyon, pas de Paris.', note: "« Actuellement » = **currently** / **at the moment**." },
          { en: 'eventually', fr: 'finalement, au bout du compte', emoji: '🏁', ex: 'Eventually, we found a flat.', exFr: 'Finalement, on a trouvé un appart.', note: "« Éventuellement » = **possibly** / **maybe**." },
          { en: 'a library', fr: 'une bibliothèque', emoji: '📚', ex: 'I study at the library.', exFr: "J'étudie à la bibliothèque.", note: "« Une librairie » = **a bookshop** (UK) / **a bookstore** (US)." },
          { en: 'sensible', fr: 'raisonnable, sensé', emoji: '🧠', ex: 'That is a sensible decision.', exFr: "C'est une décision raisonnable.", note: "« Sensible » (émotif) = **sensitive**." },
          { en: 'to attend', fr: 'assister à, aller à', emoji: '🎓', ex: 'I attended the meeting.', exFr: "J'ai assisté à la réunion.", note: "« Attendre » = **to wait (for)**." },
          { en: 'a lecture', fr: 'un cours magistral, une conférence', emoji: '🎤', ex: 'The lecture starts at 9.', exFr: 'Le cours commence à 9 h.', note: "« Une lecture » = **reading**." }
        ]
      },
      {
        title: 'Au travail',
        words: [
          { en: 'to realise', fr: 'se rendre compte', emoji: '💡', ex: 'I realised I was late.', exFr: "Je me suis rendu compte que j'étais en retard.", note: "« Réaliser » un projet = **to carry out**, **to achieve**. Orthographe US : realize." },
          { en: 'a résumé', fr: 'un CV (aux États-Unis)', emoji: '📄', ex: 'Please send your résumé.', exFr: 'Envoyez votre CV.', note: "Au Royaume-Uni et en Irlande : **CV**. « Un résumé » = **a summary**." },
          { en: 'a stage', fr: 'une scène (de théâtre), une étape', emoji: '🎭', ex: 'We are at an early stage of the project.', exFr: 'On est au début du projet.', note: "« Un stage » = **an internship**." },
          { en: 'a coin', fr: 'une pièce de monnaie', emoji: '🪙', ex: 'I only have coins.', exFr: "Je n'ai que des pièces.", note: "« Un coin » = **a corner**." },
          { en: 'a journey', fr: 'un trajet, un voyage', emoji: '🚆', ex: 'The journey takes two hours.', exFr: 'Le trajet dure deux heures.', note: "« Une journée » = **a day**." },
          { en: 'to propose', fr: 'demander en mariage (le plus souvent)', emoji: '💍', ex: 'He proposed to her in Rome.', exFr: "Il l'a demandée en mariage à Rome.", note: "Proposer une idée = **to suggest**. « I propose » existe en réunion, mais **I suggest** est bien plus naturel." }
        ]
      }
    ],
    extra: [
      mcq('« Actuellement, je travaille dans une agence. »', ['Actually, I work in an agency.', 'Currently, I work in an agency.', 'Eventually, I work in an agency.'], 1, "Actuellement → **currently** (ou at the moment). **Actually** veut dire « en fait »."),
      mcq('« Je cherche un stage en marketing. »', ["I'm looking for a stage in marketing.", "I'm looking for an internship in marketing.", "I'm looking for a training in marketing."], 1, "Un stage → **an internship**. « A stage » = une scène ou une étape."),
      mcq('« J’attends le bus. »', ['I am attending the bus.', 'I am waiting for the bus.', 'I am waiting the bus.'], 1, "Attendre → **wait for** (avec for). **Attend** = assister à.")
    ]
  }),

  wordUnit({
    id: 'voc-false-friends-2',
    level: 'B1',
    title: 'Faux amis (2)',
    subtitle: 'Achieve, deceive, demand, support…',
    rule: "Encore des pièges : **to achieve** = atteindre (un objectif), **deceived** = trompé, **to demand** = exiger, **to support** = soutenir, **a location** = un lieu, **a chance** = une possibilité.",
    groups: [
      {
        title: 'Les verbes',
        words: [
          { en: 'to achieve', fr: 'atteindre, réussir', emoji: '🎯', ex: 'We achieved our goals this year.', exFr: 'On a atteint nos objectifs cette année.', note: "« Achever » (finir) = **to finish**, **to complete**." },
          { en: 'to demand', fr: 'exiger', emoji: '😤', ex: 'The client demanded a refund.', exFr: 'Le client a exigé un remboursement.', note: "Demander = **to ask (for)**. « Demand » est fort, voire agressif." },
          { en: 'to support', fr: 'soutenir, aider', emoji: '🫶', ex: 'My manager supports me.', exFr: 'Ma responsable me soutient.', note: "« Supporter » (tolérer) = **to stand** / **to bear** : I can't stand him." },
          { en: 'to deceive', fr: 'tromper, duper', emoji: '🎭', ex: 'The ad deceived customers.', exFr: 'La pub a trompé les clients.', note: "« Décevoir » = **to disappoint**. Déçu = **disappointed**." },
          { en: 'to pretend', fr: 'faire semblant', emoji: '🙈', ex: 'He pretended to be busy.', exFr: 'Il a fait semblant d’être occupé.', note: "« Prétendre » (affirmer) = **to claim**." },
          { en: 'to assist', fr: 'aider', emoji: '🙋', ex: 'Can I assist you?', exFr: 'Je peux vous aider ?', note: "« Assister à » = **to attend**." }
        ]
      },
      {
        title: 'Les noms et adjectifs',
        words: [
          { en: 'a location', fr: 'un lieu, un emplacement', emoji: '📍', ex: 'The shop is in a great location.', exFr: 'La boutique est très bien située.', note: "« Une location » (louer) = **a rental**." },
          { en: 'a chance', fr: 'une possibilité, une occasion', emoji: '🎲', ex: 'There is a chance of rain.', exFr: 'Il risque de pleuvoir.', note: "« La chance » (bonne fortune) = **luck** : Good luck!" },
          { en: 'an occasion', fr: 'un événement, une occasion spéciale', emoji: '🎂', ex: 'A birthday is a special occasion.', exFr: 'Un anniversaire est une occasion spéciale.', note: "« Une occasion » (bonne affaire) = **a bargain** ; (opportunité) = **an opportunity**." },
          { en: 'disappointed', fr: 'déçu', emoji: '😞', ex: 'I was disappointed by the results.', exFr: "J'ai été déçu par les résultats." },
          { en: 'currently', fr: 'actuellement', emoji: '🕐', ex: 'I am currently a work-study student.', exFr: 'Je suis actuellement en alternance.' },
          { en: 'a work-study programme', fr: 'une alternance', emoji: '🎓', ex: 'I am doing a work-study programme in a digital agency.', exFr: 'Je suis en alternance dans une agence digitale.', note: "On dit aussi **apprenticeship**. Pratique pour ton CV !" }
        ]
      }
    ],
    extra: [
      mcq('« J’ai été très déçu. »', ['I was very deceived.', 'I was very disappointed.', 'I was very deceptive.'], 1, "Déçu → **disappointed**. **Deceived** = trompé, dupé."),
      mcq('« Je ne supporte pas le bruit. »', ["I don't support noise.", "I can't stand noise.", "I can't support the noise."], 1, "Ne pas supporter → **can't stand**. **Support** = soutenir."),
      fill('We ___ all our objectives last quarter. (avons atteint)', ['achieved'], "Atteindre un objectif → **achieve**, au prétérit **achieved**.")
    ]
  })
];

export const LINKING_UNITS = [
  wordUnit({
    id: 'voc-linking-1',
    level: 'A2',
    title: 'Mots de liaison (1)',
    subtitle: 'And, but, so, because, then…',
    rule: "Pour relier deux idées : **and** (et), **but** (mais), **so** (donc), **because** (parce que), **then** (ensuite), **also** (aussi), **or** (ou).",
    intro: "Ces petits mots rendent tes phrases plus naturelles et ton discours plus clair.",
    groups: [
      {
        title: 'Les indispensables',
        words: [
          { en: 'and', fr: 'et', emoji: '➕', ex: 'I study marketing and communication.', exFr: "J'étudie le marketing et la communication." },
          { en: 'but', fr: 'mais', emoji: '↔️', ex: 'I like London, but it is expensive.', exFr: "J'aime Londres, mais c'est cher." },
          { en: 'so', fr: 'donc, alors', emoji: '➡️', ex: 'It was late, so I took a taxi.', exFr: "Il était tard, donc j'ai pris un taxi." },
          { en: 'because', fr: 'parce que', emoji: '❓', ex: 'I want to go abroad because I love travelling.', exFr: "Je veux partir à l'étranger parce que j'adore voyager." },
          { en: 'then', fr: 'ensuite, puis', emoji: '⏭️', ex: 'First I check my emails, then I write posts.', exFr: "D'abord je lis mes mails, puis j'écris des posts." },
          { en: 'also', fr: 'aussi', emoji: '🔁', ex: 'I also speak Spanish.', exFr: 'Je parle aussi espagnol.', note: "Place : avant le verbe (I also speak), mais après **be** (I am also…)." },
          { en: 'or', fr: 'ou', emoji: '🔀', ex: 'Coffee or tea?', exFr: 'Café ou thé ?' },
          { en: 'first', fr: "d'abord", emoji: '1️⃣', ex: 'First, let me introduce myself.', exFr: "D'abord, je me présente." },
          { en: 'finally', fr: 'enfin, pour finir', emoji: '🔚', ex: 'Finally, I would like to thank you.', exFr: 'Enfin, je voudrais vous remercier.' }
        ]
      }
    ],
    extra: [
      mcq('« Il pleuvait, ___ je suis resté chez moi. »', ['because', 'so', 'but'], 1, "La conséquence → **so** (donc). **Because** donne la cause : I stayed home because it was raining."),
      mcq('« J’ai pris un taxi ___ il était tard. »', ['because', 'so', 'then'], 0, "La cause → **because** (parce que)."),
      fill('I like my job, ___ I want to try something new. (mais)', 'but', "L'opposition → **but**.")
    ]
  }),

  wordUnit({
    id: 'voc-linking-2',
    level: 'B1',
    title: 'Mots de liaison (2)',
    subtitle: 'However, therefore, although, whereas…',
    rule: "Pour argumenter : **however** (cependant), **therefore** (par conséquent), **although** (bien que), **whereas** (alors que), **moreover** (de plus), **for instance** (par exemple), **in addition** (en plus), **as a result** (en conséquence).",
    groups: [
      {
        title: 'Opposer et nuancer',
        words: [
          { en: 'however', fr: 'cependant, pourtant', emoji: '⚖️', ex: 'The campaign was creative. However, it was too expensive.', exFr: 'La campagne était créative. Cependant, elle coûtait trop cher.', note: "En début de phrase, suivi d'une virgule. Jamais « however » pour relier deux morceaux sans point." },
          { en: 'although', fr: 'bien que, même si', emoji: '🌗', ex: 'Although it was raining, we went out.', exFr: 'Bien qu’il pleuve, on est sortis.', note: "Contrairement au français, pas de subjonctif : although + sujet + verbe normal." },
          { en: 'whereas', fr: 'alors que, tandis que', emoji: '🔃', ex: 'Instagram is visual, whereas LinkedIn is more professional.', exFr: 'Instagram est visuel, alors que LinkedIn est plus pro.' },
          { en: 'even though', fr: 'même si (fort)', emoji: '💪', ex: 'Even though I was tired, I finished the report.', exFr: 'Même si j’étais fatigué, j’ai fini le rapport.' }
        ]
      },
      {
        title: 'Ajouter et conclure',
        words: [
          { en: 'moreover', fr: 'de plus, en outre', emoji: '➕', ex: 'Moreover, the budget is limited.', exFr: 'De plus, le budget est limité.', note: "Assez formel. À l'oral : **also**, **plus**, **on top of that**." },
          { en: 'in addition', fr: 'en plus, par ailleurs', emoji: '📎', ex: 'In addition, I speak Spanish.', exFr: 'En plus, je parle espagnol.' },
          { en: 'for instance', fr: 'par exemple', emoji: '👉', ex: 'We could use influencers, for instance.', exFr: 'On pourrait utiliser des influenceurs, par exemple.', note: "Synonyme : **for example**, ou e.g. à l'écrit." },
          { en: 'therefore', fr: 'par conséquent, donc', emoji: '🔜', ex: 'Sales went down. Therefore, we changed the strategy.', exFr: 'Les ventes ont baissé. Par conséquent, on a changé de stratégie.' },
          { en: 'as a result', fr: 'en conséquence, résultat', emoji: '📈', ex: 'As a result, engagement went up by 30%.', exFr: "Résultat, l'engagement a augmenté de 30 %." },
          { en: 'to sum up', fr: 'pour résumer', emoji: '🧾', ex: 'To sum up, the launch was a success.', exFr: 'Pour résumer, le lancement a été un succès.' }
        ]
      }
    ],
    extra: [
      mcq('« Bien qu’il soit jeune, il a beaucoup d’expérience. »', ['Although he is young, he has a lot of experience.', 'Although he be young, he has a lot of experience.', 'However he is young, he has a lot of experience.'], 0, "**Although** + phrase normale (pas de subjonctif en anglais). **However** ne relie pas deux propositions dans la même phrase."),
      mcq('Quel mot convient ? « Our budget is small. ___, we need cheap channels. »', ['Although', 'Therefore', 'Whereas'], 1, "Une conséquence → **Therefore** (par conséquent)."),
      fill('TikTok is for young people, ___ LinkedIn is for professionals. (alors que)', ['whereas', 'while'], "Comparer deux choses opposées → **whereas** (ou while).")
    ]
  })
];
