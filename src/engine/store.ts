import { useSyncExternalStore } from 'react';
import { api, ApiError } from './api';
import { dayKey } from './date';
import { disablePush } from './reminders';
import { isOnline, onNetworkChange } from './network';
import { enrollCards, review, reviewFlash, waitingCard } from './srs';
import { LEVELS, type Level } from '../content/types';
import type { Cefr, Skill } from '../content/level-test';
import type { CoachError } from './coach';
import { addMistakes, type DayPlan, type MistakeSource, type PlanSettings, type SkillResult } from './teacher-state';
import { coerceProfile, profileOf, type UserProfile } from './profile';
import { coerceState, emptyState, mergeStates, type ProgressState } from './state';

const STATE_KEY = 'takeoff:state';
const AUTH_KEY = 'takeoff:auth';

export type SyncStatus = 'local' | 'syncing' | 'synced' | 'error' | 'offline';

export interface Auth {
  token: string;
  email: string;
}

interface Snapshot {
  state: ProgressState;
  auth: Auth | null;
  sync: { status: SyncStatus; at?: number; message?: string };
}

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

let snap: Snapshot = {
  state: coerceState(readJson(STATE_KEY) ?? emptyState()),
  auth: readJson<Auth>(AUTH_KEY),
  sync: { status: 'local' }
};
if (snap.auth) snap.sync = { status: 'syncing' };

const listeners = new Set<() => void>();
function emit(next: Partial<Snapshot>) {
  snap = { ...snap, ...next };
  listeners.forEach((l) => l());
}

export function useStore(): Snapshot {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => snap
  );
}

export const getSnapshot = () => snap;

function persist(state: ProgressState) {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch {
    /* stockage plein ou mode privé : on continue en mémoire */
  }
}

export function update(fn: (s: ProgressState) => ProgressState) {
  const state = fn(snap.state);
  persist(state);
  emit({ state });
  scheduleSync();
}

// ---------- Actions de progression ----------

export const XP_PER_CORRECT = 10;

export function recordAnswer(exerciseId: string, correct: boolean, opts: { xp?: number } = {}) {
  const now = Date.now();
  const today = dayKey();
  update((s) => {
    const card = review(s.srs[exerciseId], correct, now);
    const srs = card ? { ...s.srs, [exerciseId]: card } : s.srs;
    const prev = s.answers[today] ?? { ok: 0, total: 0 };
    const gained = correct ? (opts.xp ?? XP_PER_CORRECT) : 0;
    return {
      ...s,
      srs,
      xp: gained ? { ...s.xp, [today]: (s.xp[today] ?? 0) + gained } : s.xp,
      answers: { ...s.answers, [today]: { ok: prev.ok + (correct ? 1 : 0), total: prev.total + 1 } }
    };
  });
}

/** XP et statistiques pour l'oral et la conversation (pas de carte de révision). */
export function recordPractice(correct: boolean, xp: number) {
  const today = dayKey();
  update((s) => {
    const prev = s.answers[today] ?? { ok: 0, total: 0 };
    return {
      ...s,
      xp: xp > 0 ? { ...s.xp, [today]: (s.xp[today] ?? 0) + xp } : s.xp,
      answers: { ...s.answers, [today]: { ok: prev.ok + (correct ? 1 : 0), total: prev.total + 1 } }
    };
  });
}

/** Annule une erreur (« j'avais bon, c'était une faute de frappe »). */
export function overrideAsCorrect(exerciseId: string, previousCard: ProgressState['srs'][string] | undefined) {
  const today = dayKey();
  update((s) => {
    const srs = { ...s.srs };
    if (previousCard) srs[exerciseId] = { ...previousCard, updatedAt: Date.now() };
    else delete srs[exerciseId];
    const prev = s.answers[today] ?? { ok: 0, total: 0 };
    return {
      ...s,
      srs,
      xp: { ...s.xp, [today]: (s.xp[today] ?? 0) + XP_PER_CORRECT },
      answers: { ...s.answers, [today]: { ok: Math.min(prev.ok + 1, prev.total), total: prev.total } }
    };
  });
}

export function recordUnitResult(unitId: string, score: number) {
  const now = Date.now();
  update((s) => {
    const prev = s.units[unitId];
    const best = Math.max(prev?.best ?? 0, score);
    const completedAt = prev?.completedAt ?? (score >= 80 ? now : undefined);
    const bonus = score >= 80 && !prev?.completedAt ? 20 : 0;
    const today = dayKey();
    const next = {
      ...s,
      units: {
        ...s.units,
        [unitId]: { best, attempts: (prev?.attempts ?? 0) + 1, updatedAt: now, ...(completedAt ? { completedAt } : {}) }
      }
    };
    if (bonus) next.xp = { ...s.xp, [today]: (s.xp[today] ?? 0) + bonus };
    return next;
  });
  logActivity(`unit:${unitId}`);
}

export function recordPlacement(level: Level | null, score: number) {
  update((s) => ({ ...s, placement: { level, score, at: Date.now() } }));
}

export function updateSettings(patch: Partial<ProgressState['settings']>) {
  update((s) => ({ ...s, settings: { ...s.settings, ...patch, updatedAt: Date.now() } }));
}

export function saveProfile(patch: Partial<Omit<UserProfile, 'updatedAt'>>) {
  update((s) => ({ ...s, profile: coerceProfile({ ...profileOf(s), ...patch, updatedAt: Date.now() }) }));
}

export function savePitch(patch: Partial<Omit<import('./state').PitchState, 'updatedAt'>>) {
  update((s) => ({ ...s, pitch: { answers: {}, ...s.pitch, ...patch, updatedAt: Date.now() } }));
}

export function recordWriting(taskId: string, score: number) {
  update((s) => {
    const prev = s.writing?.[taskId];
    return { ...s, writing: { ...s.writing, [taskId]: { best: Math.max(prev?.best ?? 0, score), updatedAt: Date.now() } } };
  });
}

/** Carte mémoire : « je savais » ou « pas encore ». */
export function recordFlash(cardId: string, knew: boolean) {
  const today = dayKey();
  update((s) => {
    const card = reviewFlash(s.flash?.[cardId], knew);
    const prev = s.answers[today] ?? { ok: 0, total: 0 };
    return {
      ...s,
      flash: { ...s.flash, [cardId]: card },
      xp: knew ? { ...s.xp, [today]: (s.xp[today] ?? 0) + 5 } : s.xp,
      answers: { ...s.answers, [today]: { ok: prev.ok + (knew ? 1 : 0), total: prev.total + 1 } }
    };
  });
}

/** Leçon terminée : ses mots entrent dans les cartes mémoire. Renvoie le nombre de mots ajoutés. */
export function enrollWords(cardIds: string[]): number {
  const { flash, added } = enrollCards(snap.state.flash, cardIds);
  if (added) update((s) => ({ ...s, flash }));
  return added;
}

/** Garde un mot dans les cartes (il revient demain), ou le retire. */
export function toggleKeep(cardId: string) {
  update((s) => {
    const card = s.flash?.[cardId];
    const next = !card || card.off ? waitingCard(1) : { ...card, box: -1, due: 0, off: true as const, updatedAt: Date.now() };
    return { ...s, flash: { ...s.flash, [cardId]: next } };
  });
}

/** Meilleur score d'un jeu (renvoie true si c'est un record). */
export function recordGame(gameId: string, score: number, xp = 0): boolean {
  const prev = snap.state.games?.[gameId]?.best ?? -1;
  const today = dayKey();
  update((s) => ({
    ...s,
    games: score > prev ? { ...s.games, [gameId]: { best: score, updatedAt: Date.now() } } : s.games,
    xp: xp > 0 ? { ...s.xp, [today]: (s.xp[today] ?? 0) + xp } : s.xp
  }));
  return score > prev && prev >= 0;
}

/** Résultat du défi du jour (on garde le meilleur essai de la journée). */
export function recordDaily(score: number, total: number) {
  const today = dayKey();
  update((s) => {
    const prev = s.daily?.[today];
    if (prev && prev.score >= score) return s;
    return { ...s, daily: { ...s.daily, [today]: { score, total, updatedAt: Date.now() } } };
  });
}

// ---------- Le prof : activité, programme, test de niveau, carnet d'erreurs ----------

/** Note qu'une activité a été faite aujourd'hui (coche le programme du jour). Ex. : 'review', 'chat:cafe-collegue'. */
export function logActivity(key: string) {
  const today = dayKey();
  update((s) => ({ ...s, activity: { ...s.activity, [today]: { ...s.activity?.[today], [key]: (s.activity?.[today]?.[key] ?? 0) + 1 } } }));
}

/** Ajoute au carnet les erreurs relevées par l'IA. */
export function recordMistakes(errors: (CoachError | null | undefined)[], source: MistakeSource) {
  const list = errors.filter((e): e is CoachError => !!e);
  if (list.length) update((s) => ({ ...s, mistakes: addMistakes(s.mistakes, list, source) }));
}

/** Résultat d'une erreur retravaillée. Réussie, elle revient de plus en plus tard. */
export function reviewMistake(id: string, ok: boolean) {
  const today = dayKey();
  update((s) => {
    const m = s.mistakes?.[id];
    if (!m) return s;
    const prev = s.answers[today] ?? { ok: 0, total: 0 };
    return {
      ...s,
      mistakes: { ...s.mistakes, [id]: { ...m, card: reviewFlash(m.card, ok), updatedAt: Date.now() } },
      xp: ok ? { ...s.xp, [today]: (s.xp[today] ?? 0) + XP_PER_CORRECT } : s.xp,
      answers: { ...s.answers, [today]: { ok: prev.ok + (ok ? 1 : 0), total: prev.total + 1 } }
    };
  });
}

/** Enregistre les badges qui viennent d'être gagnés. */
export function awardBadges(ids: string[]) {
  const now = Date.now();
  update((s) => ({ ...s, badges: { ...Object.fromEntries(ids.map((id) => [id, now])), ...s.badges } }));
}

export function savePlan(patch: Partial<Omit<PlanSettings, 'updatedAt'>>) {
  update((s) => {
    const plan: PlanSettings = { minutes: 20, ...s.plan, ...patch, updatedAt: Date.now() };
    if (patch.departure && patch.departure !== s.plan?.departure) plan.startedAt = Date.now();
    return { ...s, plan };
  });
}

export function saveDayPlan(dayPlan: DayPlan) {
  update((s) => ({ ...s, dayPlan }));
}

/** Enregistre une compétence du test de niveau `id` (créé au premier résultat). */
export function recordSkill(id: string, form: number, skill: Skill, result: SkillResult) {
  const now = Date.now();
  update((s) => {
    const prev = s.assessments?.[id] ?? { id, startedAt: now, form, skills: {} };
    return { ...s, assessments: { ...s.assessments, [id]: { ...prev, skills: { ...prev.skills, [skill]: result } } } };
  });
  if (skill === 'grammar') {
    // La grammaire ouvre les unités. Un test moins bon ne referme jamais ce qui était ouvert.
    const level = toUnitLevel(result.level);
    const old = snap.state.placement?.level ?? null;
    const keep = old && (!level || LEVELS.indexOf(old) > LEVELS.indexOf(level)) ? old : level;
    recordPlacement(keep, Math.round(result.points * 10));
  }
  logActivity('test');
}

/** Le test va jusqu'au C1 : on s'arrête au plus haut niveau qui a des unités. */
const toUnitLevel = (l: Cefr | null): Level | null => (!l ? null : (LEVELS as string[]).includes(l) ? (l as Level) : LEVELS[LEVELS.length - 1]);

/** Efface la progression, pas le profil : repartir de zéro ne change pas qui on est. */
export function resetProgress() {
  const { profile } = snap.state;
  const fresh: ProgressState = { ...emptyState(), ...(profile ? { profile } : {}) };
  persist(fresh);
  emit({ state: fresh });
}

// ---------- Compte et synchronisation ----------

let timer: ReturnType<typeof setTimeout> | undefined;
let inFlight: Promise<void> | null = null;
let dirty = false;

function scheduleSync(delay = 1500) {
  if (!snap.auth) return;
  dirty = true;
  clearTimeout(timer);
  timer = setTimeout(() => void syncNow(), delay);
}

export async function syncNow(): Promise<void> {
  const auth = snap.auth;
  if (!auth) return;
  if (inFlight) {
    dirty = true;
    return inFlight;
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    emit({ sync: { ...snap.sync, status: 'offline' } });
    return;
  }
  dirty = false;
  emit({ sync: { ...snap.sync, status: 'syncing' } });
  inFlight = (async () => {
    try {
      const sent = snap.state;
      const { data, email } = await api.putProgress(auth.token, sent);
      // E-mail modifié depuis un autre appareil
      if (email && snap.auth && email !== snap.auth.email) setAuth({ ...snap.auth, email });
      // Fusion avec ce qui a pu changer localement pendant l'envoi
      const merged = mergeStates(coerceState(data), snap.state);
      persist(merged);
      emit({ state: merged, sync: { status: 'synced', at: Date.now() } });
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        logout();
        emit({ sync: { status: 'error', message: 'Session expirée : reconnecte-toi.' } });
      } else if (e instanceof ApiError && e.status === 0) {
        emit({ sync: { ...snap.sync, status: 'offline' } });
      } else {
        emit({ sync: { ...snap.sync, status: 'error', message: (e as Error).message } });
      }
    } finally {
      inFlight = null;
      if (dirty) scheduleSync(500);
    }
  })();
  return inFlight;
}

function setAuth(auth: Auth) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
  emit({ auth });
}

function requireAuth(): Auth {
  if (!snap.auth) throw new ApiError(401, 'Connecte-toi d’abord.');
  return snap.auth;
}

export async function changeEmail(password: string, email: string) {
  const res = await api.changeEmail(requireAuth().token, password, email);
  setAuth({ token: res.token, email: res.email });
}

export async function changePassword(password: string, next: string) {
  await api.changePassword(requireAuth().token, password, next);
}

/** Supprime le compte sur le serveur, puis tout ce que cet appareil en gardait. */
export async function deleteAccount(password: string) {
  await api.deleteAccount(requireAuth().token, password);
  logout();
  // Une synchro en cours remettrait la progression juste après : on la laisse finir avant d'effacer.
  await inFlight;
  await disablePush(undefined).catch(() => undefined);
  const fresh = emptyState();
  persist(fresh);
  emit({ state: fresh, sync: { status: 'local' } });
}

export async function login(email: string, password: string, mode: 'login' | 'register', inviteCode?: string) {
  const res = mode === 'login' ? await api.login(email, password) : await api.register(email, password, inviteCode);
  setAuth({ token: res.token, email: res.email });
  // La progression locale (faite sans compte) est fusionnée avec celle du serveur.
  await syncNow();
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
  emit({ auth: null, sync: { status: 'local' } });
}

if (typeof window !== 'undefined') {
  // Le réseau revient (vraiment) : on envoie ce qui a été fait hors ligne.
  onNetworkChange(() => {
    if (isOnline()) void syncNow();
    else if (snap.auth) emit({ sync: { ...snap.sync, status: 'offline' } });
  });
  window.addEventListener('focus', () => void syncNow());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void syncNow();
  });
  if (snap.auth) setTimeout(() => void syncNow(), 300);
}
