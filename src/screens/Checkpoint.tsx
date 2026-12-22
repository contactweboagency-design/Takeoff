import { useMemo, useState } from 'react';
import { LEVELS, UNIT_BY_ID, UNITS, type Level } from '../content';
import { buildCheckpoint, CHECKPOINT_PASS, CHECKPOINT_SIZE, checkpointKey } from '../content/checkpoints';
import { Icon } from '../components/Icon';
import { levelProgress } from '../engine/stats';
import { logActivity, recordAnswer, recordGame, useStore } from '../engine/store';
import type { Nav } from '../App';
import { Results } from './Results';
import { Session, type SessionResult } from './Session';

/** Bilan de fin de niveau : sans correction pendant l'épreuve, puis les leçons à revoir. */
export function Checkpoint({ id, nav }: { id: string; nav: Nav }) {
  const { state } = useStore();
  const level = LEVELS.includes(id as Level) ? (id as Level) : null;
  const [phase, setPhase] = useState<'intro' | 'test' | 'done'>('intro');
  const [run, setRun] = useState(0);
  const [result, setResult] = useState<SessionResult | null>(null);
  const questions = useMemo(() => (level ? buildCheckpoint(level, UNITS.filter((u) => u.level === level)) : []), [level, run]);

  if (!level) {
    return (
      <div className="page">
        <p>Bilan introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'grammar' })}>Retour</button>
      </div>
    );
  }
  const start = () => {
    setRun((r) => r + 1);
    setPhase('test');
  };
  const next = LEVELS[LEVELS.indexOf(level) + 1];

  if (phase === 'test') {
    return (
      <Session
        key={run}
        exercises={questions.map((q) => q.exercise)}
        mode="exam"
        title={`Niveau ${level}`}
        onQuit={() => setPhase('intro')}
        onFinish={(r) => {
          // Les erreurs partent dans les révisions, comme pour une leçon.
          for (const q of questions) recordAnswer(q.exercise.id, !!r.firstTry[q.exercise.id]);
          recordGame(checkpointKey(level), Math.round((r.correct / r.total) * 100));
          logActivity(checkpointKey(level));
          setResult({ ...r, xp: r.correct * 10 });
          setPhase('done');
        }}
      />
    );
  }

  if (phase === 'done' && result) {
    const passed = (result.correct / result.total) * 100 >= CHECKPOINT_PASS;
    const counts: Record<string, number> = {};
    for (const q of questions) if (!result.firstTry[q.exercise.id]) counts[q.unitId] = (counts[q.unitId] ?? 0) + 1;
    const review = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 3).map((u) => UNIT_BY_ID[u]);
    return (
      <Results
        result={result}
        title={`Bilan ${level}`}
        heading={passed ? `Niveau ${level} validé !` : 'Pas encore, mais tu sais quoi revoir'}
        lead={passed ? (next ? `Le niveau ${next} est ouvert.` : 'Tu as terminé tout le parcours de grammaire. Chapeau !') : `Il faut ${CHECKPOINT_PASS} %. Commence par les leçons ci-dessous, puis retente.`}
        actions={[
          ...(passed && next ? [{ label: `Commencer le ${next}`, primary: true, onClick: () => nav({ name: 'unit', id: UNITS.find((u) => u.level === next)!.id }) }] : []),
          ...review.map((u, i) => ({ label: `Revoir : ${u.title}`, primary: !passed && i === 0, onClick: () => nav({ name: 'unit', id: u.id }) })),
          { label: 'Refaire le bilan', onClick: start },
          { label: 'Retour au parcours', onClick: () => nav({ name: 'grammar' }) }
        ]}
      />
    );
  }

  const p = levelProgress(state, level);
  const best = state.games?.[checkpointKey(level)]?.best;
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'grammar' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag ink">Bilan {level}</span>
      </div>
      <div className="stack" style={{ gap: 6, marginTop: 6 }}>
        <h1>Es-tu solide en {level} ?</h1>
        <p className="lead">{CHECKPOINT_SIZE} questions qui mélangent toutes les règles du niveau. Les corrections arrivent à la fin.</p>
      </div>
      <ul className="card raised checks">
        <li><Icon name="target" /> {CHECKPOINT_PASS} % pour valider le niveau{next ? ` et ouvrir le ${next}` : ''}</li>
        <li><Icon name="bulb" /> Chaque erreur t’indique la leçon à revoir</li>
        <li><Icon name="review" /> Les questions changent à chaque essai</li>
      </ul>
      {p.done < p.total && (
        <p className="small muted">
          Tu as réussi {p.done} leçon{p.done > 1 ? 's' : ''} sur {p.total} à ce niveau. Tu peux tenter le bilan maintenant, ou finir les leçons d’abord.
        </p>
      )}
      {best !== undefined && <span className="tag soft" style={{ alignSelf: 'flex-start' }}>Meilleur score : {best} %</span>}
      <button className="btn signature wide" onClick={start}>Commencer le bilan</button>
    </div>
  );
}
