import { useEffect, useMemo, useRef, useState } from 'react';
import { DIALOGUE_BY_ID, DIALOGUES, DICTATION_BY_ID, DICTATIONS } from '../content/listening';
import { LEVELS } from '../content/types';
import { Icon } from '../components/Icon';
import { Rich } from '../components/Rich';
import { mixOptions } from '../components/ExerciseView';
import { gradeAnswer, normalize } from '../engine/check';
import { isKnownWord } from '../engine/lexicon';
import { canSpeak, speak, speakLines, stopSpeech } from '../engine/speech';
import { AskButton } from '../components/Teacher';
import { logActivity, recordPractice, useStore } from '../engine/store';
import type { Nav } from '../App';
import { AccentPicker } from '../components/AccentPicker';
import { ACCENT_GUIDES } from '../content/accents';
import { ACCENT_INFO } from '../engine/accents';
import { Tabs, useTab } from '../components/Tabs';

const BEST_KEY = 'takeoff:listen-best';
const XP_ITEM = 10;

function bestScores(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}') as Record<string, number>;
  } catch {
    return {};
  }
}
export function saveBest(id: string, score: number) {
  const all = bestScores();
  all[id] = Math.max(all[id] ?? 0, score);
  try {
    localStorage.setItem(BEST_KEY, JSON.stringify(all));
  } catch {
    /* rien */
  }
}

function NoVoice() {
  return canSpeak() ? null : (
    <section className="card error">
      <p className="small">Ce navigateur ne sait pas lire à voix haute. Essaie avec Safari ou Chrome.</p>
    </section>
  );
}

export function Listen({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const best = bestScores();
  const levelIdx = LEVELS.indexOf(state.placement?.level ?? 'A1');
  const [tab, setTab] = useTab<'dict' | 'dial' | 'acc'>('listen', 'dict');
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'space', id: 'read' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">Écoute</span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Écouter<span className="hl">.</span>
        </h1>
        <p className="lead">Habitue ton oreille : écris ce que tu entends, puis comprends des petites conversations de bureau.</p>
      </div>
      <NoVoice />

      <Tabs label="Rubrique" value={tab} onChange={setTab} tabs={[{ id: 'dict', label: 'Dictées', count: DICTATIONS.length }, { id: 'dial', label: 'Mini-dialogues', count: DIALOGUES.length }, { id: 'acc', label: 'Accents' }]} />
      <p className="small muted">{tab === 'dict' ? "J'écoute une phrase, je l'écris." : tab === 'dial' ? 'J’écoute une petite conversation, je réponds à des questions.' : "J'apprends à reconnaître et à comprendre les quatre grands accents."}</p>
      {tab !== 'acc' && <AccentPicker />}

      {tab === 'dict' && (
      <div className="units">
        {DICTATIONS.map((d) => (
          <button key={d.id} className={`unit-card ${LEVELS.indexOf(d.level) === levelIdx ? 'next' : ''}`} onClick={() => nav({ name: 'dictation', id: d.id })}>
            <span className="unit-badge">
              <Icon name="headphones" size={22} />
            </span>
            <span className="unit-text">
              <strong>{d.title}</strong>
              <span>
                {d.level} · {d.items.length} phrases · {d.subtitle}
              </span>
            </span>
            {best[d.id] !== undefined ? <span className="tag soft">{best[d.id]}%</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
          </button>
        ))}
      </div>
      )}

      {tab === 'dial' && (
      <div className="units">
        {DIALOGUES.map((d) => (
          <button key={d.id} className="unit-card" onClick={() => nav({ name: 'dialogue', id: d.id })}>
            <span className="unit-badge" style={{ background: 'var(--lime)', color: 'var(--on-color)', border: 0 }}>
              <Icon name="chat" size={22} />
            </span>
            <span className="unit-text">
              <strong>{d.title}</strong>
              <span>
                {d.level} · {d.subtitle}
              </span>
            </span>
            {best[d.id] !== undefined ? <span className="tag soft">{best[d.id]}%</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
          </button>
        ))}
      </div>
      )}

      {tab === 'acc' && (
      <div className="units">
        {ACCENT_GUIDES.map((g) => (
          <button key={g.id} className="unit-card" onClick={() => nav({ name: 'accent', id: g.id })}>
            <span className="unit-badge">{ACCENT_INFO[g.id].short}</span>
            <span className="unit-text">
              <strong>{g.title}</strong>
              <span>
                {g.level} · {g.subtitle}
              </span>
            </span>
            {best[g.dialogue] !== undefined ? <span className="tag soft">{best[g.dialogue]}%</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
          </button>
        ))}
        <button className="unit-card" onClick={() => nav({ name: 'guess' })}>
          <span className="unit-badge" style={{ background: 'var(--lime)', color: 'var(--on-color)', border: 0 }}>
            <Icon name="game" size={22} />
          </span>
          <span className="unit-text">
            <strong>Quel accent ?</strong>
            <span>Jeu · écoute une phrase et devine d'où elle vient</span>
          </span>
          {best.guess !== undefined ? <span className="tag soft">{best.guess}%</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
        </button>
      </div>
      )}

      <section className="card soft">
        <div className="row">
          <Icon name="bulb" size={22} />
          <strong>Astuce</strong>
        </div>
        <p className="small muted">
          Mets des écouteurs. Pour une voix plus naturelle, choisis une voix « Premium » ou « Enhanced » dans Profil (sur iPhone : Réglages, Accessibilité, Contenu énoncé, Voix, Anglais).
        </p>
      </section>
    </div>
  );
}

/** Mots manquants ou en trop, pour montrer où ça coince. */
function diffWords(given: string, expected: string): { w: string; ok: boolean }[] {
  const g = new Set(normalize(given).split(' '));
  return expected.split(/\s+/).map((w) => ({ w, ok: g.has(normalize(w)) }));
}

export function Dictation({ id, nav }: { id: string; nav: Nav }) {
  const set = DICTATION_BY_ID[id];
  const { state } = useStore();
  const [pos, setPos] = useState(0);
  const [text, setText] = useState('');
  const [checked, setChecked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [plays, setPlays] = useState(0);
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const item = set?.items[pos];

  const play = (slow = false) => {
    if (!item) return;
    speak(item.en, { voice: state.settings.voice, rate: slow ? 0.65 : 0.95 });
    setPlays((n) => n + 1);
    inputRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (item && !done) {
      const t = setTimeout(() => play(), 400);
      return () => clearTimeout(t);
    }
  }, [pos, done]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!set) return <div className="page"><p>Dictée introuvable.</p></div>;

  if (done || !item) {
    const pct = Math.round((score / set.items.length) * 100);
    return (
      <div className="page results">
        <div className={`trophy ${pct >= 80 ? '' : 'soft'}`}>
          <Icon name={pct >= 80 ? 'trophy' : 'target'} size={64} />
        </div>
        <h1>{pct >= 80 ? 'Belle oreille !' : 'On continue !'}</h1>
        <p className="score-big">
          {pct}
          <span>&nbsp;%</span>
        </p>
        <p className="lead">{score}/{set.items.length} phrases justes du premier coup.</p>
        <div className="stack" style={{ width: '100%', gap: 10 }}>
          <button className="btn signature wide" onClick={() => { setPos(0); setScore(0); setDone(false); setText(''); setChecked(null); }}>Recommencer</button>
          <button className="btn wide" onClick={() => nav({ name: 'listen' })}>Retour à l'écoute</button>
        </div>
      </div>
    );
  }

  const grade = gradeAnswer(text, [item.en, ...(item.accept ?? [])], isKnownWord);
  const check = () => {
    if (checked !== null || !text.trim()) return;
    const ok = grade !== 'wrong';
    setChecked(ok);
    recordPractice(ok, ok ? XP_ITEM : 0);
    if (ok) setScore((s) => s + 1);
  };

  const next = () => {
    if (pos + 1 >= set.items.length) {
      saveBest(set.id, Math.round(((score) / set.items.length) * 100));
      logActivity(`dictation:${set.id}`);
      setDone(true);
    } else {
      setPos(pos + 1);
      setText('');
      setChecked(null);
      setPlays(0);
    }
  };

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn bare" onClick={() => { stopSpeech(); nav({ name: 'listen' }); }} aria-label="Quitter">
          <Icon name="close" size={26} />
        </button>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${Math.round((pos / set.items.length) * 100)}%` }} />
        </div>
        <span className="session-count">
          {pos + 1}/{set.items.length}
        </span>
      </header>
      <main className="session-body">
        <div className="session-tags">
          <span className="tag blue">Dictée</span>
          <span className="tag outline">{set.title}</span>
        </div>
        <p className="muted">Écoute et écris la phrase en anglais.</p>
        <div className="row center" style={{ gap: 12 }}>
          <button className="btn ink" onClick={() => play()}>
            <Icon name="speaker" size={22} /> Écouter
          </button>
          <button className="btn" onClick={() => play(true)}>
            Plus lentement
          </button>
        </div>
        {plays > 2 && checked === null && <p className="small muted center">Écouté {plays} fois. Pas de souci, c'est fait pour ça.</p>}
        {item.tip && checked === null && plays > 1 && (
          <p className="hint">
            <Icon name="bulb" size={18} /> {item.tip}
          </p>
        )}
        <textarea
          ref={inputRef}
          className={`answer-box ${checked === null ? '' : checked ? 'correct' : 'wrong'}`}
          rows={2}
          lang="en"
          autoCapitalize="sentences"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Ce que tu entends…"
          value={text}
          disabled={checked !== null}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              if (checked === null) check();
              else next();
            }
          }}
        />
      </main>
      {checked === null ? (
        <footer className="session-foot">
          <button className="btn ink wide" disabled={!text.trim()} onClick={check}>
            Vérifier
          </button>
          <button className="btn wide" onClick={() => { setText(''); setChecked(false); recordPractice(false, 0); }}>
            Je n'y arrive pas
          </button>
        </footer>
      ) : (
        <footer className={`feedback ${checked ? 'ok' : 'ko'}`} role="status" aria-live="polite">
          <div className="feedback-inner">
            <p className="fb-title">
              <Icon name={checked ? 'check' : 'cross'} size={30} /> {checked ? 'Exact !' : 'Pas tout à fait'}
            </p>
            <p className="fb-answer">
              <span className="grow">
                {checked
                  ? item.en
                  : diffWords(text, item.en).map((x, i) => (
                      <span key={i} style={x.ok ? undefined : { color: 'var(--vermillon)', fontWeight: 800, textDecoration: 'underline' }}>
                        {x.w}{' '}
                      </span>
                    ))}
              </span>
            </p>
            {checked && grade === 'spelling' && <p className="small">Attention à l'orthographe : tu as écrit « {text} ».</p>}
            <p className="small muted">{item.fr}</p>
            {!checked && <p className="small">Les mots soulignés sont ceux que tu as ratés ou mal écrits. Réécoute en lisant la phrase.</p>}
            <AskButton context={{ title: item.en, text: `Dictée. Phrase lue : ${item.en} (${item.fr})\nCe que Luc a écrit : ${text || '(rien)'}` }} />
            <div className="fb-actions">
              <button className="btn" onClick={() => speak(item.en, { voice: state.settings.voice, rate: 0.8 })}>
                <Icon name="speaker" size={20} /> Réécouter
              </button>
              <button className="btn ink" onClick={next} autoFocus>
                Continuer
              </button>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export function DialogueScreen({ id, nav }: { id: string; nav: Nav }) {
  const d = DIALOGUE_BY_ID[id];
  const { state } = useStore();
  const [playing, setPlaying] = useState(-1);
  const [plays, setPlays] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showText, setShowText] = useState(false);
  const stopRef = useRef<() => void>(() => {});

  useEffect(() => () => stopRef.current(), []);
  const score = useMemo(() => (d ? d.questions.filter((q, i) => answers[i] === q.answer).length : 0), [answers, d]);

  const orders = useMemo(() => (d ? d.questions.map((q) => mixOptions(q.options)) : []), [d]);

  if (!d) return <div className="page"><p>Dialogue introuvable.</p></div>;

  const play = (slow = false) => {
    stopRef.current();
    setPlays((n) => n + 1);
    stopRef.current = speakLines(d.lines, { voice: state.settings.voice, accents: d.accents, rate: slow ? 0.75 : 0.95, onLine: setPlaying });
  };

  const submit = () => {
    setSubmitted(true);
    setShowText(true);
    const pct = Math.round((score / d.questions.length) * 100);
    saveBest(d.id, pct);
    logActivity(`dialogue:${d.id}`);
    recordPractice(pct >= 67, score * XP_ITEM);
  };

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => { stopRef.current(); nav(d.accents ? { name: 'accent', id: d.accents.A } : { name: 'listen' }); }} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">
          Dialogue · {d.level}
        </span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>{d.title}</h1>
        <p className="lead">{d.subtitle}. Écoute sans lire (deux fois si besoin), puis réponds aux questions.</p>
      </div>
      <NoVoice />

      <section className="card dark">
        <div className="row" style={{ gap: 10 }}>
          {playing >= 0 ? (
            <button className="btn signature" onClick={() => stopRef.current()}>
              Stop
            </button>
          ) : (
            <button className="btn signature" onClick={() => play()}>
              <Icon name="speaker" size={22} /> {plays ? 'Réécouter' : 'Écouter le dialogue'}
            </button>
          )}
          <button className="btn" style={{ background: 'var(--card)', color: 'var(--ink)' }} onClick={() => play(true)} disabled={playing >= 0}>
            Lentement
          </button>
        </div>
        {playing >= 0 && <p className="muted">{d.lines[playing].name} parle…</p>}
      </section>

      <section className="stack">
        <h3 className="section-title">Questions</h3>
        {d.questions.map((q, qi) => (
          <div key={qi} className="card">
            <strong>{q.prompt}</strong>
            <div className="options">
              {orders[qi].map((oi, pos) => {
                const o = q.options[oi];
                const sel = answers[qi] === oi;
                const cls = `option ${sel ? 'selected' : ''} ${submitted && oi === q.answer ? 'correct' : ''} ${submitted && sel && oi !== q.answer ? 'wrong' : ''}`;
                return (
                  <button key={oi} type="button" className={cls} disabled={submitted} onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}>
                    <span className="kbd">{pos + 1}</span>
                    <span className="grow">{o}</span>
                    {submitted && oi === q.answer && <Icon name="check" />}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <div className="fb-box">
                <Rich text={q.explain} />
              </div>
            )}
          </div>
        ))}
      </section>

      {!submitted ? (
        <button className="btn ink wide" disabled={Object.keys(answers).length < d.questions.length} onClick={submit}>
          Valider mes réponses
        </button>
      ) : (
        <section className="card success">
          <strong>
            {score}/{d.questions.length} bonnes réponses
          </strong>
          <button className="btn sm" style={{ alignSelf: 'flex-start' }} onClick={() => { setAnswers({}); setSubmitted(false); setShowText(false); }}>
            Recommencer
          </button>
        </section>
      )}

      <button className="link-btn center" onClick={() => setShowText((v) => !v)}>
        {showText ? 'Masquer le texte' : 'Voir le texte (après avoir écouté !)'}
      </button>
      {showText && (
        <ul className="examples">
          {d.lines.map((l, i) => (
            <li key={i} className="example" style={playing === i ? { outline: '2px solid var(--blue-text)' } : undefined}>
              <span className="grow">
                <span className="en">
                  <b>{l.name} :</b> {l.en}
                </span>
                <span className="fr">{l.fr}</span>
              </span>
              <button type="button" className="speak" aria-label="Écouter" onClick={() => speak(l.en, { voice: state.settings.voice, accent: d.accents?.[l.who] })}>
                <Icon name="speaker" size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
