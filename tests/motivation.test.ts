import { describe, expect, it } from 'vitest';
import { activityByKind, badgeViews, BADGES, bestStreak, calendar, GOALS, intensity, reachedBadges, weekStart, weekStats, weekWon } from '../src/engine/motivation';
import { coerceState, emptyState, mergeStates, type ProgressState } from '../src/engine/state';

const state = (p: Partial<ProgressState>): ProgressState => ({ ...emptyState(), ...p });

describe('semaine', () => {
  it('commence le lundi, même un dimanche ou à cheval sur deux années', () => {
    expect(weekStart('2026-12-21')).toBe('2026-12-21');
    expect(weekStart('2026-12-27')).toBe('2026-12-21');
    expect(weekStart('2027-01-01')).toBe('2026-12-28');
    // Changement d'heure (29 mars 2026)
    expect(weekStart('2026-03-29')).toBe('2026-03-23');
    expect(weekStart('2026-03-30')).toBe('2026-03-30');
  });

  it('compte les jours, les leçons, l’oral et les révisions de cette semaine seulement', () => {
    const s = state({
      xp: { '2026-12-20': 90, '2026-12-21': 40, '2026-12-22': 60 },
      answers: { '2026-12-21': { ok: 3, total: 5 } },
      activity: { '2026-12-20': { 'unit:a': 1 }, '2026-12-21': { 'unit:a': 2, 'chat:x': 1, review: 1 }, '2026-12-23': { 'dictation:d': 1, cards: 1, test: 1 } }
    });
    const w = weekStats(s, '2026-12-21');
    expect(w.xp).toBe(100);
    expect(w.answers).toEqual({ ok: 3, total: 5 });
    expect(w.goals).toEqual({ days: 3, lessons: 3, speak: 1, review: 2 });
    expect(weekWon(s, w)).toBe(false);
    expect(weekWon({ ...s, settings: { ...s.settings, week: { days: 3, lessons: 3, speak: 1, review: 2 } } }, w)).toBe(true);
  });

  it('podcasts, bilans et TOEIC comptent comme des leçons', () => {
    const s = state({ activity: { '2026-12-21': { 'podcast:pod-morning': 1, 'bilan:A1': 1, 'toeic:part5': 1, 'toeic:mock1': 1 } } });
    expect(weekStats(s, '2026-12-21').goals).toMatchObject({ lessons: 4, speak: 0, review: 0 });
  });

  it('chaque objectif par défaut est atteignable', () => {
    for (const g of GOALS) expect(g.max).toBeGreaterThan(1);
  });
});

describe('statistiques', () => {
  it('meilleure série, même à travers un trou et un changement de mois', () => {
    expect(bestStreak(state({ xp: { '2026-11-29': 10, '2026-11-30': 10, '2026-12-01': 10, '2026-12-05': 10, '2026-12-06': 0 } }))).toBe(3);
    expect(bestStreak(emptyState())).toBe(0);
  });

  it('calendrier : colonnes du lundi au dimanche, la semaine en cours à la fin', () => {
    const c = calendar(state({ xp: { '2026-12-22': 50 } }), 4, '2026-12-22');
    expect(c).toHaveLength(4);
    expect(c.every((w) => w.length === 7)).toBe(true);
    expect(c[3][1]).toEqual({ day: '2026-12-22', xp: 50, level: 3, future: false });
    expect(c[3][2].future).toBe(true);
  });

  it('intensité par rapport à l’objectif', () => {
    expect([0, 10, 30, 50, 100].map((x) => intensity(x, 50))).toEqual([0, 1, 2, 3, 4]);
  });

  it('répartition sur la période demandée', () => {
    const s = state({ activity: { '2026-12-22': { 'chat:x': 2, review: 1 }, '2026-10-01': { review: 9 } } });
    expect(activityByKind(s, 28, '2026-12-22')).toEqual([{ kind: 'chat', count: 2 }, { kind: 'review', count: 1 }]);
  });
});

describe('badges', () => {
  it('paliers croissants et identifiants uniques', () => {
    for (const b of BADGES) expect([...b.tiers].sort((x, y) => x - y)).toEqual(b.tiers);
    expect(new Set(BADGES.map((b) => b.id)).size).toBe(BADGES.length);
  });

  it('rien au départ, puis des paliers gagnés', () => {
    expect(reachedBadges(emptyState())).toEqual([]);
    const s = state({ xp: { '2026-12-20': 300, '2026-12-21': 200, '2026-12-22': 10 }, units: { u: { best: 100, attempts: 1, updatedAt: 1 } } });
    expect(reachedBadges(s).sort()).toEqual(['lessons:1', 'perfect:1', 'streak:3', 'xp:500']);
  });

  it('un badge gagné reste gagné', () => {
    const v = badgeViews(state({ badges: { 'speak:1': 5 } })).find((x) => x.family.id === 'speak')!;
    expect([v.value, v.won, v.next]).toEqual([0, 1, 10]);
  });

  it('synchro : rien n’est perdu, la première date gagne, les objectifs les plus récents aussi', () => {
    const a = state({ badges: { 'xp:500': 10, 'speak:1': 7 } });
    const b = state({ badges: { 'xp:500': 4, 'daily:1': 9 }, settings: { dailyGoal: 50, tts: true, updatedAt: 5, week: { days: 3, lessons: 1, speak: 1, review: 1 } } });
    const m = mergeStates(a, b);
    expect(m).toEqual(mergeStates(b, a));
    expect(mergeStates(m, m)).toEqual(m);
    expect(m.badges).toEqual({ 'xp:500': 4, 'speak:1': 7, 'daily:1': 9 });
    expect(m.settings.week?.days).toBe(3);
    expect(coerceState(JSON.parse(JSON.stringify(m)))).toEqual({ ...m, placement: undefined });
  });
});
