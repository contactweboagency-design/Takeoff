/** Illustrations originales pour la partie 1 (SVG, 320 × 200). Dessinées pour qu'une seule phrase soit vraie. */
const INK = '#141210', RED = '#ff4b23', AMBER = '#ffb03a', BLUE = '#2b2bd9', LIME = '#c8f04b', WOOD = '#c98d55', SKIN = '#e8b48c', PAPER = '#fffdf9', GREY = '#d9d1c3';

const line = (pts: string, w = 9, c = INK) => `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rect = (x: number, y: number, w: number, h: number, c: string, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`;
const circle = (x: number, y: number, r: number, c: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`;
const floor = (y = 178) => `<rect x="0" y="${y}" width="320" height="${200 - y}" fill="${GREY}"/>`;
const head = (x: number, y: number, long = false) =>
  (long ? `<path d="M${x - 14} ${y + 20}V${y - 2}a14 14 0 0 1 28 0v22z" fill="${INK}"/>` : '') +
  circle(x, y, 12, SKIN) +
  `<path d="M${x - 12} ${y - 2}a12 12 0 0 1 24 0c-7-4-17-4-24 0z" fill="${INK}"/>`;
const torso = (x: number, y: number, c: string, h = 52) => rect(x - 15, y, 30, h, c, 10);
/** Personne debout : tête, buste, jambes. */
const standing = (x: number, c: string, long = false, foot = 178) =>
  line(`${x - 7},${foot - 48} ${x - 8},${foot - 3}`) + line(`${x + 7},${foot - 48} ${x + 8},${foot - 3}`) + torso(x, foot - 96, c) + head(x, foot - 110, long);

const bike = (x: number) =>
  `<g fill="none" stroke="${INK}" stroke-width="3.5"><circle cx="${x}" cy="156" r="21"/><circle cx="${x + 54}" cy="156" r="21"/></g>` +
  line(`${x},156 ${x + 16},124 ${x + 44},124 ${x + 24},156 ${x},156`, 4, RED) + line(`${x + 24},156 ${x + 13},118`, 4, RED) + line(`${x + 54},156 ${x + 42},114 ${x + 50},112`, 4, RED) + line(`${x + 6},117 ${x + 20},117`, 6);
const table = (x: number) =>
  line(`${x},70 ${x},176`, 4) + `<path d="M${x - 52} 74q52-52 104 0z" fill="${x < 160 ? RED : AMBER}" stroke="${INK}" stroke-width="2.5"/>` + rect(x - 32, 128, 64, 7, WOOD) + line(`${x - 14},176 ${x + 14},176`, 5) +
  [-1, 1].map((s) => line(`${x + s * 62},108 ${x + s * 58},146 ${x + s * 38},146`, 5, BLUE) + line(`${x + s * 58},146 ${x + s * 60},176`, 4, BLUE) + line(`${x + s * 40},146 ${x + s * 38},176`, 4, BLUE)).join('');
const boat = (x: number, c: string) =>
  line(`${x},128 ${x},48`, 4) + `<path d="M${x + 5} 54v62h38z" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/><path d="M${x - 42} 126h88l-14 26h-60z" fill="${c}" stroke="${INK}" stroke-width="2.5"/>` + line(`${x - 34},130 ${x - 46},158`, 2.5);
const shelf = (y: number, colors: string[]) => rect(28, y + 40, 150, 7, WOOD) + colors.map((c, i) => rect(36 + i * 17, y + (i % 3) * 4, 13, 40 - (i % 3) * 4, c, 1)).join('');

const SVG = {
  desk:
    rect(30, 24, 78, 60, '#cfe3ff') + line('69,24 69,84', 2.5) + floor() +
    line('112,146 148,150 150,175') + rect(94, 146, 38, 7, BLUE) + line('113,152 113,176', 5) + line('98,98 94,146', 6, BLUE) + torso(114, 96, RED) + head(114, 80, true) +
    rect(150, 128, 140, 8, WOOD) + line('276,136 276,176', 6, WOOD) + line('176,136 176,176', 6, WOOD) +
    line('120,108 146,120 180,122', 8, SKIN) + `<path d="M172 125h48l16-38" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` + rect(252, 110, 16, 18, LIME),
  bikes: rect(0, 40, 320, 100, '#e8c9a8', 0) + [0, 1, 2, 3].map((i) => rect(18 + i * 80, 56, 40, 44, '#cfe3ff')).join('') + floor(150) + bike(30) + bike(130) + bike(230),
  warehouse:
    floor() + [0, 1, 2].map((i) => rect(18, 40 + i * 46, 104, 6, BLUE) + rect(24 + i * 4, 14 + i * 46, 30, 26, AMBER) + rect(62 + i * 4, 18 + i * 46, 34, 22, WOOD)).join('') + line('18,20 18,176', 5, BLUE) + line('122,20 122,176', 5, BLUE) +
    standing(172, LIME) + line('176,94 196,112 216,108', 8, SKIN) +
    line('216,94 224,160 292,160', 5) + rect(232, 122, 52, 34, WOOD) + rect(240, 92, 36, 30, AMBER) + circle(236, 170, 8, GREY) + circle(284, 170, 8, GREY),
  terrace: rect(0, 0, 320, 100, '#cfe3ff', 0) + floor(100) + table(88) + table(232),
  handshake: rect(200, 26, 84, 56, '#cfe3ff') + floor() + standing(108, BLUE) + standing(212, RED, true) + line('112,96 134,112 160,108', 8, SKIN) + line('208,96 186,112 160,108', 8, SKIN) + circle(160, 108, 7, SKIN),
  ladder:
    rect(0, 0, 320, 178, PAPER, 0) + `<path d="M196 0h124v178H224v-60h-28z" fill="${LIME}"/>` + floor() +
    line('118,176 144,40', 5, WOOD) + line('178,176 156,40', 5, WOOD) + [70, 96, 122, 148].map((y) => line(`${139 - (y - 60) * 0.19},${y} ${160 + (y - 60) * 0.16},${y}`, 4, WOOD)).join('') +
    line('143,118 142,146') + line('157,118 158,146') + torso(150, 70, BLUE) + head(150, 56) + line('158,80 178,72 198,58', 8, SKIN) + line('198,64 204,44', 4) + rect(196, 30, 30, 14, LIME) +
    rect(232, 156, 30, 22, AMBER) + `<path d="M232 156q15-22 30 0" fill="none" stroke="${INK}" stroke-width="2.5"/>`,
  boats: rect(0, 0, 320, 130, '#cfe3ff', 0) + circle(276, 34, 16, AMBER) + `<rect x="0" y="124" width="320" height="76" fill="#7aa7f0"/>` + boat(70, RED) + boat(166, LIME) + boat(262, AMBER) + rect(0, 158, 320, 16, WOOD, 0) + [24, 120, 216, 306].map((x) => rect(x - 5, 150, 10, 50, WOOD, 2)).join(''),
  chef:
    rect(196, 18, 96, 34, AMBER) + floor() + rect(150, 128, 150, 50, PAPER) + rect(172, 142, 36, 26, GREY) + rect(236, 142, 36, 26, GREY) +
    standing(116, PAPER) + `<path d="M102 62h28v-8a10 10 0 0 0-4-20 13 13 0 0 0-22 0 10 10 0 0 0-2 20z" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/>` +
    rect(180, 96, 70, 32, RED) + line('172,104 180,104', 5) + line('250,104 258,104', 5) + line('122,94 148,96 200,70', 8, SKIN) + line('200,66 208,96', 4, WOOD) +
    `<path d="M222 88q-6-8 0-14t0-14M238 88q-6-8 0-14t0-14" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`,
  busstop:
    rect(0, 0, 320, 178, '#cfe3ff', 0) + floor(170) + rect(66, 36, 190, 10, BLUE) + line('74,46 74,176', 5) + line('248,46 248,176', 5) + `<rect x="78" y="50" width="166" height="96" fill="#fff" opacity=".6"/>` +
    line('290,60 290,176', 5) + circle(290, 46, 18, AMBER) + `<text x="290" y="51" font-family="sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="${INK}">BUS</text>` +
    standing(112, RED, true) + standing(160, LIME) + standing(208, AMBER, true) + rect(176, 146, 14, 28, WOOD),
  bookshelf:
    floor() + rect(20, 12, 166, 166, '#f0dcc0') + shelf(22, [RED, BLUE, LIME, AMBER, RED, GREY, BLUE]) + shelf(74, [AMBER, GREY, RED, LIME, BLUE, AMBER, RED, LIME]) + shelf(124, [BLUE, LIME, AMBER, RED, GREY, BLUE, LIME, RED]) +
    standing(222, BLUE, true) + line('214,94 196,72 172,48', 8, SKIN) + rect(156, 24, 13, 38, RED, 1)
};

export type SceneId = keyof typeof SVG;
export const SCENES: Record<SceneId, string> = SVG;
