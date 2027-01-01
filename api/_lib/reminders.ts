import { sendNotification } from 'web-push';
import { coerceState, type ProgressState } from '../../src/engine/state.js';
import { streak, todayXp } from '../../src/engine/stats.js';
import { dueCards } from '../../src/engine/srs.js';
import { profileOf } from '../../src/engine/profile.js';
import { justLost, MOOD_IMAGE, type Mood } from '../../src/engine/widget.js';
import type { Db, PushSubRow } from './db.js';

/**
 * Rappels quotidiens (Web Push). Clés VAPID dans les variables d'environnement :
 *   VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (facultatif, mailto:… ou https://…)
 */
export function vapid(env: Record<string, string | undefined> = process.env) {
  const publicKey = env.VAPID_PUBLIC_KEY?.trim();
  const privateKey = env.VAPID_PRIVATE_KEY?.trim();
  if (!publicKey || !privateKey) return null;
  return { publicKey, privateKey, subject: env.VAPID_SUBJECT?.trim() || 'https://takeoff-opal.vercel.app' };
}

export function validTimeZone(tz: unknown): string {
  if (typeof tz !== 'string' || tz.length > 64) return 'Europe/Paris';
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return tz;
  } catch {
    return 'Europe/Paris';
  }
}

/** Date (AAAA-MM-JJ), heure locale et prochain minuit (ms) dans un fuseau. */
export function localParts(now: Date, tz: string): { day: string; hour: number; midnight: number } {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const hour = Number(get('hour')) % 24;
  const left = 86_400 - (hour * 3600 + Number(get('minute')) * 60 + Number(get('second')));
  return { day: `${get('year')}-${get('month')}-${get('day')}`, hour, midnight: Math.floor(now.getTime() / 1000 + left) * 1000 };
}

export interface Reminder {
  title: string;
  /** « {reste} » y est remplacé par le temps qui reste avant minuit. */
  body: string;
  url: string;
  tag: string;
  icon: string;
}

/** Étapes d'une journée : 1 le rappel à l'heure choisie, 2 « série en danger », 3 dernier appel. */
export type Stage = 1 | 2 | 3;
const STAGE_HOUR: Record<Stage, number> = { 1: 0, 2: 21, 3: 22 };

const days = (n: number) => `${n} jour${n > 1 ? 's' : ''}`;
const MILESTONES = [3, 7, 14, 30, 50, 100, 200, 365];

/** Une phrase différente chaque jour, la même sur tous les appareils. */
function ofTheDay<T>(list: T[], day: string): T {
  const n = Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000) || 0;
  return list[((n % list.length) + list.length) % list.length];
}

/** Le message d'une étape, selon la progression (null : déjà pratiqué, ou rien à sauver le soir). */
export function reminderFor(state: ProgressState, day: string, now = Date.now(), stage: Stage = 1): Reminder | null {
  if (todayXp(state, day) > 0) return null;
  const n = streak(state, day);
  const name = profileOf(state).name;
  const make = (title: string, body: string, mood: Mood, url = '/'): Reminder => ({ title, body, url, tag: 'takeoff-daily', icon: MOOD_IMAGE[mood] });

  if (stage > 1) {
    if (n === 0) return null;
    return stage === 3
      ? make('🚨 Last call!', `Dernier appel${name ? `, ${name}` : ''} : ta série de ${days(n)} s'arrête dans {reste}.`, 'panic')
      : make(`🔥 ${days(n)} en danger`, `Plus que {reste} pour sauver ta série. Une leçon de 5 minutes suffit.`, 'panic');
  }

  if (n > 0) {
    if (MILESTONES.includes(n + 1)) return make(`🔥 Et si tu passais à ${days(n + 1)} ?`, 'Il manque juste la leçon d’aujourd’hui. 5 minutes et c’est fait.', 'worried');
    const [title, body] = ofTheDay(
      [
        [`🔥 ${days(n)} de suite`, 'Il te reste {reste} pour continuer. Une leçon de 5 minutes suffit.'],
        ['✈️ Embarquement immédiat', `Ta leçon de 5 minutes est prête. Série en cours : ${days(n)}.`],
        ['🎧 Your lesson is ready', `Ta leçon est prête${name ? `, ${name}` : ''}. ${days(n)} de suite, on continue ?`],
        ['☕ Tu as 5 minutes ?', `C'est tout ce qu'il faut pour garder ta série de ${days(n)}.`]
      ],
      day
    );
    return make(title, body, 'worried');
  }

  const lost = justLost(state, day);
  if (lost > 1) return make('On repart ? 🛫', `Ta série de ${days(lost)} s'est arrêtée hier. Une leçon de 5 minutes et tu en lances une nouvelle.`, 'idle');
  const due = dueCards(state.srs, now).length;
  if (due > 0) return make('🧩 Tes erreurs t’attendent', `${due} erreur${due > 1 ? 's' : ''} à revoir. 5 minutes et tu ne les refais plus.`, 'idle', '/#/review');
  const [title, body] = ofTheDay(
    [
      ['✈️ Prêt à décoller ?', 'Une leçon de 5 minutes aujourd’hui et ta série démarre.'],
      ['👋 Long time no see!', 'Ça fait longtemps ! On reprend avec une leçon de 5 minutes ?'],
      ['☕ Tu as 5 minutes ?', 'Le temps d’un café, tu finis une leçon d’anglais.']
    ],
    day
  );
  return make(title, body, 'idle');
}

/** « 1 h 19 », « 38 min ». */
export function timeLeft(ms: number): string {
  const min = Math.max(1, Math.round(ms / 60_000));
  return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
}

/** Ce qui part au téléphone : le service worker recalcule {reste} au moment d'afficher (push-sw.js). */
export function payloadFor(msg: Reminder, now: number, midnight: number): string {
  return JSON.stringify({ ...msg, template: msg.body, body: msg.body.replace('{reste}', timeLeft(midnight - now)), deadline: midnight });
}

/** last_sent vaut « AAAA-MM-JJ » (étape 1) ou « AAAA-MM-JJ#2 ». */
const sentStage = (last: string | null, day: string) => (!last?.startsWith(day) ? 0 : Number(last.split('#')[1] ?? 1));

/** L'étape atteinte à cette heure, 0 si rien de nouveau à envoyer. */
export function dueStage(sub: PushSubRow, now: Date): { stage: Stage | 0; from: number; day: string; midnight: number } {
  const { day, hour, midnight } = localParts(now, validTimeZone(sub.tz));
  const reached = ([3, 2, 1] as Stage[]).find((s) => hour >= sub.hour && hour >= STAGE_HOUR[s] && (s === 1 || sub.alerts !== false)) ?? 0;
  const from = sentStage(sub.last_sent, day);
  return { stage: reached > from ? reached : 0, from, day, midnight };
}

export type Sender = (sub: PushSubRow['sub'], payload: string, ttl?: number) => Promise<void>;

export function webPushSender(keys: NonNullable<ReturnType<typeof vapid>>): Sender {
  return async (sub, payload, ttl = 3600) => {
    await sendNotification(sub, payload, { TTL: ttl, urgency: 'high', vapidDetails: keys });
  };
}

const gone = (e: unknown) => [404, 410].includes(Number((e as { statusCode?: unknown }).statusCode));

/** Envoie les rappels dus. Peut être appelé toutes les heures sans risque : chaque étape part une seule fois par jour. */
export async function runReminders(db: Db, send: Sender, now = new Date()): Promise<{ checked: number; sent: number; removed: number }> {
  const subs = await db.listPushSubs();
  const states = new Map<string, ProgressState>();
  let sent = 0;
  let removed = 0;
  for (const sub of subs) {
    const { stage, from, day, midnight } = dueStage(sub, now);
    if (!stage) continue;
    if (!states.has(sub.user_id)) states.set(sub.user_id, coerceState((await db.getProgress(sub.user_id))?.data));
    // Un seul envoi par passage : l'étape la plus avancée qui a quelque chose à dire.
    let msg: Reminder | null = null;
    for (let s = stage; s > from && !msg; s--) msg = reminderFor(states.get(sub.user_id)!, day, now.getTime(), s as Stage);
    await db.markPushSent(sub.endpoint, `${day}#${stage}`);
    if (!msg) continue;
    try {
      // Un téléphone éteint ne reçoit plus rien après minuit : le message serait faux.
      await send(sub.sub, payloadFor(msg, now.getTime(), midnight), Math.max(60, Math.round((midnight - now.getTime()) / 1000)));
      sent++;
    } catch (e) {
      if (gone(e)) {
        await db.deletePushSub(sub.endpoint);
        removed++;
      } else console.error('push', (e as Error).message);
    }
  }
  return { checked: subs.length, sent, removed };
}

export function cleanSubscription(v: unknown): PushSubRow['sub'] | null {
  if (!v || typeof v !== 'object') return null;
  const r = v as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } };
  if (typeof r.endpoint !== 'string' || !/^https:\/\//.test(r.endpoint) || r.endpoint.length > 1000) return null;
  const p256dh = r.keys?.p256dh;
  const auth = r.keys?.auth;
  if (typeof p256dh !== 'string' || typeof auth !== 'string' || p256dh.length > 200 || auth.length > 100) return null;
  return { endpoint: r.endpoint, keys: { p256dh, auth } };
}
