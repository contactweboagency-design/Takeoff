import { useEffect, useRef, useState } from 'react';
import { SCENARIO_BY_ID } from '../content/conversations';
import { CoachErrors } from '../components/CoachErrors';
import { Icon } from '../components/Icon';
import { MicButton } from '../components/MicButton';
import { SpeakButton } from '../components/SpeakButton';
import { api } from '../engine/api';
import type { CoachError, Debrief, Turn } from '../engine/coach';
import { canRecord, useRecorder } from '../engine/recorder';
import { speak } from '../engine/speech';
import { logActivity, recordMistakes, recordPractice, useStore } from '../engine/store';
import type { Nav } from '../App';

interface Bubble {
  role: 'user' | 'assistant';
  text: string;
  fr?: string;
  feedback?: CoachError | null;
}

const XP_CHAT = 30;

/** Écran d'où l'on vient (Parler ou Parcours VIE), pour y revenir. */
export const chatReturn: { to: 'speak' | 'vie' } = { to: 'speak' };

export function Conversation({ id, nav }: { id: string; nav: Nav }) {
  const scenario = SCENARIO_BY_ID[id];
  const { auth, state } = useStore();
  const [bubbles, setBubbles] = useState<Bubble[]>(() => (scenario ? [{ role: 'assistant', text: scenario.opening, fr: scenario.openingFr }] : []));
  const [showFr, setShowFr] = useState<Record<number, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [typing, setTyping] = useState(() => !canRecord());
  const [text, setText] = useState('');
  const [ideas, setIdeas] = useState(false);
  const [debrief, setDebrief] = useState<Debrief | null>(null);
  const [ending, setEnding] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const level = state.placement?.level;

  // L'historique envoyé à l'IA (la première réplique est ajoutée côté serveur).
  const history = (): Turn[] => bubbles.slice(1).map((b) => ({ role: b.role, content: b.text }));
  const userTurns = bubbles.filter((b) => b.role === 'user').length;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [bubbles.length, busy]);

  const send = async (payload: { audio?: string; mime?: string; text?: string }) => {
    if (!scenario) return;
    if (!auth) {
      setError("Connecte-toi (onglet Profil) pour discuter avec l'IA.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const r = await api.conversationReply(auth.token, { scenario: scenario.id, level, history: history(), ...payload });
      setBubbles((b) => [...b, { role: 'user', text: r.transcript ?? payload.text ?? '', feedback: r.feedback }, { role: 'assistant', text: r.reply, fr: r.replyFr }]);
      setText('');
      if (state.settings.tts) {
        // Sur iPhone, un micro ouvert baisse le son de la voix : on le coupe avant de lire.
        releaseMic.current();
        speak(r.reply, { voice: state.settings.voice });
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const rec = useRecorder(
    (r) => void send({ audio: r.base64, mime: r.mime }),
    (msg) => setError(msg)
  );
  const releaseMic = useRef(rec.release);
  releaseMic.current = rec.release;

  const finish = async () => {
    if (!scenario || !auth) return;
    if (!userTurns) {
      nav({ name: chatReturn.to });
      return;
    }
    setEnding(true);
    setError(null);
    window.speechSynthesis?.cancel();
    rec.release();
    try {
      const r = await api.debrief(auth.token, { scenario: scenario.id, level, history: history() });
      setDebrief(r.debrief);
      recordMistakes(r.debrief.errors, 'conversation');
      logActivity(`chat:${scenario.id}`);
      const gained = userTurns >= 3 ? XP_CHAT : 10;
      recordPractice(r.debrief.score >= 60, gained);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setEnding(false);
    }
  };

  if (!scenario) {
    return (
      <div className="page">
        <p>Scénario introuvable.</p>
        <button className="btn" onClick={() => nav({ name: chatReturn.to })}>Retour</button>
      </div>
    );
  }

  if (debrief) {
    return (
      <div className="page">
        <div className="lesson-top">
          <span className="tag blue">Débrief · {scenario.title}</span>
          <button className="icon-btn bare" aria-label="Fermer" onClick={() => nav({ name: chatReturn.to })}>
            <Icon name="close" size={24} />
          </button>
        </div>
        <div className="results" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="score-big">
            {debrief.score}
            <span>%</span>
          </div>
          <p className="lead">{debrief.summary}</p>
        </div>
        {debrief.strengths.length > 0 && (
          <section className="card success">
            <h3>Tes points forts</h3>
            <ul className="checks">
              {debrief.strengths.map((s, i) => (
                <li key={i}>
                  <Icon name="check" size={22} /> {s}
                </li>
              ))}
            </ul>
          </section>
        )}
        {debrief.errors.length > 0 && (
          <section className="stack">
            <h3 className="section-title">À corriger</h3>
            <CoachErrors errors={debrief.errors} />
          </section>
        )}
        {debrief.vocab.length > 0 && (
          <section className="stack">
            <h3 className="section-title">Expressions utiles</h3>
            <ul className="examples">
              {debrief.vocab.map((v, i) => (
                <li key={i} className="example">
                  <span className="grow">
                    <span className="en">{v.en}</span>
                    <span className="fr">{v.fr}</span>
                  </span>
                  <SpeakButton text={v.en} />
                </li>
              ))}
            </ul>
          </section>
        )}
        {debrief.next && (
          <div className="trap" style={{ background: 'var(--paper-2)' }}>
            <Icon name="bulb" size={22} />
            <span>
              <strong className="t">Pour la prochaine fois</strong>
              {debrief.next}
            </span>
          </div>
        )}
        <button className="btn signature wide" onClick={() => { setDebrief(null); setBubbles([{ role: 'assistant', text: scenario.opening, fr: scenario.openingFr }]); setShowFr({}); }}>
          Recommencer
        </button>
        <button className="btn wide" onClick={() => nav({ name: chatReturn.to })}>{chatReturn.to === 'vie' ? 'Retour au parcours VIE' : "Retour à l'oral"}</button>
      </div>
    );
  }

  return (
    <div className="session">
      <div className="session-top">
        <button className="icon-btn bare" aria-label="Quitter" onClick={() => nav({ name: chatReturn.to })}>
          <Icon name="close" size={24} />
        </button>
        <div className="grow" style={{ flex: 1, minWidth: 0 }}>
          <strong className="display">{scenario.title}</strong>
          <div className="muted small">{userTurns} réponse{userTurns > 1 ? 's' : ''}</div>
        </div>
        <button className="btn sm ink" onClick={() => void finish()} disabled={busy || ending || rec.state === 'recording'}>
          {ending ? 'Débrief…' : 'Terminer'}
        </button>
      </div>

      <div className="session-body chat">
        {bubbles.map((b, i) =>
          b.role === 'assistant' ? (
            <div key={i} className="bubble ai">
              <div className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
                <span style={{ flex: 1 }}>{b.text}</span>
                <SpeakButton text={b.text} />
              </div>
              {b.fr && (
                <button className="link-btn small" onClick={() => setShowFr((s) => ({ ...s, [i]: !s[i] }))}>
                  {showFr[i] ? b.fr : 'Traduire en français'}
                </button>
              )}
            </div>
          ) : (
            <div key={i} className="bubble-group">
              <div className="bubble me">{b.text}</div>
              {b.feedback && (
                <div className="bubble-fix">
                  <span className="fb-label">
                    <Icon name="bulb" size={14} /> Plus naturel
                  </span>
                  <span>
                    <b>{b.feedback.better}</b>
                  </span>
                  <span className="small">{b.feedback.why}</span>
                </div>
              )}
            </div>
          )
        )}
        {busy && <div className="bubble ai typing" aria-label="L'IA réfléchit"><span /><span /><span /></div>}
        <div ref={endRef} />
      </div>

      <div className="session-foot">
        {error && <div className="form-error" role="alert">{error}</div>}
        {ideas && (
          <div className="card soft" style={{ padding: 12 }}>
            <span className="fb-label">Idées de réponse</span>
            <ul style={{ margin: 0, paddingLeft: 18 }} className="small">
              {scenario.ideas.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        )}
        {typing ? (
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <input
              className="answer-box"
              style={{ flex: 1, minHeight: 54, resize: 'none' }}
              lang="en"
              placeholder="Écris en anglais…"
              value={text}
              disabled={busy}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && text.trim() && !busy) void send({ text });
              }}
            />
            <button className="icon-btn" style={{ width: 54, height: 54 }} aria-label="Envoyer" disabled={busy || !text.trim()} onClick={() => void send({ text })}>
              <Icon name="arrow-right" size={22} />
            </button>
          </div>
        ) : (
          <MicButton state={rec.state} seconds={rec.seconds} busy={busy} onToggle={rec.toggle} idleLabel="Touche pour répondre" busyLabel="L'IA t'écoute et réfléchit…" />
        )}
        <div className="spread">
          <button className="link-btn" onClick={() => setIdeas(!ideas)}>
            {ideas ? 'Masquer les idées' : "Besoin d'idées ?"}
          </button>
          {canRecord() && (
            <button className="link-btn" onClick={() => setTyping(!typing)} disabled={busy || rec.state === 'recording'}>
              {typing ? 'Parler' : 'Écrire'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
