import { useEffect, useState } from 'react';
import { trackOf, UNIT_BY_ID } from '../content';
import { trackOfUnit } from '../content/library';
import { FormsTable } from '../components/FormsTable';
import { WordList } from '../components/WordList';
import { AskButton } from '../components/Teacher';
import { Icon } from '../components/Icon';
import { Rich } from '../components/Rich';
import { SpeakButton } from '../components/SpeakButton';
import { Stars } from '../components/UnitCard';
import { prepareSpeech } from '../engine/speech';
import { isUnlocked, stars } from '../engine/stats';
import { recordGame, recordUnitResult, useStore } from '../engine/store';
import type { Nav } from '../App';
import { Results } from './Results';
import { Session, type SessionResult } from './Session';

export function UnitScreen({ id, nav, startPractice }: { id: string; nav: Nav; startPractice?: boolean }) {
  const unit = UNIT_BY_ID[id];
  const { state } = useStore();
  const [phase, setPhase] = useState<'lesson' | 'practice' | 'results'>(startPractice ? 'practice' : 'lesson');
  const [result, setResult] = useState<SessionResult | null>(null);
  const [run, setRun] = useState(0);
  // Série 2 : les exercices « Pour aller plus loin »
  const [extra, setExtra] = useState(false);

  useEffect(() => {
    if (unit && state.settings.tts) prepareSpeech(unit.lesson.flatMap((l) => l.examples?.map((e) => e.en) ?? []));
  }, [unit]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!unit) return <div className="page"><p>Unité introuvable.</p></div>;
  const unlocked = isUnlocked(state, unit);
  const track = trackOf(unit);
  const isVie = unit.module === 'vie';
  const lib = unit.module === 'library' ? trackOfUnit(unit.id) : undefined;
  const idx = track.indexOf(unit);
  const nextUnit = track[idx + 1];
  const back = () => nav(isVie ? { name: 'vie' } : lib ? { name: 'track', id: lib.id } : { name: 'grammar' });
  const progress = state.units[unit.id];
  const extraKey = `serie2:${unit.id}`;
  const extraBest = state.games?.[extraKey]?.best;
  const start = (second: boolean) => {
    setExtra(second);
    setRun((r) => r + 1);
    setPhase('practice');
  };

  if (phase === 'practice') {
    return (
      <Session
        key={run}
        exercises={extra && unit.more ? unit.more : unit.exercises}
        mode="unit"
        title={extra ? `${unit.title} · série 2` : unit.title}
        onQuit={() => setPhase('lesson')}
        onFinish={(r) => {
          const score = Math.round((r.correct / r.total) * 100);
          if (extra) recordGame(extraKey, score);
          else recordUnitResult(unit.id, score);
          setResult(r);
          setPhase('results');
        }}
      />
    );
  }

  if (phase === 'results' && result) {
    const passed = result.correct / result.total >= 0.8;
    return (
      <Results
        result={result}
        title={unit.title}
        heading={extra ? (passed ? 'Série 2 réussie !' : 'Encore un effort !') : undefined}
        lead={extra ? (passed ? 'Tu maîtrises vraiment cette règle.' : 'Cette série est plus dure. Relis la leçon et retente.') : undefined}
        passMessage={nextUnit ? (isVie || lib ? `${unit.title} est validé. Passe à « ${nextUnit.title} ».` : `${unit.title} est validé. L'unité ${idx + 2} est ouverte.`) : isVie ? 'Tu as terminé le vocabulaire du parcours VIE !' : lib ? `Tu as terminé « ${lib.title} » !` : 'Tu as terminé tout le parcours de grammaire !'}
        actions={[
          ...(passed && nextUnit ? [{ label: 'Unité suivante', primary: true, onClick: () => nav({ name: 'unit', id: nextUnit.id }) }] : []),
          ...(passed && !extra && unit.more ? [{ label: `Série 2 · ${unit.more.length} exercices de plus`, onClick: () => start(true) }] : []),
          { label: 'Recommencer', primary: !passed, onClick: () => start(extra) },
          { label: 'Relire la leçon', onClick: () => setPhase('lesson') },
          { label: 'Retour au parcours', onClick: back }
        ]}
      />
    );
  }

  return (
    <div className="page lesson">
      <div className="lesson-top">
        <button className="icon-btn" onClick={back} aria-label="Retour au parcours">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">
          {isVie ? `Parcours VIE · ${idx + 1}/${track.length}` : lib ? `${lib.title} · ${idx + 1}/${track.length}` : `Unité ${idx + 1} · ${unit.level}`}
        </span>
      </div>
      <div className="stack" style={{ gap: 6, marginTop: 6 }}>
        <h1>{unit.title}</h1>
        <p className="lead">{unit.subtitle}</p>
      </div>
      {progress && (
        <div className="row">
          <span className="tag soft">Meilleur score : {progress.best} %</span>
          <Stars n={stars(state, unit.id)} />
        </div>
      )}

      {!unlocked && (
        <div className="trap">
          <Icon name="lock" />
          <span>
            <strong className="t">Unité verrouillée</strong>
            Elle s'ouvre quand tu réussis la précédente (80 % minimum). Tu peux déjà lire la leçon, ou passer le test de niveau
            pour ouvrir ton niveau d'un coup.
          </span>
        </div>
      )}

      {unit.before && (
        <details className="card before" open={!progress}>
          <summary>
            <Icon name="book" size={24} />
            <span className="grow">
              <strong>Les mots à connaître d'abord</strong>
              <span className="muted small">{unit.before.length} mots que tu vas croiser dans cette leçon</span>
            </span>
          </summary>
          <WordList words={unit.before} />
          <button className="btn wide" onClick={() => nav({ name: 'deck', id: unit.id })}>
            <Icon name="cards" size={20} /> Les apprendre en cartes mémoire
          </button>
        </details>
      )}

      <div className="card raised rule-card">
        <span className="eyebrow">L'essentiel</span>
        <Rich text={unit.rule} className="rule" />
        <AskButton context={{ title: unit.title, text: `Leçon : ${unit.title} (${unit.subtitle})\nRègle : ${unit.rule}` }} />
      </div>

      {unit.lesson.map((sec, i) => (
        <section key={i} className="lesson-section">
          {sec.title && <h3>{sec.title}</h3>}
          {sec.text && (
            <p>
              <Rich text={sec.text} />
            </p>
          )}
          {sec.table && <FormsTable {...sec.table} />}
          {sec.words && <WordList words={sec.words} />}
          {sec.examples && (
            <ul className="examples">
              {sec.examples.map((ex, j) => (
                <li key={j} className="example">
                  <span className="grow">
                    <span className="en">{ex.en}</span>
                    <span className="fr">{ex.fr}</span>
                  </span>
                  <SpeakButton text={ex.en} />
                </li>
              ))}
            </ul>
          )}
          {sec.trap && (
            <div className="trap">
              <Icon name="warning" />
              <span>
                <strong className="t">Le piège des Français</strong>
                <Rich text={sec.trap} />
              </span>
            </div>
          )}
        </section>
      ))}

      {lib && unit.lesson.some((l) => l.words?.length) && (
        <button className="card quick" onClick={() => nav({ name: 'deck', id: unit.id })}>
          <span className="tile" style={{ background: 'var(--amber)', color: 'var(--on-color)' }}>
            <Icon name="cards" size={26} />
          </span>
          <span className="grow">
            <strong>Apprendre ces mots en cartes mémoire</strong>
            <span className="muted small">Révision espacée : tu les revois juste avant de les oublier</span>
          </span>
          <Icon name="arrow-right" size={22} />
        </button>
      )}

      {unit.more && (
        <button className="card quick" disabled={!unlocked} onClick={() => start(true)}>
          <span className="tile" style={{ background: 'var(--blue)', color: '#fff' }}>
            <Icon name="target" size={26} />
          </span>
          <span className="grow">
            <strong>Série 2 : pour aller plus loin</strong>
            <span className="muted small">{unit.more.length} exercices de plus, un cran au-dessus</span>
          </span>
          {extraBest !== undefined ? <span className="tag soft">{extraBest} %</span> : <Icon name="arrow-right" size={22} />}
        </button>
      )}

      <div className="sticky-cta">
        <button className="btn signature wide" disabled={!unlocked} onClick={() => start(false)}>
          Commencer · {unit.exercises.length} exercices
        </button>
      </div>
    </div>
  );
}
