import { api } from './api';

/**
 * Rappels quotidiens. Deux moyens, gratuits :
 * 1. Notifications Web Push (Android, ordinateur, et iPhone avec iOS 16.4+ quand l'app est
 *    installée sur l'écran d'accueil) : le serveur envoie le rappel seulement si tu n'as pas
 *    encore pratiqué ce jour-là.
 * 2. Un rappel dans le calendrier (.ics) : marche partout, même sans notifications.
 */

const PREF_KEY = 'takeoff:reminder';

export interface ReminderPref {
  enabled: boolean;
  hour: number;
  /** Alertes du soir quand la série est en danger (oui par défaut). */
  alerts?: boolean;
}

export function reminderPref(): ReminderPref {
  try {
    const p = JSON.parse(localStorage.getItem(PREF_KEY) ?? 'null') as ReminderPref | null;
    if (p && typeof p.hour === 'number') return p;
  } catch {
    /* rien */
  }
  return { enabled: false, hour: 19 };
}

function savePref(p: ReminderPref) {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(p));
  } catch {
    /* rien */
  }
}

export const isIos = () => typeof navigator !== 'undefined' && (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
export const isStandalone = () =>
  typeof window !== 'undefined' && (window.matchMedia?.('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true);

export type PushSupport = 'ok' | 'ios-install' | 'ios-old' | 'unsupported' | 'denied';

export function pushSupport(): PushSupport {
  if (typeof window === 'undefined') return 'unsupported';
  const hasApi = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  if (isIos() && !isStandalone()) return 'ios-install';
  if (!hasApi) return isIos() ? 'ios-old' : 'unsupported';
  if (Notification.permission === 'denied') return 'denied';
  return 'ok';
}

function urlBase64ToUint8Array(base64: string): Uint8Array {
  const padding = '='.repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + padding).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

async function registration(): Promise<ServiceWorkerRegistration> {
  const reg = await navigator.serviceWorker.getRegistration();
  if (reg) return reg;
  return navigator.serviceWorker.ready;
}

export async function currentSubscription(): Promise<PushSubscription | null> {
  if (pushSupport() !== 'ok') return null;
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    return (await reg?.pushManager.getSubscription()) ?? null;
  } catch {
    return null;
  }
}

/** Active les notifications (à appeler depuis un clic : obligatoire sur iPhone). */
export async function enablePush(token: string, hour: number, alerts = true): Promise<void> {
  const support = pushSupport();
  if (support !== 'ok') throw new Error(supportMessage(support));
  const { publicKey } = await api.pushConfig();
  if (!publicKey) throw new Error("Les rappels ne sont pas encore configurés sur le serveur (clés VAPID à ajouter sur Vercel).");
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') throw new Error("Tu as refusé les notifications. Réactive-les dans les réglages du téléphone pour Takeoff.");
  const reg = await registration();
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(publicKey) as BufferSource });
  await api.push(token, { action: 'subscribe', subscription: sub.toJSON(), hour, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, alerts });
  savePref({ enabled: true, hour, alerts });
}

export async function disablePush(token: string | undefined): Promise<void> {
  const sub = await currentSubscription();
  if (sub) {
    if (token) await api.push(token, { action: 'unsubscribe', endpoint: sub.endpoint }).catch(() => undefined);
    await sub.unsubscribe().catch(() => undefined);
  }
  savePref({ ...reminderPref(), enabled: false });
}

/** À l'ouverture de l'app : la pastille et les rappels encore affichés n'ont plus de raison d'être. */
export async function clearReminders(): Promise<void> {
  try {
    await (navigator as { clearAppBadge?: () => Promise<void> }).clearAppBadge?.();
    const reg = await navigator.serviceWorker?.getRegistration();
    for (const n of (await reg?.getNotifications()) ?? []) n.close();
  } catch {
    /* pas géré par ce navigateur */
  }
}

export async function testPush(token: string): Promise<void> {
  const sub = await currentSubscription();
  await api.push(token, { action: 'test', endpoint: sub?.endpoint });
}

export function supportMessage(s: PushSupport): string {
  switch (s) {
    case 'ios-install':
      return "Sur iPhone, les notifications marchent seulement depuis l'app installée : dans Safari, bouton Partager, puis « Sur l'écran d'accueil ». Ouvre ensuite Takeoff depuis son icône.";
    case 'ios-old':
      return "Ton iPhone doit être en iOS 16.4 ou plus récent pour les notifications. Utilise le rappel calendrier en attendant.";
    case 'denied':
      return 'Les notifications sont bloquées pour Takeoff. Réactive-les dans les réglages du navigateur ou du téléphone.';
    case 'unsupported':
      return "Ce navigateur ne gère pas les notifications. Utilise le rappel calendrier.";
    default:
      return '';
  }
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Fichier calendrier : un événement de 10 minutes chaque jour, avec une alerte. */
export function calendarFile(hour: number, url: string, from = new Date()): string {
  const d = new Date(from);
  d.setDate(d.getDate() + (d.getHours() >= hour ? 1 : 0));
  const day = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const stamp = from.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Takeoff//Rappel//FR',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:takeoff-daily-${day}@takeoff`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${day}T${pad(hour)}0000`,
    `DTEND:${day}T${pad(hour)}1000`,
    'RRULE:FREQ=DAILY',
    'SUMMARY:✈️ Takeoff : 5 minutes d’anglais',
    `DESCRIPTION:Garde ta série ! ${url}`,
    `URL:${url}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Takeoff : 5 minutes d’anglais',
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    ''
  ].join('\r\n');
}

export function downloadCalendar(hour: number) {
  const blob = new Blob([calendarFile(hour, location.origin)], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'takeoff-rappel.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
