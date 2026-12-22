import { PHOTO_MAX_CHARS } from './profile';

/** Recadrage : zoom (1 = la photo remplit juste le cadre) et décalage du centre, en fraction du cadre. */
export interface Crop {
  zoom: number;
  x: number;
  y: number;
}

export const MAX_ZOOM = 4;
const OUTPUT = 320;
const WORK = 1600;

/** Taille de la photo affichée, en fraction du cadre carré. */
export function coverSize(width: number, height: number, zoom: number) {
  const min = Math.min(width, height);
  return { w: (width / min) * zoom, h: (height / min) * zoom };
}

/** Garde le cadre toujours rempli : on ne peut pas tirer la photo au-delà de ses bords. */
export function clampCrop(width: number, height: number, c: Crop): Crop {
  const zoom = Math.min(MAX_ZOOM, Math.max(1, c.zoom));
  const { w, h } = coverSize(width, height, zoom);
  const lim = (v: number, size: number) => Math.min((size - 1) / 2, Math.max(-(size - 1) / 2, v)) || 0;
  return { zoom, x: lim(c.x, w), y: lim(c.y, h) };
}

function canvas(w: number, h: number) {
  const el = document.createElement('canvas');
  el.width = Math.round(w);
  el.height = Math.round(h);
  const ctx = el.getContext('2d');
  if (!ctx) throw new Error('Ce navigateur ne sait pas préparer la photo.');
  ctx.imageSmoothingQuality = 'high';
  return { el, ctx };
}

/** Ouvre la photo choisie et la ramène à une taille raisonnable (les photos d'iPhone sont énormes). */
export async function loadPhoto(file: File): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, WORK / Math.max(img.naturalWidth, img.naturalHeight));
    const { el, ctx } = canvas(Math.max(1, img.naturalWidth * k), Math.max(1, img.naturalHeight * k));
    // Une image transparente deviendrait noire en JPEG.
    ctx.fillStyle = '#fffdf9';
    ctx.fillRect(0, 0, el.width, el.height);
    ctx.drawImage(img, 0, 0, el.width, el.height);
    return el;
  } catch {
    throw new Error("Impossible d'ouvrir cette image. Essaie une photo en JPEG ou PNG.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Photo carrée finale, assez légère pour partir avec la synchro. */
export function cropPhoto(source: HTMLCanvasElement, crop: Crop): string {
  const { el, ctx } = canvas(OUTPUT, OUTPUT);
  const { w, h } = coverSize(source.width, source.height, crop.zoom);
  ctx.drawImage(source, (0.5 + crop.x - w / 2) * OUTPUT, (0.5 + crop.y - h / 2) * OUTPUT, w * OUTPUT, h * OUTPUT);
  for (const quality of [0.85, 0.7, 0.5, 0.3]) {
    const out = el.toDataURL('image/jpeg', quality);
    if (out.length <= PHOTO_MAX_CHARS) return out;
  }
  throw new Error('Cette photo est trop lourde. Essaie avec une autre.');
}
