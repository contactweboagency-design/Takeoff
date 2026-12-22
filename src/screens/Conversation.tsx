import { useEffect, useRef, useState } from 'react';
import { SCENARIO_BY_ID } from '../content/conversations';
import { DebriefView } from '../components/DebriefView';
import { AiOffline } from '../components/Offline';
import { useOnline } from '../engine/network';
import { Icon } from '../components/Icon';
import { MicButton } from '../components/MicButton';
import { SpeakButton } from '../components/SpeakButton';
import { api } from '../engine/api';
import type { CoachError, Debrief, Turn } from '../engine/coach';
import { canCall } from '../engine/callAudio';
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
  const online = useOnline();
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
        speak(r.reply, { accent: scenario.accent });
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
      <DebriefView
        debrief={debrief}
        title={scenario.title}
        accent={scenario.accent}
        onClose={() => nav({ name: chatReturn.to })}
        onRestart={() => { setDebrief(null); setBubbles([{ role: 'assistant', text: scenario.opening, fr: scenario.openingFr }]); setShowFr({}); }}
        backLabel={chatReturn.to === 'vie' ? 'Retour au parcours VIE' : "Retour à l'oral"}
      />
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
        {userTurns === 0 && canCall() && (
          <button className="icon-btn" aria-label="Faire cette situation en appel vocal" title="Appel vocal" onClick={() => nav({ name: 'call', id: scenario.id })}>
            <Icon name="phone" size={22} />
          </button>
        )}
        <button className="btn sm ink" onClick={() => void finish()} disabled={busy || ending || (!online && userTurns > 0) || rec.state === 'recording'}>
          {ending ? 'Débrief…' : 'Terminer'}
        </button>
      </div>

      <div className="session-body chat">
        {bubbles.map((b, i) =>
          b.role === 'assistant' ? (
            <div key={i} className="bubble ai">
              <div className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
                <span style={{ flex: 1 }}>{b.text}</span>
                <SpeakButton text={b.text} accent={scenario.accent} />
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
        {!online ? (
          <AiOffline what="continuer la conversation">Ta conversation reste ici : reprends-la dès que le réseau revient, sans quitter cet écran.</AiOffline>
        ) : typing ? (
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
