import { useEffect, useState } from 'react';
import { WRITING_TASK_BY_ID } from '../content/writing';
import { CoachErrors } from '../components/CoachErrors';
import { AiOffline } from '../components/Offline';
import { useOnline } from '../engine/network';
import { Icon } from '../components/Icon';
import { SpeakButton } from '../components/SpeakButton';
import { api } from '../engine/api';
import type { WritingFeedback } from '../engine/coach';
import { logActivity, recordMistakes, recordPractice, recordWriting, useStore } from '../engine/store';
import type { Nav } from '../App';

const XP_WRITING = 30;
const draftKey = (id: string) => `takeoff:draft:${id}`;

export function Writing({ id, nav }: { id: string; nav: Nav }) {
  const task = WRITING_TASK_BY_ID[id];
  const { auth, state } = useStore();
  const [text, setText] = useState(() => localStorage.getItem(draftKey(id)) ?? '');
  const online = useOnline();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<WritingFeedback | null>(null);
  const [showModel, setShowModel] = useState(false);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  // Brouillon gardé sur l'appareil
  useEffect(() => {
    try {
      if (text) localStorage.setItem(draftKey(id), text);
      else localStorage.removeItem(draftKey(id));
    } catch {
      /* rien */
    }
  }, [id, text]);

  if (!task) {
    return (
      <div className="page">
        <p>Exercice introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'vie' })}>Retour</button>
      </div>
    );
  }

  const submit = async () => {
    if (!auth) return setError("Connecte-toi (onglet Profil) : c'est l'IA qui corrige ton texte.");
    setBusy(true);
    setError(null);
    try {
      const r = await api.correctWriting(auth.token, { taskId: task.id, text, level: state.placement?.level });
      setFeedback(r.feedback);
      recordMistakes(r.feedback.errors, 'ecrit');
      logActivity(`write:${task.id}`);
      const first = state.writing?.[task.id] === undefined;
      recordWriting(task.id, r.feedback.score);
      recordPractice(r.feedback.score >= 70, first ? XP_WRITING : 10);
      setTimeout(() => document.getElementById('correction')?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'vie' })} aria-label="Retour au parcours VIE">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">
          {task.kind === 'email' ? 'E-mail' : 'LinkedIn'} · {task.level}
        </span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>{task.title}</h1>
        <p className="lead">{task.brief}</p>
      </div>

      <section className="card soft">
        <span className="eyebrow">À ne pas oublier</span>
        <ul className="checks small">
          {task.checklist.map((c) => (
            <li key={c}>
              <Icon name="check" size={18} /> {c}
            </li>
          ))}
        </ul>
      </section>

      <details className="card">
        <summary>
          <strong>Tournures utiles</strong>
        </summary>
        <ul className="examples" style={{ marginTop: 10 }}>
          {task.phrases.map((p) => (
            <li key={p.en} className="example">
              <span className="grow">
                <span className="en">{p.en}</span>
                <span className="fr">{p.fr}</span>
              </span>
              <SpeakButton text={p.en} />
            </li>
          ))}
        </ul>
      </details>

      <label className="field">
        Ton texte en anglais
        <textarea
          className="answer-box"
          rows={10}
          lang="en"
          spellCheck
          autoCapitalize="sentences"
          placeholder={task.kind === 'email' ? 'Dear …,' : 'Écris ton texte ici…'}
          value={text}
          maxLength={2500}
          onChange={(e) => setText(e.target.value)}
          disabled={busy}
        />
        <span className="help">{words} mots · brouillon gardé sur cet appareil</span>
      </label>

      {error && <p className="form-error">{error}</p>}
      <AiOffline what="corriger ton texte">Continue à écrire : ton brouillon est gardé sur cet appareil. Tu lanceras la correction quand le réseau reviendra.</AiOffline>

      <button className="btn signature wide" disabled={busy || !online || words < 8} onClick={() => void submit()}>
        {busy ? 'Correction en cours…' : feedback ? 'Corriger à nouveau' : 'Corriger mon texte'}
      </button>

      {feedback && (
        <div id="correction" className="stack">
          <div className="results" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="score-big">
              {feedback.score}
              <span>%</span>
            </div>
            <p className="lead">{feedback.summary}</p>
          </div>
          {feedback.errors.length > 0 && (
            <section className="stack">
              <h3 className="section-title">Tes erreurs, expliquées</h3>
              <CoachErrors errors={feedback.errors} />
            </section>
          )}
          {feedback.tone && (
            <section className="card soft">
              <span className="eyebrow">Ton et structure</span>
              <p className="small">{feedback.tone}</p>
            </section>
          )}
          {feedback.improved && (
            <section className="card raised">
              <div className="spread">
                <span className="eyebrow">Ta version corrigée</span>
                <button className="btn sm" onClick={() => void navigator.clipboard?.writeText(feedback.improved)}>
                  Copier
                </button>
              </div>
              <p style={{ whiteSpace: 'pre-line' }} lang="en">
                {feedback.improved}
              </p>
            </section>
          )}
          {feedback.tips.length > 0 && (
            <section className="card success">
              <h3>Pour la prochaine fois</h3>
              <ul className="checks">
                {feedback.tips.map((t, i) => (
                  <li key={i}>
                    <Icon name="bulb" size={20} /> {t}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {feedback.encouragement && <p className="center muted">{feedback.encouragement}</p>}
        </div>
      )}

      <button className="link-btn center" onClick={() => setShowModel((v) => !v)}>
        {showModel ? "Masquer l'exemple" : 'Voir un exemple de bonne réponse'}
      </button>
      {showModel && (
        <section className="card">
          <span className="eyebrow">Exemple</span>
          <p style={{ whiteSpace: 'pre-line' }} lang="en">
            {task.model}
          </p>
        </section>
      )}
    </div>
  );
}
