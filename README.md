# Takeoff ✈️

App perso (type Duolingo) pour apprendre l'anglais avec des **explications en français**.
V1 : la **grammaire**, de A1 à C1, avec un objectif VIE en marketing / communication.

## Ce que fait la V1

- **Test de niveau** (6 compétences, A1 → C1) qui débloque les unités de ton niveau et règle le programme du jour.
- **53 unités de grammaire**, du A1 au C1 (12 exercices + une « Série 2 » pour les plus anciennes) : leçon en français, exemples, « pièges pour les francophones ».
- 4 types d'exercices : **QCM**, **texte à trous**, **traduction** FR → EN, **remettre les mots dans l'ordre**.
- Après chaque erreur : la bonne réponse, **pourquoi**, et le rappel de la règle. Les questions ratées reviennent en fin de séance.
- **Révision espacée** (Leitner : 1, 3, 7, 16, 35 jours) de toutes les erreurs.
- **Progression** : XP, objectif quotidien, série de jours 🔥, étoiles, niveau estimé, points faibles, graphique 7 jours.
- **Mémo** de toutes les règles, avec recherche.
- 🔊 Lecture des phrases en anglais (synthèse vocale du navigateur, gratuite).
- **PWA** installable sur iPhone, Android et Mac, fonctionne hors ligne.
- **Compte + synchro** : même progression sur tous les appareils. Sans compte, tout reste sur l'appareil.

## La valise (Bagou) et la direction « plein ciel »

- **Principe** : une leçon réussie = un objet dans la valise. Une erreur à revoir = un objet froissé, à repasser. Valise pleine = un contrôle (2 questions par objet, 80 % pour passer), puis l'envol vers la ville suivante. 6 valises, 53 objets : `src/content/suitcases.ts`, dans l'ordre de `UNITS`.
- **Rien de plus à enregistrer** : l'état des objets est calculé à partir des leçons et des révisions (`src/engine/suitcase.ts`). Seul le contrôle est gardé (`games['valise:1']`).
- **Ajouter une leçon au parcours** = ajouter son objet : une ligne dans `suitcases.ts` et un dessin dans `src/art/objects.ts` (`tests/suitcase.test.ts` le vérifie).
- **Bagou** : `src/art/bagou.ts` (humeurs, valise ouverte ou fermée, autocollants), composants `Bagou`, `Obj` et `Sky`. Images du widget et icônes de l'app : `scripts/bagou-images.mjs`.
- **4 onglets** : Valise, Repasser, Parler, Explorer (tout le reste). L'accueil ne montre qu'une chose à faire ; un nouveau module va dans Explorer.
- **Couleurs** : ciel `#93DAFB`, marine `#14235A`, framboise `--berry`, soleil `--sun`, menthe `--mint`, bouton principal `--cta` (bleu de jour, jaune de nuit). Titres en Gabarito, texte en Figtree. Styles de la valise : `src/valise.css`.

## Oral et conversation IA (V2)

- Onglet **Parler** : 6 séries d'exercices oraux (A1 → B2) : **lire à voix haute** ou **dire en anglais** une phrase française.
- L'audio est transcrit par **Whisper** (Groq), puis un modèle de langage corrige et **explique chaque erreur en français** (grammaire, vocabulaire, ordre des mots, prononciation probable).
- **Conversation IA** : jeux de rôle (pause café, entretien VIE, réunion client, logement), adaptés au niveau, avec une correction discrète à chaque réplique et un **débrief en français** à la fin.
- Sans micro (ou dans le métro) : on peut écrire sa réponse à la place.
- Configuration : variable `GROQ_API_KEY` sur Vercel (clé gratuite sur console.groq.com). Il faut être connecté à son compte pour utiliser l'IA.
- Le fournisseur est isolé dans `api/_lib/ai.ts`. Pour changer (OpenAI, Mistral, OpenRouter… tout service compatible OpenAI) : `AI_BASE_URL` + `AI_API_KEY`, et éventuellement `AI_STT_MODEL` / `AI_CHAT_MODEL`.

## Bilans, histoires, podcasts et TOEIC

- **Bilan de fin de niveau** (Grammaire → bas de chaque niveau) : 24 questions sans correction pendant l'épreuve. 80 % ouvre le niveau suivant. Les erreurs partent dans les révisions. Contenu : `src/content/checkpoints.ts`.
- **Histoires à épisodes** (`serials.ts`) et **podcasts** (`podcasts.ts`) : espace « Lire et écouter ». Les podcasts sont lus par la voix du navigateur.
- **TOEIC Listening & Reading** (`src/content/toeic/`, chargé à la demande) : entraînement aux 7 parties et 2 examens blancs de 90 questions (25 + 37 min, durée de la version courte). Questions originales. La note sur 990 est une **estimation** : ETS ne publie pas son barème.
- **Série 2** (`grammar-extra.ts`) : exercices en plus, identifiants `unité#x1`, `#x2`… Ajoute les nouveaux **en fin de liste**.
- Scores gardés dans `state.games` : `bilan:A1`, `serie2:<unité>`, `podcast:<id>`, `toeic:<examen>`, `toeic:part<N>`.

## Explorer : vocabulaire, phrases clés, pratique réelle et jeux

Onglet **Explorer**, tout est ouvert dès le départ :

- **Vocabulaire** : mots par thème (travail, voyage, logement, banque, santé, sorties) avec image, son et exemple ; **cartes mémoire** à révision espacée (`state.flash`) ; faux amis ; mots de liaison.
- **Phrases clés** : survie, bureau (réunions, small talk, désaccord poli), expressions idiomatiques, phrasal verbs.
- **Pratique réelle** : prononciation (jeu d'écoute hors ligne + séries orales notées par l'IA), mini-histoires avec mots expliqués au toucher, situations du quotidien (+ jeux de rôle IA resto, médecin, banque), culture pro par pays.
- **Jeux** : défi du jour (15 questions en 5 min, mêmes questions sur tous les appareils), mots associés contre la montre, anglais du web (posts LinkedIn, pubs, offre VIE, newsletter, article).

- **Pronoms et petits mots** (`pronouns.ts`) : 12 leçons (they / them / their, his / her, its / it's, who, some, myself…) à faire avant la grammaire. Le programme du jour les propose en premier tant que les bases ne sont pas acquises.
- **Les mots à connaître d'abord** (`before.ts`) : 8 ou 9 mots en tête de chaque leçon de grammaire A1 et A2, aussi en cartes mémoire. Une nouvelle unité A1 ou A2 doit avoir sa liste (vérifié par les tests).
- **Mots des leçons dans les cartes** : une leçon terminée ajoute ses mots aux cartes mémoire (10 par jour à partir du lendemain). Dans une leçon, une histoire ou un podcast, **Garder ce mot** en ajoute un à la main (`KEEPABLE` dans `decks.ts`, `off` = mot retiré).
- **Écouter et dire** (`sound.ts`) : chaque leçon reçoit 2 phrases à comprendre, 1 dictée et 1 phrase à répéter, tirées au hasard de ses exemples et de ses mots. Rien à écrire à la main, mais les nouvelles phrases doivent être enregistrées (`scripts/voice`, vérifié par les tests). La phrase à répéter ne compte pas dans la note et coûte une seule transcription.
- **Mots de base** (`basics.ts`) : 12 unités A1 (nombres, jours, heure, famille, repas, maison…), à faire ensuite.
- **Les mots les plus utiles** (`core.ts`) : les mots fréquents absents des autres parcours, par unités de 10. Objectif : 1 000 mots en tout. Un mot déjà en carte ailleurs n'est pas répété (vérifié par les tests).
- Le défi du jour ne demande que des choses vues, ou des QCM des toutes premières leçons (`STARTERS` dans `decks.ts`) tant que le test de niveau n'est pas fait.

Contenu : `src/content/basics.ts`, `vocab.ts`, `phrases.ts`, `life.ts`, `reading.ts`, `pronunciation.ts`, rangés en parcours dans `library.ts`. Les unités de mots utilisent `wordUnit()` (un exercice généré par mot) : ajoute les nouveaux mots **en fin de liste**.

## Mon programme : niveau, programme, carnet, questions

Page **Mon programme** (Explorer → Mon programme), quatre onglets :

- **Plan** : le programme du jour, calculé sur l'appareil (`src/engine/plan.ts`, aucun appel à l'IA) selon le temps disponible, le niveau par compétence, l'activité des 7 derniers jours, les révisions dues, la date de départ et le pays.
- **Niveau** : test adaptatif de A1 à C1 (`src/content/level-test.ts`), à refaire tous les 30 jours avec d'autres questions. Grammaire, vocabulaire, lecture et écoute sont des QCM ; écriture et oral sont évalués par l'IA. Banque de questions : des blocs de 3 par niveau, ajoute-les **en fin de liste et par 3**.
- **Carnet** : les erreurs relevées par l'IA (`recordMistakes(errors, source)`), retravaillées en révision espacée.
- **Bagou** : le prof IA, sous les traits de la mascotte (« Une question ? Demande à Bagou »). Il s'ouvre aussi depuis les exercices avec `<AskButton context={…} />`.

Pour qu'une nouvelle activité coche le programme : `logActivity('type:id')` (voir `kindOfKey`). Côté serveur, tout passe par `/api/practice` (champ `action`), pour rester sous la limite de 12 fonctions de Vercel.

## Profil et compte

- **Mon profil** (Profil → Modifier) : prénom, phrase, photo recadrée, avatar et couleur. Stocké dans `state.profile` (`src/engine/profile.ts`), donc synchronisé comme la progression. La photo est réduite à 320 px sur l'appareil (`src/engine/photo.ts`) et limitée à 90 000 caractères.
- **Compte** : changer d'e-mail, de mot de passe, ou supprimer le compte et ses données (`api/account.ts`). Le mot de passe actuel est toujours demandé. Changer de mot de passe ne déconnecte pas les autres appareils.
- **Mot de passe oublié** : pas prévu, il faudrait un service d'envoi d'e-mails.

## Statistiques, badges, mode sombre et hors ligne

- **Statistiques** (Profil, ou les pastilles 🔥 et ⚡ de l'accueil) : `src/screens/Stats.tsx`, calculs dans `src/engine/motivation.ts` à partir de `xp`, `answers` et `activity`. Une nouvelle activité compte dans les objectifs de la semaine si sa clé `logActivity` est connue de `goalOfKey`.
- **Badges** : `BADGES` (familles et paliers). Un badge gagné est stocké dans `state.badges` et n'est jamais retiré. `Celebrations` les attribue et affiche les félicitations, jamais pendant un exercice.
- **Mode sombre** : comme l'appareil, clair ou sombre (Profil, réglage propre à chaque appareil). Dans le CSS, utiliser les rôles plutôt que `--ink` : `--edge` (contours), `--shade` (ombres), `--night` (surfaces toujours sombres), `--on-color` (texte sur menthe, soleil, framboise), `--berry-text`, `--blue-text`.
- **Hors ligne** : toute l'app est mise en cache à la première visite. Un écran qui appelle l'IA doit afficher `<AiOffline what="…" />` et désactiver son bouton avec `useOnline()`.
- **Animations** : `src/comfort.css`, coupées si l'appareil demande moins d'animations.

## Stack (coût : 0 €)

- Front : React + TypeScript + Vite + `vite-plugin-pwa`.
- API : fonctions serverless Vercel (`/api`), JWT + mots de passe hachés (bcrypt).
- Base : Postgres **Neon** (offre gratuite). Les tables se créent toutes seules au premier appel.
- Synchro : la sauvegarde est un document JSON fusionné côté serveur (meilleur score, carte de révision la plus récente…), donc un appareil n'efface jamais la progression d'un autre.

## Comment les réponses sont jugées

- **Réponse écrite** (`gradeAnswer` dans `src/engine/check.ts`) : une apostrophe oubliée ou une lettre de travers dans un mot long est acceptée, avec un rappel de la bonne orthographe. Une faute de grammaire (« she work ») reste fausse, comme un mot qui existe déjà (`lexicon.ts`).
- **QCM** : les réponses sont toujours mélangées, « Les deux… » reste à la fin.
- **Exercices de l'IA** (`api/_lib/tutor.ts`) : l'IA en écrit 10, puis les refait sans voir ses réponses. On ne garde que ceux où les deux réponses concordent (deux appels à l'IA par série).
- **Corrections de l'IA** (`api/_lib/errors.ts`) : on retire les synonymes (« Hello » / « Hi »), les doublons et les phrases que l'élève n'a pas dites.

## Mise en ligne (une seule fois)

1. Sur [vercel.com](https://vercel.com), se connecter avec GitHub → **Add New → Project** → importer ce dépôt (Vercel détecte Vite, rien à changer).
2. Dans le projet Vercel : **Storage → Create Database → Neon** (gratuit) → connecter au projet. `DATABASE_URL` est ajoutée automatiquement.
3. **Settings → Environment Variables** :
   - `JWT_SECRET` : une longue chaîne aléatoire (ex. `openssl rand -hex 32`).
   - `SIGNUP_CODE` (optionnel mais conseillé) : un code demandé à l'inscription, pour que toi seul puisses créer un compte.
4. **Redeploy**. Vérifier `https://<ton-app>.vercel.app/api/health` → `database: true, jwt: true, ai: true`.
5. Ouvrir l'app, Profil → créer le compte. Sur le téléphone : même compte, puis « Sur l'écran d'accueil ».

## Développement

```bash
npm install
npm run dev        # app sur http://localhost:5173 (sans API : mode local)
npm test           # tests (contenu, moteur, API)
npm run typecheck
npm run build
```

## Ajouter du contenu

Les unités sont dans `src/content/a1.ts`, `a2.ts`, `b1.ts`, `b2.ts`, `c1.ts`, `grammar-plus.ts`, `grammar-next.ts`. L'identifiant d'un exercice dépend de sa position :
ajoute les nouveaux exercices **à la fin** d'une unité pour ne pas mélanger les révisions. `npm test` vérifie chaque exercice.

## Prévu ensuite (architecture prête)

Le type `ModuleId` prévoit déjà `listening`, `speaking`, `conversation`, `vie` ; les exercices passent par un seul composant (`ExerciseView`), donc un nouveau type (dictée, réponse orale…) s'ajoute à un seul endroit.

- 🎧 Écoute : dictées et compréhension avec la synthèse vocale (déjà branchée).
- ✈️ Parcours VIE marketing : vocabulaire pro, e-mails, entretien, pitch.
- 🧳 Candidater : CV et lettre en anglais corrigés par l'IA (une correction = un appel), export PDF, comparateur de pays (`src/content/countries.ts`, à revérifier chaque trimestre), suivi des candidatures.

## Rappels quotidiens (V2)

Notifications Web Push, gratuites. Variables Vercel à ajouter (puis Redeploy) :

- `VAPID_PUBLIC_KEY` et `VAPID_PRIVATE_KEY` : une paire de clés (`npx web-push generate-vapid-keys`).
- `VAPID_SUBJECT` (facultatif) : `mailto:…` ou l'adresse du site.
- `CRON_SECRET` (facultatif) : protège `/api/push?cron=1`. Vercel l'envoie tout seul à ses crons.

Envoi (`api/_lib/reminders.ts`) : le plan gratuit de Vercel limite chaque cron à un passage par jour, à l'heure près. `vercel.json` en déclare donc 24, un par heure. Au plus trois messages par jour, et rien dès qu'une leçon est faite : le rappel à l'heure choisie, « série en danger » à partir de 21 h, « Last call! » à partir de 22 h (les deux derniers seulement avec une série en cours, et désactivables). Le temps restant est recalculé par `public/push-sw.js` à l'affichage. Sur iPhone : iOS 16.4+ et app installée sur l'écran d'accueil ; iOS n'affiche ni image ni bouton dans une notification web. Sinon, le rappel du calendrier (fichier .ics) marche partout.

## Widget iPhone

Une app web ne peut fournir ni widget ni « activité en direct » sur iPhone. Le widget passe par l'app gratuite [Scriptable](https://apps.apple.com/app/id1405459188) : Profil → Réglages → Widget iPhone donne un script à y coller.

- `src/widget/scriptable.js` ne fait que dessiner. Textes, couleurs et images viennent de `src/engine/widget.ts` par `/api/widget` : on peut les changer sans refaire l'installation.
- Le script contient une clé qui permet seulement de lire la série (secret dérivé de `JWT_SECRET`). Changer `JWT_SECRET` oblige à recopier le script.
- Images par humeur : `MOOD_IMAGE`, fichiers dans `public/widget/` (aussi utilisées comme icône des notifications hors iPhone).

## Appel vocal et accents

- `src/engine/call.ts` : déroulé de l'appel (l'IA parle, on écoute, on envoie, elle répond). `callAudio.ts` : micro ; `vad.ts` : détection de fin de phrase.
- Sur iPhone, le micro est fermé pendant que l'IA parle : tant qu'il est ouvert, iOS baisse le son de la voix.
- Un tour de parole = une transcription + une réponse. L'offre gratuite de Groq limite le nombre de requêtes par jour et par modèle ([limites](https://console.groq.com/docs/rate-limits)) ; `api/_lib/ai.ts` bascule sur un modèle de secours quand une limite est atteinte.
- Les accents utilisent les voix installées sur l'appareil (`src/engine/accents.ts`).
- Nouvelle situation : l'ajouter dans `src/content/conversations.ts` (`phone: true` pour la proposer en appel).
