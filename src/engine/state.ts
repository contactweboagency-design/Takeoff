import type { Level } from '../content/types';

/** Progression d'une unité. */
export interface UnitProgress {
  /** Meilleur score, en pourcentage (0-100). */
  best: number;
  attempts: number;
  completedAt?: number;
  updatedAt: number;
}

/** Carte de révision espacée (système de Leitner). */
export interface SrsCard {
  /** Boîte 0-5 : plus elle est haute, plus la révision est espacée. */
  box: number;
  /** Prochaine révision (timestamp ms). */
  due: number;
  lapses: number;
  correct: number;
  updatedAt: number;
}

export interface Settings {
  dailyGoal: number;
  tts: boolean;
  voice?: string;
  updatedAt: number;
}

/** Le pitch personnel (parcours VIE) : réponses aux questions + texte généré. */
export interface PitchState {
  answers: Record<string, string>;
  en?: string;
  fr?: string;
  notes?: { en: string; why: string }[];
  updatedAt: number;
}

export interface ProgressState {
  schema: 1;
  units: Record<string, UnitProgress>;
  srs: Record<string, SrsCard>;
  /** XP gagnés par jour : { '2026-12-20': 120 } */
  xp: Record<string, number>;
  /** Réponses par jour : bonnes / total, pour les statistiques. */
  answers: Record<string, { ok: number; total: number }>;
  placement?: { level: Level | null; score: number; at: number };
  settings: Settings;
  pitch?: PitchState;
  /** Meilleur score par exercice d'écriture (parcours VIE). */
  writing?: Record<string, { best: number; updatedAt: number }>;
}

export function emptyState(): ProgressState {
  return {
    schema: 1,
    units: {},
    srs: {},
    xp: {},
    answers: {},
    settings: { dailyGoal: 50, tts: true, updatedAt: 0 }
  };
}

const pickLatest = <T extends { updatedAt: number }>(a?: T, b?: T): T | undefined => {
  if (!a) return b;
  if (!b) return a;
  return b.updatedAt > a.updatedAt ? b : a;
};

/**
 * Fusion de deux sauvegardes (téléphone + ordi). Commutative et idempotente :
 * on garde le meilleur score, la carte de révision la plus récente,
 * et le maximum d'XP de chaque jour. Ainsi, aucune progression n'est perdue.
 */
export function mergeStates(a: ProgressState, b: ProgressState): ProgressState {
  const out = emptyState();
  const unitIds = new Set([...Object.keys(a.units), ...Object.keys(b.units)]);
  for (const id of unitIds) {
    const x = a.units[id];
    const y = b.units[id];
    if (!x || !y) {
      out.units[id] = (x ?? y)!;
      continue;
    }
    const completed = [x.completedAt, y.completedAt].filter((v): v is number => typeof v === 'number');
    out.units[id] = {
      best: Math.max(x.best, y.best),
      attempts: Math.max(x.attempts, y.attempts),
      completedAt: completed.length ? Math.min(...completed) : undefined,
      updatedAt: Math.max(x.updatedAt, y.updatedAt)
    };
    if (out.units[id].completedAt === undefined) delete out.units[id].completedAt;
  }
  const cardIds = new Set([...Object.keys(a.srs), ...Object.keys(b.srs)]);
  for (const id of cardIds) out.srs[id] = pickLatest(a.srs[id], b.srs[id])!;
  for (const d of new Set([...Object.keys(a.xp), ...Object.keys(b.xp)])) {
    out.xp[d] = Math.max(a.xp[d] ?? 0, b.xp[d] ?? 0);
  }
  for (const d of new Set([...Object.keys(a.answers), ...Object.keys(b.answers)])) {
    const x = a.answers[d];
    const y = b.answers[d];
    out.answers[d] = !x ? y : !y ? x : x.total >= y.total ? x : y;
  }
  if (a.placement || b.placement) {
    const pa = a.placement;
    const pb = b.placement;
    out.placement = !pa ? pb : !pb ? pa : pb.at > pa.at ? pb : pa;
  }
  out.settings = pickLatest(a.settings, b.settings) ?? out.settings;
  const pitch = pickLatest(a.pitch, b.pitch);
  if (pitch) out.pitch = pitch;
  if (a.writing || b.writing) {
    const w: Record<string, { best: number; updatedAt: number }> = {};
    for (const id of new Set([...Object.keys(a.writing ?? {}), ...Object.keys(b.writing ?? {})])) {
      const x = a.writing?.[id];
      const y = b.writing?.[id];
      w[id] = !x ? y! : !y ? x : { best: Math.max(x.best, y.best), updatedAt: Math.max(x.updatedAt, y.updatedAt) };
    }
    out.writing = w;
  }
  return out;
}

/** Vérifie grossièrement qu'un objet reçu ressemble à une sauvegarde. */
export function coerceState(raw: unknown): ProgressState {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<ProgressState>;
  const obj = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, never>) : {});
  return {
    schema: 1,
    units: obj(r.units),
    srs: obj(r.srs),
    xp: obj(r.xp),
    answers: obj(r.answers),
    placement: r.placement && typeof r.placement === 'object' ? r.placement : undefined,
    settings: { ...base.settings, ...obj(r.settings) },
    ...(r.pitch && typeof r.pitch === 'object' && typeof (r.pitch as PitchState).updatedAt === 'number'
      ? { pitch: { ...(r.pitch as PitchState), answers: obj((r.pitch as PitchState).answers) } }
      : {}),
    ...(r.writing && typeof r.writing === 'object' ? { writing: obj(r.writing) } : {})
  };
}
