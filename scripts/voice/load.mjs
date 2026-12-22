import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

/** Charge les textes de l'app (TypeScript) sans rien compiler sur le disque. */
export async function loadClips() {
  const root = fileURLToPath(new URL('../..', import.meta.url));
  const s = await createServer({ configFile: false, root, server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] }, logLevel: 'error', appType: 'custom' });
  try {
    return (await s.ssrLoadModule('/scripts/voice/texts.ts')).allClips();
  } finally {
    await s.close();
  }
}
