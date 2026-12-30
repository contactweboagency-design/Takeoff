import { CEFR, SKILLS, type Cefr, type QuizSkill, type Skill } from '../content/level-test.js';
import type { ProgressState } from './state';
import type { Assessment, SkillResult } from './teacher-state';

const DAY = 86_400_000;
/** Un test complet par mois. */
export const TEST_EVERY_DAYS = 30;
/** Bonnes réponses nécessaires, sur 3, pour valider un niveau. */
const PASS = 2;

export type BlockScores = Partial<Record<Cefr, number>>;

/**
 * Test adaptatif : on monte d'un niveau après un bloc réussi, on descend après un bloc raté,
 * et on s'arrête quand la frontière est trouvée. Renvoie le prochain niveau à tester, ou null si c'est fini.
 */
export function nextBlockLevel(scores: BlockScores, start: Cefr): Cefr | null {
  let i = CEFR.indexOf(start);
  if (scores[start] === undefined) return start;
  const up = scores[start]! >= PASS;
  while (true) {
    i += up ? 1 : -1;
    const l = CEFR[i];
    if (!l) return null;
    const s = scores[l];
    if (s === undefined) return l;
    if (s >= PASS !== up) return null;
  }
}

/** Niveau = le plus haut bloc réussi, plus une fraction selon le bloc suivant. */
export function quizResult(scores: BlockScores, now = Date.now()): SkillResult {
  let top = -1;
  CEFR.forEach((l, i) => {
    if ((scores[l] ?? 0) >= PASS) top = i;
  });
  const above = CEFR[top + 1];
  const points = Math.min(5, top + 1 + (above ? ((scores[above] ?? 0) / 3) * 0.9 : 0));
  return { level: top < 0 ? null : CEFR[top], points: Math.round(points * 10) / 10, at: now };
}

export const pointsToLevel = (p: number): Cefr | null => CEFR[Math.min(5, Math.floor(p + 0.0001)) - 1] ?? null;

/** Sans niveau connu, on part des questions A1. Ensuite, près du dernier résultat : le test est plus court. */
export function startLevel(s: ProgressState, skill: QuizSkill): Cefr {
  const known = skillLevels(s)[skill];
  if (known) return known.level ?? 'A1';
  return s.placement?.level ?? 'A1';
}

const sorted = (s: ProgressState): Assessment[] => Object.values(s.assessments ?? {}).sort((a, b) => a.startedAt - b.startedAt || (a.id < b.id ? -1 : 1));

export const assessments = (s: ProgressState): Assessment[] => sorted(s).filter((a) => Object.keys(a.skills).length > 0);

export const lastAssessment = (s: ProgressState): Assessment | undefined => assessments(s).at(-1);

export const missingSkills = (a: Assessment | undefined): Skill[] => SKILLS.filter((k) => !a?.skills[k]);

/** Test entamé ce mois-ci et pas terminé : on peut le reprendre. */
export function openAssessment(s: ProgressState, now = Date.now()): Assessment | undefined {
  const a = lastAssessment(s);
  return a && now - a.startedAt < TEST_EVERY_DAYS * DAY && missingSkills(a).length ? a : undefined;
}

export function testDue(s: ProgressState, now = Date.now()): boolean {
  const a = lastAssessment(s);
  return !a || now - a.startedAt >= TEST_EVERY_DAYS * DAY;
}

export function nextTestAt(s: ProgressState): number | null {
  const a = lastAssessment(s);
  return a ? a.startedAt + TEST_EVERY_DAYS * DAY : null;
}

/** Dernier résultat connu de chaque compétence, tous tests confondus. */
export function skillLevels(s: ProgressState): Partial<Record<Skill, SkillResult>> {
  const out: Partial<Record<Skill, SkillResult>> = {};
  for (const a of assessments(s)) for (const k of SKILLS) {
    const r = a.skills[k];
    if (r && (!out[k] || r.at >= out[k]!.at)) out[k] = r;
  }
  return out;
}

const mean = (list: SkillResult[]) => list.reduce((n, r) => n + r.points, 0) / list.length;

export function overall(skills: Partial<Record<Skill, SkillResult>>): { level: Cefr | null; points: number } | null {
  const list = Object.values(skills);
  if (!list.length) return null;
  const points = mean(list);
  return { level: pointsToLevel(points + 0.2), points };
}

/** La compétence la plus faible parmi celles qui ont été mesurées (s'il y en a au moins deux). */
export function weakestSkill(s: ProgressState): Skill | null {
  const list = Object.entries(skillLevels(s)) as [Skill, SkillResult][];
  if (list.length < 2) return null;
  list.sort((a, b) => a[1].points - b[1].points);
  return list[0][1].points < list.at(-1)![1].points ? list[0][0] : null;
}

export const levelText = (l: Cefr | null | undefined) => l ?? 'Débutant';
