import { useMemo, useState } from 'react';
import { EXERCISE_BY_ID } from '../content';
import { activeCards, dueCards, INTERVALS } from '../engine/srs';
import { weakUnits } from '../engine/stats';
import { getSnapshot, logActivity, useStore } from '../engine/store';
import { ITEM_BY_UNIT } from '../content/suitcases';
import { Bagou, Obj } from '../components/Bagou';
import { Icon } from '../components/Icon';
import { dueFlashIds } from '../engine/decks';
import type { ProgressState } from '../engine/state';
import { isPlural, upper } from '../engine/suitcase';
import { dueMistakes } from '../engine/teacher-state';
import type { Nav } from '../App';
import { Results } from './Results';
import { Session, type SessionResult } from './Session';

const SESSION_SIZE = 15;

const dueOf = (s: ProgressState, unitId?: string) => dueCards(s.srs).filter((id) => EXERCISE_BY_ID[id] && (!unitId || EXERCISE_BY_ID[id].unit.id === unitId));

function when(ts: number): string {
  const diff = ts - Date.now();
  const days = Math.ceil(diff / 86_400_000);
  if (days <= 1) return 'demain';
  return `dans ${days} jours`;
}

/** « Repasser » : les erreurs à revoir, rangées par objet froissé. Avec `unitId`, on repasse cet objet tout de suite. */
export function Review({ nav, unitId }: { nav: Nav; unitId?: string }) {
  const { state } = useStore();
  const [phase, setPhase] = useState<'intro' | 'session' | 'done'>(() => (unitId && dueOf(getSnapshot().state, unitId).length ? 'session' : 'intro'));
  const [result, setResult] = useState<SessionResult | null>(null);
  const due = dueOf(state, unitId);
  const learning = activeCards(state.srs).filter((id) => EXERCISE_BY_ID[id]);
  const mastered = Object.values(state.srs).filter((c) => c.box < 0).length;
  const weak = weakUnits(state);
  const nextDue = learning.map((id) => state.srs[id].due).filter((d) => d > Date.now()).sort((a, b) => a - b)[0];

  // On fige la liste au lancement de la séance
  const [batch, setBatch] = useState<string[]>(() => (unitId ? dueOf(getSnapshot().state, unitId).slice(0, SESSION_SIZE) : []));
  const exercises = useMemo(() => batch.map((id) => EXERCISE_BY_ID[id].exercise), [batch]);

  if (phase === 'session' && exercises.length) {
    return (
      <Session
        exercises={exercises}
        mode="review"
        title="Révisions"
        object={unitId ? ITEM_BY_UNIT[unitId]?.item.object : undefined}
        onQuit={() => (unitId ? nav({ name: 'review' }) : setPhase('intro'))}
        onFinish={(r) => {
          setResult(r);
          logActivity('review');
          setPhase('done');
        }}
      />
    );
  }

  if (phase === 'done' && result) {
    const item = unitId ? ITEM_BY_UNIT[unitId]?.item : undefined;
    return (
      <Results
        result={result}
        title="C’est repassé !"
        heading={due.length ? 'Encore quelques plis' : item ? `${upper(item.name)} ${isPlural(item.name) ? 'sont' : 'est'} comme neuf${isPlural(item.name) ? 's' : ''}` : undefined}
        hideScoreVerdict
        actions={[
          ...(due.length ? [{ label: `Continuer (${due.length})`, primary: true, onClick: () => { setBatch(due.slice(0, SESSION_SIZE)); setPhase('session'); } }] : []),
          { label: 'Retour à la valise', primary: !due.length, onClick: () => nav({ name: 'home' }) }
        ]}
      />
    );
  }

  const launch = () => {
    setBatch(due.slice(0, SESSION_SIZE));
    setPhase('session');
  };
  // Cartes par boîte de Leitner : 0 = à revoir tout de suite … 5 = dans 35 jours
  const boxes = INTERVALS.map((_, b) => learning.filter((id) => state.srs[id].box === b).length);
  const maxBox = Math.max(1, ...boxes);
  const BOX_COLORS = ['var(--berry)', 'var(--sun)', 'var(--sun)', 'var(--mint)', 'var(--mint)', 'var(--blue)'];
  const minutes = Math.max(1, Math.round(Math.min(due.length, SESSION_SIZE) * 0.25));

  const byUnit = new Map<string, number>();
  for (const id of due) {
    const u = EXERCISE_BY_ID[id].unit.id;
    byUnit.set(u, (byUnit.get(u) ?? 0) + 1);
  }
  const objects = [...byUnit].flatMap(([id, n]) => (ITEM_BY_UNIT[id] ? [{ item: ITEM_BY_UNIT[id].item, n }] : []));
  const cards = dueFlashIds(state.flash).length;
  const book = dueMistakes(state.mistakes).length;

  return (
    <div className="page">
      <div className="case-head">
        <div>
          <h1>Repasser</h1>
          <p className="lead">
            {due.length ? `${due.length} question${due.length > 1 ? 's' : ''} à revoir, environ ${minutes} min.` : nextDue ? `Tout est lisse. Prochain repassage ${when(nextDue)}.` : 'Tout est lisse. Tes erreurs arriveront ici.'}
          </p>
        </div>
        <Bagou size={104} mood={due.length ? 'froisse' : 'content'} />
      </div>

      {objects.length > 0 && (
        <div className="rows">
          {objects.slice(0, 6).map(({ item, n }) => (
            <button key={item.unit} onClick={() => nav({ name: 'repasser', id: item.unit })}>
              <Obj name={item.object} size={38} creased />
              <strong>{upper(item.name)}</strong>
              <span className="muted small">{n} pli{n > 1 ? 's' : ''}</span>
              <Icon name="arrow-right" size={18} />
            </button>
          ))}
        </div>
      )}
      {due.length > 0 && (
        <button className="btn signature wide" onClick={launch}>
          Tout repasser
        </button>
      )}

      <h2 className="section-title">À revoir aussi</h2>
      <div className="rows">
        <button onClick={() => nav(cards ? { name: 'deck', id: 'due' } : { name: 'cards' })}>
          <span className="rows-icon"><Icon name="cards" size={22} className="plain" /></span>
          <strong>Cartes de mots</strong>
          <span className="muted small">{cards ? `${cards} à revoir` : 'À jour'}</span>
          <Icon name="arrow-right" size={18} />
        </button>
        <button onClick={() => nav({ name: 'coach', id: 'mistakes' })}>
          <span className="rows-icon"><Icon name="warning" size={22} className="plain" /></span>
          <strong>Carnet d'erreurs</strong>
          <span className="muted small">{book ? `${book} à retravailler` : 'À jour'}</span>
          <Icon name="arrow-right" size={18} />
        </button>
      </div>

      {(learning.length > 0 || mastered > 0) && (
        <details className="card">
          <summary>Ma mémoire en détail</summary>
          <div className="boxes" role="img" aria-label="Cartes par délai de révision">
            {boxes.map((n, b) => (
              <div key={b} className="box-col">
                <span>{n}</span>
                <div className="box-bar" style={{ height: `${Math.max(8, (n / maxBox) * 120)}px`, background: BOX_COLORS[b] }} />
                <span className="eyebrow">{b === 0 ? 'Auj.' : `${INTERVALS[b]} j`}</span>
              </div>
            ))}
          </div>
          <p className="muted small">
            {mastered} notion{mastered > 1 ? 's' : ''} acquise{mastered > 1 ? 's' : ''} au total. Bien répondue, une question passe à la boîte suivante et revient plus tard.
          </p>
          {weak.length > 0 && <h3>Tes points faibles</h3>}
          {weak.map(({ unit, count }) => (
            <button key={unit.id} className="memo-item" onClick={() => nav({ name: 'unit', id: unit.id })}>
              <strong>{unit.title}</strong>
              <span className="tag soft">
                {count} erreur{count > 1 ? 's' : ''}
              </span>
            </button>
          ))}
        </details>
      )}
    </div>
  );
}
