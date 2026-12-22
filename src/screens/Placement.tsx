import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CEFR,
  questionBlock,
  SKILL_LABEL,
  SKILLS,
  SPEAKING_PROMPTS,
  WRITING_PROMPTS,
  type Cefr,
  type OpenPrompt,
  type QuizSkill,
  type Skill,
  type TestQuestion
} from '../content/level-test';
import { AiOffline } from '../components/Offline';
import { useOnline } from '../engine/network';
import { Icon, type IconName } from '../components/Icon';
import { MicButton } from '../components/MicButton';
import { Rich } from '../components/Rich';
import { SkillBars } from '../components/SkillBars';
import { api } from '../engine/api';
import { assessments, levelText, missingSkills, nextBlockLevel, openAssessment, overall, quizResult, skillLevels, startLevel, weakestSkill, type BlockScores } from '../engine/assessment';
import { shuffle } from '../engine/check';
import type { SkillAssessment } from '../engine/coach';
import { canRecord, useRecorder } from '../engine/recorder';
import { canSpeak, speak } from '../engine/speech';
import { recordMistakes, recordSkill, useStore } from '../engine/store';
import type { SkillResult } from '../engine/teacher-state';
import type { Nav } from '../App';
import { refreshDayPlan } from './Coach';

const PART: Record<Skill, { icon: IconName; text: string }> = {
  grammar: { icon: 'learn', text: 'QCM · 3 min' },
  vocab: { icon: 'book', text: 'QCM · 2 min' },
  reading: { icon: 'story', text: 'Textes courts · 4 min' },
  listening: { icon: 'headphones', text: 'Mets le son · 3 min' },
  writing: { icon: 'mail', text: 'Un message à écrire · 5 min' },
  speaking: { icon: 'mic', text: 'Deux questions au micro · 3 min' }
};

const isQuiz = (s: Skill): s is QuizSkill => s !== 'writing' && s !== 'speaking';

interface Missed {
  q: TestQuestion;
  level: Cefr;
}

export function Placement({ nav }: { nav: Nav }) {
  const { state, auth } = useStore();
  const online = useOnline();
  const open = openAssessment(state);
  // Le test en cours est figé à l'ouverture de l'écran ; « Refaire » en crée un nouveau.
  const [test, setTest] = useState(() => (open ? { id: open.id, form: open.form } : { id: `t${Date.now().toString(36)}`, form: assessments(state).length }));
  const [active, setActive] = useState<Skill | null>(null);
  const [last, setLast] = useState<{ skill: Skill; result: SkillResult; missed: Missed[] } | null>(null);
  const [skipped, setSkipped] = useState<Skill[]>([]);

  const here = state.assessments?.[test.id];
  const available = (k: Skill) => (k === 'listening' ? canSpeak() : k === 'writing' ? !!auth && online : k === 'speaking' ? !!auth && online && canRecord() : true);
  const missing = missingSkills(here);
  const next = missing.find((k) => available(k) && !skipped.includes(k));
  const previous = useMemo(() => {
    const older = assessments(state).filter((a) => a.id !== test.id);
    return skillLevels({ ...state, assessments: Object.fromEntries(older.map((a) => [a.id, a])) });
  }, [state, test.id]);

  const start = (k: Skill) => {
    setLast(null);
    setActive(k);
    window.scrollTo(0, 0);
  };
  const finishPart = (skill: Skill, result: SkillResult, missed: Missed[] = []) => {
    recordSkill(test.id, test.form, skill, result);
    refreshDayPlan();
    setActive(null);
    setLast({ skill, result, missed });
    window.scrollTo(0, 0);
  };
  const quit = () => setActive(null);

  if (active && isQuiz(active)) return <Quiz key={active} skill={active} form={test.form} start={startLevel(state, active)} onQuit={quit} onDone={(r, m) => finishPart(active, r, m)} />;
  if (active) {
    const prompts = active === 'writing' ? [WRITING_PROMPTS[test.form % WRITING_PROMPTS.length]] : SPEAKING_PROMPTS[test.form % SPEAKING_PROMPTS.length];
    return (
      <OpenPart
        key={active}
        prompts={prompts}
        onQuit={quit}
        onSkip={() => {
          setSkipped((x) => [...x, active]);
          setActive(null);
        }}
        onDone={(a) => {
          recordMistakes(a.errors, active === 'writing' ? 'ecrit' : 'oral');
          const base = a.level ? CEFR.indexOf(a.level) + 1 : 0;
          finishPart(active, { level: a.level, points: Math.min(5, base + (a.solid ? 0.5 : 0.1)), at: Date.now(), note: a.note });
        }}
      />
    );
  }

  const global = here ? overall(here.skills) : null;

  // Une partie vient de se terminer
  if (last && next) {
    return (
      <div className="page results">
        <div className="trophy"><Icon name="check" size={64} /></div>
        <span className="eyebrow">{SKILL_LABEL[last.skill]}</span>
        <p className="score-big">{last.result.level ?? '< A1'}</p>
        <p className="lead" style={{ maxWidth: 360 }}>
          {last.result.note || `Partie ${SKILLS.length - missing.length} sur ${SKILLS.length} terminée. C'est enregistré.`}
        </p>
        <div className="stack" style={{ width: '100%', gap: 10 }}>
          <button className="btn signature wide" onClick={() => start(next)}>Partie suivante : {SKILL_LABEL[next]}</button>
          <button className="btn wide" onClick={() => nav({ name: 'home' })}>Continuer plus tard</button>
        </div>
        <MissedList missed={last.missed} />
      </div>
    );
  }

  // Tout ce qui pouvait être fait est fait
  if (last && here) {
    const weak = weakestSkill(state);
    return (
      <div className="page results">
        <div className="trophy"><Icon name="target" size={64} /></div>
        <span className="eyebrow">Ton niveau global</span>
        <p className="score-big">{global?.level ?? '< A1'}</p>
        <p className="lead" style={{ maxWidth: 360 }}>
          {weak ? `Ce qui te freine le plus : ${SKILL_LABEL[weak].toLowerCase()}. Ton programme en tient compte dès aujourd'hui.` : "Ton programme est réglé sur ce niveau dès aujourd'hui."}
        </p>
        <div className="card"><SkillBars skills={here.skills} previous={previous} /></div>
        {last.result.note && <div className="card soft"><span className="eyebrow">{SKILL_LABEL[last.skill]}</span><p>{last.result.note}</p></div>}
        <p className="small muted">C'est une estimation, pas un diplôme. Prochain test dans un mois, avec d'autres questions.</p>
        <button className="btn signature wide" onClick={() => nav({ name: 'coach', id: 'plan' })}>Voir mon programme</button>
        <MissedList missed={last.missed} />
      </div>
    );
  }

  const started = !!here;
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'home' })} aria-label="Retour"><Icon name="arrow-left" size={20} /></button>
        <span className="tag ink">Test de niveau</span>
      </div>
      <div className="stack" style={{ gap: 6, marginTop: 6 }}>
        <h1>{started ? 'On continue ?' : 'Trouvons ton niveau'}</h1>
        <p className="lead">
          Six parties, de A1 à C1, environ 20 minutes en tout. Les questions s'adaptent à tes réponses, et tu peux t'arrêter entre deux parties.
        </p>
      </div>
      <div className="card test-parts">
        {SKILLS.map((k) => {
          const r = here?.skills[k];
          const ok = available(k);
          return (
            <button key={k} className="test-part" disabled={!ok || !!r} onClick={() => start(k)}>
              <Icon name={PART[k].icon} size={24} />
              <span className="grow">
                <strong>{SKILL_LABEL[k]}</strong>
                <span className="small muted">
                  {r ? 'Fait' : ok ? PART[k].text : k === 'listening' ? "Cet appareil n'a pas de voix anglaise" : auth && !online ? 'Il faut internet : corrigé par l’IA' : auth ? 'Micro indisponible ici' : 'Connecte-toi : corrigé par l’IA'}
                </span>
              </span>
              {r ? <span className="tag">{r.level ?? '< A1'}</span> : ok && <Icon name="arrow-right" size={18} />}
            </button>
          );
        })}
      </div>
      <p className="small muted">Pas de correction pendant une partie : touche « Je ne sais pas » plutôt que de deviner. Les explications arrivent à la fin.</p>
      {next ? (
        <button className="btn signature wide" onClick={() => start(next)}>{started ? `Continuer : ${SKILL_LABEL[next]}` : "C'est parti"}</button>
      ) : (
        <button className="btn signature wide" onClick={() => nav({ name: 'coach', id: 'level' })}>Voir mes résultats</button>
      )}
      {!started && !state.placement && <button className="link-btn center" onClick={() => nav({ name: 'grammar' })}>Passer et commencer au début</button>}
      {started && (
        <button className="link-btn center" onClick={() => { setTest({ id: `t${Date.now().toString(36)}`, form: assessments(state).length }); setSkipped([]); setLast(null); }}>
          Recommencer un test complet
        </button>
      )}
    </div>
  );
}

function MissedList({ missed }: { missed: Missed[] }) {
  if (!missed.length) return null;
  return (
    <details className="mistakes test-missed">
      <summary>{missed.length} question{missed.length > 1 ? 's' : ''} ratée{missed.length > 1 ? 's' : ''}, avec les explications</summary>
      {missed.map(({ q, level }) => (
        <div key={q.id} className="card soft">
          {q.audio && <p className="small">« {q.audio} »</p>}
          <p className="muted small">{level} · {q.prompt}</p>
          <p className="good">✓ {q.options[0]}</p>
          <div className="fb-box" style={{ background: 'var(--paper)' }}><Rich text={q.explain} /></div>
        </div>
      ))}
    </details>
  );
}

// ---------- QCM adaptatif ----------

const MAX_PLAYS = 2;

function Quiz({ skill, form, start, onQuit, onDone }: { skill: QuizSkill; form: number; start: Cefr; onQuit: () => void; onDone: (r: SkillResult, missed: Missed[]) => void }) {
  const { state } = useStore();
  const [level, setLevel] = useState<Cefr>(start);
  const [scores, setScores] = useState<BlockScores>({});
  const [pos, setPos] = useState(0);
  const [good, setGood] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [missed, setMissed] = useState<Missed[]>([]);
  const [plays, setPlays] = useState(0);
  const block = questionBlock(skill, level, form);
  const q = block[pos];
  const order = useMemo(() => shuffle(q.options.map((_, i) => i)), [q]);

  useEffect(() => setPlays(0), [q]);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const play = () => {
    if (!q.audio || plays >= MAX_PLAYS) return;
    speak(q.audio, { voice: state.settings.voice });
    setPlays(plays + 1);
  };

  const answer = (choice: number | null) => {
    window.speechSynthesis?.cancel();
    const ok = choice === 0;
    const total = good + (ok ? 1 : 0);
    const wrong = ok ? missed : [...missed, { q, level }];
    setMissed(wrong);
    setPicked(null);
    setAnswered(answered + 1);
    if (pos + 1 < block.length) {
      setGood(total);
      setPos(pos + 1);
      return;
    }
    const all = { ...scores, [level]: total };
    const next = nextBlockLevel(all, start);
    if (!next) return onDone(quizResult(all), wrong);
    setScores(all);
    setLevel(next);
    setPos(0);
    setGood(0);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= order.length) setPicked(order[n - 1]);
      else if (e.key === 'Enter' && picked !== null) {
        e.preventDefault();
        answer(picked);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn bare" onClick={onQuit} aria-label="Quitter"><Icon name="close" size={26} /></button>
        <div className="bar"><div className="bar-fill" style={{ width: `${Math.min(95, (answered / 12) * 100)}%` }} /></div>
        <span className="session-count">Q{answered + 1}</span>
      </header>
      <main className="session-body">
        <div className="session-tags">
          <span className="tag ink">Test · {SKILL_LABEL[skill]}</span>
        </div>
        {q.text && <div className="test-text" lang="en">{q.text}</div>}
        {q.audio && (
          <button className="btn ink big-listen" onClick={play} disabled={plays >= MAX_PLAYS}>
            <Icon name="speaker" size={24} /> {plays === 0 ? 'Écouter' : plays < MAX_PLAYS ? 'Réécouter (dernière fois)' : 'Écouté 2 fois'}
          </button>
        )}
        <div className="ex">
          <p className={q.text ? 'test-question' : 'ex-prompt'}>{q.prompt}</p>
          <div className="options" role="radiogroup" aria-label={q.prompt}>
            {order.map((i, n) => (
              <button key={i} type="button" role="radio" aria-checked={picked === i} className={`option ${picked === i ? 'selected' : ''}`} onClick={() => setPicked(i)}>
                <span className="kbd">{n + 1}</span>
                <span className="grow">{q.options[i]}</span>
              </button>
            ))}
          </div>
        </div>
      </main>
      <footer className="session-foot">
        <button className="btn ink wide" disabled={picked === null} onClick={() => answer(picked)}>Valider</button>
        <button className="btn wide" onClick={() => answer(null)}>Je ne sais pas</button>
      </footer>
    </div>
  );
}

// ---------- Écriture et oral ----------

function OpenPart({ prompts, onQuit, onSkip, onDone }: { prompts: OpenPrompt[]; onQuit: () => void; onSkip: () => void; onDone: (a: SkillAssessment) => void }) {
  const { auth } = useStore();
  const online = useOnline();
  const [pos, setPos] = useState(0);
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const p = prompts[pos];
  const oral = p.skill === 'speaking';
  const text = texts[p.id] ?? '';
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);

  const run = async (fn: (token: string) => Promise<void>) => {
    if (!auth) return setError("Connecte-toi (onglet Profil) : c'est l'IA qui évalue.");
    setBusy(true);
    setError(null);
    try {
      await fn(auth.token);
    } catch (e) {
      if (alive.current) setError((e as Error).message);
    } finally {
      if (alive.current) setBusy(false);
    }
  };

  const rec = useRecorder(
    (r) =>
      void run(async (token) => {
        const { transcript } = await api.transcribe(token, { audio: r.base64, mime: r.mime });
        if (!transcript.trim()) throw new Error("Je n'ai rien entendu. Rapproche-toi du micro et réessaie.");
        setTexts((t) => ({ ...t, [p.id]: transcript }));
      }),
    (m) => setError(m)
  );

  const next = () => {
    if (pos + 1 < prompts.length) return setPos(pos + 1);
    rec.release();
    void run(async (token) => {
      const { assessment } = await api.assess(token, { answers: prompts.map((x) => ({ promptId: x.id, text: texts[x.id] ?? '' })) });
      if (alive.current) onDone(assessment);
    });
  };

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn bare" onClick={() => { rec.release(); onQuit(); }} aria-label="Quitter"><Icon name="close" size={26} /></button>
        <div className="bar"><div className="bar-fill" style={{ width: `${((pos + (text ? 0.7 : 0.2)) / prompts.length) * 100}%` }} /></div>
        <span className="session-count">{pos + 1}/{prompts.length}</span>
      </header>
      <main className="session-body">
        <div className="session-tags"><span className="tag ink">Test · {SKILL_LABEL[p.skill]}</span></div>
        <p className="test-question" lang="en">{p.en}</p>
        <p>{p.brief}</p>
        <p className="hint"><Icon name="bulb" size={18} /> {p.hint}</p>
        {oral ? (
          text ? (
            <div className="card soft">
              <span className="eyebrow">J'ai entendu</span>
              <p lang="en">« {text} »</p>
              <button className="link-btn" style={{ alignSelf: 'flex-start' }} disabled={busy} onClick={() => setTexts((t) => ({ ...t, [p.id]: '' }))}>Réenregistrer</button>
            </div>
          ) : (
            <MicButton state={rec.state} seconds={rec.seconds} busy={busy} onToggle={rec.toggle} idleLabel="Touche pour répondre en anglais" busyLabel="J'écris ce que tu as dit…" />
          )
        ) : (
          <label className="field">
            Ton texte en anglais
            <textarea className="answer-box" rows={9} lang="en" autoCorrect="off" spellCheck={false} value={text} maxLength={2500} disabled={busy} onChange={(e) => setTexts((t) => ({ ...t, [p.id]: e.target.value }))} />
            <span className="help">{words} mot{words > 1 ? 's' : ''}</span>
          </label>
        )}
        {error && <p className="form-error" role="alert">{error}</p>}
        <AiOffline what="cette partie du test">Reste sur cet écran si tu as déjà répondu : tu pourras continuer dès que le réseau revient.</AiOffline>
      </main>
      <footer className="session-foot">
        <button className="btn ink wide" disabled={busy || !online || (oral ? !text : words < 5)} onClick={next}>
          {busy && text ? 'Évaluation en cours…' : pos + 1 < prompts.length ? 'Question suivante' : 'Terminer cette partie'}
        </button>
        <button className="btn wide" disabled={busy || rec.state === 'recording'} onClick={() => { rec.release(); onSkip(); }}>{oral ? 'Pas maintenant (je ne peux pas parler)' : 'Pas maintenant'}</button>
      </footer>
    </div>
  );
}
