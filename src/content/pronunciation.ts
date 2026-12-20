import type { Level } from './types';
import type { SpeakingItem, SpeakingSet } from './speaking';

/**
 * Prononciation : les sons difficiles pour les Français.
 * - « Écoute et choisis » : l'appareil lit un mot d'une paire, tu dis lequel (hors ligne).
 * - « Enregistre-toi » : série orale corrigée par l'IA (même moteur que l'onglet Parler).
 * Les identifiants des phrases dépendent de la position : ajoute EN FIN de liste.
 */
export interface Sound {
  id: string;
  level: Level;
  emoji: string;
  title: string;
  subtitle: string;
  /** Explication en français (supporte **gras** et les retours à la ligne). */
  explain: string;
  /** Astuce physique : où mettre la langue, les lèvres… */
  tip: string;
  /** Paires minimales : deux mots qui ne diffèrent que par ce son. */
  pairs: [string, string][];
  /** Ce que chaque mot de la paire veut dire, pour la correction. */
  meanings: Record<string, string>;
  /** Phrases à lire à voix haute (série orale). */
  read: { en: string; hint?: string }[];
}

export const SOUNDS: Sound[] = [
  {
    id: 'th',
    level: 'A1',
    emoji: '👅',
    title: 'Le « th »',
    subtitle: 'Think, three, this, the',
    explain: "Le **th** n'existe pas en français. Les Français le remplacent souvent par **s**, **f** ou **z** : « sink » au lieu de « think » (couler au lieu de penser !).\nIl y a deux « th » : un soufflé, sans voix (**think, three, thanks**) et un vibrant, avec la voix (**this, the, mother**).",
    tip: "Pose le bout de la langue entre les dents de devant, sans mordre, et souffle. Pour « this », fais vibrer la gorge en même temps.",
    pairs: [['think', 'sink'], ['three', 'free'], ['thank', 'sank'], ['thin', 'fin'], ['then', 'zen'], ['mouth', 'mouse']],
    meanings: { think: 'penser', sink: 'couler, évier', three: 'trois', free: 'libre, gratuit', thank: 'remercier', sank: 'a coulé', thin: 'mince', fin: 'nageoire', then: 'ensuite', zen: 'zen', mouth: 'bouche', mouse: 'souris' },
    read: [
      { en: 'Thank you, I think so.', hint: 'Langue entre les dents pour « thank » et « think ».' },
      { en: 'I have three brothers.' },
      { en: 'This is the best thing in the world.', hint: '« This » et « the » : th vibrant.' },
      { en: 'My birthday is on the thirteenth of March.' },
      { en: 'They think that the theme is great.' }
    ]
  },
  {
    id: 'h',
    level: 'A1',
    emoji: '💨',
    title: 'Le « h » soufflé',
    subtitle: 'Hair, happy, hotel, hello',
    explain: "En anglais, le **h** se prononce presque toujours : c'est un petit souffle. Sans lui, « **hair** » (cheveux) devient « **air** » (l'air) et « **heat** » (chaleur) devient « **eat** » (manger).\nExceptions à connaître : **hour, honest, honour** (h muet).",
    tip: "Imagine que tu fais de la buée sur une vitre : « hhh ». Fais ce souffle juste avant la voyelle.",
    pairs: [['hair', 'air'], ['heat', 'eat'], ['hand', 'and'], ['hill', 'ill'], ['hold', 'old'], ['high', 'eye']],
    meanings: { hair: 'cheveux', air: 'air', heat: 'chaleur', eat: 'manger', hand: 'main', and: 'et', hill: 'colline', ill: 'malade', hold: 'tenir', old: 'vieux', high: 'haut', eye: 'œil' },
    read: [
      { en: 'Hello, how are you?', hint: 'Souffle sur « hello » et « how ».' },
      { en: 'I am happy to be here.' },
      { en: 'He has a house on a hill.' },
      { en: 'I will be there in an hour.', hint: '« hour » : h muet !' },
      { en: 'Can you help me with my homework?' }
    ]
  },
  {
    id: 'i-ee',
    level: 'A2',
    emoji: '🐑',
    title: '« i » court et « ee » long',
    subtitle: 'Ship / sheep, live / leave',
    explain: "L'anglais distingue un **i court et détendu** (ship, live, sit) et un **ee long et tendu** (sheep, leave, seat). En français, on n'a qu'un seul « i », donc on confond : « I live » (j'habite) devient « I leave » (je pars).\nAttention aux mots où la confusion est gênante : **sheet / shit**, **beach / bitch**… d'où l'importance de bien allonger le « ee » !",
    tip: "« ee » long : souris, lèvres étirées, et tiens le son deux fois plus longtemps. « i » court : bouche détendue, son bref, entre « i » et « é ».",
    pairs: [['ship', 'sheep'], ['live', 'leave'], ['sit', 'seat'], ['fill', 'feel'], ['hit', 'heat'], ['still', 'steal']],
    meanings: { ship: 'bateau', sheep: 'mouton', live: 'habiter', leave: 'partir', sit: "s'asseoir", seat: 'siège', fill: 'remplir', feel: 'ressentir', hit: 'frapper', heat: 'chaleur', still: 'encore, toujours', steal: 'voler' },
    read: [
      { en: 'I live in a big city.', hint: '« live » : i court.' },
      { en: 'Please take a seat.', hint: '« seat » : ee long.' },
      { en: 'I feel sick, I need to sit down.' },
      { en: 'We leave the office at six.' },
      { en: 'The sheep is on the ship.' }
    ]
  },
  {
    id: 'oo',
    level: 'A2',
    emoji: '🏊',
    title: '« u » court et « oo » long',
    subtitle: 'Full / fool, pull / pool',
    explain: "Même principe que i/ee : un **u court** (full, pull, look, book) et un **oo long** (fool, pool, food, moon). « I'm full » (je n'ai plus faim) devient « I'm fool »… ce qui n'a pas de sens.",
    tip: "« oo » long : lèvres en avant comme pour un bisou, son long. « u » court : lèvres moins arrondies, son bref, presque « ou » avalé.",
    pairs: [['full', 'fool'], ['pull', 'pool'], ['look', 'Luke'], ['should', 'shoed'], ['would', 'wooed'], ['foot', 'food']],
    meanings: { full: 'plein, rassasié', fool: 'idiot', pull: 'tirer', pool: 'piscine', look: 'regarder', Luke: 'Luke (prénom)', should: 'devrais', shoed: 'chaussé', would: 'conditionnel', wooed: 'courtisé', foot: 'pied', food: 'nourriture' },
    read: [
      { en: "No dessert for me, I'm full.", hint: '« full » : son court.' },
      { en: 'Let’s go to the pool this afternoon.', hint: '« pool » : son long.' },
      { en: 'Could you look at my report?' },
      { en: 'The food in this restaurant is good.' },
      { en: 'You should read this book.' }
    ]
  },
  {
    id: 'ed',
    level: 'A2',
    emoji: '⏪',
    title: 'Les terminaisons en -ed',
    subtitle: 'Worked, played, wanted',
    explain: "Le **-ed** du prétérit se prononce de trois façons :\n• **/t/** après un son sourd (k, p, s, sh, ch, f) : worked, stopped, watched → « workt ».\n• **/d/** après les autres sons : played, called, lived → « playd ».\n• **/ɪd/** (une syllabe en plus) seulement après **t** ou **d** : wanted, needed, started.\nL'erreur des Français : prononcer « work-ED » partout. Et à l'oral, si on n'entend pas le -ed, on croit que tu parles au présent !",
    tip: "Ne rajoute une syllabe que si le verbe finit par t ou d. Sinon, colle juste un petit « t » ou « d » à la fin du mot.",
    pairs: [['walk', 'walked'], ['play', 'played'], ['want', 'wanted'], ['call', 'called'], ['start', 'started'], ['watch', 'watched']],
    meanings: { walk: 'marcher (présent)', walked: 'a marché (passé)', play: 'jouer (présent)', played: 'a joué (passé)', want: 'vouloir (présent)', wanted: 'a voulu (passé)', call: 'appeler (présent)', called: 'a appelé (passé)', start: 'commencer (présent)', started: 'a commencé (passé)', watch: 'regarder (présent)', watched: 'a regardé (passé)' },
    read: [
      { en: 'I worked late yesterday.', hint: '« worked » = « workt », une seule syllabe.' },
      { en: 'She called me this morning.', hint: '« called » = « calld ».' },
      { en: 'We started the project in May.', hint: '« started » : deux syllabes, star-tid.' },
      { en: 'They watched the presentation and liked it.' },
      { en: 'I needed help, so I asked my manager.' }
    ]
  },
  {
    id: 'w-v',
    level: 'B1',
    emoji: '🍷',
    title: '« w » et « v »',
    subtitle: 'Wine / vine, west / vest',
    explain: "Le **w** anglais ressemble au « ou » de « oui » : les lèvres s'arrondissent, les dents ne touchent pas. Le **v** se fait avec les dents du haut sur la lèvre du bas. Bien les distinguer : **wine** (vin) ≠ **vine** (vigne), **west** (ouest) ≠ **vest** (gilet).\nAttention aussi au **w** muet de **write, wrong, answer, two**.",
    tip: "Pour « w » : commence comme si tu disais « ou », lèvres en avant, sans toucher les dents.",
    pairs: [['wine', 'vine'], ['west', 'vest'], ['wet', 'vet'], ['worse', 'verse'], ['wail', 'veil'], ['wiper', 'viper']],
    meanings: { wine: 'vin', vine: 'vigne', west: 'ouest', vest: 'gilet', wet: 'mouillé', vet: 'vétérinaire', worse: 'pire', verse: 'couplet', wail: 'gémir', veil: 'voile', wiper: 'essuie-glace', viper: 'vipère' },
    read: [
      { en: 'We went to a very good wine bar.', hint: '« we, went, wine » : lèvres en « ou ».' },
      { en: 'What would you like to drink?' },
      { en: 'Vanessa works in the west of the city.' },
      { en: 'It was very windy and wet.' },
      { en: 'I will write you a quick email.', hint: '« write » : le w est muet.' }
    ]
  }
];

export const SOUND_BY_ID: Record<string, Sound> = Object.fromEntries(SOUNDS.map((s) => [s.id, s]));

/** Les séries orales de prononciation (corrigées par l'IA comme l'onglet Parler). */
export const PRON_SETS: SpeakingSet[] = SOUNDS.map((s) => ({
  id: `pron-${s.id}`,
  level: s.level,
  title: `Prononciation : ${s.title}`,
  subtitle: s.subtitle,
  items: s.read.map((r, i): SpeakingItem => ({ id: `oral:pron-${s.id}#${i}`, mode: 'read', en: r.en, ...(r.hint ? { hint: r.hint } : {}) }))
}));
