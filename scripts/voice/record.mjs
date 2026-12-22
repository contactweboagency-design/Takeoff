// Enregistre les phrases de l'app avec une voix naturelle (modèle libre Kokoro-82M, Apache 2.0).
// Mode d'emploi : scripts/voice/README.md. Ne refait que ce qui manque.
import { execFileSync, spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadClips } from './load.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const out = join(root, 'public/voice');
const list = join(root, 'src/content/voiceClips.ts');
const tools = process.env.VOICE_TOOLS ?? join(root, '.voice-tools');
const RATE = 24000;
/** Notre lettre → la voix du modèle et sa vitesse (un peu posée, pour un débutant). */
const VOICES = { h: ['af_heart', 0.92], m: ['am_michael', 0.95], e: ['bf_emma', 0.92], g: ['bm_george', 0.95] };

// La voix par défaut d'abord : si on s'arrête en route, le principal est fait.
const clips = (await loadClips()).sort((a, b) => 'hmge'.indexOf(a.voice) - 'hmge'.indexOf(b.voice));
const wanted = new Set(clips.map((c) => c.id));
mkdirSync(out, { recursive: true });
const done = () => readdirSync(out).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4));

const shard = process.argv.find((a) => a.startsWith('--shard='))?.slice(8);
if (shard) await record(...shard.split('/').map(Number));
else if (!process.argv.includes('--list')) await main();
if (!shard) writeList();

async function main() {
  for (const id of done()) if (!wanted.has(id)) rmSync(join(out, `${id}.mp3`));
  const missing = clips.length - done().length;
  console.log(`${clips.length} phrases, ${missing} à enregistrer`);
  if (!missing) return;
  const n = Math.min(cpus().length, missing);
  await Promise.all(
    Array.from({ length: n }, (_, i) =>
      new Promise((ok, ko) => {
        const p = spawn(process.execPath, [fileURLToPath(import.meta.url), `--shard=${i}/${n}`], { stdio: 'inherit' });
        p.on('exit', (code) => (code ? ko(new Error(`Arrêt du groupe ${i}`)) : ok()));
      })
    )
  );
}

/** La liste embarquée dans l'app : elle sait tout de suite, sans réseau, quelles phrases ont un fichier. */
function writeList() {
  const ids = done().filter((id) => wanted.has(id)).sort();
  writeFileSync(list, `// Fichier généré par scripts/voice/record.mjs : ne pas modifier à la main.\nexport const VOICE_CLIPS =\n  '${ids.join('')}';\n`);
  console.log(`${ids.length} phrases enregistrées, ${clips.length - ids.length} manquantes`);
}

async function record(index, count) {
  const require = createRequire(join(tools, 'package.json'));
  const { KokoroTTS } = await import(pathToFileURL(join(tools, 'node_modules/kokoro-js/dist/kokoro.js')).href);
  const ort = require('onnxruntime-node');
  const build = join(tools, 'node_modules/expo-kokoro/build');
  const vocab = JSON.parse(readFileSync(join(build, 'tokenizer.json'), 'utf8')).model.vocab;
  const session = await ort.InferenceSession.create(join(build, 'kokoro-quantized.onnx'), { intraOpNumThreads: 1, interOpNumThreads: 1 });
  const tokenizer = (phonemes) => {
    const ids = [...phonemes].map((c) => vocab[c]).filter((x) => x !== undefined);
    if (ids.length > 509) throw new Error('Phrase trop longue pour le modèle');
    return { input_ids: new ort.Tensor('int64', BigInt64Array.from([0, ...ids, 0].map(BigInt)), [1, ids.length + 2]) };
  };
  const model = async (i) => {
    const t = (x) => new ort.Tensor('float32', Float32Array.from(x.data), x.dims);
    return { waveform: Object.values(await session.run({ input_ids: i.input_ids, style: t(i.style), speed: t(i.speed) }))[0] };
  };
  const tts = new KokoroTTS(model, tokenizer);

  for (const c of clips.filter((_, i) => i % count === index)) {
    const file = join(out, `${c.id}.mp3`);
    if (existsSync(file)) continue;
    const [voice, speed] = VOICES[c.voice];
    const parts = [];
    for (const s of sentences(c.text)) {
      const { audio } = await tts.generate(s, { voice, speed });
      parts.push(trim(audio), new Float32Array(RATE * 0.28));
    }
    parts.pop();
    save(file, parts);
  }
}

/** Phrases, regroupées jusqu'à 220 caractères pour garder une intonation suivie. */
function sentences(text) {
  const t = /[.!?…,:;]["”’]?$/.test(text) ? text : `${text}.`;
  const all = t.match(/.+?[.!?…]+["”’]?(?=\s+["“‘A-Z0-9]|$)|.+$/g).map((s) => s.trim());
  const res = [];
  for (const s of all) {
    const last = res.at(-1);
    if (last && last.length + s.length < 220) res[res.length - 1] = `${last} ${s}`;
    else res.push(s);
  }
  return res;
}

/** Coupe les blancs du début et de la fin (en gardant un peu d'air). */
function trim(a) {
  const loud = (x) => Math.abs(x) > 0.008;
  let from = a.findIndex(loud);
  let to = a.length - 1;
  while (to > 0 && !loud(a[to])) to--;
  if (from < 0) throw new Error('Enregistrement vide');
  from = Math.max(0, from - RATE * 0.05);
  return a.slice(from, Math.min(a.length, to + RATE * 0.12));
}

function save(file, parts) {
  const all = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  let peak = 0;
  for (const p of parts) {
    all.set(p, at);
    at += p.length;
    for (const x of p) peak = Math.max(peak, Math.abs(x));
  }
  const gain = Math.min(0.89 / peak, 4);
  const pcm = Int16Array.from(all, (x) => x * gain * 32767);
  const tmp = `${file}.part`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 's16le', '-ar', String(RATE), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '32k', '-f', 'mp3', tmp], { input: Buffer.from(pcm.buffer) });
  renameSync(tmp, file);
}
