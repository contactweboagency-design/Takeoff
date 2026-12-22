import { CEFR, SKILL_LABEL, SKILLS, type Skill } from '../content/level-test';
import { levelText } from '../engine/assessment';
import type { SkillResult } from '../engine/teacher-state';

type Levels = Partial<Record<Skill, SkillResult>>;

/** Une barre de A1 à C1 par compétence, avec l'évolution depuis le test précédent. */
export function SkillBars({ skills, previous }: { skills: Levels; previous?: Levels }) {
  return (
    <div className="skill-bars">
      {SKILLS.map((k) => {
        const r = skills[k];
        const old = previous?.[k];
        const diff = r && old ? Math.round((r.points - old.points) * 10) / 10 : 0;
        return (
          <div key={k} className="skill-row">
            <span className="skill-name">{SKILL_LABEL[k]}</span>
            <div className="skill-track" role="img" aria-label={r ? `${SKILL_LABEL[k]} : ${levelText(r.level)}` : `${SKILL_LABEL[k]} : pas encore mesuré`}>
              {CEFR.map((l, i) => (
                <span key={l} className="skill-seg">
                  <span style={{ width: `${Math.round(Math.max(0, Math.min(1, (r?.points ?? 0) - i)) * 100)}%` }} />
                </span>
              ))}
            </div>
            <span className="skill-level">
              {r ? (r.level ?? '< A1') : '–'}
              {diff !== 0 && <span className={diff > 0 ? 'up' : 'down'}>{diff > 0 ? '▲' : '▼'}<span className="sr-only">{diff > 0 ? ' en hausse' : ' en baisse'}</span></span>}
            </span>
          </div>
        );
      })}
      <div className="skill-row skill-scale" aria-hidden="true">
        <span />
        <div className="skill-track">{CEFR.map((l) => <span key={l}>{l}</span>)}</div>
        <span />
      </div>
    </div>
  );
}
