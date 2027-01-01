import { useState } from 'react';
import { UNIT_BY_ID } from '../content';
import { CONTROL_PASS, CONTROL_PER_ITEM, controlKey, SUITCASE_BY_ID, SUITCASES, type Suitcase as Case, type SuitcaseItem } from '../content/suitcases';
import { Bagou, Obj } from '../components/Bagou';
import { Confetti } from '../components/Celebrations';
import { Icon } from '../components/Icon';
import { profileOf } from '../engine/profile';
import { isUnlocked } from '../engine/stats';
import { buildControl, currentSuitcase, isPlural, nextItem, stickersWon, suitcaseView, upper } from '../engine/suitcase';
import { logActivity, recordAnswer, recordGame, useStore } from '../engine/store';
import type { Nav } from '../App';
import { Results } from './Results';
import { Session, type SessionResult } from './Session';

const Missing = ({ nav }: { nav: Nav }) => (
  <div className="page">
    <p>Valise introuvable.</p>
    <button className="btn" onClick={() => nav({ name: 'home' })}>Retour</button>
  </div>
);

/** « Dans ta valise » : les objets gagnés, ceux à repasser, ceux qui manquent. */
export function SuitcaseScreen({ id, nav }: { id: string; nav: Nav }) {
  const { state } = useStore();
  const suitcase = SUITCASE_BY_ID[id];
  if (!suitcase) return <Missing nav={nav} />;
  const view = suitcaseView(state, suitcase);
  const creased = view.items.filter((i) => i.state === 'creased').map((i) => i.item);
  const next = nextItem(view);
  const idx = SUITCASES.indexOf(suitcase);
  const current = currentSuitcase(state).suitcase === suitcase;
  const step = (d: number) => nav({ name: 'valise', id: SUITCASES[idx + d].id });
  const open = (item: SuitcaseItem, creasedItem: boolean) => nav(creasedItem ? { name: 'repasser', id: item.unit } : { name: 'unit', id: item.unit });
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'home' })} aria-label="Retour à l'accueil">
          <Icon name="arrow-left" size={20} />
        </button>
        <div className="case-steps">
          <button className="icon-btn" disabled={idx === 0} onClick={() => step(-1)} aria-label="Valise précédente"><Icon name="arrow-left" size={18} /></button>
          <span>Valise {idx + 1} sur {SUITCASES.length}</span>
          <button className="icon-btn" disabled={idx === SUITCASES.length - 1} onClick={() => step(1)} aria-label="Valise suivante"><Icon name="arrow-right" size={18} /></button>
        </div>
      </div>
      <div className="case-head">
        <div>
          <h1>{current ? 'Dans ta valise' : `Cap sur ${suitcase.city}`}</h1>
          <p className="lead">
            {view.departed ? `${suitcase.city} : tu y es arrivé.` : `${view.packed} objet${view.packed > 1 ? 's' : ''} sur ${view.items.length} pour ${suitcase.city}`}
          </p>
        </div>
        <Bagou size={104} label={suitcase.label} mood={creased.length ? 'froisse' : view.full ? 'fier' : 'content'} stickers={stickersWon(state)} />
      </div>
      <ul className="case-items">
        {view.items.map(({ item, state: st }) => (
          <li key={item.unit}>
            <button className={st} disabled={st === 'missing' && !isUnlocked(state, UNIT_BY_ID[item.unit])} onClick={() => open(item, st === 'creased')}>
              <Obj name={item.object} size={50} ghost={st === 'missing'} creased={st === 'creased'} />
              {st === 'creased' && <Wrinkle />}
              <span>{item.skill}</span>
              <span className="sr-only">{st === 'missing' ? `${upper(item.name)}, pas encore gagné` : st === 'creased' ? `${upper(item.name)}, à repasser` : `${upper(item.name)}, dans la valise`}</span>
            </button>
          </li>
        ))}
      </ul>
      {creased.length > 0 ? (
        <>
          <p>
            {upper(creased[0].name)} {isPlural(creased[0].name) ? 'sont froissées' : 'a des plis'} : il y a des erreurs à revoir
            {creased.length > 1 ? `, et ${creased.length - 1} autre${creased.length > 2 ? 's objets attendent' : ' objet attend'}.` : '.'}
          </p>
          <button className="btn signature wide" onClick={() => nav({ name: 'repasser', id: creased[0].unit })}>Repasser {creased[0].name}</button>
          {next && <button className="btn wide" onClick={() => nav({ name: 'unit', id: next.unit })}>Attraper {next.name}</button>}
        </>
      ) : (
        next && isUnlocked(state, UNIT_BY_ID[next.unit]) && <button className="btn signature wide" onClick={() => nav({ name: 'unit', id: next.unit })}>Attraper {next.name}</button>
      )}
      {view.full && !view.departed && (
        <button className={`btn wide ${creased.length ? '' : 'signature'}`} onClick={() => nav({ name: 'controle', id })}>Passer le contrôle</button>
      )}
      {view.departed && <button className="btn wide" onClick={() => nav({ name: 'depart', id })}>Revoir ma carte d’embarquement</button>}
    </div>
  );
}

const Wrinkle = () => (
  <svg width="62" height="14" viewBox="0 0 62 14" aria-hidden="true" className="wrinkle">
    <path d="M4 7q6-7 12 0t12 0 12 0 12 0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

/** Une leçon réussie pour la première fois : l'objet rejoint la valise. */
export function ObjectWon({ suitcase, item, result, note, nav, onMistakes }: { suitcase: Case; item: SuitcaseItem; result: SessionResult; note?: string; nav: Nav; onMistakes: () => void }) {
  const { state } = useStore();
  const view = suitcaseView(state, suitcase);
  const left = view.items.length - view.packed;
  const others = view.items.filter((i) => i.state !== 'missing' && i.item !== item).map((i) => i.item.object);
  return (
    <div className="won">
      <div className="won-stage">
        <span className="won-object"><Obj name={item.object} size={140} /></span>
        <Bagou size={250} open mood="fier" inside={others} label={suitcase.label} />
      </div>
      <section className="won-sheet">
        <div>
          <h1>{upper(item.name)} {isPlural(item.name) ? 'sont' : 'est'} dans la valise</h1>
          <p>
            Tu sais maintenant {item.can}. {left > 1 ? `Plus que ${left} objets avant ${suitcase.city}.` : left === 1 ? `Plus qu’un objet avant ${suitcase.city}.` : 'La valise est pleine !'}
          </p>
          <p className="small">
            {result.correct} sur {result.total} du premier coup, +{result.xp} XP.{note ? ` ${note}` : ''}
          </p>
          {item.say && (
            <button className="btn wide" onClick={() => nav({ name: 'oral', id: item.say! })}>
              <Icon name="mic" size={22} /> Le dire à voix haute
            </button>
          )}
          <button className="btn signature wide" onClick={() => nav(left ? { name: 'home' } : { name: 'controle', id: suitcase.id })}>{left ? 'Continuer' : 'Passer le contrôle'}</button>
          {result.mistakes.length > 0 && <button className="link-btn" onClick={onMistakes}>Voir {result.mistakes.length > 1 ? `mes ${result.mistakes.length} erreurs` : 'mon erreur'}</button>}
        </div>
      </section>
      <Confetti />
    </div>
  );
}

/** Le contrôle : un petit bilan sur les objets de la valise. Réussi, Bagou décolle. */
export function Control({ id, nav }: { id: string; nav: Nav }) {
  const { state } = useStore();
  const suitcase = SUITCASE_BY_ID[id];
  const [questions, setQuestions] = useState<ReturnType<typeof buildControl> | null>(null);
  const [result, setResult] = useState<SessionResult | null>(null);
  if (!suitcase) return <Missing nav={nav} />;
  const view = suitcaseView(state, suitcase);
  const size = suitcase.items.length * CONTROL_PER_ITEM;
  const start = () => {
    setResult(null);
    setQuestions(buildControl(suitcase));
  };

  if (questions && result) {
    if ((result.correct / result.total) * 100 >= CONTROL_PASS) return <Departure id={id} nav={nav} score={`${result.correct} / ${result.total}`} />;
    const missed = suitcase.items.filter((i) => questions.some((q) => q.unitId === i.unit && !result.firstTry[q.exercise.id]));
    return (
      <Results
        result={result}
        title={`Contrôle avant ${suitcase.city}`}
        heading="Pas encore, mais presque"
        lead={`Il faut ${CONTROL_PASS} % pour décoller. ${missed.length > 1 ? 'Quelques objets sont froissés' : 'Un objet est froissé'} : repasse-${missed.length > 1 ? 'les' : 'le'}, puis retente.`}
        actions={[
          ...(missed.length ? [{ label: `Repasser ${missed[0].name}`, primary: true, onClick: () => nav({ name: 'repasser', id: missed[0].unit }) }] : []),
          { label: 'Refaire le contrôle', onClick: start },
          { label: 'Voir la valise', onClick: () => nav({ name: 'valise', id }) }
        ]}
      />
    );
  }

  if (questions) {
    return (
      <Session
        exercises={questions.map((q) => q.exercise)}
        mode="exam"
        tag="Contrôle"
        title={suitcase.city}
        onQuit={() => setQuestions(null)}
        onFinish={(r) => {
          for (const q of questions) recordAnswer(q.exercise.id, !!r.firstTry[q.exercise.id]);
          recordGame(controlKey(id), Math.round((r.correct / r.total) * 100));
          logActivity(controlKey(id));
          setResult({ ...r, xp: r.correct * 10 });
        }}
      />
    );
  }

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'home' })} aria-label="Retour à l'accueil">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <Bagou size={170} className="mid" mood={view.full ? 'concentre' : 'attend'} label={suitcase.label} />
      <h1>Le contrôle avant {suitcase.city}</h1>
      {view.full ? (
        <>
          <p className="lead">{size} questions sur ce qu’il y a dans la valise. Il en faut {Math.ceil((size * CONTROL_PASS) / 100)} de justes pour décoller. Les corrections arrivent à la fin, et tu peux recommencer quand tu veux.</p>
          {view.best !== undefined && <span className="tag soft" style={{ alignSelf: 'flex-start' }}>Meilleur score : {view.best} %</span>}
          <button className="btn signature wide" onClick={start}>Commencer</button>
        </>
      ) : (
        <>
          <p className="lead">Il manque encore {view.items.length - view.packed > 1 ? `${view.items.length - view.packed} objets` : 'un objet'} dans la valise. Le contrôle s’ouvre quand elle est pleine.</p>
          <button className="btn signature wide" onClick={() => nav({ name: 'valise', id })}>Voir la valise</button>
        </>
      )}
    </div>
  );
}

const BARS = [3, 2, 5, 2, 6, 2, 1, 6, 2, 4, 5, 2, 6, 2, 5, 2, 5, 3, 2, 5, 3, 5, 2, 4, 5, 2, 5, 4, 2, 5, 3, 2, 5, 4, 2, 5, 2, 4, 4, 3];

/** Valise bouclée : la carte d'embarquement, la mission à voix haute, puis le décollage. */
export function Departure({ id, nav, score }: { id: string; nav: Nav; score?: string }) {
  const { state } = useStore();
  const [leaving, setLeaving] = useState(false);
  const suitcase = SUITCASE_BY_ID[id];
  if (!suitcase) return <Missing nav={nav} />;
  const view = suitcaseView(state, suitcase);
  if (!view.departed) return <Control id={id} nav={nav} />;
  const idx = SUITCASES.indexOf(suitcase);
  const from = idx ? SUITCASES[idx - 1].city : 'Chez toi';
  const next = SUITCASES[idx + 1];
  const won = stickersWon(state);
  const takeOff = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return nav({ name: 'home' });
    setLeaving(true);
    setTimeout(() => nav({ name: 'home' }), 1100);
  };
  let x = 0;
  return (
    <div className={`departure ${leaving ? 'leaving' : ''}`}>
      {score && <Confetti />}
      <h1>{score ? 'Valise bouclée !' : `${suitcase.city}, tu y es`}</h1>
      <div className="departure-plane">
        <svg viewBox="0 0 390 130" aria-hidden="true">
          <path d="M120 50 12 10q-10-2-6 10l22 42 92 36zM270 50l108-40q10-2 6 10l-22 42-92 36z" fill="#FFD23F" />
        </svg>
        <Bagou size={230} mood="depart" stickers={won.slice(0, won.indexOf(suitcase.code) + 1)} title="Bagou prêt au départ" />
      </div>
      <section className="boarding">
        <div className="boarding-route">
          <strong>{from}</strong>
          <Icon name="plane" size={26} />
          <strong>{suitcase.city}</strong>
        </div>
        <dl>
          <div><dt>Passager</dt><dd>{profileOf(state).name || 'Toi'}</dd></div>
          <div><dt>Bagage</dt><dd>{view.items.length} objets</dd></div>
          <div><dt>Contrôle</dt><dd>{score ?? `${view.best} %`}</dd></div>
        </dl>
        <div className="boarding-stub">
          <p>À l’arrivée : {suitcase.mission.text.charAt(0).toLowerCase() + suitcase.mission.text.slice(1)} À voix haute, avec l’IA.</p>
          <button className="link-btn ink" onClick={() => nav({ name: 'chat', id: suitcase.mission.scenario })}>Faire la mission</button>
          <svg viewBox="0 0 222 30" preserveAspectRatio="none" aria-hidden="true">
            {BARS.map((w, i) => {
              const bar = <rect key={i} x={x} width={w} height="30" fill="currentColor" />;
              x += w + 2;
              return bar;
            })}
          </svg>
        </div>
      </section>
      <button className="btn signature wide" disabled={leaving} onClick={score ? takeOff : () => nav({ name: 'valise', id })}>{score ? (next ? `Décoller, puis cap sur ${next.city}` : 'Décoller') : 'Retour à la valise'}</button>
    </div>
  );
}
