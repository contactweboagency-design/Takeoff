import { useSyncExternalStore } from 'react';

// Clair, sombre ou comme l'appareil. Réglage gardé sur chaque appareil (pas synchronisé).
// Le script de index.html applique la même règle avant le premier affichage, pour éviter un flash blanc.

export type ThemeChoice = 'auto' | 'light' | 'dark';
const KEY = 'takeoff:theme';
const PAPER = { light: '#f4efe6', dark: '#15120f' };

function read(): ThemeChoice {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : 'auto';
  } catch {
    return 'auto';
  }
}

let choice = read();
const listeners = new Set<() => void>();
const media = window.matchMedia('(prefers-color-scheme: dark)');

function apply() {
  const theme = choice === 'auto' ? (media.matches ? 'dark' : 'light') : choice;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', PAPER[theme]);
}

export function initTheme() {
  apply();
  media.addEventListener('change', apply);
}

export function setTheme(next: ThemeChoice) {
  choice = next;
  try {
    if (next === 'auto') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, next);
  } catch {
    /* rien */
  }
  apply();
  listeners.forEach((l) => l());
}

export const useTheme = (): ThemeChoice =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => choice
  );
