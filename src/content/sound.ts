import { clipId } from '../engine/voiceLines.js';
import type { DictateExercise, Exercise, HearExercise, SayExercise, Unit } from './types';

// Exercices à écouter et à dire, fabriqués à partir des exemples et des mots d'une leçon.
// Rien à écrire à la main : toute phrase d'exemple courte, avec sa traduction, peut servir.
// L'identifiant vient du texte : ajouter ou déplacer un exemple ne mélange pas les révisions.

interface Line {
  en: string;
  fr: string;
}

/** Une phrase qu'on peut écrire ou dire sans hésiter : ni chiffres, ni variantes (a / b), ni indices entre parenthèses. */
const PLAIN = /^[A-Z][A-Za-z'’ ,.?!-]*$/;
/** Pour seulement écouter, les chiffres et la ponctuation ne gênent pas. */
const HEARD = /^[A-Z][^/→()…_*:]*$/;
const words = (s: string) => s.split(/\s+/).length;
const MAX_WORDS: Record<Unit['level'], number> = { A1: 6, A2: 7, B1: 9, B2: 10, C1: 11 };

/** Les phrases d'une leçon utilisables à l'oreille, sans doublon de son ni de sens. */
export function soundLines(u: Unit): Line[] {
  const all: Line[] = [
    ...u.lesson.flatMap((s) => s.examples ?? []),
    ...[...(u.before ?? []), ...u.lesson.flatMap((s) => s.words ?? [])].flatMap((w) => (w.ex && w.exFr ? [{ en: w.ex, fr: w.exFr }] : /[.?!]$/.test(w.en) ? [{ en: w.en, fr: w.fr }] : [])),
    // Les phrases à remettre dans l'ordre ont aussi leur traduction et leur voix.
    ...[...(u.more ?? []), ...u.exercises].flatMap((e) => (e.type === 'order' ? [{ en: e.answer, fr: e.fr }] : []))
  ];
  const out: Line[] = [];
  const seen = new Set<string>();
  for (const { en, fr: raw } of all) {
    // « Je crains que non. (= refus) » : la remarque donnerait la réponse.
    const fr = raw.replace(/\s*\([^)]*\)\s*$/, '');
    const keys = [en, fr].map((t) => t.toLowerCase().replace(/[^\p{L}]+/gu, ' ').trim());
    if (!HEARD.test(en) || words(en) < 2 || words(en) > 16 || keys.some((k) => seen.has(k))) continue;
    keys.forEach((k) => seen.add(k));
    out.push({ en, fr });
  }
  return out;
}

const explain = (l: Line) => `**${l.en}** = ${l.fr}`;
const id = (u: Unit, kind: string, l: Line) => `${u.id}#${kind}-${clipId('h', l.en)}`;

function hear(u: Unit, lines: Line[], i: number): HearExercise {
  const n = lines.length;
  const others = [1, 2, 3].map((k) => lines[(i + k) % n].fr);
  return { id: id(u, 'hear', lines[i]), type: 'hear', en: lines[i].en, options: [lines[i].fr, ...others.slice(0, Math.min(3, n - 1))], answer: 0, explain: explain(lines[i]) };
}
const dictate = (u: Unit, l: Line): DictateExercise => ({ id: id(u, 'dictate', l), type: 'dictate', en: l.en, fr: l.fr, answers: [l.en], explain: explain(l) });
const say = (u: Unit, l: Line): SayExercise => ({ id: id(u, 'say', l), type: 'say', en: l.en, fr: l.fr, explain: explain(l) });

const short = (u: Unit, l: Line) => PLAIN.test(l.en) && words(l.en) <= MAX_WORDS[u.level];

/** Toutes les questions d'écoute d'une unité, pour retrouver celles qui reviennent en révision. */
export function soundBank(u: Unit): Exercise[] {
  const lines = soundLines(u);
  return lines.length < 3 ? [] : [...lines.map((_, i) => hear(u, lines, i)), ...lines.filter((l) => short(u, l)).map((l) => dictate(u, l))];
}

/** Ajoute à une série deux phrases à comprendre, une à écrire et une à dire, réparties dans la série. */
export function withSound(u: Unit, exercises: Exercise[], rand: () => number = Math.random): Exercise[] {
  const lines = soundLines(u);
  if (lines.length < 3) return exercises;
  const order = lines.map((l, i) => ({ l, i, r: rand() })).sort((a, b) => a.r - b.r);
  const take = (ok: (l: Line) => boolean = () => true) => {
    const at = order.findIndex((o) => ok(o.l));
    return at < 0 ? undefined : order.splice(at, 1)[0];
  };
  // Les phrases courtes d'abord pour écrire et dire : ce sont les plus difficiles à trouver.
  const d = take((l) => short(u, l));
  const s = take((l) => short(u, l) && words(l.en) >= 3);
  const h = [take(), take()];
  const extra: Exercise[] = [
    ...(h[0] ? [hear(u, lines, h[0].i)] : []),
    ...(s ? [say(u, s.l)] : []),
    ...(h[1] ? [hear(u, lines, h[1].i)] : []),
    ...(d ? [dictate(u, d.l)] : [])
  ];
  const out = [...exercises];
  const step = exercises.length / (extra.length + 1);
  // De la fin vers le début, pour ne pas décaler les places suivantes.
  for (let i = extra.length - 1; i >= 0; i--) out.splice(Math.round(step * (i + 1)), 0, extra[i]);
  return out;
}
