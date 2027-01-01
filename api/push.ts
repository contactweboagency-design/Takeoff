import { verifyToken } from './_lib/auth.js';
import { getDb } from './_lib/db.js';
import { body, handler } from './_lib/http.js';
import { cleanSubscription, localParts, payloadFor, reminderFor, runReminders, validTimeZone, vapid, webPushSender } from './_lib/reminders.js';
import { coerceState } from '../src/engine/state.js';

/**
 * GET                       → { publicKey } (null si les rappels ne sont pas configurés)
 * GET ?cron=1               → envoie les rappels dus (appelé par Vercel Cron et/ou GitHub Actions, toutes les heures si possible)
 * POST { action: 'subscribe', subscription, hour, tz, alerts } (alerts : aussi le soir, quand la série est en danger)
 * POST { action: 'unsubscribe', endpoint }
 * POST { action: 'test', endpoint } → envoie tout de suite une notification d'essai
 */
export default handler(async (req, res) => {
  const keys = vapid();

  if (req.method === 'GET' && req.query?.cron !== undefined) {
    const secret = process.env.CRON_SECRET;
    if (secret && req.headers.authorization !== `Bearer ${secret}`) return res.status(401).json({ error: 'Non autorisé.' });
    if (!keys) return res.status(200).json({ skipped: 'VAPID non configuré' });
    return res.status(200).json(await runReminders(getDb(), webPushSender(keys)));
  }

  if (req.method === 'GET') return res.status(200).json({ publicKey: keys?.publicKey ?? null });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });

  const auth = await verifyToken(req.headers.authorization);
  if (!auth) return res.status(401).json({ error: 'Connecte-toi (Profil) pour activer les rappels.' });
  if (!keys) return res.status(503).json({ error: "Les rappels ne sont pas encore configurés sur le serveur (clés VAPID manquantes sur Vercel)." });
  const b = body(req);
  const db = getDb();

  if (b.action === 'subscribe') {
    const sub = cleanSubscription(b.subscription);
    if (!sub) return res.status(400).json({ error: 'Abonnement invalide.' });
    const hour = Math.max(0, Math.min(23, Math.round(Number(b.hour ?? 19)) || 0));
    await db.savePushSub({ endpoint: sub.endpoint, user_id: auth.userId, sub, hour, tz: validTimeZone(b.tz), alerts: b.alerts !== false, last_sent: null });
    return res.status(200).json({ ok: true });
  }

  if (b.action === 'unsubscribe') {
    if (typeof b.endpoint === 'string') await db.deletePushSub(b.endpoint, auth.userId);
    return res.status(200).json({ ok: true });
  }

  if (b.action === 'test') {
    const subs = (await db.listPushSubs()).filter((s) => s.user_id === auth.userId && (!b.endpoint || s.endpoint === b.endpoint));
    if (!subs.length) return res.status(404).json({ error: "Cet appareil n'est pas abonné aux rappels." });
    const state = coerceState((await db.getProgress(auth.userId))?.data);
    // L'essai montre le vrai message du soir (ou du jour, sans série), même si la leçon est déjà faite.
    const now = Date.now();
    const { day, midnight } = localParts(new Date(now), validTimeZone(subs[0].tz));
    const undone = { ...state, xp: { ...state.xp, [day]: 0 } };
    const msg = (reminderFor(undone, day, now, 2) ?? reminderFor(undone, day, now))!;
    const send = webPushSender(keys);
    let sent = 0;
    for (const s of subs) {
      try {
        await send(s.sub, payloadFor({ ...msg, title: `Essai · ${msg.title}`, tag: 'takeoff-test' }, now, midnight));
        sent++;
      } catch (e) {
        console.error('push test', (e as Error).message);
      }
    }
    if (!sent) return res.status(502).json({ error: "L'envoi a échoué. Désactive puis réactive les rappels." });
    return res.status(200).json({ ok: true, sent });
  }

  return res.status(400).json({ error: 'Action inconnue.' });
});
