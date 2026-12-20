# Takeoff ✈️

App perso (type Duolingo) pour apprendre l'anglais avec des **explications en français**.
V1 : la **grammaire**, de A1 à B2, avec un objectif VIE en marketing / communication.

## Ce que fait la V1

- **Test de niveau** (24 questions, A1 → B2) qui débloque les unités de ton niveau.
- **25 unités de grammaire** (≈ 270 exercices) : leçon en français, exemples, « pièges pour les francophones ».
- 4 types d'exercices : **QCM**, **texte à trous**, **traduction** FR → EN, **remettre les mots dans l'ordre**.
- Après chaque erreur : la bonne réponse, **pourquoi**, et le rappel de la règle. Les questions ratées reviennent en fin de séance.
- **Révision espacée** (Leitner : 1, 3, 7, 16, 35 jours) de toutes les erreurs.
- **Progression** : XP, objectif quotidien, série de jours 🔥, étoiles, niveau estimé, points faibles, graphique 7 jours.
- **Mémo** de toutes les règles, avec recherche.
- 🔊 Lecture des phrases en anglais (synthèse vocale du navigateur, gratuite).
- **PWA** installable sur iPhone, Android et Mac, fonctionne hors ligne.
- **Compte + synchro** : même progression sur tous les appareils. Sans compte, tout reste sur l'appareil.

## Stack (coût : 0 €)

- Front : React + TypeScript + Vite + `vite-plugin-pwa`.
- API : fonctions serverless Vercel (`/api`), JWT + mots de passe hachés (bcrypt).
- Base : Postgres **Neon** (offre gratuite). Les tables se créent toutes seules au premier appel.
- Synchro : la sauvegarde est un document JSON fusionné côté serveur (meilleur score, carte de révision la plus récente…), donc un appareil n'efface jamais la progression d'un autre.

## Mise en ligne (une seule fois)

1. Sur [vercel.com](https://vercel.com), se connecter avec GitHub → **Add New → Project** → importer ce dépôt (Vercel détecte Vite, rien à changer).
2. Dans le projet Vercel : **Storage → Create Database → Neon** (gratuit) → connecter au projet. `DATABASE_URL` est ajoutée automatiquement.
3. **Settings → Environment Variables** :
   - `JWT_SECRET` : une longue chaîne aléatoire (ex. `openssl rand -hex 32`).
   - `SIGNUP_CODE` (optionnel mais conseillé) : un code demandé à l'inscription, pour que toi seul puisses créer un compte.
4. **Redeploy**. Vérifier `https://<ton-app>.vercel.app/api/health` → `database: true, jwt: true`.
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

Les unités sont dans `src/content/a1.ts`, `a2.ts`, `b1.ts`, `b2.ts`. L'identifiant d'un exercice dépend de sa position :
ajoute les nouveaux exercices **à la fin** d'une unité pour ne pas mélanger les révisions. `npm test` vérifie chaque exercice.

## Prévu ensuite (architecture prête)

Le type `ModuleId` prévoit déjà `listening`, `speaking`, `conversation`, `vie` ; les exercices passent par un seul composant (`ExerciseView`), donc un nouveau type (dictée, réponse orale…) s'ajoute à un seul endroit.

- 🎧 Écoute : dictées et compréhension avec la synthèse vocale (déjà branchée).
- 🎙️ Parler : reconnaissance vocale du navigateur + correction.
- 💬 Conversation IA : jeux de rôle recruteur / collègue (nécessitera une clé d'API IA).
- ✈️ Parcours VIE marketing : vocabulaire pro, e-mails, entretien, pitch.
