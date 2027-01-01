import type { DialogueLine, DialogueQuestion } from './listening.js';
import type { Level, Word } from './types.js';

/**
 * Podcasts : de courtes émissions à deux voix, lues par la voix de l'appareil.
 * On écoute d'abord sans texte, puis on ouvre la transcription.
 */
export interface Podcast {
  id: string;
  level: Level;
  emoji: string;
  title: string;
  subtitle: string;
  lines: DialogueLine[];
  /** Mots à repérer avant l'écoute. */
  words: Word[];
  questions: DialogueQuestion[];
}

const a = (name: string) => (en: string, fr: string): DialogueLine => ({ who: 'A', name, en, fr });
const b = (name: string) => (en: string, fr: string): DialogueLine => ({ who: 'B', name, en, fr });
const q = (prompt: string, options: string[], answer: number, explain: string): DialogueQuestion => ({ prompt, options, answer, explain });

const kate = a('Kate');
const omar = b('Omar');

export const PODCASTS: Podcast[] = [
  {
    id: 'pod-morning', level: 'A1', emoji: '☕', title: 'My morning', subtitle: 'Kate et Omar comparent leurs matins',
    words: [
      { en: 'to get up', fr: 'se lever' },
      { en: 'to have breakfast', fr: 'prendre le petit-déjeuner', note: "On dit **have**, pas « take »." },
      { en: 'early', fr: 'tôt' }
    ],
    lines: [
      kate("Hello and welcome to Takeoff Talks! I'm Kate.", 'Bonjour et bienvenue dans Takeoff Talks ! Je suis Kate.'),
      omar("And I'm Omar. Today, we talk about our mornings.", "Et moi, Omar. Aujourd'hui, on parle de nos matins."),
      kate('Omar, what time do you get up?', 'Omar, à quelle heure tu te lèves ?'),
      omar("I get up at half past six. It's early!", "Je me lève à six heures et demie. C'est tôt !"),
      kate('Half past six? Why?', 'Six heures et demie ? Pourquoi ?'),
      omar('Because I run before work. I run for thirty minutes.', 'Parce que je cours avant le travail. Je cours trente minutes.'),
      kate("I don't run. I sleep! I get up at eight.", 'Moi, je ne cours pas. Je dors ! Je me lève à huit heures.'),
      omar('Do you have breakfast?', 'Tu prends un petit-déjeuner ?'),
      kate('Yes, I have tea and two eggs. And you?', 'Oui, un thé et deux œufs. Et toi ?'),
      omar("I just have a coffee. I'm not hungry in the morning.", "Juste un café. Je n'ai pas faim le matin."),
      kate('How do you go to work?', 'Comment tu vas au travail ?'),
      omar('By bike. It takes twenty minutes.', 'À vélo. Ça prend vingt minutes.'),
      kate('You are very sporty, Omar. See you next time, everybody!', 'Tu es très sportif, Omar. À la prochaine, tout le monde !')
    ],
    questions: [
      q('À quelle heure Omar se lève-t-il ?', ['6 h 30', '7 h 30', '8 h'], 0, "« **half past six** » = six heures et demie (6 h 30)."),
      q('Que fait Omar avant le travail ?', ['Il cuisine.', 'Il court.', 'Il lit.'], 1, "« I **run** before work »."),
      q('Que mange Kate le matin ?', ['Rien', 'Deux œufs', 'Des fruits'], 1, "« I have tea and **two eggs** »."),
      q('Comment Omar va-t-il au travail ?', ['En bus', 'À pied', 'À vélo'], 2, "« **By bike** » : by + moyen de transport.")
    ]
  },
  {
    id: 'pod-weather', level: 'A1', emoji: '🌦️', title: 'Is it raining again?', subtitle: 'Pourquoi tout le monde parle de la météo',
    words: [
      { en: 'It’s raining', fr: 'il pleut' },
      { en: 'small talk', fr: 'bavardage, conversation légère' },
      { en: 'lovely', fr: 'charmant, très agréable' }
    ],
    lines: [
      kate('Hi Omar! Terrible weather today, isn’t it?', 'Salut Omar ! Quel temps affreux aujourd’hui, hein ?'),
      omar("Yes, it's raining again. You always talk about the weather, Kate!", 'Oui, il pleut encore. Tu parles toujours de la météo, Kate !'),
      kate("I'm British! It's our favourite topic.", "Je suis britannique ! C'est notre sujet préféré."),
      omar('But why? In my family, we never talk about it.', "Mais pourquoi ? Dans ma famille, on n'en parle jamais."),
      kate("Because it's easy. You can say it to anybody: in a lift, at the office, in a shop.", "Parce que c'est facile. On peut le dire à n'importe qui : dans un ascenseur, au bureau, dans un magasin."),
      omar('So it is small talk.', 'Donc c’est du small talk.'),
      kate('Exactly. You say: "Lovely day, isn’t it?" And the other person says yes.', 'Exactement. Tu dis : « Belle journée, non ? » Et l’autre répond oui.'),
      omar('And what if I say no?', 'Et si je réponds non ?'),
      kate("Never say no! It's not a real question.", "Ne dis jamais non ! Ce n'est pas une vraie question."),
      omar('OK. Lovely day, isn’t it, Kate?', 'D’accord. Belle journée, non, Kate ?'),
      kate("Omar, it's raining!", 'Omar, il pleut !')
    ],
    questions: [
      q('Quel temps fait-il ?', ['Il neige.', 'Il pleut.', 'Il fait beau.'], 1, "« it's **raining** again »."),
      q('Pourquoi parler de la météo ?', ['C’est facile, avec tout le monde.', 'C’est obligatoire.', 'C’est important pour le travail.'], 0, "« Because it's **easy**. You can say it to **anybody** »."),
      q('Que ne faut-il pas répondre à « Lovely day, isn’t it? » ?', ['Yes', 'No', 'It is!'], 1, "« **Never say no!** It's not a real question »."),
      q('Pourquoi la fin est-elle drôle ?', ['Omar dit qu’il fait beau alors qu’il pleut.', 'Kate part sans dire au revoir.', 'Omar oublie son parapluie.'], 0, "Il applique la formule… un jour de pluie.")
    ]
  },
  {
    id: 'pod-family', level: 'A1', emoji: '👨‍👩‍👧', title: "My family", subtitle: "Kate et Omar parlent de leurs familles",
    words: [
      { en: "a big family", fr: "une grande famille" },
      { en: "together", fr: "ensemble" },
      { en: "to miss someone", fr: "manquer à quelqu'un", note: "L'ordre est inversé : I **miss** my sister = ma sœur me manque." }
    ],
    lines: [
      kate("Hello! Today, we talk about family. Omar, do you have a big family?", "Bonjour ! Aujourd'hui, on parle de la famille. Omar, tu as une grande famille ?"),
      omar("Yes, very big! I have three sisters and one brother.", "Oui, très grande ! J'ai trois sœurs et un frère."),
      kate("Wow! And you live with them?", "Waouh ! Et tu vis avec eux ?"),
      omar("No, I live alone. My parents live near Manchester.", "Non, je vis seul. Mes parents habitent près de Manchester."),
      kate("Do you see them often?", "Tu les vois souvent ?"),
      omar("Every month. We eat together on Sundays. And you?", "Tous les mois. On mange ensemble le dimanche. Et toi ?"),
      kate("My family is small. It's my mother, my sister and me.", "Ma famille est petite. C'est ma mère, ma sœur et moi."),
      omar("Where does your sister live?", "Où habite ta sœur ?"),
      kate("She lives in Australia. She is a nurse there.", "Elle habite en Australie. Elle est infirmière là-bas."),
      omar("That is very far!", "C'est très loin !"),
      kate("Yes. I miss her, but we talk by video every week.", "Oui. Elle me manque, mais on se parle en vidéo toutes les semaines."),
      omar("That is nice. Say hello to her from me!", "C'est sympa. Dis-lui bonjour de ma part !")
    ],
    questions: [
      q("Combien de sœurs a Omar ?", ["Une", "Deux", "Trois"], 2, "« I have **three sisters** and one brother »."),
      q("Quand mange-t-il avec sa famille ?", ["Le samedi", "Le dimanche", "Tous les soirs"], 1, "« We eat together on **Sundays** »."),
      q("Où habite la sœur de Kate ?", ["En Australie", "À Manchester", "En Autriche"], 0, "« She lives in **Australia** ». L'Autriche se dit Austria."),
      q("Comment se parlent les deux sœurs ?", ["Par courrier", "En vidéo", "Elles ne se parlent pas"], 1, "« we talk **by video** every week ».")
    ]
  },
  {
    id: 'pod-dinner', level: 'A1', emoji: '🍝', title: "What's for dinner?", subtitle: "Kate a faim et son frigo est vide",
    words: [
      { en: "the fridge", fr: "le frigo" },
      { en: "empty", fr: "vide" },
      { en: "to cook", fr: "cuisiner" }
    ],
    lines: [
      omar("Kate, it is seven o'clock. What do you want for dinner?", "Kate, il est sept heures. Qu'est-ce que tu veux pour le dîner ?"),
      kate("I'm very hungry! But my fridge is empty.", "J'ai très faim ! Mais mon frigo est vide."),
      omar("Empty? What is in it?", "Vide ? Qu'est-ce qu'il y a dedans ?"),
      kate("One egg, some cheese and a lemon.", "Un œuf, un peu de fromage et un citron."),
      omar("You can make an omelette!", "Tu peux faire une omelette !"),
      kate("With one egg? It's very small, Omar.", "Avec un œuf ? C'est très petit, Omar."),
      omar("OK. Do you like pasta? I have pasta and tomatoes at home.", "D'accord. Tu aimes les pâtes ? J'ai des pâtes et des tomates à la maison."),
      kate("I love pasta! Can you cook?", "J'adore les pâtes ! Tu sais cuisiner ?"),
      omar("Yes, I cook every evening. Come to my flat at eight.", "Oui, je cuisine tous les soirs. Viens chez moi à huit heures."),
      kate("Great! I can bring something. What do you need?", "Super ! Je peux apporter quelque chose. De quoi tu as besoin ?"),
      omar("Bring your cheese. And leave the lemon at home!", "Apporte ton fromage. Et laisse le citron chez toi !")
    ],
    questions: [
      q("Qu'y a-t-il dans le frigo de Kate ?", ["Un œuf, du fromage et un citron", "Des pâtes et des tomates", "Rien du tout"], 0, "« **One egg, some cheese and a lemon** »."),
      q("Que vont-ils manger ?", ["Une omelette", "Des pâtes", "Un gâteau au citron"], 1, "Omar propose des **pasta** et Kate répond « I love pasta! »."),
      q("À quelle heure Kate va-t-elle chez Omar ?", ["À 7 h", "À 8 h", "À 9 h"], 1, "« Come to my flat **at eight** ». Sept heures, c'est l'heure du début de la discussion."),
      q("Que doit-elle apporter ?", ["Le citron", "Le fromage", "Un œuf"], 1, "« Bring your **cheese**. And **leave** the lemon at home! » : leave = laisser.")
    ]
  },
  {
    id: 'pod-new-flat', level: 'A1', emoji: '🔑', title: "My new flat", subtitle: "Omar fait visiter son appartement",
    words: [
      { en: "upstairs", fr: "à l'étage, au-dessus" },
      { en: "noisy", fr: "bruyant" },
      { en: "the rent", fr: "le loyer" }
    ],
    lines: [
      kate("Omar, you have a new flat! Tell us about it.", "Omar, tu as un nouvel appartement ! Raconte-nous."),
      omar("Yes! It is small, but I love it. There is a kitchen, a bathroom and one bedroom.", "Oui ! Il est petit, mais je l'adore. Il y a une cuisine, une salle de bains et une chambre."),
      kate("Is there a living room?", "Il y a un salon ?"),
      omar("No, there isn't. My sofa is in the kitchen!", "Non. Mon canapé est dans la cuisine !"),
      kate("In the kitchen? That is funny.", "Dans la cuisine ? C'est drôle."),
      omar("It is practical. I cook and I watch TV.", "C'est pratique. Je cuisine et je regarde la télé."),
      kate("And where is it?", "Et il est où ?"),
      omar("It is next to a park, ten minutes from the office.", "Il est à côté d'un parc, à dix minutes du bureau."),
      kate("Perfect! Is it quiet?", "Parfait ! C'est calme ?"),
      omar("No. My neighbour upstairs plays the drums.", "Non. Mon voisin du dessus joue de la batterie."),
      kate("Oh no! Every day?", "Oh non ! Tous les jours ?"),
      omar("Only on Saturdays. On Saturdays, I go to the park!", "Seulement le samedi. Le samedi, je vais au parc !")
    ],
    questions: [
      q("Combien de chambres y a-t-il ?", ["Une", "Deux", "Trois"], 0, "« **one bedroom** » : bedroom = chambre."),
      q("Où est le canapé ?", ["Dans le salon", "Dans la cuisine", "Dans la chambre"], 1, "« My sofa is in the **kitchen**! »"),
      q("L'appartement est à côté :", ["d'un parc", "du bureau", "d'une gare"], 0, "« **next to a park**, ten minutes from the office »."),
      q("Quel est le problème ?", ["Le loyer est trop cher", "Le voisin fait du bruit", "Il fait froid"], 1, "« My **neighbour** upstairs plays the **drums** » : the drums = la batterie.")
    ]
  },
  {
    id: 'pod-flat', level: 'A2', emoji: '🏠', title: 'Living with strangers', subtitle: 'La colocation, version Dublin',
    words: [
      { en: 'to share a flat', fr: 'partager un appartement' },
      { en: 'the rent', fr: 'le loyer' },
      { en: 'to get on with', fr: 'bien s’entendre avec' }
    ],
    lines: [
      kate('Welcome back! Today we are talking about sharing a flat. Omar, you did it in Dublin, right?', 'Rebonjour ! Aujourd’hui, on parle de colocation. Omar, tu l’as fait à Dublin, c’est ça ?'),
      omar('Yes, for two years. I lived with three other people. I found them on the internet.', 'Oui, pendant deux ans. Je vivais avec trois autres personnes. Je les ai trouvées sur internet.'),
      kate('Were you scared?', 'Tu avais peur ?'),
      omar('A little! But the rent was too expensive for one person.', 'Un peu ! Mais le loyer était trop cher pour une seule personne.'),
      kate('And did you get on well?', 'Et vous vous entendiez bien ?'),
      omar('Mostly. One of them played the drums. At midnight!', 'La plupart du temps. L’un d’eux jouait de la batterie. À minuit !'),
      kate('Oh no. What did you do?', 'Oh non. Qu’est-ce que tu as fait ?'),
      omar('We wrote some rules together. No music after ten, and everybody cleaned the kitchen once a week.', 'On a écrit des règles ensemble. Pas de musique après vingt-deux heures, et chacun nettoyait la cuisine une fois par semaine.'),
      kate('Did it work?', 'Ça a marché ?'),
      omar('Yes. And my English improved much faster than at school, because we talked every evening.', 'Oui. Et mon anglais a progressé bien plus vite qu’à l’école, parce qu’on parlait tous les soirs.'),
      kate('So what is your advice for our listeners?', 'Alors, quel est ton conseil pour nos auditeurs ?'),
      omar('Visit the flat, meet the people, and ask about the bills before you sign.', 'Visitez l’appartement, rencontrez les gens, et demandez pour les factures avant de signer.'),
      kate('And ask if anybody plays the drums!', 'Et demandez si quelqu’un joue de la batterie !')
    ],
    questions: [
      q('Avec combien de personnes Omar vivait-il ?', ['Deux', 'Trois', 'Quatre'], 1, "« I lived with **three other people** »."),
      q('Pourquoi a-t-il choisi la colocation ?', ['Le loyer était trop cher seul.', 'Il avait peur d’être seul.', 'C’était plus près du bureau.'], 0, "« the **rent** was too expensive for one person »."),
      q('Quelle règle ont-ils écrite ?', ['Pas de musique après 22 h', 'Pas d’invités', 'Pas de cuisine'], 0, "« **No music after ten** »."),
      q('Quel avantage pour son anglais ?', ['Il parlait tous les soirs.', 'Il prenait des cours.', 'Il regardait des films.'], 0, "« we **talked every evening** »."),
      q('Que faut-il demander avant de signer ?', ['Les factures', 'Le nom du chat', 'La couleur des murs'], 0, "« ask about the **bills** before you sign ».")
    ]
  },
  {
    id: 'pod-mistakes', level: 'A2', emoji: '🙈', title: 'My worst English mistake', subtitle: 'Faux amis et grands moments de solitude',
    words: [
      { en: 'embarrassed', fr: 'gêné' },
      { en: 'to laugh', fr: 'rire', note: "Se prononce « laaf »." },
      { en: 'a preservative', fr: 'un conservateur (alimentaire)', note: "Faux ami : un préservatif = a **condom**." }
    ],
    lines: [
      kate('Omar, everybody makes mistakes. Tell us about your worst one.', 'Omar, tout le monde fait des erreurs. Raconte-nous ta pire.'),
      omar('OK. It was my first week in Ireland, and I was at a dinner with my new colleagues.', 'D’accord. C’était ma première semaine en Irlande, et j’étais à un dîner avec mes nouveaux collègues.'),
      kate('I can feel it coming.', 'Je le sens venir.'),
      omar('I wanted to say that I like natural food, without chemicals. So I said: "I never eat food with condoms."', 'Je voulais dire que j’aime la nourriture naturelle, sans produits chimiques. Alors j’ai dit : « Je ne mange jamais d’aliments avec des préservatifs. »'),
      kate('No, you didn’t!', 'Non, tu n’as pas fait ça !'),
      omar('I did. I mixed up two words. The right word was "preservatives".', 'Si. J’ai confondu deux mots. Le bon mot était « preservatives ».'),
      kate('What did they say?', 'Qu’est-ce qu’ils ont dit ?'),
      omar('Nothing, for three seconds. Then my manager laughed so much that she cried.', 'Rien, pendant trois secondes. Puis ma manager a tellement ri qu’elle en a pleuré.'),
      kate('Were you embarrassed?', 'Tu étais gêné ?'),
      omar('Very. But you know what? After that dinner, everybody wanted to talk to me.', 'Très. Mais tu sais quoi ? Après ce dîner, tout le monde voulait me parler.'),
      kate('So mistakes can help you make friends.', 'Donc les erreurs peuvent t’aider à te faire des amis.'),
      omar('Exactly. And I never forgot that word again.', 'Exactement. Et je n’ai plus jamais oublié ce mot.')
    ],
    questions: [
      q('Où se passe l’histoire ?', ['À un dîner entre collègues', 'Au supermarché', 'En réunion client'], 0, "« I was at a **dinner** with my new colleagues »."),
      q('Que voulait dire Omar ?', ['Qu’il est allergique', 'Qu’il aime les produits naturels', 'Qu’il n’a pas faim'], 1, "« I like **natural food**, without chemicals »."),
      q('Que veut dire « preservatives » ?', ['Des préservatifs', 'Des conservateurs', 'Des réserves'], 1, "Faux ami : **preservatives** = conservateurs alimentaires."),
      q('Quelle a été la conséquence ?', ['On s’est moqué de lui pendant des mois.', 'Tout le monde a eu envie de lui parler.', 'Il a changé de travail.'], 1, "« After that dinner, **everybody wanted to talk to me** ».")
    ]
  },
  {
    id: 'pod-remote', level: 'B1', emoji: '💻', title: 'Office or home?', subtitle: 'Le télétravail, bonne idée pour un premier poste ?',
    words: [
      { en: 'remote work', fr: 'télétravail' },
      { en: 'a commute', fr: 'un trajet domicile-travail' },
      { en: 'to miss out on', fr: 'passer à côté de' }
    ],
    lines: [
      kate('Today we are asking a big question: is working from home good for your first job?', 'Aujourd’hui, on pose une grande question : le télétravail, est-ce bien pour un premier emploi ?'),
      omar("I've been working from home for three years, and I love it. No commute, no noise.", 'Je télétravaille depuis trois ans, et j’adore. Pas de trajet, pas de bruit.'),
      kate('But you already had ten years of experience. It’s different when you are starting.', 'Mais tu avais déjà dix ans d’expérience. C’est différent quand on débute.'),
      omar('That’s fair. What did you learn in the office?', 'C’est vrai. Qu’est-ce que tu as appris au bureau ?'),
      kate('Honestly? Most things. I used to listen to how my manager spoke to clients on the phone.', 'Honnêtement ? Presque tout. J’écoutais la façon dont ma manager parlait aux clients au téléphone.'),
      omar('You can’t do that on a video call.', 'On ne peut pas faire ça en visio.'),
      kate("No. And if I had a small question, I just turned my chair. I didn't have to write a message and wait.", 'Non. Et si j’avais une petite question, je tournais juste ma chaise. Je n’avais pas à écrire un message et à attendre.'),
      omar('On the other hand, I get twice as much done at home.', 'D’un autre côté, j’en fais deux fois plus à la maison.'),
      kate("I believe you. But young people who stay at home might miss out on friendships too.", 'Je te crois. Mais les jeunes qui restent chez eux risquent aussi de passer à côté d’amitiés.'),
      omar("Especially if they've just moved to a new country.", 'Surtout s’ils viennent d’arriver dans un nouveau pays.'),
      kate('Exactly. So my advice is: go to the office at least three days a week during your first year.', 'Exactement. Donc mon conseil : va au bureau au moins trois jours par semaine la première année.'),
      omar("And keep one quiet day at home, for the work that needs focus. I think we've found a deal.", 'Et garde une journée calme à la maison, pour le travail qui demande de la concentration. Je crois qu’on a trouvé un accord.')
    ],
    questions: [
      q('Depuis combien de temps Omar télétravaille-t-il ?', ['Trois ans', 'Dix ans', 'Un an'], 0, "« I've been working from home **for three years** ». Dix ans, c'est son expérience."),
      q('Comment Kate apprenait-elle au bureau ?', ['En écoutant sa manager avec les clients', 'En lisant des livres', 'En suivant une formation'], 0, "« I used to **listen** to how my manager spoke to clients »."),
      q('Quel argument Omar donne-t-il pour la maison ?', ['Il est deux fois plus efficace.', 'Il voit ses amis.', 'Il dort plus.'], 0, "« I get **twice as much done** at home »."),
      q('Que risquent les jeunes qui restent chez eux ?', ['De rater des amitiés', 'De perdre leur salaire', 'De trop parler'], 0, "« **miss out on** friendships » = passer à côté."),
      q('Quel est le compromis final ?', ['Au moins trois jours au bureau, et un jour calme à la maison', 'Tout à distance', 'Cinq jours au bureau'], 0, "« **at least three days a week** » + « one quiet day at home ».")
    ]
  },
  {
    id: 'pod-interview', level: 'B1', emoji: '🎯', title: 'The question everyone hates', subtitle: '« What is your biggest weakness? »',
    words: [
      { en: 'a weakness', fr: 'un point faible' },
      { en: 'a recruiter', fr: 'un recruteur' },
      { en: 'to prepare', fr: 'préparer' }
    ],
    lines: [
      kate('Our guest today has interviewed more than a thousand candidates. Welcome, Priya!', 'Notre invitée a fait passer plus de mille entretiens. Bienvenue, Priya !'),
      b('Priya')('Thank you, Kate. Happy to be here.', 'Merci, Kate. Ravie d’être là.'),
      kate('Let’s start with the question everyone hates. "What is your biggest weakness?" Why do recruiters still ask it?', 'Commençons par la question que tout le monde déteste. « Quel est votre plus gros défaut ? » Pourquoi les recruteurs la posent-ils encore ?'),
      b('Priya')("Because we want to see if you know yourself. We don't care about the weakness itself.", 'Parce qu’on veut voir si vous vous connaissez. Le défaut lui-même nous importe peu.'),
      kate('So what is a bad answer?', 'Alors, qu’est-ce qu’une mauvaise réponse ?'),
      b('Priya')('"I\'m a perfectionist." I have heard it hundreds of times. It sounds false.', '« Je suis perfectionniste. » Je l’ai entendu des centaines de fois. Ça sonne faux.'),
      kate('And a good one?', 'Et une bonne ?'),
      b('Priya')('Choose something real but small, and explain what you are doing about it. For example: "I used to be afraid of speaking in public, so I joined a debate club last year."', 'Choisissez quelque chose de réel mais de mineur, et expliquez ce que vous faites pour y remédier. Par exemple : « J’avais peur de parler en public, alors j’ai rejoint un club de débat l’an dernier. »'),
      kate('What about people whose first language isn’t English? Should they mention it?', 'Et les gens dont l’anglais n’est pas la langue maternelle ? Doivent-ils en parler ?'),
      b('Priya')("They can, but they shouldn't apologise. Say: \"My English is improving every week, and I'll ask if something isn't clear.\" That shows confidence.", 'Ils peuvent, mais ils ne doivent pas s’excuser. Dites : « Mon anglais progresse chaque semaine, et je demanderai si quelque chose n’est pas clair. » Ça montre de l’assurance.'),
      kate('One last tip?', 'Un dernier conseil ?'),
      b('Priya')("Prepare two questions for us. If you have no questions, we think you aren't interested.", 'Préparez deux questions pour nous. Si vous n’en avez pas, on pense que vous n’êtes pas intéressé.')
    ],
    questions: [
      q('Pourquoi les recruteurs posent-ils cette question ?', ['Pour voir si le candidat se connaît', 'Pour le piéger', 'Pour gagner du temps'], 0, "« we want to see if you **know yourself** »."),
      q('Pourquoi « I’m a perfectionist » est-il une mauvaise réponse ?', ['C’est trop long.', 'Elle l’a entendu des centaines de fois et ça sonne faux.', 'C’est impoli.'], 1, "« I have heard it **hundreds of times**. It sounds false »."),
      q('Quelle est la bonne méthode ?', ['Un vrai défaut mineur + ce qu’on fait pour progresser', 'Dire qu’on n’a pas de défaut', 'Citer trois défauts graves'], 0, "« something **real but small**, and explain what you are **doing about it** »."),
      q('Que conseille Priya sur le niveau d’anglais ?', ['De s’excuser', 'De ne pas s’excuser et de montrer qu’on progresse', 'De le cacher'], 1, "« they **shouldn't apologise** »."),
      q('Que faut-il préparer pour la fin ?', ['Deux questions', 'Un cadeau', 'Un deuxième CV'], 0, "« Prepare **two questions** for us ».")
    ]
  },
  {
    id: 'pod-attention', level: 'B2', emoji: '📱', title: 'Three seconds', subtitle: 'Comment les marques se battent pour ton attention',
    words: [
      { en: 'to scroll past', fr: 'faire défiler sans s’arrêter' },
      { en: 'a hook', fr: 'une accroche' },
      { en: 'to backfire', fr: 'se retourner contre soi' }
    ],
    lines: [
      kate("If you work in marketing, you've probably heard it: you have three seconds to catch someone's attention. But is it actually true?", 'Si vous travaillez dans le marketing, vous l’avez sûrement entendu : vous avez trois secondes pour capter l’attention. Mais est-ce vraiment vrai ?'),
      b('Finn')("It's half true. People do decide very quickly whether to stop. However, once they've stopped, they can stay for a surprisingly long time.", 'C’est à moitié vrai. Les gens décident en effet très vite de s’arrêter ou non. Mais une fois arrêtés, ils peuvent rester étonnamment longtemps.'),
      kate('So attention spans are not collapsing?', 'Donc la capacité d’attention ne s’effondre pas ?'),
      b('Finn')("Think about it: the same people who scroll past your ad will watch a four-hour podcast. They're not less patient. They're pickier.", 'Réfléchis : les mêmes personnes qui ignorent ta pub regardent un podcast de quatre heures. Elles ne sont pas moins patientes. Elles sont plus exigeantes.'),
      kate("That's a comforting thought. Then what makes a good hook?", 'C’est une idée rassurante. Alors, qu’est-ce qui fait une bonne accroche ?'),
      b('Finn')("A question the viewer can't help wanting to answer. What kills it is starting with your logo. Nobody has ever stopped scrolling for a logo.", 'Une question à laquelle le spectateur a forcément envie de répondre. Ce qui tue l’accroche, c’est de commencer par son logo. Personne n’a jamais arrêté de scroller pour un logo.'),
      kate('But surely there is a risk of clickbait.', 'Mais il y a forcément un risque de putaclic.'),
      b('Finn')("Absolutely. If the hook promises more than the video delivers, it backfires. You'll get the view, but you'll lose the trust.", 'Absolument. Si l’accroche promet plus que ce que la vidéo donne, ça se retourne contre toi. Tu auras la vue, mais tu perdras la confiance.'),
      kate('What would you tell a junior marketer who is under pressure to get numbers?', 'Que dirais-tu à un jeune marketeur à qui on demande des chiffres ?'),
      b('Finn')("I'd tell them to look at how many people watch until the end, rather than how many people start. That's the number that predicts sales.", 'Je lui dirais de regarder combien de gens vont jusqu’au bout, plutôt que combien commencent. C’est ce chiffre-là qui annonce les ventes.'),
      kate('Finn, you have kept my attention for much longer than three seconds. Thank you.', 'Finn, tu as gardé mon attention bien plus de trois secondes. Merci.')
    ],
    questions: [
      q('Que pense Finn de la règle des trois secondes ?', ['Elle est fausse.', 'Elle est à moitié vraie.', 'Elle est totalement vraie.'], 1, "« It's **half true** »."),
      q('Pourquoi cite-t-il un podcast de quatre heures ?', ['Pour montrer que les gens ne sont pas moins patients', 'Pour en faire la pub', 'Pour dire que c’est trop long'], 0, "« They're not less patient. They're **pickier** » : plus exigeants."),
      q('Quelle erreur tue une accroche ?', ['Commencer par son logo', 'Poser une question', 'Parler trop vite'], 0, "« What kills it is **starting with your logo** »."),
      q('« It backfires » veut dire :', ['ça explose les scores', 'ça se retourne contre toi', 'ça revient moins cher'], 1, "Tu gagnes la vue, mais « you'll **lose the trust** »."),
      q('Quel chiffre faut-il suivre ?', ['Le nombre de vues', 'Les gens qui regardent jusqu’au bout', 'Le nombre d’abonnés'], 1, "« how many people **watch until the end** ».")
    ]
  },
  {
    id: 'pod-polite', level: 'C1', emoji: '🎩', title: 'What the British really mean', subtitle: 'Lire entre les lignes au bureau',
    words: [
      { en: 'an understatement', fr: 'un euphémisme, une litote' },
      { en: 'blunt', fr: 'direct, brutal' },
      { en: 'to read between the lines', fr: 'lire entre les lignes' }
    ],
    lines: [
      kate('Our listener Chloé wrote to us from Leeds. Her boss told her that her report was "quite good, with a few minor points". She was delighted, until she saw forty comments in the document.', 'Notre auditrice Chloé nous écrit de Leeds. Son chef lui a dit que son rapport était « plutôt bien, avec quelques détails ». Elle était ravie, jusqu’à ce qu’elle voie quarante commentaires dans le document.'),
      b('Graham')("Ah, poor Chloé. She has just discovered British understatement. \"Quite good\" is not a compliment. It's a warning.", 'Ah, pauvre Chloé. Elle vient de découvrir l’euphémisme à la britannique. « Quite good » n’est pas un compliment. C’est un avertissement.'),
      kate("In fairness, had he been more direct, she would have found him rude.", 'En toute honnêteté, s’il avait été plus direct, elle l’aurait trouvé impoli.'),
      b('Graham')("Possibly, although a French reader might well have appreciated it. It's not that we're dishonest. We simply assume that the other person will do the translating.", 'Peut-être, même si une Française l’aurait sans doute apprécié. Ce n’est pas qu’on soit malhonnêtes. On part simplement du principe que l’autre fera la traduction.'),
      kate('Give us some examples, then.', 'Donne-nous des exemples, alors.'),
      b('Graham')('"I hear what you\'re saying" generally means "I disagree and I\'d rather not discuss it". And "I might join you later" means that you won\'t be seeing me.', '« J’entends ce que vous dites » signifie en général « je ne suis pas d’accord et je préfère ne pas en discuter ». Et « je vous rejoindrai peut-être » veut dire que vous ne me verrez pas.'),
      kate('And the famous "with all due respect"?', 'Et le fameux « avec tout le respect que je vous dois » ?'),
      b('Graham')('Take cover. Whatever comes next will contain no respect whatsoever.', 'À couvert. Ce qui suit ne contiendra pas le moindre respect.'),
      kate('So how should Chloé deal with it? She can hardly ask her boss to be blunt.', 'Alors, que doit faire Chloé ? Elle peut difficilement demander à son chef d’être brutal.'),
      b('Graham')('Actually, she can, provided she does it politely. "Which of these points would you change first?" forces him to be specific without embarrassing anyone.', 'En fait, si, à condition de le faire poliment. « Lequel de ces points changeriez-vous en premier ? » l’oblige à être précis sans gêner personne.'),
      kate("That's not bad, Graham.", 'Ce n’est pas mal, Graham.'),
      b('Graham')('From you, Kate, I shall take that as a standing ovation.', 'Venant de toi, Kate, je prends ça pour une standing ovation.')
    ],
    questions: [
      q('Pourquoi Chloé a-t-elle été surprise ?', ['Son chef a oublié son rapport.', 'Elle a trouvé quarante commentaires après un avis plutôt positif.', 'Elle a été augmentée.'], 1, "« She was delighted, until she saw **forty comments** »."),
      q('Selon Graham, « quite good » est :', ['un compliment', 'un avertissement', 'une blague'], 1, "« is not a compliment. It's a **warning** »."),
      q('« Had he been more direct » veut dire :', ['s’il avait été plus direct', 'il avait été plus direct', 'il aurait dû être direct'], 0, "Inversion : Had he been = **if he had been**."),
      q('« I might join you later » signifie :', ['Je viens sûrement.', 'Je ne viendrai pas.', 'Attendez-moi.'], 1, "« you **won't be seeing me** »."),
      q('Que conseille Graham à Chloé ?', ['De demander quel point changer en premier', 'De se plaindre', 'De ne rien dire'], 0, "« **Which of these points would you change first?** » oblige à être précis."),
      q('Que comprend Graham dans « That’s not bad » ?', ['Une critique', 'Un très grand compliment', 'Une question'], 1, "Entre Britanniques, « not bad » peut valoir une **standing ovation**.")
    ]
  }
];

export const PODCAST_BY_ID: Record<string, Podcast> = Object.fromEntries(PODCASTS.map((p) => [p.id, p]));
