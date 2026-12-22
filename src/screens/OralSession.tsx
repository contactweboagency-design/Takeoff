import { useState } from 'react';
import { SPEAKING_SET_BY_ID } from '../content/speaking';
import { CoachErrors } from '../components/CoachErrors';
import { AskButton } from '../components/Teacher';
import { AiOffline } from '../components/Offline';
import { useOnline } from '../engine/network';
import { Icon } from '../components/Icon';
import { MicButton } from '../components/MicButton';
import { SpeakButton } from '../components/SpeakButton';
import { api } from '../engine/api';
import type { SpeakingResponse } from '../engine/coach';
import { canRecord, useRecorder, type Recording } from '../engine/recorder';
import { logActivity, recordMistakes, recordPractice, useStore } from '../engine/store';
import type { Nav, Route } from '../App';
import { saveOralBest } from './Speak';

const XP_ORAL = 15;

/** Où revenir en quittant la série (l'onglet Parler, ou la fiche d'un son de prononciation). */
export const oralReturn: { to: Route } = { to: { name: 'speak' } };
const TITLE = { parfait: 'Parfait !', presque: 'Presque !', a_revoir: 'À retravailler' } as const;

export function OralSession({ id, nav }: { id: string; nav: Nav }) {
  const set = SPEAKING_SET_BY_ID[id];
  const { auth, state } = useStore();
  const online = useOnline();
  const [pos, setPos] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SpeakingResponse | null>(null);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [xp, setXp] = useState(0);
  const [typing, setTyping] = useState(() => !canRecord());
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);

  const item = set?.items[pos];

  const submit = async (payload: { audio?: string; mime?: string; text?: string }) => {
    if (!item) return;
    if (!auth) {
      setError("Connecte-toi (onglet Profil) pour que l'IA puisse te corriger.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const r = await api.speaking(auth.token, { itemId: item.id, level: state.placement?.level, ...payload });
      setResult(r);
      recordMistakes(r.feedback.errors, 'oral');
      const first = scores[item.id] === undefined;
      const ok = r.feedback.score >= 80;
      if (first) {
        const gained = ok ? XP_ORAL : 0;
        recordPractice(ok, gained);
        setXp((x) => x + gained);
      }
      setScores((s) => ({ ...s, [item.id]: Math.max(s[item.id] ?? 0, r.feedback.score) }));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const rec = useRecorder(
    (r: Recording) => void submit({ audio: r.base64, mime: r.mime }),
    (msg) => setError(msg)
  );

  if (!set || !item) {
    return (
      <div className="page">
        <p>Série introuvable.</p>
        <button className="btn" onClick={() => nav(oralReturn.to)}>Retour</button>
      </div>
    );
  }

  const next = () => {
    setResult(null);
    setError(null);
    setText('');
    if (pos + 1 >= set.items.length) {
      const vals = Object.values(scores);
      saveOralBest(set.id, vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / set.items.length) : 0);
      logActivity(`oral:${set.id}`);
      setDone(true);
    } else setPos(pos + 1);
  };

  if (done) {
    const vals = set.items.map((it) => scores[it.id] ?? 0);
    const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
    return (
      <div className="page results">
        <div className={`trophy ${avg >= 80 ? '' : 'soft'}`}>
          <Icon name={avg >= 80 ? 'trophy' : 'mic'} size={56} />
        </div>
        <h1>Série terminée</h1>
        <div className="score-big">
          {avg}
          <span>%</span>
        </div>
        <div className="stat-grid">
          <div className="card soft"><span className="stat-val">{vals.filter((v) => v >= 80).length}/{vals.length}</span><span className="stat-lbl">phrases réussies</span></div>
          <div className="card soft"><span className="stat-val">+{xp}</span><span className="stat-lbl">XP</span></div>
          <div className="card soft"><span className="stat-val">{set.level}</span><span className="stat-lbl">niveau</span></div>
        </div>
        <button className="btn signature wide" onClick={() => { setScores({}); setXp(0); setPos(0); setDone(false); }}>
          Recommencer la série
        </button>
        <button className="btn wide" onClick={() => nav(oralReturn.to)}>{oralReturn.to.name === 'speak' ? "Retour à l'oral" : 'Retour'}</button>
      </div>
    );
  }

  const fb = result?.feedback;
  const ok = fb ? fb.score >= 80 : false;

  return (
    <div className="session">
      <div className="session-top">
        <button className="icon-btn bare" aria-label="Quitter" onClick={() => nav(oralReturn.to)}>
          <Icon name="close" size={24} />
        </button>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${(pos / set.items.length) * 100}%` }} />
        </div>
        <span className="session-count">
          {pos + 1}/{set.items.length}
        </span>
      </div>

      <div className="session-body">
        <div className="session-tags">
          <span className="tag">{item.mode === 'read' ? 'Lis à voix haute' : 'Dis-le en anglais'}</span>
          <span className="tag outline">{set.title}</span>
        </div>

        {item.mode === 'read' ? (
          <div className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
            <p className="ex-sentence" style={{ flex: 1 }}>{item.en}</p>
            <SpeakButton text={item.en} label="Écouter le modèle" />
          </div>
        ) : (
          <>
            <p className="ex-fr">{item.fr}</p>
            <p className="muted small">Dis cette phrase en anglais, à voix haute.</p>
          </>
        )}
        {item.hint && (
          <p className="hint">
            <Icon name="bulb" size={18} /> {item.hint}
          </p>
        )}

        {!fb && <AiOffline what="corriger ton oral">Entraîne-toi à voix haute en attendant : la correction revient avec le réseau.</AiOffline>}
        {!fb && online && (
          <div className="oral-input">
            {typing ? (
              <>
                <textarea className="answer-box" rows={2} lang="en" autoCapitalize="sentences" placeholder="Écris ta phrase en anglais" value={text} onChange={(e) => setText(e.target.value)} disabled={busy} />
                <button className="btn ink" disabled={busy || !text.trim()} onClick={() => void submit({ text })}>
                  {busy ? 'Correction…' : 'Vérifier'}
                </button>
              </>
            ) : (
              <MicButton state={rec.state} seconds={rec.seconds} busy={busy} onToggle={rec.toggle} />
            )}
            {canRecord() && (
              <button className="link-btn" onClick={() => setTyping(!typing)} disabled={busy || rec.state === 'recording'}>
                {typing ? 'Parler plutôt' : "Je ne peux pas parler maintenant : écrire"}
              </button>
            )}
          </div>
        )}

        {error && <div className="form-error" role="alert">{error}</div>}
      </div>

      {fb && result && (
        <div className={`feedback ${ok ? 'ok' : 'ko'}`} role="status">
          <div className="feedback-inner">
            <div className="fb-title">
              <Icon name={ok ? 'check' : 'cross'} size={30} /> {TITLE[fb.verdict]} <span className="tag soft" style={{ marginLeft: 'auto' }}>{fb.score}%</span>
            </div>
            <div className="fb-box">
              <span className="fb-label">J'ai entendu</span>
              <span>{result.transcript ? `« ${result.transcript} »` : '(rien)'}</span>
            </div>
            {fb.verdict !== 'parfait' && (
              <div className="fb-answer">
                <span className="grow">
                  Version correcte : <b>{fb.corrected}</b>
                </span>
                <SpeakButton text={fb.corrected} />
              </div>
            )}
            <CoachErrors errors={fb.errors} />
            {(fb.tip || fb.encouragement) && (
              <div className="fb-box">
                <span className="fb-label"><Icon name="bulb" size={16} /> Conseil</span>
                <span>{[fb.encouragement, fb.tip].filter(Boolean).join(' ')}</span>
              </div>
            )}
            <AskButton context={{ title: fb.corrected, text: `Exercice oral : ${item.mode === 'read' ? 'lire à voix haute' : `dire en anglais « ${item.fr} »`}\nCe que Luc a dit : ${result.transcript}\nVersion correcte : ${fb.corrected}\nErreurs relevées : ${fb.errors.map((e) => `${e.said} → ${e.better} (${e.why})`).join(' ; ') || 'aucune'}` }} />
            <div className="fb-actions">
              <button className="btn" onClick={() => { setResult(null); setError(null); }}>
                Réessayer
              </button>
              <button className="btn ink" onClick={next}>
                {pos + 1 >= set.items.length ? 'Terminer' : 'Continuer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
