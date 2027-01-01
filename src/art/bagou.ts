import { objectSvg, type ObjectName } from './objects';

// Bagou, la valise. Dessin en SVG (viewBox 240 × 244), utilisé par l'app et par scripts/bagou-images.mjs (widget, notifications, icône).

/** attend : il guette le prochain objet · alarme : la série va s'arrêter · dort : pause, sans reproche. */
export type BagouMood = 'content' | 'attend' | 'concentre' | 'fier' | 'froisse' | 'alarme' | 'dort' | 'depart';

const INK = '#14235A', BODY = '#F4457A', BODY2 = '#D92E64', YELLOW = '#FFD23F', CHEEK = '#FF8FB0';
const HANDLE = 'var(--bagou-handle,#14235A)';

const dash = (d: string, w = 6) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const eye = (x: number, y: number, px = 0, py = 0, r = 10, ry = 20, rx = 17) =>
  `<g class="bagou-blink" style="transform-origin:${x}px ${y}px"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff"/><circle cx="${x + px}" cy="${y + py}" r="${r}" fill="${INK}"/><circle cx="${x + px + 3.5}" cy="${y + py - 4}" r="${r * 0.34}" fill="#fff"/></g>`;
const lid = (x: number, y: number, up: boolean) => dash(`M${x - 14} ${y + (up ? 5 : -3)}q14 ${up ? -18 : 16} 28 0`, 7);

function face(mood: BagouMood, y: number): string {
  const L = 92, R = 148;
  const cheeks = `<ellipse cx="64" cy="${y + 20}" rx="10" ry="7" fill="${CHEEK}"/><ellipse cx="176" cy="${y + 20}" rx="10" ry="7" fill="${CHEEK}"/>`;
  const features: Record<BagouMood, string> = {
    content: eye(L, y, 2, 1) + eye(R, y, -2, 1) + dash(`M108 ${y + 24}q12 12 24 0`),
    attend: eye(L, y, 5, -8) + eye(R, y, 5, -8) + `<ellipse cx="120" cy="${y + 28}" rx="8" ry="7" fill="${INK}"/>`,
    concentre: eye(L, y, 5, 5, 9, 16) + eye(R, y, -5, 5, 9, 16) + dash(`M74 ${y - 22}l30 6M166 ${y - 22}l-30 6M111 ${y + 27}h18`),
    fier:
      lid(L, y, true) + lid(R, y, true) +
      `<path d="M102 ${y + 20}h36q0 22-18 22t-18-22z" fill="${INK}"/><path d="M110 ${y + 36}q10-7 20 0-4 6-10 6t-10-6z" fill="#FF9DB9"/>`,
    froisse: eye(L, y, -5, 3) + eye(R, y, -5, 3) + dash(`M76 ${y - 21}q10-7 24-9M164 ${y - 21}q-10-7-24-9M104 ${y + 28}q5-7 10 0t10 0 10 0`, 5.5),
    alarme:
      eye(L, y - 2, 0, 0, 6.5, 24, 20) + eye(R, y - 2, 0, 0, 6.5, 24, 20) + dash(`M68 ${y - 30}l18-9M172 ${y - 30}l-18-9`) +
      `<path d="M104 ${y + 42}q0-20 16-20t16 20z" fill="${INK}"/><path d="M44 ${y - 34}c6 9 9 13 9 18a9 9 0 0 1-18 0c0-5 3-9 9-18z" fill="#93DAFB"/>`,
    dort: lid(L, y, false) + lid(R, y, false) + `<ellipse cx="120" cy="${y + 24}" rx="6" ry="5" fill="${INK}"/>`,
    depart:
      `<path d="M66 ${y - 16}h108v8q-3 28-28 28-20 0-24-22h-4q-4 22-24 22-25 0-28-28z" fill="${INK}"/><path d="M80 ${y - 6}l12 14M90 ${y - 8}l12 14M136 ${y - 6}l12 14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` +
      dash(`M104 ${y + 30}q16 14 32 0`)
  };
  return cheeks + features[mood];
}

function corners(x: number, y: number, w: number, h: number, r: number, top: boolean, bottom: boolean): string {
  const k = 30, X = x + w, B = y + h;
  const p = (d: string) => `<path d="${d}" fill="${YELLOW}"/>`;
  return (
    (top ? p(`M${x} ${y + k}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + k + 4}Q${x + k + 2} ${y + k} ${x} ${y + k + 4}z`) + p(`M${X} ${y + k}V${y + r}Q${X} ${y} ${X - r} ${y}H${X - k - 4}Q${X - k - 2} ${y + k} ${X} ${y + k + 4}z`) : '') +
    (bottom ? p(`M${x} ${B - k}V${B - r}Q${x} ${B} ${x + r} ${B}H${x + k + 4}Q${x + k + 2} ${B - k} ${x} ${B - k - 4}z`) + p(`M${X} ${B - k}V${B - r}Q${X} ${B} ${X - r} ${B}H${X - k - 4}Q${X - k - 2} ${B - k} ${X} ${B - k - 4}z`) : '')
  );
}

const wheels = [66, 174]
  .map((x) => `<rect x="${x - 12}" y="218" width="24" height="14" fill="${BODY2}"/><circle cx="${x}" cy="230" r="13" fill="${HANDLE}"/><circle cx="${x}" cy="230" r="5" fill="${YELLOW}"/>`)
  .join('');

const tag = (x: number, y: number, text: string) =>
  `<g class="bagou-sway" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y}v12" stroke="${INK}" stroke-width="4"/><path d="M${x - 14} ${y + 20}l8-9h12l8 9v24a5 5 0 0 1-5 5h-18a5 5 0 0 1-5-5z" fill="#fff"/><text x="${x}" y="${y + 40}" text-anchor="middle" font-family="Gabarito Variable, sans-serif" font-weight="800" font-size="14" fill="${INK}">${text}</text></g>`;

const STICKER_AT = [[112, 83, -10], [186, 203, 12], [54, 204, -12], [186, 84, 9], [58, 86, -8], [120, 214, 4]];
const STICKER_COLOR = ['#FFFFFF', YELLOW, '#93DAFB', '#FFFFFF', '#3CCB8C', YELLOW];
const stickers = (codes: string[]) =>
  codes
    .map((c, i) => {
      const [x, y, r] = STICKER_AT[i % STICKER_AT.length];
      return `<g transform="translate(${x} ${y}) rotate(${r})"><circle r="15.5" fill="${STICKER_COLOR[i % STICKER_COLOR.length]}"/><text y="4.5" text-anchor="middle" font-family="Gabarito Variable, sans-serif" font-weight="800" font-size="12" fill="${INK}">${c}</text></g>`;
    })
    .join('');

// Place des objets qui dépassent de la valise ouverte : [x, y, rotation], de l'arrière vers l'avant.
const SPOTS: Record<number, [number, number, number][]> = {
  1: [[96, 66, 0]],
  2: [[72, 68, -10], [122, 66, 8]],
  3: [[52, 70, -12], [96, 58, 3], [138, 70, 12]],
  4: [[46, 74, -14], [80, 56, -4], [116, 58, 6], [146, 74, 14]],
  5: [[74, 42, -6], [118, 42, 6], [44, 76, -14], [96, 74, 0], [148, 76, 14]],
  6: [[56, 44, -8], [96, 38, 2], [136, 44, 9], [44, 80, -14], [96, 78, 0], [148, 80, 14]],
  7: [[56, 44, -8], [96, 38, 2], [136, 44, 9], [42, 80, -16], [78, 76, -3], [112, 78, 6], [148, 80, 16]],
  8: [[44, 46, -10], [78, 40, 4], [112, 42, -4], [146, 46, 10], [42, 80, -16], [78, 76, -3], [112, 78, 6], [148, 80, 16]]
};

export interface BagouOptions {
  mood?: BagouMood;
  /** Ouverte, on voit les objets (8 au plus). */
  open?: boolean;
  inside?: readonly ObjectName[];
  /** Autocollants des villes déjà atteintes (valise fermée). */
  stickers?: string[];
  /** Texte de l'étiquette : le niveau de la valise. */
  label?: string;
}

/** Le contenu du <svg viewBox="0 0 240 244">. */
export function bagouSvg({ mood = 'content', open = false, inside = [], stickers: codes = [], label = 'A1' }: BagouOptions): string {
  const zzz = mood === 'dort' ? `<g fill="var(--bagou-handle,#14235A)" font-family="Gabarito Variable, sans-serif" font-weight="800"><text x="${open ? 212 : 194}" y="44" font-size="26">z</text><text x="${open ? 226 : 212}" y="22" font-size="32">z</text></g>` : '';
  if (!open) {
    return (
      `<path d="M88 66V44q0-12 12-12h40q12 0 12 12v22" fill="none" stroke="${HANDLE}" stroke-width="13" stroke-linecap="round"/>${wheels}` +
      `<rect x="26" y="62" width="188" height="168" rx="30" fill="${BODY}"/>${corners(26, 62, 188, 168, 30, true, true)}<rect x="23.5" y="102" width="193" height="12" fill="${BODY2}"/>` +
      [78, 162].map((x) => `<rect x="${x - 9}" y="96" width="18" height="25" rx="5" fill="#fff"/>`).join('') +
      face(mood, 160) + stickers(codes) + (codes.length ? '' : tag(206, 112, label)) + zzz
    );
  }
  const shown = inside.slice(-8);
  const spots = SPOTS[shown.length] ?? [];
  return (
    `<path d="M92 26V14q0-8 8-8h40q8 0 8 8v12" fill="none" stroke="${HANDLE}" stroke-width="10" stroke-linecap="round"/><rect x="32" y="24" width="176" height="122" rx="28" fill="${BODY}"/>` +
    `<rect x="46" y="38" width="148" height="110" rx="17" fill="#FFE7A3"/><path d="M62 50v90M88 50v90M152 50v90M178 50v90" stroke="#FFD871" stroke-width="8" stroke-linecap="round"/>${corners(32, 24, 176, 122, 28, true, false)}` +
    spots.map(([x, y, r], i) => `<g style="--obj-dark:${INK}" transform="translate(${x} ${y}) rotate(${r} 24 24) scale(${shown.length < 6 ? 1.12 : 1})">${objectSvg(shown[i])}</g>`).join('') +
    `${wheels}<path d="M26 124h188v78q0 28-28 28H54q-28 0-28-28z" fill="${BODY}"/><rect x="20" y="116" width="200" height="16" rx="8" fill="${BODY2}"/>${corners(26, 124, 188, 106, 28, false, true)}` +
    face(mood, 166) + tag(206, 126, label) + zzz
  );
}
