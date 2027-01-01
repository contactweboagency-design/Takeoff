import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { currentSubscription, disablePush, downloadCalendar, enablePush, isIos, pushSupport, reminderPref, supportMessage, testPush } from '../engine/reminders';
import { useStore } from '../engine/store';

const HOURS = [7, 8, 9, 12, 13, 17, 18, 19, 20, 21, 22];

/** Réglage des rappels quotidiens (notifications + calendrier). */
export function Reminders() {
  const { auth } = useStore();
  const [hour, setHour] = useState(() => reminderPref().hour);
  const [alerts, setAlerts] = useState(() => reminderPref().alerts !== false);
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const support = pushSupport();

  useEffect(() => {
    void currentSubscription().then((s) => setOn(!!s && reminderPref().enabled));
  }, []);

  const run = async (fn: () => Promise<void>, ok: string) => {
    setBusy(true);
    setMsg(null);
    try {
      await fn();
      setMsg({ ok: true, text: ok });
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const enable = (h = hour, evening = alerts) =>
    run(async () => {
      if (!auth) throw new Error('Connecte-toi d’abord : le serveur doit savoir si tu as déjà pratiqué aujourd’hui.');
      await enablePush(auth.token, h, evening);
      setOn(true);
    }, `C'est noté : un rappel entre ${h} h et ${h + 1} h${evening ? ', puis une alerte le soir si ta série est en danger' : ''}. Rien si tu as déjà pratiqué.`);

  return (
    <section className="card settings">
      <label className="setting">
        <Icon name="flame" size={22} />
        <span className="grow">Heure du rappel</span>
        <select
          value={hour}
          onChange={(e) => {
            const h = Number(e.target.value);
            setHour(h);
            if (on) void enable(h);
          }}
        >
          {HOURS.map((h) => (
            <option key={h} value={h}>
              {h} h
            </option>
          ))}
        </select>
      </label>

      {support === 'ok' ? (
        <label className="setting">
          <Icon name="bolt" size={22} />
          <span className="grow">
            Notification chaque jour
            <span className="small muted" style={{ display: 'block' }}>
              Seulement si tu n'as pas encore pratiqué
            </span>
          </span>
          <input
            className="toggle"
            type="checkbox"
            checked={on}
            disabled={busy}
            onChange={(e) => {
              if (e.target.checked) void enable();
              else void run(async () => { await disablePush(auth?.token); setOn(false); }, 'Rappels désactivés sur cet appareil.');
            }}
          />
        </label>
      ) : (
        <div className="setting" style={{ alignItems: 'flex-start' }}>
          <Icon name="bulb" size={22} />
          <span className="grow small">{supportMessage(support)}</span>
        </div>
      )}

      {on && (
        <label className="setting">
          <Icon name="timer" size={22} />
          <span className="grow">
            Alerte « série en danger »
            <span className="small muted" style={{ display: 'block' }}>
              Le soir, avec le temps qu'il te reste
            </span>
          </span>
          <input
            className="toggle"
            type="checkbox"
            checked={alerts}
            disabled={busy}
            onChange={(e) => {
              setAlerts(e.target.checked);
              void enable(hour, e.target.checked);
            }}
          />
        </label>
      )}

      {on && auth && (
        <button className="setting" style={{ background: 'none', border: 0, width: '100%', textAlign: 'left' }} disabled={busy} onClick={() => void run(() => testPush(auth.token), 'Notification envoyée : elle arrive dans quelques secondes.')}>
          <Icon name="speaker" size={22} />
          <span className="grow">Envoyer une notification d'essai</span>
          <Icon name="arrow-right" size={18} />
        </button>
      )}

      <button className="setting" style={{ background: 'none', border: 0, width: '100%', textAlign: 'left', borderBottom: 0 }} onClick={() => downloadCalendar(hour)}>
        <Icon name="review" size={22} />
        <span className="grow">
          Ajouter un rappel au calendrier
          <span className="small muted" style={{ display: 'block' }}>
            {isIos() ? 'Marche sur tous les iPhone, même sans notifications' : 'Un événement de 10 minutes chaque jour, avec alerte'}
          </span>
        </span>
        <Icon name="arrow-right" size={18} />
      </button>

      {msg && (
        <p className={msg.ok ? 'small' : 'form-error'} style={{ padding: '0 4px' }}>
          {msg.text}
        </p>
      )}
    </section>
  );
}
