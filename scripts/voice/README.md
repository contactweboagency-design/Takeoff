# Voix enregistrées

Les phrases fixes de l'app (leçons, vocabulaire, exercices, écoute, podcasts, lectures, TOEIC) sont lues par une voix
naturelle fabriquée à l'avance avec [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (modèle libre, Apache 2.0).
Les réponses de l'IA, qu'on ne connaît pas à l'avance, passent par la voix de l'appareil. Une phrase sans enregistrement aussi.

## Après avoir ajouté ou modifié du contenu

Il faut `ffmpeg` et, une seule fois, le modèle (environ 300 Mo, dans un dossier ignoré par git) :

```bash
mkdir -p .voice-tools && cd .voice-tools && npm init -y
npm i --ignore-scripts kokoro-js@1.2.1 expo-kokoro@1.1.9 onnxruntime-node@1.31.1 --legacy-peer-deps
cd .. && node scripts/voice/record.mjs
```

Le script n'enregistre que ce qui manque, supprime ce qui ne sert plus et met à jour `src/content/voiceClips.ts`.
Tout refaire prend environ une heure sur 4 cœurs. `--list` met seulement la liste à jour.

- `texts.ts` : la liste des phrases. Un nouvel écran qui lit du texte fixe s'ajoute ici.
- `src/engine/voiceLines.ts` : quelle voix lit quoi, et le nom des fichiers. Nouveau prénom dans un dialogue : l'ajouter à `MEN` ou `WOMEN`.
- `src/engine/clips.ts` : le lecteur.
