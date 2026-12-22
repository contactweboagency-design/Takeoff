import { useState } from 'react';
import { PITCH_QUESTIONS } from '../content/writing';
import { CoachErrors } from '../components/CoachErrors';
import { AiOffline } from '../components/Offline';
import { useOnline } from '../engine/network';
import { Icon } from '../components/Icon';
import { MicButton } from '../components/MicButton';
import { SpeakButton } from '../components/SpeakButton';
import { api } from '../engine/api';
import type { SpeakingFeedback } from '../engine/coach';
import { canRecord, useRecorder } from '../engine/recorder';
import { recordMistakes, recordPractice, savePitch, useStore } from '../engine/store';
import type { Nav } from '../App';
import { chatReturn } from './Conversation';

const XP_PITCH = 20;

export function Pitch({ nav }: { nav: Nav }) {
  const { state, auth } = useStore();
  const saved = state.pitch;
  const [answers, setAnswers] = useState<Record<string, string>>(() => ({ ...saved?.answers }));
  const [editing, setEditing] = useState(!saved?.en);
  const online = useOnline();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFr, setShowFr] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [feedback, setFeedback] = useState<{ transcript: string; feedback: SpeakingFeedback } | null>(null);
  const [checking, setChecking] = useState(false);
  const level = state.placement?.level;
  const filled = PITCH_QUESTIONS.filter((q) => answers[q.id]?.trim()).length;

  const generate = async () => {
    if (!auth) return setError("Connecte-toi (onglet Profil) : c'est l'IA qui écrit ton pitch.");
    setBusy(true);
    setError(null);
    try {
      savePitch({ answers });
      const r = await api.pitch(auth.token, { answers, level });
      savePitch({ answers, en: r.pitch.en, fr: r.pitch.fr, notes: r.pitch.notes });
      setEditing(false);
      setFeedback(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const rec = useRecorder(
    async (r) => {
      if (!auth || !saved?.en) return;
      setChecking(true);
      setError(null);
      try {
        const res = await api.speaking(auth.token, { itemId: 'pitch', expected: saved.en, level, audio: r.base64, mime: r.mime });
        setFeedback(res);
        recordMistakes(res.feedback.errors, 'oral');
        const ok = res.feedback.score >= 80;
        recordPractice(ok, ok ? XP_PITCH : 5);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setChecking(false);
      }
    },
    (msg) => setError(msg)
  );

  const header = (
    <div className="lesson-top">
      <button className="icon-btn" onClick={() => nav({ name: 'vie' })} aria-label="Retour au parcours VIE">
        <Icon name="arrow-left" size={20} />
      </button>
      <span className="tag outline">Parcours VIE · Pitch</span>
    </div>
  );

  if (editing || !saved?.en) {
    return (
      <div className="page">
        {header}
        <div className="stack" style={{ gap: 6 }}>
          <h1>Ton pitch perso</h1>
          <p className="lead">« Tell me about yourself » ouvre presque tous les entretiens. Réponds en français ou en anglais, avec des détails concrets : l'IA en fait 45 secondes d'anglais naturel.</p>
        </div>
        {PITCH_QUESTIONS.map((q) => (
          <label key={q.id} className="field">
            {q.label}
            <textarea
              className="answer-box"
              rows={3}
              placeholder={q.placeholder}
              value={answers[q.id] ?? ''}
              maxLength={400}
              onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
            />
          </label>
        ))}
        {error && <p className="form-error">{error}</p>}
        <AiOffline what="écrire ton pitch" />
        <div className="sticky-cta">
          <button className="btn signature wide" disabled={busy || !online || filled < 3} onClick={() => void generate()}>
            {busy ? 'Écriture du pitch…' : filled < 3 ? `Réponds à au moins 3 questions (${filled}/3)` : saved?.en ? 'Réécrire mon pitch' : 'Écrire mon pitch'}
          </button>
          {saved?.en && (
            <button className="link-btn center" onClick={() => setEditing(false)}>
              Annuler
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      {header}
      <div className="stack" style={{ gap: 6 }}>
        <h1>Ton pitch</h1>
        <p className="lead">Écoute-le, lis-le à voix haute, puis essaie sans le texte. L'IA vérifie ta prononciation.</p>
      </div>

      <section className="card raised">
        <div className="spread">
          <span className="eyebrow">Tell me about yourself</span>
          <SpeakButton text={saved.en} label="Écouter le pitch" />
        </div>
        {hidden ? (
          <p className="muted">Texte caché : dis-le de mémoire, puis vérifie.</p>
        ) : (
          <p style={{ whiteSpace: 'pre-line', fontSize: '1.08rem', lineHeight: 1.55 }} lang="en">
            {saved.en}
          </p>
        )}
        {showFr && saved.fr && !hidden && (
          <p className="small muted" style={{ whiteSpace: 'pre-line' }}>
            {saved.fr}
          </p>
        )}
        <div className="row">
          {saved.fr && !hidden && (
            <button className="btn sm" onClick={() => setShowFr((v) => !v)}>
              {showFr ? 'Masquer la traduction' : 'Traduction'}
            </button>
          )}
          <button className="btn sm" onClick={() => setHidden((v) => !v)}>
            {hidden ? 'Afficher le texte' : 'Cacher le texte'}
          </button>
        </div>
      </section>

      {saved.notes && saved.notes.length > 0 && (
        <section className="stack">
          <h3 className="section-title">Les tournures à retenir</h3>
          <ul className="coach-errors">
            {saved.notes.map((n, i) => (
              <li key={i} className="fb-box">
                <div className="fb-answer">
                  <b className="grow good">{n.en}</b>
                  <SpeakButton text={n.en} />
                </div>
                <span>{n.why}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card">
        <h3>Dis-le à voix haute</h3>
        {!online ? (
          <AiOffline what="noter ton pitch" />
        ) : canRecord() ? (
          <MicButton state={rec.state} seconds={rec.seconds} busy={checking} onToggle={rec.toggle} idleLabel="Touche et dis ton pitch (1 minute max)" />
        ) : (
          <p className="small muted">Ce navigateur ne permet pas d'enregistrer le micro.</p>
        )}
        {feedback && (
          <div className="stack">
            <div className="spread">
              <strong>
                {feedback.feedback.verdict === 'parfait' ? 'Parfait !' : feedback.feedback.verdict === 'presque' ? 'Presque !' : 'À retravailler'}
              </strong>
              <span className="tag soft">{feedback.feedback.score} %</span>
            </div>
            {feedback.transcript && (
              <p className="small muted">
                J'ai entendu : « {feedback.transcript} »
              </p>
            )}
            <CoachErrors errors={feedback.feedback.errors} />
            {feedback.feedback.tip && <p className="small">{feedback.feedback.tip}</p>}
          </div>
        )}
      </section>

      {error && <p className="form-error">{error}</p>}

      <div className="stack" style={{ gap: 10 }}>
        <button className="btn ink wide" onClick={() => { chatReturn.to = 'vie'; nav({ name: 'chat', id: 'entretien-vie' }); }}>
          L'utiliser dans un entretien simulé
        </button>
        <button className="btn wide" onClick={() => setEditing(true)}>
          Modifier mes réponses
        </button>
      </div>
    </div>
  );
}
