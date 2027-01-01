import { addDays } from './date.js';
import { weekDays, weekStart } from './motivation.js';
import { streak, todayXp } from './stats.js';
import type { ProgressState } from './state';

// Ce que montre le widget. Calculé ici (serveur et aperçu dans l'app), le script iPhone ne fait que dessiner :
// textes, couleurs et images se changent sans que Luc ait à recoller le script.

/** calm : rien ne presse · worried : le soir approche · panic : il reste moins de 3 h · happy : c'est fait · idle : pas de série. */
export type Mood = 'calm' | 'worried' | 'panic' | 'happy' | 'idle';

/** Bagou par humeur, dans public/ (dessiné par scripts/bagou-images.mjs). Carré, fond transparent, 360 px.
 * Pour changer une image, changer aussi son nom : l'iPhone garde les images par nom. */
export const MOOD_IMAGE: Record<Mood, string> = {
  calm: '/widget/bagou-calm.png',
  worried: '/widget/bagou-worried.png',
  panic: '/widget/bagou-panic.png',
  happy: '/widget/bagou-happy.png',
  idle: '/widget/bagou-idle.png'
};

const LOOK: Record<Mood, { colors: [string, string]; ink: string }> = {
  calm: { colors: ['#93DAFB', '#6CC9F5'], ink: '#14235A' },
  worried: { colors: ['#1F55F5', '#1743C9'], ink: '#FFFFFF' },
  panic: { colors: ['#1A2B70', '#0F1A45'], ink: '#FFFFFF' },
  happy: { colors: ['#6FE0AE', '#3CCB8C'], ink: '#14235A' },
  idle: { colors: ['#33427E', '#1B2960'], ink: '#F2F6FF' }
};

export interface WidgetCard {
  /** À partir de quand cette carte est la bonne (ms). */
  from: number;
  mood: Mood;
  streak: number;
  title: string;
  text: string;
  /** Fin du compte à rebours (ms) : affiché à la place du titre, il avance tout seul. */
  deadline?: number;
  /** Du lundi au dimanche : jours pratiqués. */
  week: boolean[];
  /** Position d'aujourd'hui dans la semaine (0 = lundi). */
  today: number;
  image: string;
  colors: [string, string];
  ink: string;
}

const HOUR = 3_600_000;
export const WORRY_HOUR = 18;
export const PANIC_HOUR = 21;
const days = (n: number) => `${n} jour${n > 1 ? 's' : ''}`;

/** Longueur de la série qui vient de s'arrêter (rien hier, mais quelque chose avant-hier). */
export function justLost(s: ProgressState, day: string): number {
  return streak(s, day) > 0 ? 0 : streak(s, addDays(day, -1));
}

function cardAt(s: ProgressState, day: string, hour: number, from: number, midnight: number): WidgetCard {
  const n = streak(s, day);
  const xp = todayXp(s, day);
  const week = weekDays(weekStart(day));
  const make = (mood: Mood, title: string, text: string, deadline?: number): WidgetCard => ({
    from,
    mood,
    streak: n,
    title,
    text,
    ...(deadline ? { deadline } : {}),
    week: week.map((d) => (s.xp[d] ?? 0) > 0),
    today: week.indexOf(day),
    image: MOOD_IMAGE[mood],
    ...LOOK[mood]
  });
  if (xp > 0) {
    const goal = s.settings.dailyGoal;
    return make('happy', days(n), xp >= goal ? 'Objectif du jour atteint !' : `C'est fait ! ${xp}/${goal} XP`);
  }
  if (n > 0) {
    if (hour >= PANIC_HOUR) return make('panic', days(n), 'Last call! Sauve ta série', midnight);
    if (hour >= WORRY_HOUR) return make('worried', days(n), 'Ta série attend sa leçon', midnight);
    return make('calm', days(n), '5 minutes et elle continue');
  }
  const lost = justLost(s, day);
  if (lost > 1) return make('idle', 'On repart ?', `Ta série de ${days(lost)} s'est arrêtée`);
  return make('idle', 'Prêt ?', 'Une leçon lance ta série');
}

/**
 * La carte de maintenant, puis les suivantes jusqu'à demain soir si rien ne change.
 * Le widget reste donc juste même sans réseau. `midnight` : prochain minuit local (ms).
 */
export function widgetCards(s: ProgressState, day: string, midnight: number, now: number): WidgetCard[] {
  const all = [day, addDays(day, 1)].flatMap((d, i) =>
    [0, WORRY_HOUR, PANIC_HOUR].map((h) => cardAt(s, d, h, midnight + (i - 1) * 24 * HOUR + h * HOUR, midnight + i * 24 * HOUR))
  );
  const current = all.filter((c) => c.from <= now).length - 1;
  return all.slice(Math.max(0, current));
}
