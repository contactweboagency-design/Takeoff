import { useState } from 'react';
import { LEVELS } from '../content';
import { Icon } from '../components/Icon';
import { Tabs, useTab } from '../components/Tabs';
import { addDays, dayKey } from '../engine/date';
import { activityByKind, badgeViews, bestDay, bestStreak, calendar, firstDay, GOALS, weekStart, weekStats, weekTargets, weekWon, type BadgeView, type CalendarDay, type GoalId, type WeekStats } from '../engine/motivation';
import { levelProgress, streak, totalXp } from '../engine/stats';
import { updateSettings, useStore } from '../engine/store';
import type { Nav } from '../App';
import { TASK_ICON } from './Coach';

type StatsTab = 'week' | 'progress' | 'badges';

const fr = (n: number) => n.toLocaleString('fr-FR');
const date = (day: string, o: Intl.DateTimeFormatOptions) => new Date(`${day}T12:00:00`).toLocaleDateString('fr-FR', o);
const rate = (a: WeekStats['answers']) => (a.total ? Math.round((a.ok / a.total) * 100) : null);

export function Stats({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const [tab, setTab] = useTab<StatsTab>('stats', 'week');
  const views = badgeViews(state);
  const won = views.reduce((n, v) => n + v.won, 0);
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'profile' })} aria-label="Retour au profil">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <h1>
        Statistiques<span className="hl">.</span>
      </h1>
      <Tabs<StatsTab>
        label="Statistiques"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'week', label: 'Semaine' },
          { id: 'progress', label: 'Progrès' },
          { id: 'badges', label: 'Badges', count: won || undefined }
        ]}
      />
      {tab === 'week' && <WeekTab />}
      {tab === 'progress' && <ProgressTab nav={nav} />}
      {tab === 'badges' && <BadgesTab views={views} won={won} />}
    </div>
  );
}

// ---------- Semaine ----------

function WeekTab() {
  const { state } = useStore();
  const today = dayKey();
  const thisWeek = weekStart(today);
  const [start, setStart] = useState(thisWeek);
  const [picked, setPicked] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const first = firstDay(state);
  const week = weekStats(state, start);
  const before = weekStats(state, addDays(start, -7));
  const current = weekStats(state, thisWeek);
  const targets = weekTargets(state);
  const goal = state.settings.dailyGoal;
  const max = Math.max(goal * 1.25, ...week.days.map((d) => d.xp));
  const ok = rate(week.answers);
  const okBefore = rate(before.answers);
  const sel = week.days.find((d) => d.day === picked);
  const go = (n: number) => {
    setStart(addDays(start, 7 * n));
    setPicked(null);
  };
  const setTarget = (id: GoalId, n: number) => updateSettings({ week: { ...targets, [id]: n } });
  const left = Math.round((new Date(`${addDays(thisWeek, 6)}T12:00:00`).getTime() - new Date(`${today}T12:00:00`).getTime()) / 86_400_000);

  return (
    <>
      <section className="card raised">
        <div className="spread">
          <h3>Tes objectifs</h3>
          <button className="btn sm" onClick={() => setEditing(!editing)}>{editing ? "C'est bon" : 'Modifier'}</button>
        </div>
        <p className="small muted">{weekWon(state, current) ? 'Semaine parfaite : tout est tenu !' : left === 0 ? 'Dernier jour de la semaine.' : `Encore ${left} jour${left > 1 ? 's' : ''} après aujourd'hui.`}</p>
        <ul className="goals">
          {GOALS.map((g) => {
            const target = targets[g.id];
            const value = current.goals[g.id];
            const done = value >= target;
            return (
              <li key={g.id}>
                <div className="spread">
                  <strong>{g.label}</strong>
                  {editing ? (
                    <span className="stepper">
                      <button aria-label={`Moins : ${g.label}`} disabled={target <= 1} onClick={() => setTarget(g.id, target - 1)}>−</button>
                      <span aria-live="polite">{target} {g.unit[target > 1 ? 1 : 0]}</span>
                      <button aria-label={`Plus : ${g.label}`} disabled={target >= g.max} onClick={() => setTarget(g.id, target + 1)}>+</button>
                    </span>
                  ) : (
                    <span className="goal-value">
                      {value}/{target} {g.unit[target > 1 ? 1 : 0]}
                      {done && <Icon name="check" size={20} />}
                    </span>
                  )}
                </div>
                <div className="bar" role="img" aria-label={`${value} sur ${target}`}>
                  <div className={`bar-fill ${done ? 'full' : ''}`} style={{ width: `${Math.min(100, (value / target) * 100)}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card">
        <div className="spread">
          <button className="icon-btn bare" aria-label="Semaine précédente" disabled={!first || start <= weekStart(first)} onClick={() => go(-1)}>
            <Icon name="arrow-left" size={20} />
          </button>
          <h3>{start === thisWeek ? 'Cette semaine' : `Semaine du ${date(start, { day: 'numeric', month: 'long' })}`}</h3>
          <button className="icon-btn bare" aria-label="Semaine suivante" disabled={start === thisWeek} onClick={() => go(1)}>
            <Icon name="arrow-right" size={20} />
          </button>
        </div>
        <p className="small muted center" aria-live="polite">
          {sel ? `${date(sel.day, { weekday: 'long', day: 'numeric', month: 'long' })} : ${fr(sel.xp)} XP` : `${fr(week.xp)} XP en tout. Touche un jour pour le détail.`}
        </p>
        <div className="chart week-chart" role="group" aria-label="XP par jour">
          <span className="goal-line" style={{ bottom: `calc(24px + (100% - 24px) * ${goal / max})` }}>
            <span>objectif {goal}</span>
          </span>
          {week.days.map((d) => (
            <button
              key={d.day}
              className="chart-col"
              disabled={d.day > today}
              aria-pressed={picked === d.day}
              aria-label={`${date(d.day, { weekday: 'long' })} : ${d.xp} XP`}
              onClick={() => setPicked(picked === d.day ? null : d.day)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && d.day <= today && setPicked(d.day)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setPicked(null)}
            >
              <span className="plot">
                <span className={`chart-bar ${d.day === today ? 'today' : d.xp === 0 ? 'zero' : ''}`} style={{ height: `${(d.xp / max) * 100}%` }} />
              </span>
              <span className="eyebrow">{date(d.day, { weekday: 'narrow' })}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="stat-grid">
        <div className="card">
          <Icon name="bolt" size={22} />
          <span className="stat-val">{fr(week.xp)}</span>
          <span className="stat-lbl">XP{before.xp > 0 && start !== thisWeek ? `, ${fr(before.xp)} la semaine d'avant` : ''}</span>
        </div>
        <div className="card">
          <Icon name="check" size={22} />
          <span className="stat-val">{fr(week.answers.total)}</span>
          <span className="stat-lbl">réponse{week.answers.total > 1 ? 's' : ''}</span>
        </div>
        <div className="card">
          <Icon name="target" size={22} />
          <span className="stat-val">{ok === null ? '–' : `${ok} %`}</span>
          <span className="stat-lbl">réussite{ok !== null && okBefore !== null && ok !== okBefore ? ` (${ok > okBefore ? '+' : '−'}${Math.abs(ok - okBefore)} pts)` : ''}</span>
        </div>
      </div>
    </>
  );
}

// ---------- Progrès ----------

const WEEKS = 16;

function ProgressTab({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const [picked, setPicked] = useState<CalendarDay | null>(null);
  const cols = calendar(state, WEEKS);
  const active = cols.flat().filter((d) => d.xp > 0).length;
  const kinds = activityByKind(state);
  const maxKind = kinds[0]?.count ?? 1;
  const best = bestDay(state);
  return (
    <>
      <div className="stat-grid">
        <div className="card">
          <Icon name="flame" size={22} />
          <span className="stat-val">{streak(state)} j</span>
          <span className="stat-lbl">de suite, record {bestStreak(state)} j</span>
        </div>
        <div className="card">
          <Icon name="bolt" size={22} />
          <span className="stat-val">{fr(totalXp(state))}</span>
          <span className="stat-lbl">XP au total</span>
        </div>
        <div className="card">
          <Icon name="star" size={22} />
          <span className="stat-val">{best ? fr(best.xp) : '–'}</span>
          <span className="stat-lbl">{best ? `XP, record du ${date(best.day, { day: 'numeric', month: 'short' })}` : 'meilleur jour'}</span>
        </div>
      </div>

      <section className="card">
        <h3>Ta régularité</h3>
        <p className="small muted" aria-live="polite">
          {picked ? `${date(picked.day, { weekday: 'long', day: 'numeric', month: 'long' })} : ${picked.xp ? `${fr(picked.xp)} XP` : 'pas de pratique'}` : `${active} jour${active > 1 ? 's' : ''} de pratique en ${WEEKS} semaines. Touche une case.`}
        </p>
        <div className="heat" role="img" aria-label={`${active} jours de pratique ces ${WEEKS} dernières semaines`} onPointerLeave={() => setPicked(null)}>
          {cols.map((week) => (
            <div key={week[0].day} className="heat-col">
              {week.map((d) => (
                <span key={d.day} className={`heat-day l${d.level} ${d.future ? 'future' : ''} ${picked?.day === d.day ? 'on' : ''}`} onPointerEnter={() => !d.future && setPicked(d)} onClick={() => !d.future && setPicked(d)} />
              ))}
            </div>
          ))}
        </div>
        <div className="heat-legend small muted" aria-hidden="true">
          Moins {[0, 1, 2, 3, 4].map((l) => <span key={l} className={`heat-day l${l}`} />)} Plus
        </div>
        <details className="small">
          <summary className="muted">Voir les chiffres par semaine</summary>
          <table className="stats-table">
            <thead>
              <tr><th scope="col">Semaine du</th><th scope="col">Jours</th><th scope="col">XP</th></tr>
            </thead>
            <tbody>
              {[...cols].reverse().map((w) => (
                <tr key={w[0].day}>
                  <td>{date(w[0].day, { day: 'numeric', month: 'short' })}</td>
                  <td>{w.filter((d) => d.xp > 0).length}</td>
                  <td>{fr(w.reduce((n, d) => n + d.xp, 0))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </section>

      <section className="card">
        <h3>Ce que tu travailles</h3>
        <p className="small muted">{kinds.length ? 'Activités terminées ces 4 dernières semaines.' : 'Termine une activité : elle apparaîtra ici.'}</p>
        {kinds.length > 0 && (
          <ul className="kinds">
            {kinds.map((k) => (
              <li key={k.kind}>
                <Icon name={TASK_ICON[k.kind].icon} size={20} />
                <span>{TASK_ICON[k.kind].label}</span>
                <span className="kind-track"><span style={{ width: `${(k.count / maxKind) * 100}%` }} /></span>
                <strong>{k.count}</strong>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card">
        <h3>Unités de grammaire réussies</h3>
        <div className="level-bars">
          {LEVELS.map((l) => {
            const p = levelProgress(state, l);
            return (
              <div key={l} className="level-bar">
                <span>{l}</span>
                <div className="bar"><div className="bar-fill" style={{ width: `${(p.done / Math.max(1, p.total)) * 100}%` }} /></div>
                <span className="muted">{p.done}/{p.total}</span>
              </div>
            );
          })}
        </div>
        <button className="btn sm" style={{ alignSelf: 'flex-start' }} onClick={() => nav(state.assessments ? { name: 'coach', id: 'level' } : { name: 'placement' })}>
          {state.assessments ? 'Voir mon niveau par compétence' : 'Faire le test de niveau'}
        </button>
      </section>
    </>
  );
}

// ---------- Badges ----------

function BadgesTab({ views, won }: { views: BadgeView[]; won: number }) {
  const total = views.reduce((n, v) => n + v.family.tiers.length, 0);
  // Le plus proche d'être gagné, pour donner envie d'y aller.
  const close = views.filter((v) => v.next !== null).sort((a, b) => b.value / b.next! - a.value / a.next!)[0];
  return (
    <>
      <p className="lead">{won} badge{won > 1 ? 's' : ''} sur {total}. Chaque badge a plusieurs paliers.</p>
      {close && (
        <section className="card dark">
          <span className="tag" style={{ alignSelf: 'flex-start' }}>Le plus proche</span>
          <h3>{close.family.title} : {close.family.goal(close.next!)}</h3>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <div className="bar"><div className="bar-fill" style={{ width: `${Math.min(100, (close.value / close.next!) * 100)}%` }} /></div>
            <span className="small">{fr(close.value)}/{fr(close.next!)}</span>
          </div>
        </section>
      )}
      <ul className="badges">
        {views.map((v) => (
          <li key={v.family.id} className={v.won ? 'won' : ''}>
            <span className="medal"><Icon name={v.family.icon} size={32} /></span>
            <strong>{v.family.title}</strong>
            <span className="pips" role="img" aria-label={`Palier ${v.won} sur ${v.family.tiers.length}`}>
              {v.family.tiers.map((t, i) => <span key={t} className={i < v.won ? 'on' : ''} />)}
            </span>
            <span className="small muted">{v.next === null ? 'Tout gagné !' : v.family.goal(v.next)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
