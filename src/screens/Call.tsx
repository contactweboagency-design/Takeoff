import { useEffect, useRef, useState } from 'react';
import { SCENARIO_BY_ID, type Scenario } from '../content/conversations';
import { DebriefView } from '../components/DebriefView';
import { AiOffline } from '../components/Offline';
import { useOnline } from '../engine/network';
import { Icon } from '../components/Icon';
import { ACCENT_INFO } from '../engine/accents';
import { api } from '../engine/api';
import { CallSession, type CallPhase, type CallView } from '../engine/call';
import { CallMic, canCall } from '../engine/callAudio';
import type { Debrief } from '../engine/coach';
import { micErrorMessage } from '../engine/recorder';
import { say, unlockSpeech } from '../engine/speech';
import { logActivity, recordMistakes, recordPractice, useStore } from '../engine/store';
import type { Nav } from '../App';

const XP_CALL = 40;
const SUBS_KEY = 'takeoff:call-subs';
const SUBS = ['en', 'fr', 'off'] as const;
type Subs = (typeof SUBS)[number];
const SUBS_LABEL: Record<Subs, string> = { en: 'Anglais', fr: '+ Français', off: 'Masqués' };

const STATUS: Record<CallPhase, (who: string) => string> = {
  connecting: () => 'Appel en cours…',
  speaking: (w) => `${w} parle`,
  listening: () => 'À toi, parle !',
  hearing: () => "Je t'écoute…",
  thinking: (w) => `${w} réfléchit…`,
  paused: () => 'Appel en pause',
  ended: () => 'Appel terminé'
};

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function savedSubs(): Subs {
  const v = localStorage.getItem(SUBS_KEY) as Subs;
  return SUBS.includes(v) ? v : 'en';
}

export function Call({ id, nav }: { id: string; nav: Nav }) {
  const scenario = SCENARIO_BY_ID[id];
  if (!scenario) {
    return (
      <div className="page">
        <p>Appel introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'calls' })}>Retour</button>
      </div>
    );
  }
  return <CallScreen scenario={scenario} nav={nav} />;
}

function CallScreen({ scenario, nav }: { scenario: Scenario; nav: Nav }) {
  const { auth, state } = useStore();
  const online = useOnline();
  const level = state.placement?.level;
  const [view, setView] = useState<CallView | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [subs, setSubs] = useState<Subs>(savedSubs);
  const [slow, setSlow] = useState(level === 'A1' || !level);
  const [ideas, setIdeas] = useState(false);
  const [debrief, setDebrief] = useState<Debrief | null>(null);
  const [debriefError, setDebriefError] = useState<string | null>(null);
  const session = useRef<CallSession | null>(null);
  const mic = useRef<CallMic | null>(null);
  const ring = useRef<HTMLDivElement>(null);
  const slowRef = useRef(slow);
  slowRef.current = slow;

  const phase = view?.phase ?? null;
  const active = phase !== null && phase !== 'ended';
  const running = active && phase !== 'paused';
  const back = () => nav({ name: 'calls' });

  // On quitte l'écran : on raccroche (micro et voix coupés).
  useEffect(() => () => session.current?.hangUp(), []);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  // Garde l'écran allumé, et met en pause si l'app passe en arrière-plan (iOS coupe le micro).
  useEffect(() => {
    if (!running) return;
    let lock: { release(): Promise<void> } | null = null;
    let gone = false;
    navigator.wakeLock
      ?.request('screen')
      .then((l) => (gone ? void l.release() : (lock = l)))
      .catch(() => {});
    const onHide = () => {
      if (document.hidden) session.current?.pause("L'appel s'est mis en pause quand tu as quitté l'app.");
    };
    document.addEventListener('visibilitychange', onHide);
    return () => {
      gone = true;
      void lock?.release().catch(() => {});
      document.removeEventListener('visibilitychange', onHide);
    };
  }, [running]);

  const loadDebrief = async (s: CallSession) => {
    if (!auth) return;
    const history = s.history();
    const turns = history.filter((t) => t.role === 'user').length;
    if (!turns) return back();
    setDebriefError(null);
    try {
      const r = await api.debrief(auth.token, { scenario: scenario.id, level, history });
      setDebrief(r.debrief);
      recordMistakes(r.debrief.errors, 'conversation');
      logActivity(`chat:${scenario.id}`);
      recordPractice(r.debrief.score >= 60, turns >= 3 ? XP_CALL : 10);
    } catch (e) {
      setDebriefError((e as Error).message);
    }
  };

  // Appelé dans le geste « Appeler » : iOS n'autorise le son et la voix qu'à ce moment-là.
  const dial = () => {
    if (!auth) return;
    unlockSpeech();
    const m = new CallMic();
    m.ring();
    mic.current = m;
    const s = new CallSession(
      {
        mic: m,
        say: (text) => say(text, { accent: scenario.accent, rate: slowRef.current ? 0.78 : 0.95 }),
        ask: (history, heard) => api.callReply(auth.token, { scenario: scenario.id, level, history, ...heard }),
        onChange: (v) => {
          setView(v);
          if (v.phase === 'ended' && session.current === s) void loadDebrief(s);
        },
        onLevel: (l) => ring.current?.style.setProperty('--level', l.toFixed(2)),
        micError: micErrorMessage,
        // On laisse plus de temps pour chercher ses mots aux petits niveaux.
        silenceMs: () => (level === 'B1' || level === 'B2' ? 1500 : 2100)
      },
      { role: 'assistant', text: scenario.opening, fr: scenario.openingFr }
    );
    session.current = s;
    setSeconds(0);
    setView(s.view);
    void s.start();
  };

  const resume = () => {
    unlockSpeech();
    mic.current?.wake();
    void session.current?.start();
  };

  const nextSubs = () => {
    const n = SUBS[(SUBS.indexOf(subs) + 1) % SUBS.length];
    setSubs(n);
    localStorage.setItem(SUBS_KEY, n);
  };

  if (debrief && view) {
    return (
      <DebriefView
        debrief={debrief}
        title={`Appel · ${clock(seconds)}`}
        accent={scenario.accent}
        onClose={back}
        onRestart={() => {
          setDebrief(null);
          setView(null);
        }}
        backLabel="Retour aux appels"
      >
        <details className="card soft">
          <summary>Relire l'appel</summary>
          <div className="stack chat">
            {view.lines.map((l, i) => (
              <div key={i} className={`bubble ${l.role === 'user' ? 'me' : 'ai'}`} style={l.role === 'user' ? { alignSelf: 'flex-end' } : undefined}>
                {l.text}
                {l.fr && <span className="small muted">{l.fr}</span>}
              </div>
            ))}
          </div>
        </details>
      </DebriefView>
    );
  }

  const lastAi = view?.lines.findLast((l) => l.role === 'assistant');
  const lastMe = view?.lines.findLast((l) => l.role === 'user');
  const accent = ACCENT_INFO[scenario.accent];

  return (
    <div className="call">
      <div className="call-inner">
        <div className="call-top">
          {active ? <span className="call-time">{clock(seconds)}</span> : (
            <button className="icon-btn bare" aria-label="Fermer" onClick={back}>
              <Icon name="close" size={24} />
            </button>
          )}
          <span className="tag outline on-dark">Accent {accent.label.toLowerCase()}</span>
        </div>

        <div className="call-who">
          <div ref={ring} className={`call-avatar ${phase ?? ''}`}>
            <span>{scenario.who.replace(/^Dr /, '')[0]}</span>
          </div>
          <h1>{scenario.who}</h1>
          <p className="call-status" role="status">{phase ? STATUS[phase](scenario.who) : scenario.group === 'free' ? scenario.subtitle : scenario.title}</p>
        </div>

        {!phase && (
          <div className="call-text">
            {scenario.group !== 'free' && <p>{scenario.subtitle}.</p>}
            <p className="muted small">Parle normalement et fais une pause quand tu as fini : {scenario.who} te répond, tu n'as rien à toucher. Au calme ou avec des écouteurs, c'est mieux.</p>
          </div>
        )}

        {active && (
          <div className="call-text">
            {lastMe && subs !== 'off' && <p className="call-me">{lastMe.text}</p>}
            {subs !== 'off' && lastAi && phase !== 'connecting' && <p className="call-said" lang="en">{lastAi.text}</p>}
            {subs === 'fr' && lastAi?.fr && phase !== 'connecting' && <p className="muted">{lastAi.fr}</p>}
            {view?.message && <p className="form-error" role="alert">{view.message}</p>}
            {ideas && phase !== 'paused' && (
              <ul className="call-ideas small">
                {scenario.ideas.map((x) => <li key={x}>{x}</li>)}
              </ul>
            )}
          </div>
        )}

        {phase === 'ended' && (
          <div className="call-text">
            {debriefError ? <p className="form-error" role="alert">{debriefError}</p> : <><span className="spinner" /><p className="muted">Je prépare ton débrief…</p></>}
          </div>
        )}

        <div className="call-foot">
          {!phase &&
            (!auth ? (
              <>
                <p className="small muted center">Connecte-toi à ton compte pour appeler l'IA.</p>
                <button className="btn signature wide" onClick={() => nav({ name: 'profile' })}>Aller au profil</button>
              </>
            ) : !online ? (
              <AiOffline what="appeler" />
            ) : !canCall() ? (
              <>
                <p className="small muted center">Ce navigateur ne permet pas les appels vocaux. Tu peux faire cette conversation par messages.</p>
                <button className="btn signature wide" onClick={() => nav({ name: 'chat', id: scenario.id })}>Ouvrir la conversation</button>
              </>
            ) : (
              <button className="btn wide call-go" onClick={dial}>
                <Icon name="phone" size={22} /> Appeler
              </button>
            ))}

          {active && (
            <>
              <div className="call-action">
                {phase === 'hearing' && <button className="btn on-dark sm" onClick={() => session.current?.sendNow()}>J'ai fini</button>}
                {phase === 'speaking' && <button className="btn on-dark sm" onClick={() => session.current?.interrupt()}>Lui couper la parole</button>}
                {phase === 'listening' && <button className="btn on-dark sm" onClick={() => setIdeas(!ideas)}>{ideas ? 'Masquer les idées' : "Besoin d'idées ?"}</button>}
                {phase === 'paused' && <button className="btn signature sm" onClick={resume}>Reprendre</button>}
              </div>
              <div className="call-buttons">
                <button onClick={nextSubs} aria-label={`Sous-titres : ${SUBS_LABEL[subs]}`}>
                  <span className={subs !== 'off' ? 'on' : ''}><Icon name="captions" size={26} /></span>
                  {SUBS_LABEL[subs]}
                </button>
                <button onClick={() => setSlow(!slow)} aria-pressed={slow}>
                  <span className={slow ? 'on' : ''}><Icon name="slow" size={26} /></span>
                  Lentement
                </button>
                <button onClick={() => session.current?.pause()} disabled={phase === 'paused'}>
                  <span><Icon name="pause" size={26} /></span>
                  Pause
                </button>
                <button onClick={() => session.current?.hangUp()}>
                  <span className="red"><Icon name="hangup" size={26} /></span>
                  Raccrocher
                </button>
              </div>
            </>
          )}

          {phase === 'ended' && debriefError && (
            <>
              <button className="btn signature wide" onClick={() => session.current && void loadDebrief(session.current)}>Réessayer le débrief</button>
              <button className="btn on-dark wide" onClick={back}>Retour aux appels</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
