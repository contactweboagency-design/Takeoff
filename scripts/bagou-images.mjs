// Dessine les images fixes de Bagou (widget, notifications) et les icônes de l'app, à partir de src/art (public/icon.svg compris).
// Usage : npx esbuild src/art/bagou.ts --bundle --format=esm --outfile=/tmp/bagou.mjs && node scripts/bagou-images.mjs /tmp/bagou.mjs
// Demande Playwright (non installé par le projet : il ne sert qu'ici).
// Change le nom des fichiers du widget si tu les redessines : l'iPhone garde les images par nom.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';

const { chromium } = createRequire(import.meta.url)('playwright');
const { bagouSvg } = await import(process.argv[2]);
const MOODS = {
  calm: { mood: 'content' },
  worried: { mood: 'froisse' },
  panic: { mood: 'alarme' },
  happy: { mood: 'fier' },
  idle: { mood: 'dort' }
};

const browser = await chromium.launch();
const shot = async (html, size, path, transparent = true) => {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${html}`);
  await page.screenshot({ path, omitBackground: transparent });
  await page.close();
};
// Le fond du widget est foncé pour certaines humeurs : poignée et roues éclaircies, sans étiquette (illisible à 50 px).
for (const [name, o] of Object.entries(MOODS)) {
  const light = name === 'happy' || name === 'calm';
  const inner = bagouSvg(o).replace(/<g class="bagou-sway"[\s\S]*?<\/g>/, '');
  await shot(`<svg viewBox="2 4 238 242" style="--bagou-handle:${light ? '#14235A' : '#9FB0F5'}">${inner}</svg>`, 360, `public/widget/bagou-${name}.png`);
}
// L'icône : Bagou de face sur le ciel, sans étiquette (illisible à cette taille).
const face = bagouSvg({ mood: 'content' }).replace(/<g class="bagou-sway"[\s\S]*$/, '').replace(/var\(--bagou-handle,(#\w+)\)/g, '$1').replace(/ class="bagou-blink" style="[^"]*"/g, '');
const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#93DAFB"/><g id="art"><g transform="translate(-14 4) scale(2.25)">${face}</g></g></svg>\n`;
writeFileSync('public/icon.svg', icon);
const full = icon.replace('rx="112"', 'rx="0"');
await shot(icon, 192, 'public/icon-192.png');
await shot(icon, 512, 'public/icon-512.png');
await shot(full, 180, 'public/apple-touch-icon.png', false);
await shot(full.replace('<g id="art">', '<g id="art" transform="translate(51.2 51.2) scale(0.8)">'), 512, 'public/icon-maskable-512.png', false);
await browser.close();
