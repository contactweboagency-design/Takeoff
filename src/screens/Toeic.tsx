import { useEffect, useRef, useState } from 'react';
import { UNIT_BY_ID } from '../content';
import {
  countQuestions, isListening, LISTENING_SECONDS, listeningBlocks, MOCKS, PART_INFO, PARTS, READING_SECONDS, readingBlocks, scoreExam, toeicLevel, TRAINING,
  type MockExam, type Part, type ToeicBlock, type ToeicLine
} from '../content/toeic';
import { SCENES } from '../content/toeic/scenes';
import { Confetti, CountUp } from '../components/Celebrations';
import { Icon } from '../components/Icon';
import { QuestionCard } from '../components/QuestionCard';
import { Tabs, useTab } from '../components/Tabs';
import { canSpeak, speakLines } from '../engine/speech';
import { logActivity, recordGame, recordPractice, useStore } from '../engine/store';
import type { Nav } from '../App';

const partKey = (p: Part) => `toeic:part${p}`;
const examKey = (id: string) => `toeic:${id}`;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const audioOnly = (b: ToeicBlock) => b.part <= 2 && canSpeak();

// ---------- Épreuve en cours (gardée sur l'appareil pour pouvoir reprendre) ----------

interface Run {
  section: 'listening' | 'break' | 'reading';
  pos: number;
  answers: Record<string, number>;
  /** Secondes restantes dans la section. */
  left: number;
  /** Blocs dont l'audio a déjà été lancé (une seule écoute). */
  heard: string[];
}
const freshRun = (): Run => ({ section: 'listening', pos: 0, answers: {}, left: LISTENING_SECONDS, heard: [] });
const runKey = (id: string) => `takeoff:toeic-run:${id}`;
function loadRun(id: string): Run | null {
  try {
    const r = JSON.parse(localStorage.getItem(runKey(id)) ?? 'null') as Run | null;
    return r && r.answers && typeof r.left === 'number' ? r : null;
  } catch {
    return null;
  }
}
function saveRun(id: string, r: Run | null) {
  try {
    if (r) localStorage.setItem(runKey(id), JSON.stringify(r));
    else localStorage.removeItem(runKey(id));
  } catch {
    /* stockage plein : l'épreuve continue sans reprise possible */
  }
}

// ---------- Support d'un bloc : image, audio, textes ----------

/** Ce que la voix lit : l'audio du bloc, puis les choix quand ils ne sont pas écrits (parties 1 et 2). */
function spoken(b: ToeicBlock): ToeicLine[] {
  const choices: ToeicLine[] = b.part <= 2 ? b.questions[0].options.map((o, i) => ({ who: 'B', name: 'ABCD'[i], en: `${'ABCD'[i]}. ${o}` })) : [];
  return [...(b.lines ?? []), ...choices];
}

function Audio({ block, voice, once, used, onPlay }: { block: ToeicBlock; voice?: string; once: boolean; used: boolean; onPlay: () => void }) {
  const [playing, setPlaying] = useState(false);
  const stop = useRef<() => void>(() => {});
  useEffect(() => () => stop.current(), []);
  if (!canSpeak()) return <p className="card error small">Ce navigateur ne lit pas à voix haute : le texte s'affiche à la place.</p>;
  const play = (rate: number) => {
    onPlay();
    setPlaying(true);
    stop.current = speakLines(spoken(block), { voice, rate, onLine: (i) => { if (i < 0) setPlaying(false); } });
  };
  return (
    <section className="card dark">
      {playing ? (
        <p className="row"><Icon name="speaker" size={24} /> Écoute bien…</p>
      ) : used && once ? (
        <p className="muted">Audio déjà joué : une seule écoute, comme le jour J.</p>
      ) : (
        <div className="row">
          <button className="btn signature" onClick={() => play(0.95)}>
            <Icon name="speaker" size={22} /> {used ? 'Réécouter' : 'Lancer l’audio'}
          </button>
          {!once && <button className="btn on-dark" onClick={() => play(0.75)}>Lentement</button>}
        </div>
      )}
      {!playing && !used && block.part >= 3 && <p className="muted small">Lis d'abord les questions : tu sauras quoi écouter.</p>}
    </section>
  );
}

function Support({ block, transcript }: { block: ToeicBlock; transcript: boolean }) {
  return (
    <>
      {block.scene && <div className="toeic-scene" role="img" aria-label="Image à décrire" dangerouslySetInnerHTML={{ __html: `<svg viewBox="0 0 320 200">${SCENES[block.scene]}</svg>` }} />}
      {block.docs?.map((d, i) => (
        <article key={i} className="reader toeic-doc">
          <span className="eyebrow">{d.kind}</span>
          {d.title && <h3 lang="en">{d.title}</h3>}
          <div lang="en">{d.body.map((p, j) => <p key={j}>{p}</p>)}</div>
        </article>
      ))}
      {transcript && block.lines && (
        <div className="card soft" lang="en">
          <span className="eyebrow" lang="fr">Transcription</span>
          {block.lines.map((l, i) => <p key={i} className="small">{block.part === 3 && <b>{l.name}: </b>}{l.en}</p>)}
        </div>
      )}
    </>
  );
}

function Questions({ block, answers, revealed, onAnswer }: { block: ToeicBlock; answers: Record<string, number>; revealed: boolean; onAnswer: (id: string, i: number) => void }) {
  return (
    <>
      {block.questions.map((x) => (
        <QuestionCard key={x.id} prompt={x.prompt} options={x.options} answer={x.answer} explain={x.explain} selected={answers[x.id]} revealed={revealed} audioOnly={audioOnly(block)} onSelect={(i) => onAnswer(x.id, i)} />
      ))}
    </>
  );
}

function BackBar({ onBack, tag }: { onBack: () => void; tag: string }) {
  return (
    <div className="lesson-top">
      <button className="icon-btn" onClick={onBack} aria-label="Retour"><Icon name="arrow-left" size={20} /></button>
      <span className="tag outline">{tag}</span>
    </div>
  );
}

// ---------- Accueil TOEIC ----------

export function Toeic({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const [tab, setTab] = useTab<'train' | 'exam'>('toeic', 'train');
  const best = Math.max(0, ...MOCKS.map((m) => state.games?.[examKey(m.id)]?.best ?? 0));
  return (
    <div className="page">
      <BackBar onBack={() => nav({ name: 'space', id: 'read' })} tag={best ? `Meilleur score : ${best}/990` : 'Listening & Reading'} />
      <div className="stack" style={{ gap: 6 }}>
        <h1>TOEIC<span className="hl">.</span></h1>
        <p className="lead">Comprends chaque partie, puis passe un examen blanc en conditions réelles.</p>
      </div>
      <Tabs label="Rubrique" value={tab} onChange={setTab} tabs={[{ id: 'train', label: 'Entraînement' }, { id: 'exam', label: 'Examens blancs', count: MOCKS.length }]} />
      {tab === 'train' && (
        <div className="units">
          {PARTS.map((p) => {
            const b = state.games?.[partKey(p)]?.best;
            return (
              <button key={p} className={`unit-card ${b !== undefined && b >= 80 ? 'done' : ''}`} onClick={() => nav({ name: 'toeic-part', id: String(p) })}>
                <span className="unit-badge">{p}</span>
                <span className="unit-text">
                  <strong>{PART_INFO[p].title}</strong>
                  <span>{isListening(p) ? 'Écoute' : 'Lecture'} · {countQuestions(TRAINING.filter((x) => x.part === p))} questions corrigées</span>
                </span>
                {b !== undefined ? <span className="tag soft">{b} %</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
              </button>
            );
          })}
        </div>
      )}
      {tab === 'exam' && (
        <>
          <div className="units">
            {MOCKS.map((m) => {
              const b = state.games?.[examKey(m.id)]?.best;
              return (
                <button key={m.id} className="unit-card" onClick={() => nav({ name: 'toeic-exam', id: m.id })}>
                  <span className="unit-badge"><Icon name="timer" size={24} /></span>
                  <span className="unit-text">
                    <strong>{m.title}</strong>
                    <span>{loadRun(m.id) ? 'En pause, à reprendre' : `${countQuestions(m.blocks)} questions · ${(LISTENING_SECONDS + READING_SECONDS) / 60} min · ${m.subtitle}`}</span>
                  </span>
                  {b !== undefined ? <span className="tag soft">{b}/990</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
                </button>
              );
            })}
          </div>
          <section className="card soft">
            <div className="row"><Icon name="bulb" size={22} /><strong>Le vrai test</strong></div>
            <p className="small muted">
              Il existe en version classique (200 questions, 2 h) et en version courte (90 questions, environ 1 h). Ces examens blancs suivent la durée de la version courte. Les questions sont originales et la note sur 990 est une estimation.
            </p>
          </section>
        </>
      )}
    </div>
  );
}

// ---------- Entraînement par partie ----------

export function ToeicPart({ id, nav }: { id: string; nav: Nav }) {
  const { state } = useStore();
  const part = PARTS.find((p) => String(p) === id);
  const [pos, setPos] = useState(-1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState(false);
  const [used, setUsed] = useState(false);
  const top = useRef<HTMLElement>(null);
  const back = () => nav({ name: 'toeic' });
  if (!part) return <div className="page"><p>Partie introuvable.</p><button className="btn" onClick={back}>Retour</button></div>;

  const info = PART_INFO[part];
  const list = TRAINING.filter((b) => b.part === part);
  const total = countQuestions(list);
  const correct = list.flatMap((b) => b.questions).filter((x) => answers[x.id] === x.answer).length;
  const go = (n: number) => {
    setPos(n);
    setRevealed(false);
    setUsed(false);
    top.current?.scrollTo(0, 0);
  };

  if (pos < 0) {
    return (
      <div className="page">
        <BackBar onBack={back} tag={`Partie ${part}`} />
        <div className="stack" style={{ gap: 6 }}>
          <h1>{info.title}</h1>
          <p className="lead">{info.what}</p>
        </div>
        <section className="card raised">
          <span className="eyebrow">La stratégie</span>
          <ul className="checks">{info.tips.map((t) => <li key={t}><Icon name="bulb" /> <span>{t}</span></li>)}</ul>
        </section>
        <button className="btn signature wide" onClick={() => { setAnswers({}); go(0); }}>S'entraîner · {total} questions</button>
      </div>
    );
  }

  if (pos >= list.length) {
    const pct = Math.round((correct / total) * 100);
    const next = PARTS[PARTS.indexOf(part) + 1];
    return (
      <div className="page results">
        {pct >= 80 && <Confetti />}
        <div className={`trophy ${pct >= 80 ? '' : 'soft'}`}><Icon name={pct >= 80 ? 'trophy' : 'target'} size={64} /></div>
        <h1>{pct >= 80 ? 'Partie maîtrisée !' : 'Encore un effort !'}</h1>
        <p className="score-big"><CountUp value={pct} /><span>&nbsp;%</span></p>
        <p className="lead">{correct}/{total} bonnes réponses.</p>
        <div className="stack" style={{ width: '100%', gap: 10 }}>
          {next && <button className="btn signature wide" onClick={() => nav({ name: 'toeic-part', id: String(next) })}>Partie {next} : {PART_INFO[next].title}</button>}
          <button className="btn wide" onClick={() => { setAnswers({}); go(0); }}>Recommencer</button>
          <button className="btn wide" onClick={back}>Retour au TOEIC</button>
        </div>
      </div>
    );
  }

  const block = list[pos];
  const ready = block.questions.every((x) => answers[x.id] !== undefined);
  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn bare" onClick={() => go(-1)} aria-label="Quitter"><Icon name="close" size={26} /></button>
        <div className="bar"><div className="bar-fill" style={{ width: `${Math.round((pos / list.length) * 100)}%` }} /></div>
        <span className="session-count">{pos + 1}/{list.length}</span>
      </header>
      <main className="session-body" ref={top}>
        {isListening(part) && <Audio key={block.id} block={block} voice={state.settings.voice} once={false} used={used} onPlay={() => setUsed(true)} />}
        <Support block={block} transcript={revealed || !canSpeak()} />
        <Questions block={block} answers={answers} revealed={revealed} onAnswer={(q, i) => setAnswers((a) => ({ ...a, [q]: i }))} />
      </main>
      <footer className="session-foot">
        {revealed ? (
          <button
            className="btn ink wide"
            onClick={() => {
              if (pos + 1 === list.length) {
                recordGame(partKey(part), Math.round((correct / total) * 100));
                logActivity(partKey(part));
              }
              go(pos + 1);
            }}
          >
            Continuer
          </button>
        ) : (
          <button
            className="btn ink wide"
            disabled={!ready}
            onClick={() => {
              for (const x of block.questions) recordPractice(answers[x.id] === x.answer, answers[x.id] === x.answer ? 10 : 0);
              setRevealed(true);
            }}
          >
            Valider
          </button>
        )}
      </footer>
    </div>
  );
}

// ---------- Examen blanc ----------

export function ToeicExam({ id, nav }: { id: string; nav: Nav }) {
  const exam = MOCKS.find((m) => m.id === id);
  if (!exam) return <div className="page"><p>Examen introuvable.</p><button className="btn" onClick={() => nav({ name: 'toeic' })}>Retour</button></div>;
  return <ExamFlow key={exam.id} exam={exam} nav={nav} />;
}

function ExamFlow({ exam, nav }: { exam: MockExam; nav: Nav }) {
  const { state } = useStore();
  const [run, setRun] = useState<Run | null>(null);
  const [paused, setPaused] = useState<Run | null>(() => loadRun(exam.id));
  const [final, setFinal] = useState<Record<string, number> | null>(null);
  const top = useRef<HTMLElement>(null);
  const back = () => nav({ name: 'toeic' });

  const active = !!run && run.section !== 'break';
  const change = (fn: (r: Run) => Run) => setRun((r) => (r ? fn(r) : r));

  // Chrono : calculé sur l'heure réelle, pour rester juste si l'onglet ralentit.
  useEffect(() => {
    if (!active) return;
    let last = Date.now();
    const t = setInterval(() => {
      const gone = Math.floor((Date.now() - last) / 1000);
      if (gone < 1) return;
      last += gone * 1000;
      change((r) => ({ ...r, left: Math.max(0, r.left - gone) }));
    }, 250);
    return () => clearInterval(t);
  }, [active, run?.section]);

  useEffect(() => {
    if (run) saveRun(exam.id, run);
  }, [run, exam.id]);

  const finish = (answers: Record<string, number>) => {
    const s = scoreExam(exam.blocks, answers);
    for (const x of exam.blocks.flatMap((b) => b.questions)) recordPractice(answers[x.id] === x.answer, answers[x.id] === x.answer ? 5 : 0);
    recordGame(examKey(exam.id), s.total);
    logActivity(examKey(exam.id));
    saveRun(exam.id, null);
    setPaused(null);
    setRun(null);
    setFinal(answers);
    window.scrollTo(0, 0);
  };
  const endSection = () => {
    if (!run) return;
    if (run.section === 'listening') setRun({ ...run, section: 'break', pos: 0, left: READING_SECONDS });
    else if (run.section === 'reading') finish(run.answers);
  };

  useEffect(() => {
    if (active && run?.left === 0) endSection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, run?.left]);

  if (final) return <ExamResults exam={exam} answers={final} nav={nav} onRetry={() => { setFinal(null); setRun(freshRun()); }} />;

  if (!run) {
    return (
      <div className="page">
        <BackBar onBack={back} tag={`${countQuestions(exam.blocks)} questions`} />
        <div className="stack" style={{ gap: 6 }}>
          <h1>{exam.title}</h1>
          <p className="lead">Environ une heure, comme la version courte du TOEIC. Mets des écouteurs et choisis un endroit calme.</p>
        </div>
        <ul className="card raised checks">
          <li><Icon name="headphones" /> <span>Écoute : {countQuestions(listeningBlocks(exam.blocks))} questions, {LISTENING_SECONDS / 60} minutes. Chaque audio passe une seule fois.</span></li>
          <li><Icon name="book" /> <span>Lecture : {countQuestions(readingBlocks(exam.blocks))} questions, {READING_SECONDS / 60} minutes. Tu peux revenir en arrière.</span></li>
          <li><Icon name="bulb" /> <span>Réponds toujours, même au hasard : une erreur ne retire pas de points.</span></li>
          <li><Icon name="timer" /> <span>Si tu quittes, le chrono s'arrête et tu peux reprendre sur cet appareil.</span></li>
        </ul>
        {!canSpeak() && <p className="card error small">Ce navigateur ne lit pas à voix haute. Pour un vrai examen blanc, utilise Safari ou Chrome.</p>}
        {paused && <button className="btn signature wide" onClick={() => setRun(paused)}>Reprendre · {clock(paused.left)} restantes</button>}
        <button className={`btn wide ${paused ? '' : 'signature'}`} onClick={() => setRun(freshRun())}>{paused ? 'Recommencer à zéro' : 'Commencer'}</button>
      </div>
    );
  }

  const leave = () => {
    setPaused(run);
    setRun(null);
  };

  if (run.section === 'break') {
    return (
      <div className="page results">
        <div className="trophy"><Icon name="check" size={64} /></div>
        <h1>Écoute terminée</h1>
        <p className="lead">Respire un coup. Le chrono de la lecture démarre quand tu es prêt : {READING_SECONDS / 60} minutes.</p>
        <button className="btn signature wide" onClick={() => setRun({ ...run, section: 'reading' })}>Commencer la lecture</button>
        <button className="btn wide" onClick={leave}>Continuer plus tard</button>
      </div>
    );
  }

  const listening = run.section === 'listening';
  const list = listening ? listeningBlocks(exam.blocks) : readingBlocks(exam.blocks);
  const block = list[Math.min(run.pos, list.length - 1)];
  const firstNo = countQuestions(list.slice(0, run.pos)) + 1;
  const lastNo = firstNo + block.questions.length - 1;
  const total = countQuestions(list);
  const answered = list.flatMap((b) => b.questions).filter((x) => run.answers[x.id] !== undefined).length;
  const isLast = run.pos === list.length - 1;
  const go = (n: number) => {
    change((r) => ({ ...r, pos: n }));
    top.current?.scrollTo(0, 0);
  };
  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn bare" onClick={leave} aria-label="Mettre en pause"><Icon name="close" size={26} /></button>
        <div className="bar"><div className="bar-fill" style={{ width: `${Math.round((run.pos / list.length) * 100)}%` }} /></div>
        <span className={`session-count timer ${run.left <= 120 ? 'hurry' : ''}`} role="timer" aria-label={`Temps restant ${clock(run.left)}`}>{clock(run.left)}</span>
      </header>
      <main className="session-body" ref={top}>
        <div className="session-tags">
          <span className="tag ink">Partie {block.part}</span>
          <span className="tag outline">{firstNo === lastNo ? `Question ${firstNo}` : `Questions ${firstNo} à ${lastNo}`} / {total}</span>
        </div>
        {listening && <Audio key={block.id} block={block} voice={state.settings.voice} once used={run.heard.includes(block.id)} onPlay={() => change((r) => ({ ...r, heard: [...r.heard, block.id] }))} />}
        <Support block={block} transcript={listening && !canSpeak()} />
        <Questions block={block} answers={run.answers} revealed={false} onAnswer={(q, i) => change((r) => ({ ...r, answers: { ...r.answers, [q]: i } }))} />
      </main>
      <footer className="session-foot">
        {isLast && answered < total && <p className="small muted center">{total - answered} question{total - answered > 1 ? 's' : ''} sans réponse. Réponds au hasard plutôt que de laisser vide.</p>}
        <div className="row" style={{ flexWrap: 'nowrap' }}>
          {!listening && run.pos > 0 && <button className="btn" onClick={() => go(run.pos - 1)}>Avant</button>}
          <button className="btn ink wide" onClick={() => (isLast ? endSection() : go(run.pos + 1))}>
            {!isLast ? 'Suivant' : listening ? 'Terminer l’écoute' : 'Terminer l’examen'}
          </button>
        </div>
      </footer>
    </div>
  );
}

function ExamResults({ exam, answers, nav, onRetry }: { exam: MockExam; answers: Record<string, number>; nav: Nav; onRetry: () => void }) {
  const s = scoreExam(exam.blocks, answers);
  const wrong = exam.blocks.filter((b) => b.questions.some((x) => answers[x.id] !== x.answer));
  const [part, setPart] = useState<Part | null>(() => wrong[0]?.part ?? null);
  const units = [...new Set(wrong.flatMap((b) => b.questions.filter((x) => answers[x.id] !== x.answer && x.unitId).map((x) => x.unitId!)))].slice(0, 4);
  return (
    <div className="page">
      <BackBar onBack={() => nav({ name: 'toeic' })} tag={exam.title} />
      <section className="card dark center">
        <span className="eyebrow" style={{ color: 'var(--on-dark)' }}>Score estimé</span>
        <p className="score-big"><CountUp value={s.total} /><span style={{ fontSize: '1.4rem', letterSpacing: 0 }}>&nbsp;/ 990</span></p>
        <p className="muted">Écoute {s.listening}/495 · Lecture {s.reading}/495</p>
        <p>Niveau européen : <b>{toeicLevel(s)}</b></p>
      </section>
      <section className="card">
        <h3>Par partie</h3>
        <div className="level-bars">
          {PARTS.map((p) => (
            <div key={p} className="toeic-bar">
              <span>{p}. {PART_INFO[p].title}</span>
              <div className="bar"><div className="bar-fill" style={{ width: `${Math.round((s.byPart[p].ok / s.byPart[p].total) * 100)}%` }} /></div>
              <span>{s.byPart[p].ok}/{s.byPart[p].total}</span>
            </div>
          ))}
        </div>
      </section>
      {units.length > 0 && (
        <section className="stack">
          <h3 className="section-title">Les leçons à revoir</h3>
          {units.map((u) => (
            <button key={u} className="memo-item" onClick={() => nav({ name: 'unit', id: u })}>
              <span className="tag outline">{UNIT_BY_ID[u].level}</span>
              <strong>{UNIT_BY_ID[u].title}</strong>
              <Icon name="arrow-right" size={18} />
            </button>
          ))}
        </section>
      )}
      {part && (
        <section className="stack">
          <h3 className="section-title">Tes erreurs, expliquées</h3>
          <Tabs label="Partie" value={String(part)} onChange={(p) => setPart(Number(p) as Part)} tabs={PARTS.filter((p) => wrong.some((b) => b.part === p)).map((p) => ({ id: String(p), label: `P${p}` }))} />
          {wrong.filter((b) => b.part === part).map((b) => (
            <details key={b.id} className="card soft">
              <summary>{b.docs ? (b.docs[0].title ?? b.docs[0].kind) : (b.lines?.[0].en ?? (b.scene ? 'Image' : b.questions[0].prompt))}</summary>
              <div className="stack" style={{ marginTop: 12 }}>
                <Support block={b} transcript />
                <Questions block={b} answers={answers} revealed onAnswer={() => {}} />
              </div>
            </details>
          ))}
        </section>
      )}
      <button className="btn wide" onClick={onRetry}>Refaire cet examen</button>
      <button className="btn wide" onClick={() => nav({ name: 'toeic' })}>Retour au TOEIC</button>
    </div>
  );
}
