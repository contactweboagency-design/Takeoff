import { useEffect, useMemo, useState } from 'react';
import { EXERCISE_BY_ID } from '../content';
import { SKILL_LABEL, SKILLS } from '../content/level-test';
import { correctAnswerText } from '../components/ExerciseView';
import { Bagou } from '../components/Bagou';
import { Icon, type IconName } from '../components/Icon';
import { SkillBars } from '../components/SkillBars';
import { SpeakButton } from '../components/SpeakButton';
import { Tabs } from '../components/Tabs';
import { AskButton, exerciseContext, TeacherChat } from '../components/Teacher';
import { assessments, levelText, nextTestAt, openAssessment, overall, skillLevels, testDue } from '../engine/assessment';
import { dayKey } from '../engine/date';
import { isOnline, useOnline } from '../engine/network';
import { dueFlashIds } from '../engine/decks';
import { addTask, buildDayPlan, COUNTRIES, currentPhase, daysBetween, DEFAULT_MINUTES, isDone, MINUTES, NEEDS_AI, PHASES, phaseDates, projection, swapTask } from '../engine/plan';
import { activeCards } from '../engine/srs';
import type { ProgressState } from '../engine/state';
import { getSnapshot, saveDayPlan, savePlan, useStore } from '../engine/store';
import { dueMistakes, type DayPlan, type MistakeEntry, type PlanTask, type TaskKind } from '../engine/teacher-state';
import type { Nav, Route } from '../App';

export type CoachTab = 'plan' | 'level' | 'mistakes' | 'ask';

// ---------- Programme du jour (partagé avec l'accueil) ----------

/** Recalcule le programme d'aujourd'hui (nouveau temps disponible, nouveau niveau…). Le travail déjà fait est gardé. */
export function refreshDayPlan() {
  const { state, auth } = getSnapshot();
  saveDayPlan(buildDayPlan(state, { minutes: state.plan?.minutes ?? DEFAULT_MINUTES, ai: !!auth && isOnline(), dueFlash: dueFlashIds(state.flash).length }));
}

/** Le programme d'aujourd'hui, créé à la première ouverture de la journée. */
export function useDayPlan(): DayPlan | null {
  const { state } = useStore();
  const today = dayKey();
  const fresh = state.dayPlan?.day === today;
  useEffect(() => {
    if (!fresh) refreshDayPlan();
  }, [fresh]);
  return fresh ? state.dayPlan! : null;
}

export const TASK_ICON: Record<TaskKind, { icon: IconName; label: string }> = {
  test: { icon: 'target', label: 'Test' },
  review: { icon: 'review', label: 'Révision' },
  mistakes: { icon: 'warning', label: 'Carnet' },
  cards: { icon: 'cards', label: 'Mots' },
  grammar: { icon: 'learn', label: 'Grammaire' },
  vocab: { icon: 'book', label: 'Vocabulaire' },
  phrases: { icon: 'chat', label: 'Phrases clés' },
  reading: { icon: 'story', label: 'Lecture' },
  listening: { icon: 'headphones', label: 'Écoute' },
  speaking: { icon: 'mic', label: 'Oral' },
  chat: { icon: 'chat', label: 'Conversation' },
  writing: { icon: 'mail', label: 'Écriture' },
  vie: { icon: 'plane', label: 'VIE' }
};

export const taskRoute = (t: PlanTask) => t.route as Route;

const niceDate = (day: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) => new Date(`${day}T12:00:00`).toLocaleDateString('fr-FR', opts);

// ---------- Écran « Mon programme » ----------

export function Coach({ tab, nav }: { tab: string; nav: Nav }) {
  const { state } = useStore();
  const due = dueMistakes(state.mistakes).length;
  const current: CoachTab = tab === 'level' || tab === 'mistakes' || tab === 'ask' ? tab : 'plan';
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'explorer' })} aria-label="Retour"><Icon name="arrow-left" size={20} /></button>
      </div>
      <h1>Mon programme</h1>
      <Tabs<CoachTab>
        label="Mon programme"
        value={current}
        onChange={(id) => nav({ name: 'coach', id })}
        tabs={[
          { id: 'plan', label: 'Plan' },
          { id: 'level', label: 'Niveau' },
          { id: 'mistakes', label: 'Carnet', count: due || undefined },
          { id: 'ask', label: 'Bagou' }
        ]}
      />
      {current === 'plan' && <PlanTab nav={nav} />}
      {current === 'level' && <LevelTab nav={nav} />}
      {current === 'mistakes' && <MistakesTab nav={nav} />}
      {current === 'ask' && (
        <>
          <div className="case-head">
            <div>
              <h2>Une question ? Demande à Bagou</h2>
              <p className="lead">Il connaît ton niveau et tes erreurs.</p>
            </div>
            <Bagou size={92} />
          </div>
          <TeacherChat />
        </>
      )}
    </div>
  );
}

function PlanTab({ nav }: { nav: Nav }) {
  const { state, auth } = useStore();
  const online = useOnline();
  const plan = useDayPlan();
  const today = dayKey();
  const minutes = state.plan?.minutes ?? DEFAULT_MINUTES;
  if (!plan) return null;
  const done = plan.tasks.filter((t) => isDone(state, t, today)).length;
  const next = plan.tasks.find((t) => !isDone(state, t, today));
  const update = (p: DayPlan) => saveDayPlan(p);

  return (
    <>
      <section className="stack" style={{ gap: 8 }}>
        <h3 className="section-title">Combien de temps aujourd'hui ?</h3>
        <div className="minutes" role="radiogroup" aria-label="Minutes par jour">
          {MINUTES.map((m) => (
            <button key={m} role="radio" aria-checked={m === minutes} className={m === minutes ? 'on' : ''} onClick={() => { savePlan({ minutes: m }); refreshDayPlan(); }}>
              {m} min
            </button>
          ))}
        </div>
      </section>

      <section className="card raised plan-card">
        <div className="spread">
          <h3>{next ? "Aujourd'hui" : 'Programme terminé !'}</h3>
          <span className="muted small">{done}/{plan.tasks.length} · environ {plan.tasks.reduce((n, t) => n + t.minutes, 0)} min</span>
        </div>
        <ol className="plan-list">
          {plan.tasks.map((t) => {
            const ok = isDone(state, t, today);
            return (
              <li key={t.key} className={ok ? 'done' : t === next ? 'next' : ''}>
                <button className="plan-task" onClick={() => nav(taskRoute(t))}>
                  <Icon name={ok ? 'check' : TASK_ICON[t.kind].icon} size={26} />
                  <span className="grow">
                    <strong>{t.title}</strong>
                    <span className="small muted">{TASK_ICON[t.kind].label} · {t.minutes} min · {!ok && !online && NEEDS_AI.includes(t.kind) ? 'il faut internet' : t.why}</span>
                  </span>
                </button>
                {!ok && t.kind !== 'test' && t.kind !== 'review' && t.kind !== 'mistakes' && t.kind !== 'cards' && (
                  <button className="icon-btn bare" title="Changer d'activité" aria-label={`Remplacer « ${t.title} »`} onClick={() => update(swapTask(state, plan, t.key, !!auth && online))}>
                    <Icon name="review" size={20} />
                  </button>
                )}
              </li>
            );
          })}
        </ol>
        {next ? (
          <button className="btn signature wide" onClick={() => nav(taskRoute(next))}>{done ? 'Continuer' : 'Commencer'}</button>
        ) : (
          <button className="btn wide" onClick={() => update(addTask(state, plan, !!auth && online))}>J'ai encore du temps : une activité de plus</button>
        )}
      </section>

      <Trip />
    </>
  );
}

function Trip() {
  const { state } = useStore();
  const today = dayKey();
  const { departure, country } = state.plan ?? {};
  const dates = phaseDates(state, today);
  const phase = currentPhase(state, today);
  const proj = projection(state, today);
  return (
    <section className="stack">
      <h3 className="section-title">Jusqu'à ton départ</h3>
      <div className="card settings">
        <label className="setting">
          <Icon name="plane" size={22} />
          <span className="grow">Date de départ</span>
          <input type="date" className="date-input" min={today} value={departure ?? ''} onChange={(e) => { savePlan({ departure: e.target.value || undefined }); refreshDayPlan(); }} />
        </label>
        <label className="setting">
          <Icon name="globe" size={22} />
          <span className="grow">Pays</span>
          <select value={country ?? ''} onChange={(e) => { savePlan({ country: e.target.value || undefined }); refreshDayPlan(); }}>
            <option value="">Pas encore choisi</option>
            {COUNTRIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </label>
      </div>
      <ol className="phases">
        {(['bases', 'work', 'ready'] as const).map((id) => {
          const d = dates?.find((x) => x.id === id);
          return (
            <li key={id} className={id === phase ? 'on' : ''} aria-current={id === phase ? 'step' : undefined}>
              <strong>{PHASES[id].title}</strong>
              {d && <span className="small muted">{niceDate(d.from)} → {niceDate(d.to)}</span>}
              <span className="small">{PHASES[id].text}</span>
            </li>
          );
        })}
      </ol>
      {!departure && <p className="small muted">Date pas encore connue ? Aucun souci : le programme avance selon ton niveau. Une date approximative suffit pour caler les étapes.</p>}
      {departure && departure > today && (
        <div className="card soft">
          <strong>Départ dans {daysBetween(today, departure)} jours</strong>
          {proj ? (
            <p className="small">
              À {state.plan?.minutes ?? DEFAULT_MINUTES} min par jour, tu feras environ {proj.hours} h d'anglais d'ici là, ce qui mène vers le niveau <b>{proj.level ?? 'A1'}</b>.
              {proj.minutesForB2 > 0 && proj.level !== 'B2' && proj.level !== 'C1' && ` Pour viser le B2, il faudrait environ ${proj.minutesForB2 >= 60 ? `${Math.floor(proj.minutesForB2 / 60)} h ${String(proj.minutesForB2 % 60).padStart(2, '0')}` : `${proj.minutesForB2} min`} par jour, séries en anglais et cours compris.`}
              <span className="muted"> Ordre de grandeur, d'après les durées d'apprentissage de Cambridge English.</span>
            </p>
          ) : (
            <p className="small muted">Passe le test de niveau pour voir où ce rythme te mène.</p>
          )}
        </div>
      )}
    </section>
  );
}

function LevelTab({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const all = assessments(state);
  const skills = skillLevels(state);
  const global = overall(skills);
  const open = openAssessment(state);
  const due = testDue(state);
  const next = nextTestAt(state);
  const before = all.slice(0, -1);
  const previous = before.length ? skillLevels({ ...state, assessments: Object.fromEntries(before.map((a) => [a.id, a])) }) : undefined;
  const notes = SKILLS.filter((k) => skills[k]?.note);

  if (!global) {
    return (
      <section className="card dark">
        <h2>Fais ton premier test</h2>
        <p className="muted">Grammaire, vocabulaire, lecture, écoute, écriture et oral : une note de A1 à C1 pour chacun. Environ 20 minutes, en plusieurs fois si tu veux.</p>
        <button className="btn signature wide" onClick={() => nav({ name: 'placement' })}>Commencer</button>
      </section>
    );
  }
  return (
    <>
      <section className="card raised">
        <div className="spread">
          <div>
            <span className="eyebrow">Niveau global</span>
            <p className="level-big">{levelText(global.level)}</p>
          </div>
          <span className="small muted" style={{ textAlign: 'right' }}>
            {due ? 'Ton test du mois est prêt' : open ? 'Test à terminer' : next ? `Prochain test le ${new Date(next).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}` : ''}
          </span>
        </div>
        <SkillBars skills={skills} previous={previous} />
        <button className={`btn wide ${due || open ? 'signature' : ''}`} onClick={() => nav({ name: 'placement' })}>
          {due ? 'Faire le test du mois' : open ? 'Terminer le test' : 'Refaire un test maintenant'}
        </button>
      </section>
      {notes.length > 0 && (
        <section className="card soft">
          {notes.map((k) => (
            <div key={k}><span className="eyebrow">{SKILL_LABEL[k]}</span><p className="small">{skills[k]!.note}</p></div>
          ))}
        </section>
      )}
      {all.length > 1 && (
        <section className="stack">
          <h3 className="section-title">Tes tests</h3>
          <ul className="test-history">
            {all.slice(-6).reverse().map((a) => (
              <li key={a.id}>
                <span className="grow">{new Date(a.startedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                <span className="small muted">{Object.keys(a.skills).length}/{SKILLS.length} parties</span>
                <span className="tag soft">{levelText(overall(a.skills)?.level)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

// ---------- Carnet d'erreurs ----------

type Filter = 'all' | 'oral' | 'ecrit' | 'exos';
const SOURCE_LABEL: Record<MistakeEntry['source'], string> = { oral: 'Oral', conversation: 'Conversation', ecrit: 'Écrit', exercice: 'Exercice', prof: 'Question à Bagou' };
const isOral = (m: MistakeEntry) => m.source === 'oral' || m.source === 'conversation';
const PAGE = 8;

function status(card: { box: number; due: number }): string {
  if (card.box < 0) return 'Acquise';
  if (card.due <= Date.now()) return 'À retravailler';
  const days = Math.ceil((card.due - Date.now()) / 86_400_000);
  return days <= 1 ? 'Revient demain' : `Revient dans ${days} jours`;
}

function exerciseMistakes(s: ProgressState) {
  return activeCards(s.srs)
    .filter((id) => EXERCISE_BY_ID[id] && s.srs[id].lapses > 0)
    .map((id) => ({ id, ...EXERCISE_BY_ID[id], card: s.srs[id] }))
    .sort((a, b) => b.card.updatedAt - a.card.updatedAt);
}

function MistakesTab({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const [filter, setFilter] = useState<Filter>('all');
  const [limit, setLimit] = useState(PAGE);
  const book = useMemo(() => Object.values(state.mistakes ?? {}).sort((a, b) => Number(a.card.box < 0) - Number(b.card.box < 0) || b.count - a.count || b.updatedAt - a.updatedAt), [state.mistakes]);
  const exos = useMemo(() => exerciseMistakes(state), [state]);
  const due = dueMistakes(state.mistakes).length;
  const active = book.filter((m) => m.card.box >= 0).length;
  const learned = book.length - active;
  const counts = { all: book.length, oral: book.filter(isOral).length, ecrit: book.filter((m) => !isOral(m)).length, exos: exos.length };
  const shown = filter === 'exos' ? [] : book.filter((m) => filter === 'all' || (filter === 'oral') === isOral(m));
  const total = filter === 'exos' ? exos.length : shown.length;

  if (!book.length && !exos.length) {
    return (
      <section className="card dashed">
        <h3>Ton carnet est vide</h3>
        <p className="small">Dès que l'IA te corrige à l'oral, en conversation ou à l'écrit, tes fautes arrivent ici. Elles reviennent ensuite en exercice jusqu'à ce que tu ne les fasses plus.</p>
        <button className="btn sm ink" style={{ alignSelf: 'flex-start' }} onClick={() => nav({ name: 'speak' })}>Aller parler</button>
      </section>
    );
  }

  return (
    <>
      {book.length > 0 && (
        <section className="card dark">
          <h2>{due ? `${due} faute${due > 1 ? 's' : ''} à retravailler` : 'Rien à revoir aujourd’hui'}</h2>
          <p className="muted small">{active} en cours, {learned} acquise{learned > 1 ? 's' : ''}. Une faute corrigée revient de plus en plus tard, puis disparaît.</p>
          {active > 0 && (
            <button className={`btn wide ${due ? 'signature' : 'on-dark'}`} onClick={() => nav({ name: 'drill' })}>{due ? 'Retravailler mes fautes' : "S'entraîner quand même"}</button>
          )}
          {active > 0 && <button className="link-btn" style={{ color: 'var(--on-dark)' }} onClick={() => nav({ name: 'practice' })}>Créer des exercices nouveaux avec l'IA</button>}
        </section>
      )}
      <div className="filters" role="group" aria-label="Filtrer">
        {([['all', 'Toutes'], ['oral', 'Oral'], ['ecrit', 'Écrit'], ['exos', 'Exercices']] as [Filter, string][]).map(([id, label]) => (
          <button key={id} className={`tag ${filter === id ? 'ink' : 'outline'}`} aria-pressed={filter === id} onClick={() => { setFilter(id); setLimit(PAGE); }}>{label} · {counts[id]}</button>
        ))}
      </div>
      {total === 0 && <p className="muted small">Aucune faute ici pour le moment.</p>}
      <ul className="mistake-list">
        {shown.slice(0, limit).map((m) => (
          <li key={m.id} className={m.card.box < 0 ? 'learned' : ''}>
            <div className="fb-answer">
              <span className="grow">{m.said && <><s className="bad">{m.said}</s><br /></>}<span className="good">{m.better}</span></span>
              <SpeakButton text={m.better} />
            </div>
            <p className="small">{m.why}</p>
            <div className="spread">
              <span className="small muted">{SOURCE_LABEL[m.source]}{m.count > 1 ? ` · faite ${m.count} fois` : ''} · {status(m.card)}</span>
              <AskButton label="Bagou" context={{ title: `${m.said ? `${m.said} → ` : ''}${m.better}`, text: `Erreur de Luc dans son carnet.\nIl a dit : ${m.said || '(mot oublié)'}\nIl fallait dire : ${m.better}\nExplication déjà affichée : ${m.why}` }} />
            </div>
          </li>
        ))}
        {filter === 'exos' && exos.slice(0, limit).map((m) => (
          <li key={m.id}>
            <span className="good">{correctAnswerText(m.exercise)}</span>
            <p className="small muted">{m.unit.title}{m.card.lapses > 1 ? ` · ratée ${m.card.lapses} fois` : ''} · {status(m.card)}</p>
            <AskButton label="Bagou" context={exerciseContext(m.exercise, '', false)} />
          </li>
        ))}
      </ul>
      {total > limit && <button className="btn wide" onClick={() => setLimit(limit + PAGE)}>Voir plus ({total - limit})</button>}
      {filter === 'exos' && exos.length > 0 && <button className="btn signature wide" onClick={() => nav({ name: 'review' })}>Aller aux révisions</button>}
    </>
  );
}
