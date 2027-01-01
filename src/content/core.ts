import { fill, mcq, wordUnit } from './build.js';
import type { Word } from './types';

// « Les 1 000 mots utiles » : les mots les plus fréquents de l'anglais qui ne sont pas déjà dans un autre parcours.
// Par paquets de 100 (10 unités de 10 mots), du plus simple au plus avancé. Un mot déjà en carte ailleurs n'est pas
// répété (vérifié par les tests). Ajoute les nouvelles unités EN FIN de liste.

const w = (en: string, fr: string, emoji: string, ex: string, exFr: string, note?: string): Word => ({ en, fr, emoji, ex, exFr, ...(note ? { note } : {}) });

export const CORE_UNITS = [
  wordUnit({
    id: 'core-place',
    level: 'A1',
    title: 'Dans, sur, sous, entre',
    subtitle: 'In, on, at, under, between…',
    rule: "**in** = dans (in the bag). **on** = sur (on the table). **at** = à un endroit précis (at work, at the station). **from** = d'où ça vient. **to** = où ça va.",
    groups: [
      {
        title: 'Où est-ce ?',
        words: [
          w('in', 'dans', '📥', 'My phone is in my bag.', 'Mon téléphone est dans mon sac.', "Aussi avec une ville ou un pays : **in** Dublin, **in** Ireland."),
          w('on', 'sur', '🔛', 'The keys are on the table.', 'Les clés sont sur la table.', "Aussi avec un jour : **on** Monday."),
          w('at', 'à (un endroit précis)', '📌', 'I am at the station.', 'Je suis à la gare.', "Aussi avec une heure : **at** six."),
          w('under', 'sous', '⬇️', 'The cat is under the bed.', 'Le chat est sous le lit.'),
          w('between', 'entre', '↔️', 'The bank is between the pub and the gym.', 'La banque est entre le pub et la salle de sport.'),
          w('behind', 'derrière', '🔙', 'The park is behind the school.', "Le parc est derrière l'école.")
        ]
      },
      {
        title: "D'où, vers où",
        words: [
          w('from', 'de (provenance)', '🛫', 'I am from France.', 'Je viens de France.'),
          w('to', 'à, vers (destination)', '🛬', 'I go to London every month.', 'Je vais à Londres tous les mois.', "Pas de **to** avec home : I go home."),
          w('into', 'dans (en entrant)', '🚪', 'She walks into the office.', 'Elle entre dans le bureau.'),
          w('without', 'sans', '🚫', 'I drink coffee without milk.', 'Je bois le café sans lait.', "C'est **with** + **out**.")
        ]
      }
    ],
    extra: [
      mcq('The book is ___ the table. (sur)', ['in', 'on', 'at'], 1, "sur une surface → **on** the table."),
      mcq('I live ___ Strasbourg.', ['in', 'on', 'at'], 0, "Une ville → **in** : I live in Strasbourg."),
      fill('The train goes from Paris ___ London.', 'to', "**from** = le départ, **to** = l'arrivée.")
    ]
  }),

  wordUnit({
    id: 'core-do-make',
    level: 'A1',
    title: 'Avoir, faire, prendre, donner',
    subtitle: 'Have, do, make, get, take…',
    rule: "**do** = faire une activité (do sport, do the shopping). **make** = fabriquer, créer (make a cake, make a list). Avec he / she : ha**s**, do**es**, make**s**.",
    groups: [
      {
        title: 'Avoir et faire',
        words: [
          w('to have', 'avoir', '🎒', 'I have two bags.', "J'ai deux sacs.", "Avec he / she : **has**."),
          w('to want', 'vouloir', '🙋', 'I want a new phone.', 'Je veux un nouveau téléphone.', "Pour demander poliment, dis plutôt **I'd like**."),
          w('to do', 'faire (une activité)', '🏃', 'I do sport on Sundays.', 'Je fais du sport le dimanche.'),
          w('to make', 'faire (fabriquer)', '🎂', 'I make a cake for the party.', 'Je fais un gâteau pour la fête.'),
          w('to get', 'obtenir, recevoir', '📬', 'I get a lot of emails.', "Je reçois beaucoup d'e-mails.", "Un mot très courant : il veut aussi dire **devenir** ou **arriver**.")
        ]
      },
      {
        title: 'Avec les mains',
        words: [
          w('to take', 'prendre', '🤏', 'I take the bus every day.', 'Je prends le bus tous les jours.'),
          w('to give', 'donner', '🎁', 'I give my number to the client.', 'Je donne mon numéro au client.'),
          w('to put', 'mettre, poser', '🫳', 'I put my bag on the chair.', 'Je pose mon sac sur la chaise.'),
          w('to keep', 'garder', '🔐', 'I keep my passport in my room.', 'Je garde mon passeport dans ma chambre.'),
          w('to find', 'trouver', '🔎', 'I can’t find my keys.', 'Je ne trouve pas mes clés.')
        ]
      }
    ],
    extra: [
      mcq('I ___ the shopping on Saturdays.', ['do', 'make', 'have'], 0, "Une activité, les courses → **do** the shopping."),
      mcq('She ___ a good job.', ['have', 'has', 'haves'], 1, "Avec **she**, have devient **has**."),
      mcq('I ___ a list before every meeting.', ['do', 'make', 'give'], 1, "On crée une liste → **make** a list.")
    ]
  }),

  wordUnit({
    id: 'core-senses',
    level: 'A1',
    title: 'Regarder, entendre, dire, se souvenir',
    subtitle: 'Watch, hear, tell, remember…',
    rule: "**look at** = poser les yeux sur quelque chose. **watch** = suivre ce qui bouge (un film, un match). **tell** demande une personne : tell **me**. **say** n'en demande pas.",
    groups: [
      {
        title: 'Les sens',
        words: [
          w('to look at', 'regarder (une chose)', '👀', 'Look at this photo.', 'Regarde cette photo.', "N'oublie pas **at**."),
          w('to watch', 'regarder (un film, un match)', '📺', 'We watch a film on Fridays.', 'Nous regardons un film le vendredi.'),
          w('to hear', 'entendre', '👂', 'I can hear music.', "J'entends de la musique."),
          w('to feel', 'se sentir, ressentir', '💗', 'I feel good today.', "Je me sens bien aujourd'hui.", "Pas de « me » : I **feel** good.")
        ]
      },
      {
        title: 'Parler et se souvenir',
        words: [
          w('to talk', 'discuter, parler', '💬', 'We talk about work at lunch.', 'Nous parlons du travail au déjeuner.', "talk **to** someone, talk **about** something."),
          w('to tell', 'dire (à quelqu’un), raconter', '🤫', 'Tell me your name.', 'Dis-moi ton nom.'),
          w('to show', 'montrer', '👉', 'Can you show me the way?', 'Tu peux me montrer le chemin ?'),
          w('to answer', 'répondre', '📞', 'Please answer the question.', 'Réponds à la question, s’il te plaît.', "Sans **to** : answer the question. Le **w** est muet."),
          w('to remember', 'se souvenir de', '🧠', 'I remember her name.', 'Je me souviens de son nom.'),
          w('to forget', 'oublier', '💭', 'Don’t forget your ticket.', "N'oublie pas ton billet.")
        ]
      }
    ],
    extra: [
      mcq('We ___ TV in the evening.', ['look', 'watch', 'hear'], 1, "La télé bouge, on la suit → **watch** TV."),
      mcq('Can you ___ me the price?', ['say', 'tell', 'speak'], 1, "Il y a une personne juste après (**me**) → **tell** me."),
      fill('Look ___ the screen, please.', 'at', "look se construit avec **at** : look **at** the screen.")
    ]
  }),

  wordUnit({
    id: 'core-move',
    level: 'A1',
    title: 'Partir, arriver, attendre',
    subtitle: 'Leave, arrive, wait, try…',
    rule: "**leave** = partir (leave home, sans « from »). **arrive in** une ville, **arrive at** un lieu précis. **wait for** = attendre quelqu'un ou quelque chose.",
    groups: [
      {
        title: 'Se déplacer',
        words: [
          w('to leave', 'partir, quitter', '🚪', 'I leave home at eight.', 'Je pars de chez moi à huit heures.'),
          w('to arrive', 'arriver', '🛬', 'The train arrives at six.', 'Le train arrive à six heures.'),
          w('to walk', 'marcher', '🚶', 'I walk to work.', 'Je vais au travail à pied.', "Le **l** est muet : « ouôk »."),
          w('to drive', 'conduire', '🚗', 'I drive a small car.', 'Je conduis une petite voiture.'),
          w('to travel', 'voyager', '🧳', 'I want to travel in Asia.', 'Je veux voyager en Asie.'),
          w('to turn', 'tourner', '↪️', 'Turn left after the bank.', 'Tourne à gauche après la banque.')
        ]
      },
      {
        title: 'Attendre, essayer',
        words: [
          w('to wait', 'attendre', '⏳', 'Wait for me, please.', "Attends-moi, s'il te plaît.", "Attendre quelqu'un = wait **for** someone."),
          w('to stop', "arrêter, s'arrêter", '🛑', 'The bus stops here.', "Le bus s'arrête ici."),
          w('to try', 'essayer', '🎯', 'I try to speak English every day.', "J'essaie de parler anglais tous les jours."),
          w('to choose', 'choisir', '☝️', 'You can choose the date.', 'Tu peux choisir la date.')
        ]
      }
    ],
    extra: [
      mcq('I am waiting ___ the bus.', ['the', 'at', 'for'], 2, "Attendre quelque chose → wait **for** the bus."),
      mcq('« Je pars de chez moi à 8 h » :', ['I leave home at eight.', 'I leave from home at eight.', 'I part home at eight.'], 0, "**leave** s'emploie sans « from » → I **leave** home."),
      mcq('We arrive ___ London at six.', ['to', 'in', 'on'], 1, "Une ville → arrive **in** London. Jamais « arrive to ».")
    ]
  }),

  wordUnit({
    id: 'core-time',
    level: 'A1',
    title: 'Avant, après, bientôt',
    subtitle: 'Day, year, before, after, again…',
    rule: "**before** = avant, **after** = après, **during** = pendant (un moment), **again** = encore une fois, **already** = déjà.",
    groups: [
      {
        title: 'Les durées',
        words: [
          w('a minute', 'une minute', '⏱️', 'I need a minute.', "J'ai besoin d'une minute."),
          w('a day', 'un jour, une journée', '☀️', 'Have a good day!', 'Bonne journée !'),
          w('a month', 'un mois', '🗓️', 'I start in a month.', 'Je commence dans un mois.'),
          w('a year', 'un an, une année', '🎆', 'I want to live abroad for a year.', "Je veux vivre à l'étranger pendant un an.")
        ]
      },
      {
        title: 'Dans quel ordre',
        words: [
          w('before', 'avant', '⬅️', 'Call me before the meeting.', 'Appelle-moi avant la réunion.'),
          w('after', 'après', '➡️', 'I go to the gym after work.', 'Je vais à la salle de sport après le travail.'),
          w('during', 'pendant', '🎬', 'Don’t talk during the film.', 'Ne parle pas pendant le film.'),
          w('again', 'encore, à nouveau', '🔁', 'Can you say it again?', 'Tu peux le redire ?'),
          w('already', 'déjà', '✔️', 'The shop is already closed.', 'Le magasin est déjà fermé.'),
          w('soon', 'bientôt', '🔜', 'See you soon!', 'À bientôt !')
        ]
      }
    ],
    extra: [
      mcq('Monday comes ___ Tuesday.', ['after', 'before', 'during'], 1, "Monday est avant Tuesday → **before**."),
      fill('Sorry, can you say that ___? (encore une fois)', 'again', "**again** = encore une fois, à la fin de la phrase."),
      mcq('There are twelve months in a ___.', ['day', 'month', 'year'], 2, "Douze mois → un an, **a year**.")
    ]
  }),

  wordUnit({
    id: 'core-degree',
    level: 'A1',
    title: 'Très, trop, seulement, peut-être',
    subtitle: 'Very, too, really, only, maybe…',
    rule: "**very** = très. **too** devant un adjectif = trop (too expensive). **too** en fin de phrase = aussi (me too). **enough** se place **après** l'adjectif : big **enough**.",
    groups: [
      {
        title: 'Plus ou moins fort',
        words: [
          w('very', 'très', '🔝', 'This coffee is very hot.', 'Ce café est très chaud.'),
          w('too', 'trop ; aussi', '🥵', 'This bag is too big.', 'Ce sac est trop grand.', "En fin de phrase, **too** = aussi : Me **too**!"),
          w('really', 'vraiment', '❗', 'I really like this city.', "J'aime vraiment cette ville."),
          w('enough', 'assez', '👌', 'We have enough time.', 'Nous avons assez de temps.', "Se prononce « inoff »."),
          w('almost', 'presque', '🔋', 'It is almost ready.', "C'est presque prêt.")
        ]
      },
      {
        title: 'Nuancer',
        words: [
          w('only', 'seulement', '☝️', 'I have only one question.', "J'ai seulement une question."),
          w('still', 'encore, toujours (ça continue)', '⏩', 'I still live with my parents.', "J'habite encore chez mes parents."),
          w('maybe', 'peut-être', '🤷', 'Maybe he is late.', 'Il est peut-être en retard.'),
          w('together', 'ensemble', '🤝', 'We work together.', 'Nous travaillons ensemble.'),
          w('about', 'à propos de ; environ', '💬', 'This book is about marketing.', 'Ce livre parle de marketing.', "Avec un chiffre = environ : **about** ten people.")
        ]
      }
    ],
    extra: [
      mcq('« trop cher » :', ['very expensive', 'too expensive', 'enough expensive'], 1, "trop + adjectif → **too** expensive. very expensive = **très** cher."),
      mcq('« assez grand » :', ['enough big', 'big enough', 'too big'], 1, "**enough** se place après l'adjectif → big **enough**."),
      mcq('« I like tea. » « Me ___! » (moi aussi)', ['too', 'very', 'still'], 0, "Moi aussi → Me **too**!")
    ]
  }),

  wordUnit({
    id: 'core-adjectives-1',
    level: 'A1',
    title: 'Rapide, lent, court, plein',
    subtitle: 'Fast, slow, short, full, same…',
    rule: "Un adjectif reste toujours pareil et se place **avant** le nom : a **fast** car, two **fast** cars. **the same** = le même, toujours avec **the**.",
    groups: [
      {
        title: 'Les contraires',
        words: [
          w('fast', 'rapide, vite', '🐇', 'This train is fast.', 'Ce train est rapide.'),
          w('slow', 'lent', '🐢', 'My computer is slow.', 'Mon ordinateur est lent.'),
          w('high', 'haut, élevé', '⛰️', 'The price is high.', 'Le prix est élevé.', "Le **gh** est muet : « haï »."),
          w('low', 'bas, faible', '📉', 'The salary is low.', 'Le salaire est bas.'),
          w('full', 'plein, complet', '🈵', 'The hotel is full.', "L'hôtel est complet."),
          w('empty', 'vide', '🫙', 'The fridge is empty.', 'Le frigo est vide.')
        ]
      },
      {
        title: 'Décrire et comparer',
        words: [
          w('short', 'court ; petit (en taille)', '📏', 'The meeting is short.', 'La réunion est courte.'),
          w('strong', 'fort', '💪', 'I like strong coffee.', "J'aime le café fort."),
          w('different', 'différent', '🔀', 'My new job is very different.', 'Mon nouveau travail est très différent.'),
          w('same', 'même, pareil', '🟰', 'We have the same phone.', 'Nous avons le même téléphone.', "Toujours avec **the** : **the** same.")
        ]
      }
    ],
    extra: [
      mcq('Le contraire de « fast » :', ['low', 'slow', 'full'], 1, "rapide / lent → fast / **slow**. low = bas."),
      mcq('The glass is ___. There is no water.', ['full', 'empty', 'high'], 1, "Pas d'eau dedans → vide, **empty**."),
      mcq('« le même bureau » :', ['same office', 'the same office', 'the office same'], 1, "**the** est obligatoire → **the same** office.")
    ]
  }),

  wordUnit({
    id: 'core-adjectives-2',
    level: 'A1',
    title: 'Beau, intéressant, vrai, faux',
    subtitle: 'Beautiful, interesting, wrong, safe…',
    rule: "**right** = juste, **wrong** = faux. I am right = j'ai raison, I am wrong = j'ai tort : on utilise **be**, pas **have**. **hard** = dur, difficile.",
    groups: [
      {
        title: 'Donner son avis',
        words: [
          w('great', 'super, génial', '🤩', 'It is a great idea.', "C'est une super idée."),
          w('beautiful', 'beau, belle', '🌅', 'The beach is beautiful.', 'La plage est belle.'),
          w('interesting', 'intéressant', '🧐', 'Your job is interesting.', 'Ton travail est intéressant.'),
          w('boring', 'ennuyeux', '🥱', 'This film is boring.', 'Ce film est ennuyeux.', "Ne dis pas « I am boring » : ça veut dire « je suis ennuyeux »."),
          w('important', 'important', '⭐', 'This meeting is important.', 'Cette réunion est importante.')
        ]
      },
      {
        title: 'Vrai, sûr, propre',
        words: [
          w('true', 'vrai', '💯', 'It is a true story.', "C'est une histoire vraie."),
          w('wrong', 'faux, mauvais', '❌', 'This is the wrong address.', "Ce n'est pas la bonne adresse.", "Le **w** est muet. I am **wrong** = j'ai tort."),
          w('hard', 'dur, difficile', '🪨', 'The test is hard.', 'Le test est difficile.'),
          w('safe', 'sûr, sans danger', '🦺', 'This street is safe at night.', 'Cette rue est sûre la nuit.'),
          w('clean', 'propre', '🧼', 'The kitchen is clean.', 'La cuisine est propre.')
        ]
      }
    ],
    extra: [
      mcq("« J'ai tort » :", ['I have wrong.', 'I am wrong.', 'I wrong.'], 1, "Avoir tort se dit avec **be** → I **am** wrong."),
      mcq('« I am boring » veut dire :', ["Je m'ennuie.", 'Je suis ennuyeux.', 'Je suis occupé.'], 1, "**boring** décrit ce qui ennuie. Je m'ennuie = I am **bored**."),
      mcq('The room is ___. I cleaned it this morning.', ['clean', 'hard', 'wrong'], 0, "Je l'ai nettoyée → propre, **clean**.")
    ]
  }),

  wordUnit({
    id: 'core-words',
    level: 'A1',
    title: 'Question, réponse, message',
    subtitle: 'Question, word, language, email…',
    rule: "On **pose** une question avec **ask** : ask a question. **information** n'a jamais de **s** et jamais de **an** : some information.",
    groups: [
      {
        title: 'Communiquer',
        words: [
          w('a question', 'une question', '❓', 'I have a question.', "J'ai une question.", "Poser une question = **ask** a question."),
          w('an answer', 'une réponse', '💡', 'This is the right answer.', "C'est la bonne réponse."),
          w('a message', 'un message', '✉️', 'I have a new message.', "J'ai un nouveau message."),
          w('an email', 'un e-mail', '📧', 'I write an email to my boss.', "J'écris un e-mail à mon patron."),
          w('an address', 'une adresse', '🏠', 'What is your address?', 'Quelle est ton adresse ?', "Deux **d** en anglais.")
        ]
      },
      {
        title: 'Apprendre',
        words: [
          w('a word', 'un mot', '🔤', 'I learn ten words a day.', "J'apprends dix mots par jour."),
          w('a language', 'une langue', '🗣️', 'English is a useful language.', "L'anglais est une langue utile."),
          w('information', 'des informations', 'ℹ️', 'I need some information.', "J'ai besoin d'informations.", "Jamais de **s** en anglais."),
          w('an example', 'un exemple', '📝', 'Can you give me an example?', 'Tu peux me donner un exemple ?', "Avec un **a** : ex**a**mple."),
          w('a story', 'une histoire', '📖', 'She tells a funny story.', 'Elle raconte une histoire drôle.')
        ]
      }
    ],
    extra: [
      mcq('« Je peux poser une question ? »', ['Can I ask a question?', 'Can I pose a question?', 'Can I put a question?'], 0, "Poser une question → **ask** a question."),
      mcq("« J'ai besoin d'informations » :", ['I need informations.', 'I need an information.', 'I need some information.'], 2, "**information** ne se compte pas → **some** information."),
      fill('What is the right ___? It is number three. (réponse)', 'answer', "une réponse = an **answer**. Le **w** ne se prononce pas.")
    ]
  }),

  wordUnit({
    id: 'core-life',
    level: 'A1',
    title: 'La vie, le monde, les lieux',
    subtitle: 'Life, world, country, city, thing…',
    rule: "Le pluriel : un **s** en général (car**s**, place**s**). Après une consonne, **-y** devient **-ies** : city → cit**ies**, country → countr**ies**. life → li**ves**.",
    groups: [
      {
        title: 'Autour de moi',
        words: [
          w('the world', 'le monde', '🌍', 'I want to see the world.', 'Je veux voir le monde.'),
          w('a country', 'un pays', '🗺️', 'Ireland is a small country.', "L'Irlande est un petit pays."),
          w('a city', 'une grande ville', '🌆', 'Dublin is a nice city.', 'Dublin est une ville agréable.'),
          w('a place', 'un endroit, un lieu', '📍', 'I know a good place for lunch.', 'Je connais un bon endroit pour déjeuner.'),
          w('a school', 'une école', '🏫', 'My school is in Strasbourg.', 'Mon école est à Strasbourg.'),
          w('a car', 'une voiture', '🚗', 'I go to work by car.', 'Je vais au travail en voiture.')
        ]
      },
      {
        title: 'Les choses de la vie',
        words: [
          w('life', 'la vie', '🌱', 'I love my life here.', "J'adore ma vie ici.", "Sans **the** quand on parle de la vie en général : **Life** is good."),
          w('a thing', 'une chose', '📦', 'I have three things to do.', "J'ai trois choses à faire."),
          w('a way', 'un chemin ; une façon', '🛤️', 'This is the best way to learn.', "C'est la meilleure façon d'apprendre."),
          w('music', 'la musique', '🎵', 'I love French music.', "J'adore la musique française.")
        ]
      }
    ],
    extra: [
      mcq('Le pluriel de « city » :', ['citys', 'cities', 'cityes'], 1, "Consonne + **y** → **ies** : cit**ies**."),
      mcq('France is a ___.', ['city', 'country', 'world'], 1, "La France est un pays → a **country**."),
      fill('I have many ___ to do today. (choses)', 'things', "une chose = a thing, plusieurs choses = thing**s**.")
    ]
  })
];
