import { useEffect, useRef, useState } from 'react';
import { useOnline } from '../engine/network';
import { Icon } from '../components/Icon';
import { MicButton } from '../components/MicButton';
import { SpeakButton } from '../components/SpeakButton';
import { AskButton } from '../components/Teacher';
import { api } from '../engine/api';
import { gradeAnswer, normalize } from '../engine/check';
import { isKnownWord } from '../engine/lexicon';
import { canRecord, useRecorder } from '../engine/recorder';
import { getSnapshot, logActivity, reviewMistake, useStore } from '../engine/store';
import { dueMistakes, type MistakeEntry } from '../engine/teacher-state';
import type { Nav } from '../App';

const SIZE = 10;

/** Les fautes dues, ou à défaut les moins bien connues. */
function batch(): MistakeEntry[] {
  const m = getSnapshot().state.mistakes;
  const due = dueMistakes(m);
  const list = due.length ? due : Object.values(m ?? {}).filter((e) => e.card.box >= 0).sort((a, b) => a.card.box - b.card.box || a.card.due - b.card.due);
  return list.slice(0, SIZE);
}

/** Refait travailler les fautes du carnet : on réécrit la phrase juste, ou on la redit si c'était un problème de prononciation. */
export function Drill({ nav }: { nav: Nav }) {
  const { auth } = useStore();
  const online = useOnline();
  const [first] = useState(batch);
  const [queue, setQueue] = useState(first);
  const [pos, setPos] = useState(0);
  const [text, setText] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  const [heard, setHeard] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const back = () => nav({ name: 'coach', id: 'mistakes' });

  const m = queue[pos];
  const oral = !!m && (m.kind === 'prononciation' || !m.said);

  const rec = useRecorder(
    (r) => {
      if (!auth || !m) return;
      setBusy(true);
      setError(null);
      api
        .speaking(auth.token, { itemId: 'pitch', expected: m.better, audio: r.base64, mime: r.mime })
        .then((x) => {
          setHeard(x.transcript);
          setResult(x.feedback.score >= 80);
        })
        .catch((e: Error) => setError(e.message))
        .finally(() => setBusy(false));
    },
    (msg) => setError(msg)
  );

  useEffect(() => {
    if (result === null) inputRef.current?.focus({ preventScroll: true });
  }, [pos, result]);

  const next = () => {
    if (!m || result === null) return;
    // Seul le premier essai compte pour les révisions ; une faute ratée revient en fin de séance.
    if (scores[m.id] === undefined) {
      reviewMistake(m.id, result);
      setScores((s) => ({ ...s, [m.id]: result }));
      if (!result) setQueue((q) => [...q, m]);
    }
    if (pos + 1 >= queue.length && (result || scores[m.id] !== undefined)) logActivity('mistakes');
    setPos(pos + 1);
    setText('');
    setResult(null);
    setHeard(null);
    setError(null);
  };

  if (!m) {
    const ok = Object.values(scores).filter(Boolean).length;
    const n = Object.keys(scores).length;
    return (
      <div className="page results">
        <div className={`trophy ${n ? '' : 'soft'}`}><Icon name={n ? 'trophy' : 'check'} size={64} /></div>
        <h1>{n ? 'Bien travaillé !' : 'Rien à retravailler'}</h1>
        {n > 0 && <p className="score-big">{ok}<span>/{n}</span></p>}
        <p className="lead" style={{ maxWidth: 340 }}>{n ? 'Les fautes corrigées reviendront plus tard. Les autres, dès aujourd’hui.' : 'Parle ou écris avec l’IA : tes fautes arriveront ici.'}</p>
        <button className="btn signature wide" onClick={() => nav({ name: 'home' })}>Retour à l'accueil</button>
        <button className="btn wide" onClick={back}>Mon carnet</button>
      </div>
    );
  }

  const check = () => {
    if (!text.trim() || result !== null) return;
    // Retaper sa faute ne compte jamais comme une simple coquille.
    const grade = gradeAnswer(text, [m.better], isKnownWord);
    setResult(grade === 'exact' || (grade === 'spelling' && normalize(text) !== normalize(m.said)));
  };

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn bare" onClick={() => { rec.release(); back(); }} aria-label="Quitter"><Icon name="close" size={26} /></button>
        <div className="bar"><div className="bar-fill" style={{ width: `${(pos / queue.length) * 100}%` }} /></div>
        <span className="session-count">{pos + 1}/{queue.length}</span>
      </header>
      <main className="session-body">
        <div className="session-tags">
          <span className="tag blue">{oral ? 'Redis-le bien' : 'Corrige ta phrase'}</span>
          {m.count > 1 && <span className="tag outline">Faite {m.count} fois</span>}
        </div>
        {oral ? (
          <>
            <div className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
              <p className="ex-sentence" style={{ flex: 1 }} lang="en">{m.better}</p>
              <SpeakButton text={m.better} label="Écouter le modèle" />
            </div>
            <p className="hint"><Icon name="bulb" size={18} /> {m.why}</p>
            {result === null && (auth && online && canRecord() ? (
              <MicButton state={rec.state} seconds={rec.seconds} busy={busy} onToggle={rec.toggle} idleLabel="Écoute, puis dis-le" />
            ) : (
              <p className="muted small">Écoute le modèle, puis répète à voix haute.</p>
            ))}
          </>
        ) : (
          <>
            <p className="muted">Tu avais dit ou écrit :</p>
            <p className="ex-sentence" lang="en">« {m.said} »</p>
            <textarea
              ref={inputRef}
              className={`answer-box ${result === null ? '' : result ? 'correct' : 'wrong'}`}
              rows={2}
              lang="en"
              autoCorrect="off"
              spellCheck={false}
              placeholder="La version correcte…"
              aria-label="La version correcte"
              value={text}
              disabled={result !== null}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  check();
                }
              }}
            />
          </>
        )}
        {error && <p className="form-error" role="alert">{error}</p>}
      </main>
      {result === null ? (
        <footer className="session-foot">
          {oral ? (
            <div className="row" style={{ flexWrap: 'nowrap' }}>
              <button className="btn wide" disabled={busy} onClick={() => setResult(false)}>Pas encore</button>
              <button className="btn ink wide" disabled={busy} onClick={() => setResult(true)}>Je l'ai bien dit</button>
            </div>
          ) : (
            <>
              <button className="btn ink wide" disabled={!text.trim()} onClick={check}>Valider</button>
              <button className="btn wide" onClick={() => setResult(false)}>Je ne sais plus</button>
            </>
          )}
        </footer>
      ) : (
        <footer className={`feedback ${result ? 'ok' : 'ko'}`} role="status">
          <div className="feedback-inner">
            <p className="fb-title"><Icon name={result ? 'check' : 'cross'} size={30} /> {result ? 'Corrigé !' : 'Pas encore'}</p>
            <p className="fb-answer"><span className="grow" lang="en">{m.better}</span><SpeakButton text={m.better} /></p>
            {heard !== null && <p className="small muted">J'ai entendu : {heard ? `« ${heard} »` : '(rien)'}</p>}
            <div className="fb-box"><span className="fb-label"><Icon name="bulb" size={18} /> Pourquoi ?</span><span>{m.why}</span></div>
            <AskButton context={{ title: `${m.said ? `${m.said} → ` : ''}${m.better}`, text: `Luc retravaille une erreur de son carnet.\nIl avait dit : ${m.said || '(mot oublié)'}\nIl fallait dire : ${m.better}\nExplication déjà affichée : ${m.why}${text ? `\nSon nouvel essai : ${text}` : ''}` }} />
            <div className="fb-actions">
              {!result && !oral && text.trim() && <button className="link-btn" onClick={() => setResult(true)}>J'avais bon</button>}
              <button className="btn ink" onClick={next} autoFocus>Continuer</button>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
