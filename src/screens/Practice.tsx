import { useState } from 'react';
import { ALL_UNITS, LEVELS, UNIT_BY_ID } from '../content';
import type { Exercise } from '../content/types';
import { AiOffline } from '../components/Offline';
import { useOnline } from '../engine/network';
import { Icon } from '../components/Icon';
import { api } from '../engine/api';
import { weakUnits } from '../engine/stats';
import { useStore } from '../engine/store';
import type { ProgressState } from '../engine/state';
import type { Nav } from '../App';
import { Results } from './Results';
import { Session, type SessionResult } from './Session';

/** Les exercices ratés récemment dans ces unités (encore en révision). */
function recentMistakes(s: ProgressState, unitIds: string[], max = 6): string[] {
  return Object.entries(s.srs)
    .filter(([id, c]) => c.lapses > 0 && unitIds.includes(id.split('#')[0]))
    .sort((a, b) => b[1].updatedAt - a[1].updatedAt)
    .slice(0, max)
    .map(([id]) => id);
}

export function Practice({ nav }: { nav: Nav }) {
  const { state, auth } = useStore();
  const weak = weakUnits(state, 3);
  const [picked, setPicked] = useState<string[]>(() => weak.map((w) => w.unit.id).slice(0, 2));
  const online = useOnline();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exercises, setExercises] = useState<Exercise[] | null>(null);
  const [result, setResult] = useState<SessionResult | null>(null);
  const [run, setRun] = useState(0);
  // Dernière source choisie, pour « Nouvelle série » : des règles, ou le carnet d'erreurs.
  const [fromBook, setFromBook] = useState(false);
  const book = Object.values(state.mistakes ?? {})
    .filter((m) => m.card.box >= 0 && m.kind !== 'prononciation' && m.said)
    .sort((a, b) => b.count - a.count || b.updatedAt - a.updatedAt)
    .slice(0, 8);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= 3 ? [...p.slice(1), id] : [...p, id]));

  const generate = async (useBook = fromBook) => {
    setFromBook(useBook);
    if (!auth) return setError("Connecte-toi (onglet Profil) : les exercices sur mesure sont créés par l'IA.");
    setBusy(true);
    setError(null);
    try {
      const r = useBook
        ? await api.practiceMistakes(auth.token, { mistakes: book.map(({ said, better, why }) => ({ said, better, why })), level: state.placement?.level })
        : await api.practice(auth.token, { unitIds: picked, exerciseIds: recentMistakes(state, picked), level: state.placement?.level });
      setResult(null);
      setExercises(r.exercises);
      setRun((n) => n + 1);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  if (exercises && !result) {
    return (
      <Session
        key={run}
        exercises={exercises}
        mode="practice"
        title="Sur mesure"
        onQuit={() => setExercises(null)}
        onFinish={(r) => setResult(r)}
      />
    );
  }

  if (exercises && result) {
    return (
      <Results
        result={result}
        title="Exercices sur mesure"
        hideScoreVerdict
        noReview
        lead={result.correct / result.total >= 0.8 ? 'Belle série ! Tu peux passer à une autre règle.' : 'Relis les explications ci-dessous, puis génère une nouvelle série sur la même règle.'}
        actions={[
          { label: busy ? 'Création…' : 'Nouvelle série', primary: true, onClick: () => void generate() },
          { label: 'Changer de règles', onClick: () => { setExercises(null); setResult(null); } },
          { label: 'Retour', onClick: () => nav({ name: 'coach', id: 'plan' }) }
        ]}
      />
    );
  }

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'coach', id: 'plan' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag blue">Créé par l'IA</span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>Exercices sur mesure</h1>
        <p className="lead">L'IA crée 8 exercices nouveaux sur tes points faibles, à partir de tes erreurs récentes, et t'explique chaque réponse.</p>
      </div>

      <AiOffline what="créer des exercices">Tes erreurs sont déjà dans Repasser et dans ton carnet : tu peux les retravailler sans internet.</AiOffline>
      {book.length > 0 && (
        <button className="card quick" disabled={busy || !online} onClick={() => void generate(true)}>
          <span className="tile"><Icon name="warning" size={26} /></span>
          <span className="grow">
            <strong>À partir de mon carnet d'erreurs</strong>
            <span className="muted small">{busy && fromBook ? "L'IA prépare tes exercices…" : `Tes ${book.length > 1 ? `${book.length} fautes les plus fréquentes` : 'fautes'} à l'oral et à l'écrit`}</span>
          </span>
          <Icon name="arrow-right" size={22} />
        </button>
      )}

      {weak.length > 0 ? (
        <section className="card soft">
          <span className="eyebrow">Tes points faibles en ce moment</span>
          <div className="filters">
            {weak.map((w) => (
              <button key={w.unit.id} className={`tag ${picked.includes(w.unit.id) ? 'ink' : 'outline'}`} onClick={() => toggle(w.unit.id)}>
                {w.unit.title} · {w.count} erreur{w.count > 1 ? 's' : ''}
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="card soft">
          <p className="small muted">Pas encore d'erreurs en révision : choisis une ou plusieurs règles ci-dessous.</p>
        </section>
      )}

      <label className="field">
        Ajouter une règle
        <select
          className="answer-box"
          value=""
          onChange={(e) => {
            if (e.target.value) toggle(e.target.value);
          }}
        >
          <option value="">Choisir…</option>
          {LEVELS.map((l) => (
            <optgroup key={l} label={l}>
              {ALL_UNITS.filter((u) => u.level === l && u.module === 'grammar').map((u) => (
                <option key={u.id} value={u.id}>
                  {u.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      {picked.length > 0 && (
        <div className="filters">
          {picked.map((id) => (
            <button key={id} className="tag ink" onClick={() => toggle(id)} aria-label={`Retirer ${UNIT_BY_ID[id]?.title}`}>
              {UNIT_BY_ID[id]?.title} ✕
            </button>
          ))}
        </div>
      )}

      {error && <p className="form-error">{error}</p>}

      <div className="sticky-cta">
        <button className="btn signature wide" disabled={busy || !online || picked.length === 0} onClick={() => void generate(false)}>
          {busy ? "L'IA prépare tes exercices…" : picked.length ? `Créer 8 exercices (${picked.length} règle${picked.length > 1 ? 's' : ''})` : 'Choisis au moins une règle'}
        </button>
      </div>
    </div>
  );
}
