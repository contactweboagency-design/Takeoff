import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Sur Vercel, les fonctions /api tournent en ESM Node : un import relatif SANS « .js »
 * (ou vers un dossier) plante au chargement → « Erreur serveur (500) ».
 * Ce test parcourt tout ce que les routes /api chargent et vérifie les extensions.
 */
function resolve(from: string, spec: string): string | null {
  const p = normalize(join(dirname(from), spec)).replace(/\.js$/, '');
  for (const c of [`${p}.ts`, `${p}.tsx`, join(p, 'index.ts')]) if (existsSync(c)) return c;
  return null;
}

function entries(dir: string): string[] {
  return readdirSync(dir).flatMap((e) => {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) return e === '_lib' ? [] : entries(p);
    return p.endsWith('.ts') ? [p] : [];
  });
}

describe('imports des fonctions serveur', () => {
  it('tous les imports relatifs chargés par /api finissent par .js', () => {
    const seen = new Set<string>();
    const bad: string[] = [];
    const walk = (file: string) => {
      if (seen.has(file)) return;
      seen.add(file);
      const re = /^(?:import|export)\s+(type\s+)?([^'"]*?)\s*from\s+['"](\.[^'"]+)['"]/gm;
      for (const m of readFileSync(file, 'utf8').matchAll(re)) {
        if (m[1] || m[2].startsWith('type ')) continue;
        if (!m[3].endsWith('.js')) bad.push(`${file} → ${m[3]}`);
        const target = resolve(file, m[3]);
        if (target) walk(target);
      }
    };
    entries('api').forEach(walk);
    expect(seen.size).toBeGreaterThan(10);
    expect(bad).toEqual([]);
  });
});
