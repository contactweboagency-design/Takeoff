import { Fragment, useMemo, useState } from 'react';
import { READING_BY_ID, READINGS, type Gloss, type Reading } from '../content/reading';
import { SERIAL_BY_ID } from '../content/serials';
import { KeepButton } from '../components/KeepButton';
import { Icon } from '../components/Icon';
import { Rich } from '../components/Rich';
import { SpeakButton } from '../components/SpeakButton';
import { isCompleted } from '../engine/stats';
import { recordUnitResult, useStore } from '../engine/store';
import type { Nav } from '../App';
import { Results } from './Results';
import { Session, type SessionResult } from './Session';

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Découpe un texte en morceaux : texte normal ou mot du glossaire (le plus long d'abord). */
export function tokenize(text: string, glossary: Record<string, Gloss>): { text: string; key?: string }[] {
  const keys = Object.keys(glossary).sort((a, b) => b.length - a.length);
  if (!keys.length) return [{ text }];
  const re = new RegExp(`(?<![\\p{L}'’])(${keys.map(esc).join('|')})(?![\\p{L}'’])`, 'giu');
  const out: { text: string; key?: string }[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ text: text.slice(last, i) });
    const key = keys.find((k) => k.toLowerCase() === m[0].toLowerCase().replace(/’/g, "'"))!;
    out.push({ text: m[0], key });
    last = i + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

export function ReadingList({ kind, nav }: { kind: Reading['kind']; nav: Nav }) {
  const { state } = useStore();
  const list = READINGS.filter((r) => r.kind === kind);
  const story = kind === 'story';
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'space', id: 'read' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">
          {list.filter((r) => isCompleted(state, r.unit.id)).length}/{list.length} lus
        </span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          {story ? 'Mini-histoires' : 'Anglais du web'}
          <span className="hl">.</span>
        </h1>
        <p className="lead">
          {story
            ? "Des histoires courtes en anglais facile. Les mots soulignés s'expliquent quand tu les touches. À la fin, quelques questions pour vérifier que tu as compris."
            : 'De vrais formats du web : posts LinkedIn, pubs Instagram, offres VIE, newsletters, articles. Touche les mots soulignés pour les comprendre.'}
        </p>
      </div>
      <div className="units">
        {list.map((r) => {
          const best = state.units[r.unit.id]?.best;
          return (
            <button key={r.id} className={`unit-card ${isCompleted(state, r.unit.id) ? 'done' : ''}`} onClick={() => nav({ name: 'read', id: r.id })}>
              <span className="unit-badge" style={{ fontSize: 22 }} aria-hidden="true">
                {r.emoji}
              </span>
              <span className="unit-text">
                <strong>{r.title}</strong>
                <span>
                  {r.level}
                  {r.source ? ` · ${r.source}` : ''} · {r.subtitle}
                </span>
              </span>
              {best !== undefined ? <span className="tag soft">{best}%</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Reader({ id, nav }: { id: string; nav: Nav }) {
  const r = READING_BY_ID[id];
  const [phase, setPhase] = useState<'read' | 'quiz' | 'results'>('read');
  const [open, setOpen] = useState<string | null>(null);
  const [showFr, setShowFr] = useState(false);
  const [result, setResult] = useState<SessionResult | null>(null);
  const [run, setRun] = useState(0);
  const tokens = useMemo(() => (r ? r.paragraphs.map((p) => tokenize(p, r.glossary)) : []), [r]);

  if (!r) {
    return (
      <div className="page">
        <p>Texte introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'space', id: 'read' })}>Retour</button>
      </div>
    );
  }
  const back = () => nav(r.serial ? { name: 'serial', id: r.serial } : { name: r.kind === 'story' ? 'stories' : 'web' });
  const list = r.serial ? SERIAL_BY_ID[r.serial].episodes : READINGS.filter((x) => x.kind === r.kind);

  if (phase === 'quiz') {
    return (
      <Session
        key={run}
        exercises={r.unit.exercises}
        mode={r.serial ? 'quiz' : 'unit'}
        title={r.title}
        onQuit={() => setPhase('read')}
        onFinish={(res) => {
          recordUnitResult(r.unit.id, Math.round((res.correct / res.total) * 100));
          setResult(res);
          setPhase('results');
        }}
      />
    );
  }
  if (phase === 'results' && result) {
    const next = list[list.indexOf(r) + 1];
    return (
      <Results
        result={result}
        title={r.title}
        noReview={!!r.serial}
        heading={result.correct / result.total >= 0.8 ? 'Bien compris !' : 'Encore un effort !'}
        lead={r.serial && result.correct / result.total < 0.8 ? 'Relis l’épisode en touchant les mots soulignés, puis retente les questions.' : undefined}
        passMessage={next ? `${r.serial ? 'La suite' : 'Le texte suivant'} : « ${next.title} ».` : r.serial ? 'Tu as fini cette histoire !' : 'Tu as lu tous les textes de cette série !'}
        actions={[
          ...(next ? [{ label: r.serial ? 'Épisode suivant' : 'Texte suivant', primary: true, onClick: () => nav({ name: 'read', id: next.id }) }] : []),
          { label: 'Relire le texte', onClick: () => setPhase('read') },
          { label: 'Refaire les questions', onClick: () => { setRun((x) => x + 1); setPhase('quiz'); } },
          { label: 'Retour à la liste', onClick: back }
        ]}
      />
    );
  }

  const gloss = open ? r.glossary[open] : null;
  const words = Object.keys(r.glossary).length;
  return (
    <div className="page lesson">
      <div className="lesson-top">
        <button className="icon-btn" onClick={back} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">
          {r.level}
          {r.source ? ` · ${r.source}` : ''}
        </span>
      </div>
      <div className="stack" style={{ gap: 6, marginTop: 6 }}>
        <h1>
          <span aria-hidden="true">{r.emoji}</span> {r.title}
        </h1>
        <p className="lead">{r.subtitle}</p>
      </div>
      <div className="row">
        <SpeakButton text={r.paragraphs.join(' ')} label="Écouter tout le texte" />
        <span className="small muted">{words} mots expliqués : touche les mots soulignés, et garde ceux que tu veux retenir.</span>
      </div>

      <article className={`reader ${r.kind === 'web' ? 'web-post' : ''}`}>
        {tokens.map((parts, i) => (
          <p key={i}>
            {parts.map((t, j) =>
              t.key ? (
                <button key={j} type="button" className={`gloss ${open === t.key ? 'on' : ''}`} onClick={() => setOpen(open === t.key ? null : t.key!)}>
                  {t.text}
                </button>
              ) : (
                <Fragment key={j}>
                  {t.text.split('\n').map((line, k, arr) => (
                    <Fragment key={k}>
                      {line}
                      {k < arr.length - 1 && <br />}
                    </Fragment>
                  ))}
                </Fragment>
              )
            )}
          </p>
        ))}
      </article>

      <button className="link-btn" onClick={() => setShowFr(!showFr)}>
        {showFr ? 'Masquer le résumé en français' : 'Je suis perdu : voir le résumé en français'}
      </button>
      {showFr && (
        <div className="card soft">
          <Rich text={r.unit.rule} />
        </div>
      )}

      {gloss && open && (
        <div className="gloss-pop" role="dialog" aria-label={`Sens de ${open}`}>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <strong className="grow">{open}</strong>
            <SpeakButton text={open} />
            <button className="icon-btn bare" onClick={() => setOpen(null)} aria-label="Fermer">
              <Icon name="close" size={20} />
            </button>
          </div>
          <span className="word-fr">{gloss.fr}</span>
          {gloss.note && (
            <span className="word-note">
              <Rich text={gloss.note} />
            </span>
          )}
          <KeepButton id={`lu:${r.id}@${open}`} label />
        </div>
      )}

      <div className="sticky-cta">
        <button className="btn signature wide" onClick={() => { setOpen(null); setPhase('quiz'); }}>
          J'ai lu · {r.unit.exercises.length} questions
        </button>
      </div>
    </div>
  );
}
