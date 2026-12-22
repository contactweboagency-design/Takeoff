import { useEffect, useMemo, useState } from 'react';
import { badgeInfo, reachedBadges, weekStart, weekStats, weekWon } from '../engine/motivation';
import { dayKey } from '../engine/date';
import { todayXp } from '../engine/stats';
import { awardBadges, useStore } from '../engine/store';
import { Icon, type IconName } from './Icon';

const COLORS = ['var(--vermillon)', 'var(--amber)', 'var(--lime)', 'var(--blue)'];
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Pluie de confettis, une seule fois. Rien si l'appareil demande moins d'animations. */
export function Confetti() {
  const bits = useMemo(
    () =>
      calm()
        ? []
        : Array.from({ length: 36 }, (_, i) => ({
            left: `${Math.random() * 100}%`,
            background: COLORS[i % COLORS.length],
            animationDelay: `${Math.random() * 0.35}s`,
            animationDuration: `${1.4 + Math.random() * 1.1}s`,
            '--drift': `${Math.round(Math.random() * 120 - 60)}px`,
            '--spin': `${Math.round(Math.random() * 900 - 450)}deg`
          })),
    []
  );
  if (!bits.length) return null;
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((style, i) => (
        <span key={i} style={style as React.CSSProperties} />
      ))}
    </div>
  );
}

/** Nombre qui monte de 0 à sa valeur. */
export function CountUp({ value }: { value: number }) {
  const [shown, setShown] = useState(() => (calm() ? value : 0));
  useEffect(() => {
    if (calm()) return setShown(value);
    let frame = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 700);
      setShown(Math.round(value * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{shown}</>;
}

interface Toast {
  id: string;
  icon: IconName;
  title: string;
  text: string;
}

const CHEERED = 'takeoff:cheered';
/** Vrai une seule fois par clé (une par jour, une par semaine). */
function firstTime(slot: 'day' | 'week', key: string): boolean {
  try {
    const seen = JSON.parse(localStorage.getItem(CHEERED) ?? '{}') as Record<string, string>;
    if (seen[slot] === key) return false;
    localStorage.setItem(CHEERED, JSON.stringify({ ...seen, [slot]: key }));
    return true;
  } catch {
    return false;
  }
}

/** Surveille la progression : enregistre les nouveaux badges et fête les objectifs atteints. */
export function Celebrations({ onOpen }: { onOpen: () => void }) {
  const { state } = useStore();
  const [queue, setQueue] = useState<Toast[]>([]);
  const [shown, setShown] = useState<Toast | null>(null);

  useEffect(() => {
    const fresh = reachedBadges(state).filter((id) => !state.badges?.[id]);
    const add: Toast[] = [];
    if (fresh.length) {
      if (fresh.length > 2) add.push({ id: fresh.join(), icon: 'trophy', title: `${fresh.length} badges gagnés`, text: 'Pour tout ce que tu as déjà fait. Touche pour les voir.' });
      else
        for (const id of fresh) {
          const b = badgeInfo(id);
          if (b) add.push({ id, icon: b.icon, title: `Badge gagné : ${b.title}`, text: b.text });
        }
      awardBadges(fresh);
    }
    const today = dayKey();
    if (todayXp(state) >= state.settings.dailyGoal && firstTime('day', today)) add.push({ id: `day-${today}`, icon: 'bolt', title: 'Objectif du jour atteint !', text: `${todayXp(state)} XP aujourd'hui.` });
    const week = weekStart(today);
    if (weekWon(state, weekStats(state, week)) && firstTime('week', week)) add.push({ id: `week-${week}`, icon: 'target', title: 'Semaine parfaite !', text: 'Tu as tenu tous tes objectifs.' });
    if (add.length) setQueue((q) => [...q, ...add]);
  }, [state]);

  // Jamais pendant un exercice ou un appel : on attend le retour sur une page.
  useEffect(() => {
    if (shown || !queue.length) return;
    const t = setInterval(() => {
      if (document.querySelector('.session, .call, .sheet')) return;
      setShown(queue[0]);
      setQueue((q) => q.slice(1));
    }, 500);
    return () => clearInterval(t);
  }, [queue, shown]);

  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setShown(null), 5000);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <div className="toast-zone" role="status">
      {shown && (
        <>
          <Confetti key={`c-${shown.id}`} />
          <button
            key={shown.id}
            className="toast"
            onClick={() => {
              setShown(null);
              onOpen();
            }}
          >
            <span className="tile">
              <Icon name={shown.icon} size={28} />
            </span>
            <span className="grow">
              <strong>{shown.title}</strong>
              <span className="small">{shown.text}</span>
            </span>
          </button>
        </>
      )}
    </div>
  );
}
