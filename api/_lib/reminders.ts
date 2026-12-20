import { sendNotification } from 'web-push';
import { coerceState, type ProgressState } from '../../src/engine/state.js';
import { streak, todayXp } from '../../src/engine/stats.js';
import { dueCards } from '../../src/engine/srs.js';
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

/** Date (AAAA-MM-JJ) et heure locales dans un fuseau. */
export function localParts(now: Date, tz: string): { day: string; hour: number } {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return { day: `${get('year')}-${get('month')}-${get('day')}`, hour: Number(get('hour')) % 24 };
}

export interface Reminder {
  title: string;
  body: string;
  url: string;
  tag: string;
}

/** Le message du jour, selon la progression (null : il a déjà pratiqué aujourd'hui). */
export function reminderFor(state: ProgressState, day: string, now = Date.now()): Reminder | null {
  if (todayXp(state, day) > 0) return null;
  const s = streak(state, day);
  const due = dueCards(state.srs, now).length;
  const body =
    s > 0
      ? `Ta série de ${s} jour${s > 1 ? 's' : ''} est en jeu. 5 minutes suffisent pour la garder !`
      : due > 0
        ? `${due} erreur${due > 1 ? 's' : ''} à revoir. Une petite séance de 5 minutes ?`
        : 'Ton anglais t’attend : une leçon de 5 minutes aujourd’hui ?';
  return { title: s > 0 ? `🔥 ${s} jour${s > 1 ? 's' : ''} de suite` : 'Takeoff ✈️', body, url: due > 0 && s === 0 ? '/#/review' : '/', tag: 'takeoff-daily' };
}

export function isDue(sub: PushSubRow, now: Date): { due: boolean; day: string } {
  const { day, hour } = localParts(now, validTimeZone(sub.tz));
  return { due: hour >= sub.hour && sub.last_sent !== day, day };
}

export type Sender = (sub: PushSubRow['sub'], payload: string) => Promise<void>;

export function webPushSender(keys: NonNullable<ReturnType<typeof vapid>>): Sender {
  return async (sub, payload) => {
    await sendNotification(sub, payload, { TTL: 6 * 3600, urgency: 'normal', vapidDetails: keys });
  };
}

const gone = (e: unknown) => [404, 410].includes(Number((e as { statusCode?: unknown }).statusCode));

/** Envoie les rappels dus. Peut être appelé toutes les heures sans risque : un rappel par jour maximum. */
export async function runReminders(db: Db, send: Sender, now = new Date()): Promise<{ checked: number; sent: number; removed: number }> {
  const subs = await db.listPushSubs();
  const states = new Map<string, ProgressState>();
  let sent = 0;
  let removed = 0;
  for (const sub of subs) {
    const { due, day } = isDue(sub, now);
    if (!due) continue;
    if (!states.has(sub.user_id)) states.set(sub.user_id, coerceState((await db.getProgress(sub.user_id))?.data));
    const msg = reminderFor(states.get(sub.user_id)!, day, now.getTime());
    await db.markPushSent(sub.endpoint, day);
    if (!msg) continue;
    try {
      await send(sub.sub, JSON.stringify(msg));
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
