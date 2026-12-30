import { fill, mcq, wordUnit } from './build.js';
import type { Word } from './types';

// Mots de base (A1) : chiffres, jours, heure, famille, nourriture, maison, météo, verbes…
// Règle des identifiants : ajoute les nouveaux mots EN FIN de la dernière liste d'une unité.

const w = (en: string, fr: string, emoji: string, ex: string, exFr: string, note?: string): Word => ({ en, fr, emoji, ex, exFr, ...(note ? { note } : {}) });

export const BASIC_UNITS = [
  wordUnit({
    id: 'voc-numbers-1',
    level: 'A1',
    title: 'Les chiffres de 1 à 12',
    subtitle: 'Compter, donner son numéro',
    rule: "**one** 1 · **two** 2 · **three** 3 · **four** 4 · **five** 5 · **six** 6 · **seven** 7 · **eight** 8 · **nine** 9 · **ten** 10 · **eleven** 11 · **twelve** 12. Un numéro de téléphone se dit **chiffre par chiffre**.",
    intro: "Écoute chaque chiffre et répète-le à voix haute. Au téléphone, 0 se dit « oh » ou « zero ».",
    groups: [
      {
        title: 'De 1 à 6',
        words: [
          w('one', 'un (1)', '1️⃣', 'I have one brother.', "J'ai un frère.", "Se prononce « ouane »."),
          w('two', 'deux (2)', '2️⃣', 'We have two cats.', 'Nous avons deux chats.', "Le **w** ne se prononce pas : « tou »."),
          w('three', 'trois (3)', '3️⃣', 'I speak three languages.', 'Je parle trois langues.', "**th** : le bout de la langue entre les dents."),
          w('four', 'quatre (4)', '4️⃣', 'There are four people in my team.', 'Il y a quatre personnes dans mon équipe.'),
          w('five', 'cinq (5)', '5️⃣', 'The shop closes at five.', 'Le magasin ferme à cinq heures.'),
          w('six', 'six (6)', '6️⃣', 'I get up at six.', 'Je me lève à six heures.')
        ]
      },
      {
        title: 'De 7 à 12',
        words: [
          w('seven', 'sept (7)', '7️⃣', 'There are seven days in a week.', 'Il y a sept jours dans une semaine.'),
          w('eight', 'huit (8)', '8️⃣', 'I start work at eight.', 'Je commence le travail à huit heures.', "Se prononce « éït » : le **gh** est muet."),
          w('nine', 'neuf (9)', '9️⃣', 'The meeting is at nine.', 'La réunion est à neuf heures.'),
          w('ten', 'dix (10)', '🔟', 'It costs ten pounds.', 'Ça coûte dix livres.'),
          w('eleven', 'onze (11)', '🕚', 'I go to bed at eleven.', 'Je me couche à onze heures.'),
          w('twelve', 'douze (12)', '🕛', 'There are twelve months in a year.', 'Il y a douze mois dans une année.')
        ]
      }
    ],
    extra: [
      mcq('Two + three =', ['four', 'five', 'six'], 1, "2 + 3 = 5 → **five**."),
      mcq('Quel chiffre vient après « seven » ?', ['six', 'eight', 'nine'], 1, "seven (7) → **eight** (8)."),
      mcq('Numéro de téléphone : « three, one, nine »', ['3 1 9', '3 9 1', '2 1 9'], 0, "three = 3, one = 1, nine = 9. On lit **chiffre par chiffre**.")
    ]
  }),

  wordUnit({
    id: 'voc-numbers-2',
    level: 'A1',
    title: 'Les grands nombres et les prix',
    subtitle: 'De 13 à 1 000, demander combien ça coûte',
    rule: "**-teen** = de 13 à 19 (thir**teen**, fif**teen**). **-ty** = les dizaines (thir**ty** 30, fif**ty** 50). 21 = twenty**-**one. 100 = **a hundred**. Le prix : **How much is it?**",
    intro: "Le piège : **thirteen** (13) et **thirty** (30) se ressemblent. Pour 13, on appuie sur la fin : thir-TEEN. Pour 30, sur le début : THIR-ty.",
    groups: [
      {
        title: 'Les nombres',
        words: [
          w('thirteen', 'treize (13)', '🔢', 'My sister is thirteen.', 'Ma sœur a treize ans.'),
          w('fifteen', 'quinze (15)', '🔢', 'The bus leaves in fifteen minutes.', 'Le bus part dans quinze minutes.', "Attention : fi**f**teen, pas « fiveteen »."),
          w('twenty', 'vingt (20)', '🔢', 'I have twenty emails.', "J'ai vingt e-mails."),
          w('thirty', 'trente (30)', '🔢', 'It takes thirty minutes.', 'Ça prend trente minutes.'),
          w('forty', 'quarante (40)', '🔢', 'My manager is forty.', 'Ma responsable a quarante ans.', "Sans **u** : f**o**rty, alors que 4 s'écrit f**ou**r."),
          w('fifty', 'cinquante (50)', '🔢', 'The ticket is fifty euros.', 'Le billet est à cinquante euros.'),
          w('a hundred', 'cent (100)', '💯', 'There are a hundred people here.', 'Il y a cent personnes ici.'),
          w('a thousand', 'mille (1 000)', '🔢', 'The rent is a thousand pounds.', 'Le loyer est de mille livres.', "À l'écrit, on met une virgule : 1,000.")
        ]
      },
      {
        title: 'Les prix',
        words: [
          w('a price', 'un prix', '🏷️', 'The price is on the box.', 'Le prix est sur la boîte.'),
          w('cheap', 'pas cher', '👍', 'This café is cheap.', "Ce café n'est pas cher."),
          w('expensive', 'cher', '💸', 'London is expensive.', 'Londres est une ville chère.'),
          w('money', "de l'argent", '💷', 'I have no money on me.', "Je n'ai pas d'argent sur moi.", "Toujours au singulier : money **is**, jamais « moneys ».")
        ]
      }
    ],
    extra: [
      mcq('Comment écrit-on 25 ?', ['twenty-five', 'twenty and five', 'two-five'], 0, "Dizaine + tiret + unité : **twenty-five**."),
      mcq('Tu veux connaître le prix. Tu demandes :', ['How much is it?', 'How many is it?', 'How is it?'], 0, "Pour un prix → **How much is it?** (How many = combien, pour des choses qu'on compte.)"),
      mcq('« Thirty » =', ['13', '30', '33'], 1, "**-ty** = dizaine → 30. **-teen** → 13 (thirteen).")
    ]
  }),

  wordUnit({
    id: 'voc-days',
    level: 'A1',
    title: 'Les jours de la semaine',
    subtitle: 'Monday, today, tomorrow…',
    rule: "Les jours prennent toujours une **majuscule** : **M**onday. Devant un jour → **on** : on Monday. Avec un **s**, c'est une habitude : on Mondays = le lundi, tous les lundis.",
    groups: [
      {
        title: 'Les sept jours',
        words: [
          w('Monday', 'lundi', '📅', 'I start on Monday.', 'Je commence lundi.'),
          w('Tuesday', 'mardi', '📅', 'The meeting is on Tuesday.', 'La réunion est mardi.', "Tuesday et Thursday se ressemblent : T**ue** = mardi, T**hu** = jeudi."),
          w('Wednesday', 'mercredi', '📅', 'I play football on Wednesday.', 'Je joue au foot mercredi.', "Le premier **d** est muet : « ouènzdé »."),
          w('Thursday', 'jeudi', '📅', 'She works on Thursday.', 'Elle travaille jeudi.'),
          w('Friday', 'vendredi', '📅', 'We go out on Friday.', 'On sort vendredi.'),
          w('Saturday', 'samedi', '📅', 'The bank is closed on Saturday.', 'La banque est fermée samedi.'),
          w('Sunday', 'dimanche', '📅', 'I call my parents on Sunday.', "J'appelle mes parents dimanche.")
        ]
      },
      {
        title: "Aujourd'hui, demain, hier",
        words: [
          w('today', "aujourd'hui", '📍', 'I am at home today.', "Je suis à la maison aujourd'hui."),
          w('tomorrow', 'demain', '➡️', 'See you tomorrow!', 'À demain !', "Un seul **m**, deux **r** : to**m**o**rr**ow."),
          w('yesterday', 'hier', '⬅️', 'Yesterday was Sunday.', "Hier, c'était dimanche."),
          w('a week', 'une semaine', '🗓️', 'I am here for a week.', 'Je suis ici pour une semaine.'),
          w('the weekend', 'le week-end', '🎉', 'I sleep a lot at the weekend.', 'Je dors beaucoup le week-end.', "**at** the weekend (UK), **on** the weekend (US).")
        ]
      }
    ],
    extra: [
      mcq("Aujourd'hui, c'est mardi. Demain, c'est :", ['Monday', 'Wednesday', 'Thursday'], 1, "Tuesday (mardi) → **Wednesday** (mercredi)."),
      fill('The meeting is ___ Friday. (préposition)', 'on', "Devant un jour → **on**."),
      mcq('« I work from home on Fridays » veut dire :', ['Je télétravaille ce vendredi', 'Je télétravaille le vendredi', 'Je télétravaille depuis vendredi'], 1, "Avec un **s** : tous les vendredis, une habitude.")
    ]
  }),

  wordUnit({
    id: 'voc-months',
    level: 'A1',
    title: 'Les mois et les saisons',
    subtitle: 'January, summer, une date…',
    rule: "Les mois prennent une **majuscule**. Devant un mois ou une saison → **in** : in June, in summer. Devant une date précise → **on** : on 5 June (on dit « the fifth of June »).",
    groups: [
      {
        title: 'Les douze mois',
        words: [
          w('January', 'janvier', '❄️', 'My birthday is in January.', 'Mon anniversaire est en janvier.'),
          w('February', 'février', '💘', 'It is cold in February.', 'Il fait froid en février.'),
          w('March', 'mars', '🌱', 'The course starts in March.', 'Le cours commence en mars.'),
          w('April', 'avril', '🌧️', 'It rains a lot in April.', 'Il pleut beaucoup en avril.'),
          w('May', 'mai', '🌼', 'We are on holiday in May.', 'On est en vacances en mai.'),
          w('June', 'juin', '☀️', 'My exams are in June.', 'Mes examens sont en juin.', "June = juin, July = juillet : ne les confonds pas."),
          w('July', 'juillet', '🏖️', 'I go to Spain in July.', 'Je vais en Espagne en juillet.'),
          w('August', 'août', '🌞', 'The office is quiet in August.', 'Le bureau est calme en août.'),
          w('September', 'septembre', '🎒', 'School starts in September.', "L'école commence en septembre."),
          w('October', 'octobre', '🎃', 'Halloween is in October.', 'Halloween est en octobre.'),
          w('November', 'novembre', '🍂', 'It gets dark early in November.', 'La nuit tombe tôt en novembre.'),
          w('December', 'décembre', '🎄', 'I see my family in December.', 'Je vois ma famille en décembre.')
        ]
      },
      {
        title: 'Les saisons',
        words: [
          w('spring', 'le printemps', '🌷', 'I love spring.', "J'adore le printemps."),
          w('summer', "l'été", '🌻', 'It is hot in summer.', 'Il fait chaud en été.'),
          w('autumn', "l'automne", '🍁', 'The trees are red in autumn.', 'Les arbres sont rouges en automne.', "Aux États-Unis, on dit **fall**."),
          w('winter', "l'hiver", '⛄', 'I ski in winter.', 'Je fais du ski en hiver.')
        ]
      }
    ],
    extra: [
      fill('My birthday is ___ August. (préposition)', 'in', "Devant un mois → **in**. Devant une date précise → on (on 12 August)."),
      mcq('Quel mois vient juste après « June » ?', ['May', 'July', 'August'], 1, "June (juin) → **July** (juillet).")
    ]
  }),

  wordUnit({
    id: 'voc-clock',
    level: 'A1',
    title: "Dire l'heure",
    subtitle: "O'clock, half past, in the morning…",
    rule: "**It's three o'clock** = 3 h pile. **half past** three = 3 h 30. **quarter past** three = 3 h 15. **quarter to** four = 3 h 45. Devant une heure → **at** : at 9. **am** = le matin, **pm** = après midi.",
    intro: "Pour demander l'heure : **What time is it?** Le plus simple pour répondre, c'est de lire les chiffres : 3.40 → « three forty ».",
    groups: [
      {
        title: "L'heure",
        words: [
          w("o'clock", 'heure(s) pile', '🕒', "It's three o'clock.", 'Il est trois heures.', "Seulement pour une heure pile : on ne dit pas « three thirty o'clock »."),
          w('half past', 'et demie', '🕞', 'The train is at half past six.', 'Le train est à six heures et demie.'),
          w('quarter past', 'et quart', '🕝', "It's quarter past two.", 'Il est deux heures et quart.'),
          w('quarter to', 'moins le quart', '🕜', "It's quarter to one.", 'Il est une heure moins le quart.', "On nomme l'heure qui **arrive** : quarter to one = 12 h 45.")
        ]
      },
      {
        title: 'Les moments de la journée',
        words: [
          w('the morning', 'le matin', '🌅', 'I work in the morning.', 'Je travaille le matin.', "**in** the morning, **in** the afternoon, **in** the evening, mais **at** night."),
          w('the afternoon', "l'après-midi", '🌤️', 'I am free in the afternoon.', "Je suis libre l'après-midi."),
          w('the evening', 'le soir', '🌆', 'We watch TV in the evening.', 'On regarde la télé le soir.'),
          w('at night', 'la nuit', '🌙', 'I sleep at night.', 'Je dors la nuit.'),
          w('early', 'tôt, en avance', '🐓', 'I get up early.', 'Je me lève tôt.'),
          w('late', 'tard, en retard', '🏃', 'Sorry, I am late!', 'Désolé, je suis en retard !'),
          w('now', 'maintenant', '👇', 'I am busy now.', 'Je suis occupé maintenant.'),
          w('later', 'plus tard', '⏳', 'I can call you later.', "Je peux t'appeler plus tard.")
        ]
      }
    ],
    extra: [
      mcq('« Half past seven » =', ['6 h 30', '7 h 30', '7 h 15'], 1, "half past seven = la moitié après sept → **7 h 30**."),
      mcq('« Quarter to nine » =', ['8 h 45', '9 h 15', '9 h 45'], 0, "quarter **to** nine = un quart d'heure **avant** neuf heures → 8 h 45."),
      fill('The meeting is ___ ten. (préposition)', 'at', "Devant une heure → **at**."),
      mcq('3 pm =', ["3 h du matin", "15 h", "13 h"], 1, "**pm** = après midi → 3 pm = 15 h.")
    ]
  }),

  wordUnit({
    id: 'voc-family',
    level: 'A1',
    title: 'La famille et les gens',
    subtitle: 'Mother, brother, friend, child…',
    rule: "**mother** / **father** = mère / père, **brother** / **sister** = frère / sœur. Attention : **parents** = seulement le père et la mère ; les autres membres de la famille = **relatives**. Un **child**, deux **children**.",
    groups: [
      {
        title: 'La famille',
        words: [
          w('a mother', 'une mère', '👩', 'My mother is a teacher.', 'Ma mère est professeure.', "« Maman » se dit **mum** (UK) ou **mom** (US)."),
          w('a father', 'un père', '👨', 'My father likes music.', 'Mon père aime la musique.', "« Papa » se dit **dad**."),
          w('a brother', 'un frère', '👦', 'I have a brother.', "J'ai un frère."),
          w('a sister', 'une sœur', '👧', 'I have a sister.', "J'ai une sœur."),
          w('a son', 'un fils', '👶', 'They have a son.', 'Ils ont un fils.'),
          w('a daughter', 'une fille (leur fille)', '👨‍👧', 'She has a daughter.', 'Elle a une fille.', "**daughter** = la fille de quelqu'un ; **girl** = une fille en général. Le **gh** est muet."),
          w('a husband', 'un mari', '🤵', 'Her husband is from Canada.', 'Son mari vient du Canada.'),
          w('a wife', 'une femme (épouse)', '👰', 'His wife is a doctor.', 'Sa femme est médecin.')
        ]
      },
      {
        title: 'Les gens',
        words: [
          w('a man', 'un homme', '🧔', 'He is a kind man.', "C'est un homme gentil.", "Pluriel irrégulier : one man, two **men**."),
          w('a woman', 'une femme', '👩‍🦰', 'She is a tall woman.', "C'est une grande femme.", "Pluriel irrégulier : one woman, two **women** (« ouimin »)."),
          w('a child', 'un enfant', '🧒', 'She has a child.', 'Elle a un enfant.', "Pluriel irrégulier : one child, two **children**. **Kid** est plus familier."),
          w('a friend', 'un ami, une amie', '🧑‍🤝‍🧑', 'Tom is a friend.', 'Tom est un ami.'),
          w('people', 'des gens', '👥', 'The people here are nice.', 'Les gens ici sont sympas.', "Toujours au pluriel : people **are**, jamais « people is »."),
          w('a neighbour', 'un voisin, une voisine', '🏘️', 'I have a neighbour from Spain.', "J'ai un voisin espagnol.", "Orthographe US : **neighbor**.")
        ]
      }
    ],
    extra: [
      mcq('One child, two ___', ['childs', 'children', 'childrens'], 1, "Pluriel irrégulier : child → **children**, sans s."),
      mcq("La mère de ta mère est ta :", ['grandmother', 'grandfather', 'sister'], 0, "**grand** + mother = grand-mère. Pareil : grandfather = grand-père."),
      fill('The people in my team ___ very nice. (be)', 'are', "**people** est toujours pluriel → **are**.")
    ]
  }),

  wordUnit({
    id: 'voc-food',
    level: 'A1',
    title: 'Manger et boire',
    subtitle: 'Bread, water, breakfast, hungry…',
    rule: "Les repas : **breakfast** (matin), **lunch** (midi), **dinner** (soir). On dit **have** breakfast, sans article. Avoir faim = **be** hungry, avoir soif = **be** thirsty : I **am** hungry.",
    groups: [
      {
        title: 'Les aliments',
        words: [
          w('bread', 'du pain', '🍞', 'I buy bread every day.', "J'achète du pain tous les jours."),
          w('cheese', 'du fromage', '🧀', 'I love French cheese.', "J'adore le fromage français."),
          w('meat', 'de la viande', '🥩', "She doesn't eat meat.", 'Elle ne mange pas de viande.'),
          w('fish', 'du poisson', '🐟', 'We eat fish on Fridays.', 'On mange du poisson le vendredi.'),
          w('chicken', 'du poulet', '🍗', 'I would like the chicken, please.', "Je voudrais le poulet, s'il vous plaît."),
          w('vegetables', 'des légumes', '🥦', 'I eat a lot of vegetables.', 'Je mange beaucoup de légumes.', "Trois syllabes : « VÈDJ-te-bolz »."),
          w('an apple', 'une pomme', '🍎', 'I have an apple in my bag.', "J'ai une pomme dans mon sac."),
          w('an egg', 'un œuf', '🥚', 'I have an egg for breakfast.', 'Je mange un œuf au petit-déjeuner.')
        ]
      },
      {
        title: 'Boire et les repas',
        words: [
          w('water', "de l'eau", '💧', 'Can I have some water, please?', "Je peux avoir de l'eau, s'il vous plaît ?"),
          w('milk', 'du lait', '🥛', 'I drink tea with milk.', 'Je bois du thé avec du lait.'),
          w('breakfast', 'le petit-déjeuner', '🥐', 'I have breakfast at seven.', 'Je prends mon petit-déjeuner à sept heures.'),
          w('lunch', 'le déjeuner', '🥪', 'We have lunch at one.', 'On déjeune à une heure.'),
          w('dinner', 'le dîner', '🍽️', 'Dinner is ready!', 'Le dîner est prêt !'),
          w('hungry', 'qui a faim', '😋', "I'm hungry.", "J'ai faim.", "En anglais on **est** affamé : I **am** hungry, jamais « I have hungry »."),
          w('thirsty', 'qui a soif', '🥤', "Are you thirsty?", 'Tu as soif ?')
        ]
      }
    ],
    extra: [
      mcq("« J'ai faim » se dit :", ['I have hungry.', "I'm hungry.", 'I have hunger.'], 1, "La faim, la soif, l'âge → verbe **be** : I**'m** hungry."),
      mcq('Le repas de midi, c’est :', ['breakfast', 'lunch', 'dinner'], 1, "breakfast = matin, **lunch** = midi, dinner = soir."),
      fill('I ___ breakfast at eight. (verbe)', ['have', 'eat'], "On dit **have** breakfast (eat breakfast est possible), jamais « take breakfast ».")
    ]
  }),

  wordUnit({
    id: 'voc-house',
    level: 'A1',
    title: 'La maison et les objets',
    subtitle: 'Kitchen, bed, key, phone…',
    rule: "Les pièces : **kitchen** (cuisine), **bedroom** (chambre), **bathroom** (salle de bains), **living room** (salon). Pour décrire : **There is** a table (une chose), **There are** two chairs (plusieurs).",
    groups: [
      {
        title: 'Les pièces et les meubles',
        words: [
          w('a house', 'une maison', '🏠', 'They have a house near the sea.', 'Ils ont une maison près de la mer.', "**house** = le bâtiment ; **home** = chez soi : I'm at home."),
          w('a kitchen', 'une cuisine', '🍳', 'The flat has a kitchen.', "L'appartement a une cuisine."),
          w('a bedroom', 'une chambre', '🛏️', 'I have a bedroom with a view.', "J'ai une chambre avec vue."),
          w('a bathroom', 'une salle de bains', '🛁', 'There is a bathroom upstairs.', "Il y a une salle de bains à l'étage."),
          w('a door', 'une porte', '🚪', 'There is a door on the left.', 'Il y a une porte à gauche.'),
          w('a window', 'une fenêtre', '🪟', 'I need a window in my room.', "J'ai besoin d'une fenêtre dans ma chambre."),
          w('a table', 'une table', '🪑', 'We have a table for four.', 'Nous avons une table pour quatre.')
        ]
      },
      {
        title: 'Les objets de tous les jours',
        words: [
          w('a key', 'une clé', '🔑', 'This is a key for the office.', "Voici une clé pour le bureau."),
          w('a bag', 'un sac', '🎒', 'I have a bag and a coat.', "J'ai un sac et un manteau."),
          w('a phone', 'un téléphone', '📱', 'I need a phone and a laptop.', "J'ai besoin d'un téléphone et d'un ordinateur portable."),
          w('a book', 'un livre', '📖', 'She is reading a book.', 'Elle lit un livre.'),
          w('glasses', 'des lunettes', '👓', 'Where are my glasses?', 'Où sont mes lunettes ?', "Toujours pluriel. **a glass** = un verre."),
          w('an umbrella', 'un parapluie', '☂️', 'Take an umbrella!', 'Prends un parapluie !')
        ]
      }
    ],
    extra: [
      mcq('On dort dans :', ['the kitchen', 'the bedroom', 'the bathroom'], 1, "**bed** (lit) + room = bedroom, la chambre."),
      mcq('There ___ two windows in my room.', ['is', 'are', 'have'], 1, "Deux fenêtres = pluriel → There **are**."),
      mcq("« Je suis à la maison » (chez moi) :", ["I'm at house.", "I'm at home.", "I'm in home."], 1, "Chez soi → **at home**, sans article.")
    ]
  }),

  wordUnit({
    id: 'voc-weather',
    level: 'A1',
    title: 'La météo et les couleurs',
    subtitle: "It's raining, sunny, blue, green…",
    rule: "La météo se dit avec **it** + **be** : **It's** cold (il fait froid), **It's** sunny (il y a du soleil), **It's raining** (il pleut). La couleur se place **avant** le nom et ne prend jamais de s : two **red** bags.",
    groups: [
      {
        title: 'La météo',
        words: [
          w('the weather', 'la météo, le temps', '🌦️', 'The weather is nice today.', "Il fait beau aujourd'hui.", "**weather** = le temps qu'il fait ; **time** = le temps qui passe."),
          w('sunny', 'ensoleillé', '☀️', "It's sunny in Sydney.", 'Il y a du soleil à Sydney.'),
          w('cloudy', 'nuageux', '☁️', "It's cloudy this morning.", "C'est nuageux ce matin."),
          w("it's raining", 'il pleut', '🌧️', "Take your coat, it's raining.", 'Prends ton manteau, il pleut.'),
          w('windy', 'venteux', '💨', "It's very windy in Dublin.", 'Il y a beaucoup de vent à Dublin.'),
          w('hot', 'chaud', '🥵', "It's hot in here.", 'Il fait chaud ici.'),
          w('cold', 'froid', '🥶', "I'm cold.", "J'ai froid.", "Encore **be** : I **am** cold, pas « I have cold ».")
        ]
      },
      {
        title: 'Les couleurs',
        words: [
          w('red', 'rouge', '🔴', 'The bus is red.', 'Le bus est rouge.'),
          w('blue', 'bleu', '🔵', 'The logo is blue.', 'Le logo est bleu.'),
          w('green', 'vert', '🟢', 'I like the green bag.', "J'aime le sac vert."),
          w('yellow', 'jaune', '🟡', 'New York has yellow taxis.', 'New York a des taxis jaunes.'),
          w('black', 'noir', '⚫', 'I wear black shoes.', 'Je porte des chaussures noires.'),
          w('white', 'blanc', '⚪', 'The walls are white.', 'Les murs sont blancs.'),
          w('grey', 'gris', '🩶', 'The sky is grey.', 'Le ciel est gris.', "Orthographe US : **gray**.")
        ]
      }
    ],
    extra: [
      mcq("« Il fait froid » se dit :", ["It's cold.", 'It makes cold.', 'He is cold.'], 0, "La météo → **It's** + adjectif. Jamais « it makes »."),
      mcq('« deux sacs rouges » :', ['two bags red', 'two reds bags', 'two red bags'], 2, "La couleur va **avant** le nom et ne prend pas de s → two **red** bags."),
      fill('___ raining. Take an umbrella! (il)', ["It's", 'It is'], "Il pleut → **It's** raining.")
    ]
  }),

  wordUnit({
    id: 'voc-verbs',
    level: 'A1',
    title: 'Les verbes de tous les jours',
    subtitle: 'Go, eat, sleep, buy…',
    rule: "Au présent : I **work**, you **work**, he/she **works** (un **s** avec he, she, it). Le verbe avec **to** est l'infinitif : **to eat** = manger.",
    groups: [
      {
        title: 'Ma journée',
        words: [
          w('to get up', 'se lever', '⏰', 'I get up at seven.', 'Je me lève à sept heures.'),
          w('to eat', 'manger', '🍴', 'I eat at home.', 'Je mange à la maison.'),
          w('to drink', 'boire', '🥤', 'I drink a lot of water.', "Je bois beaucoup d'eau."),
          w('to go', 'aller', '🚶', 'I go to work by bus.', 'Je vais au travail en bus.', "Avec he/she : he go**es**."),
          w('to work', 'travailler', '💼', 'She works in Dublin.', 'Elle travaille à Dublin.'),
          w('to sleep', 'dormir', '😴', 'I sleep eight hours.', 'Je dors huit heures.')
        ]
      },
      {
        title: 'Parler et comprendre',
        words: [
          w('to speak', 'parler (une langue)', '🗣️', 'I speak French.', 'Je parle français.'),
          w('to listen', 'écouter', '🎧', 'I listen to music.', "J'écoute de la musique.", "Avec **to** : listen **to** music."),
          w('to read', 'lire', '📖', 'I read the news.', 'Je lis les infos.'),
          w('to write', 'écrire', '✍️', 'I write emails.', "J'écris des e-mails.", "Le **w** est muet."),
          w('to understand', 'comprendre', '💡', "I don't understand.", 'Je ne comprends pas.'),
          w('to know', 'savoir, connaître', '🧠', "I don't know.", 'Je ne sais pas.', "Le **k** est muet : « nôou ».")
        ]
      },
      {
        title: 'Agir',
        words: [
          w('to buy', 'acheter', '🛒', 'I buy bread here.', "J'achète du pain ici."),
          w('to pay', 'payer', '💳', 'I pay by card.', 'Je paie par carte.'),
          w('to open', 'ouvrir', '🔓', 'The shop opens at nine.', 'Le magasin ouvre à neuf heures.'),
          w('to help', 'aider', '🤲', 'Can you help me?', "Tu peux m'aider ?")
        ]
      }
    ],
    extra: [
      mcq('She ___ to music every day.', ['listen', 'listens', 'listening'], 1, "Avec **she**, le verbe prend un **s** au présent → **listens**."),
      fill('I listen ___ podcasts. (petit mot)', 'to', "**listen** demande toujours **to** : listen to podcasts."),
      mcq("« Je ne comprends pas » :", ["I not understand.", "I don't understand.", "I no understand."], 1, "Négation au présent → **don't** + verbe.")
    ]
  }),

  wordUnit({
    id: 'voc-adjectives',
    level: 'A1',
    title: 'Décrire : les adjectifs',
    subtitle: 'Big, small, good, easy, tired…',
    rule: "L'adjectif se place **avant** le nom et ne change jamais : a **big** house, two **big** houses. Après **be**, il se place comme en français : The house is **big**.",
    groups: [
      {
        title: 'Les contraires',
        words: [
          w('big', 'grand, gros', '🐘', 'London is a big city.', 'Londres est une grande ville.'),
          w('small', 'petit', '🐜', 'My flat is small.', 'Mon appartement est petit.'),
          w('good', 'bon', '👍', 'This is a good idea.', "C'est une bonne idée."),
          w('bad', 'mauvais', '👎', 'The weather is bad.', 'Le temps est mauvais.'),
          w('new', 'nouveau, neuf', '✨', 'I have a new job.', "J'ai un nouveau travail."),
          w('old', 'vieux, ancien', '🏚️', 'It is an old building.', "C'est un vieux bâtiment.", "Pour l'âge : How **old** are you?"),
          w('easy', 'facile', '😌', 'This exercise is easy.', 'Cet exercice est facile.'),
          w('difficult', 'difficile', '😵', 'English is not difficult.', "L'anglais n'est pas difficile.")
        ]
      },
      {
        title: 'Comment tu te sens',
        words: [
          w('happy', 'content, heureux', '😊', 'I am happy to be here.', "Je suis content d'être ici."),
          w('sad', 'triste', '😢', 'She is sad today.', "Elle est triste aujourd'hui."),
          w('tired', 'fatigué', '🥱', 'I am tired after work.', 'Je suis fatigué après le travail.'),
          w('ill', 'malade', '🤒', 'My colleague is ill.', 'Ma collègue est malade.', "Aux États-Unis, on dit **sick**."),
          w('busy', 'occupé', '🗂️', 'My manager is busy.', 'Mon responsable est occupé.', "Se prononce « bizi »."),
          w('ready', 'prêt', '✅', 'Are you ready?', 'Tu es prêt ?')
        ]
      }
    ],
    extra: [
      mcq('« une grande ville » :', ['a city big', 'a big city', 'big a city'], 1, "L'adjectif se place **avant** le nom → a **big** city."),
      mcq('Le contraire de « easy » :', ['difficult', 'small', 'new'], 0, "easy = facile, **difficult** = difficile (ou **hard**)."),
      mcq('« deux petites maisons » :', ['two smalls houses', 'two houses small', 'two small houses'], 2, "L'adjectif ne prend jamais de **s** → two **small** houses.")
    ]
  }),

  wordUnit({
    id: 'voc-town',
    level: 'A1',
    title: 'En ville : trouver son chemin',
    subtitle: 'Street, left, right, next to…',
    rule: "Demander : **Where is the station?** ou, plus poli, **Excuse me, how do I get to the station?** Répondre : **turn left** (à gauche), **turn right** (à droite), **go straight on** (tout droit).",
    groups: [
      {
        title: 'Les lieux',
        words: [
          w('a street', 'une rue', '🛣️', 'I live in a street with many cafés.', "J'habite dans une rue avec beaucoup de cafés."),
          w('a shop', 'un magasin', '🛍️', 'Is there a shop near here?', 'Il y a un magasin près d’ici ?', "Aux États-Unis, on dit **a store**."),
          w('a supermarket', 'un supermarché', '🛒', 'There is a supermarket on my street.', 'Il y a un supermarché dans ma rue.'),
          w('a station', 'une gare', '🚉', 'Is there a station in this town?', 'Il y a une gare dans cette ville ?'),
          w('a chemist', 'une pharmacie', '💊', 'I am looking for a chemist.', 'Je cherche une pharmacie.', "Aux États-Unis : **a pharmacy** ou **a drugstore**."),
          w('a park', 'un parc', '🌳', 'There is a park behind the office.', 'Il y a un parc derrière le bureau.')
        ]
      },
      {
        title: 'La direction',
        words: [
          w('left', 'gauche', '⬅️', 'Turn left at the bank.', 'Tournez à gauche à la banque.'),
          w('right', 'droite', '➡️', 'The hotel is on the right.', "L'hôtel est sur la droite."),
          w('straight on', 'tout droit', '⬆️', 'Go straight on for five minutes.', 'Allez tout droit pendant cinq minutes.', "Aux États-Unis : **straight ahead**."),
          w('next to', 'à côté de', '↔️', 'The café is next to the station.', 'Le café est à côté de la gare.'),
          w('opposite', 'en face de', '🔄', 'The bank is opposite the park.', 'La banque est en face du parc.', "Sans petit mot après : opposite **the** park."),
          w('near', 'près de', '📍', 'I live near the office.', "J'habite près du bureau.", "Sans « of » : near **the** office."),
          w('far', 'loin', '🗺️', 'Is it far?', "C'est loin ?")
        ]
      }
    ],
    extra: [
      mcq('« Turn right » veut dire :', ['Tournez à droite', 'Tournez à gauche', 'Allez tout droit'], 0, "**right** = droite, left = gauche, straight on = tout droit."),
      mcq("« J'habite près de la gare » :", ['I live near of the station.', 'I live near the station.', 'I live next the station.'], 1, "**near** s'utilise sans « of ». Mais **next** demande **to** : next to the station."),
      fill('The café is next ___ the bank. (petit mot)', 'to', "à côté de → next **to**.")
    ]
  })
];
