import { useSyncExternalStore } from 'react';

// État du réseau. navigator.onLine dit seulement « il y a un Wi-Fi » : on croit aussi
// les appels au serveur (api.ts), et on revérifie toutes les 15 s tant que ça ne répond pas.

let online = typeof navigator === 'undefined' || navigator.onLine !== false;
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

export const isOnline = () => online;

export function reportNetwork(ok: boolean) {
  if (ok === online) return;
  online = ok;
  if (typeof window !== 'undefined') {
    clearInterval(timer);
    if (!ok) timer = setInterval(() => void probe(), 15_000);
  }
  listeners.forEach((l) => l());
}

/** HEAD : jamais servi par le cache du service worker. */
export async function probe() {
  if (navigator.onLine === false || document.hidden) return;
  try {
    await fetch('/push-sw.js', { method: 'HEAD', cache: 'no-store' });
    reportNetwork(true);
  } catch {
    reportNetwork(false);
  }
}

export function onNetworkChange(l: () => void): () => void {
  listeners.add(l);
  return () => listeners.delete(l);
}

export const useOnline = () => useSyncExternalStore(onNetworkChange, isOnline);

if (typeof window !== 'undefined') {
  window.addEventListener('offline', () => reportNetwork(false));
  // Le réseau est revenu : on vérifie qu'il répond vraiment.
  window.addEventListener('online', () => void probe());
  document.addEventListener('visibilitychange', () => {
    if (!online) void probe();
  });
}

// ---------- L'app est-elle prête à marcher sans réseau ? ----------

export type OfflineReady = 'ready' | 'pending' | 'unsupported';

export async function offlineReady(): Promise<OfflineReady> {
  if (!('serviceWorker' in navigator) || !('caches' in window)) return 'unsupported';
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    const names = await caches.keys();
    return reg?.active && names.some((n) => n.includes('precache')) ? 'ready' : 'pending';
  } catch {
    return 'unsupported';
  }
}

/** Demande au navigateur de ne pas effacer l'app et la progression quand la place manque. */
export function keepStorage() {
  void navigator.storage?.persist?.().catch(() => false);
}
