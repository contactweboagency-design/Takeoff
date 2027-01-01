import { useEffect, useMemo, useRef, useState } from 'react';
import { PODCAST_BY_ID, PODCASTS } from '../content/podcasts';
import { Icon } from '../components/Icon';
import { mixOptions } from '../components/ExerciseView';
import { QuestionCard } from '../components/QuestionCard';
import { WordList } from '../components/WordList';
import { canSpeak, speakLines } from '../engine/speech';
import { logActivity, recordGame, recordPractice, useStore } from '../engine/store';
import type { Nav } from '../App';

const key = (id: string) => `podcast:${id}`;
const SPEEDS = [0.7, 0.85, 1] as const;
const SPEED_LABEL = { 0.7: 'Lent', 0.85: 'Tranquille', 1: 'Normal' } as const;

export function Podcasts({ nav }: { nav: Nav }) {
  const { state } = useStore();
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'space', id: 'read' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">{PODCASTS.filter((p) => state.games?.[key(p.id)]).length}/{PODCASTS.length} écoutés</span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Podcasts<span className="hl">.</span>
        </h1>
        <p className="lead">Kate, Omar et leurs invités, du A1 au C1. Écoute, réponds, puis lis la transcription.</p>
      </div>
      <div className="units">
        {PODCASTS.map((p) => {
          const best = state.games?.[key(p.id)]?.best;
          return (
            <button key={p.id} className={`unit-card ${best !== undefined ? 'done' : ''}`} onClick={() => nav({ name: 'podcast', id: p.id })}>
              <span className="unit-badge" style={{ fontSize: 20 }} aria-hidden="true">{p.emoji}</span>
              <span className="unit-text">
                <strong lang="en">{p.title}</strong>
                <span>{p.level} · {p.subtitle}</span>
              </span>
              {best !== undefined ? <span className="tag soft">{best} %</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PodcastScreen({ id, nav }: { id: string; nav: Nav }) {
  const p = PODCAST_BY_ID[id];
  const { state } = useStore();
  const [line, setLine] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(0.85);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const orders = useMemo(() => (p ? p.questions.map((q) => mixOptions(q.options)) : []), [p]);
  const [checked, setChecked] = useState(false);
  const [open, setOpen] = useState(false);
  const [fr, setFr] = useState(false);
  const stopRef = useRef<() => void>(() => {});

  useEffect(() => () => stopRef.current(), []);

  if (!p) {
    return (
      <div className="page">
        <p>Podcast introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'podcasts' })}>Retour</button>
      </div>
    );
  }

  const pause = () => {
    stopRef.current();
    stopRef.current = () => {};
    setPlaying(false);
  };
  const playFrom = (from: number, rate: number = speed) => {
    stopRef.current();
    setLine(from);
    setPlaying(true);
    let live = true;
    const stop = speakLines(p.lines.slice(from), {
      voice: state.settings.voice,
      rate,
      onLine: (i) => {
        if (!live) return;
        if (i >= 0) setLine(from + i);
        else {
          setPlaying(false);
          setLine(0);
        }
      }
    });
    stopRef.current = () => {
      live = false;
      stop();
    };
  };

  const score = p.questions.filter((q, i) => answers[i] === q.answer).length;
  const validate = () => {
    setChecked(true);
    setOpen(true);
    p.questions.forEach((q, i) => recordPractice(answers[i] === q.answer, answers[i] === q.answer ? 10 : 0));
    recordGame(key(p.id), Math.round((score / p.questions.length) * 100));
    logActivity(key(p.id));
  };

  return (
    <div className="page lesson">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => { pause(); nav({ name: 'podcasts' }); }} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">Podcast · {p.level}</span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1 lang="en"><span aria-hidden="true">{p.emoji}</span> {p.title}</h1>
        <p className="lead">{p.subtitle}</p>
      </div>
      {!canSpeak() && (
        <section className="card error">
          <p className="small">Ce navigateur ne sait pas lire à voix haute. Essaie avec Safari ou Chrome, ou lis la transcription.</p>
        </section>
      )}

      <section className="card dark player">
        <div className="bar" aria-label={`Réplique ${line + 1} sur ${p.lines.length}`}>
          <div className="bar-fill" style={{ width: `${Math.round(((line + (playing ? 1 : 0)) / p.lines.length) * 100)}%` }} />
        </div>
        <div className="row" style={{ flexWrap: 'nowrap' }}>
          <button className="btn signature grow" disabled={!canSpeak()} onClick={() => (playing ? pause() : playFrom(line))}>
            {playing ? 'Pause' : line > 0 ? 'Reprendre' : 'Écouter'}
          </button>
          <button className="btn on-dark" disabled={!canSpeak() || line === 0} onClick={() => playFrom(Math.max(0, line - 1))}>
            Réplique d'avant
          </button>
        </div>
        <div className="row" role="group" aria-label="Vitesse">
          {SPEEDS.map((s) => (
            <button key={s} className={`tag ${speed === s ? '' : 'on-dark'}`} aria-pressed={speed === s} onClick={() => { setSpeed(s); if (playing) playFrom(line, s); }}>
              {SPEED_LABEL[s]}
            </button>
          ))}
        </div>
      </section>

      <section className="stack">
        <h3 className="section-title">Trois mots à repérer</h3>
        <WordList words={p.words} cardId={(i) => `pod:${p.id}@${i}`} />
      </section>

      <section className="stack">
        <h3 className="section-title">As-tu compris ?</h3>
        {p.questions.map((q, i) => (
          <QuestionCard key={i} {...q} order={orders[i]} selected={answers[i]} revealed={checked} onSelect={(o) => setAnswers((a) => ({ ...a, [i]: o }))} />
        ))}
        {checked ? (
          <section className="card success">
            <strong>{score}/{p.questions.length} bonnes réponses</strong>
            <button className="btn sm" style={{ alignSelf: 'flex-start' }} onClick={() => { setAnswers({}); setChecked(false); setOpen(false); }}>
              Recommencer
            </button>
          </section>
        ) : (
          <button className="btn ink wide" disabled={Object.keys(answers).length < p.questions.length} onClick={validate}>
            Valider mes réponses
          </button>
        )}
      </section>

      <section className="stack">
        <div className="spread">
          <button className="link-btn" onClick={() => setOpen(!open)}>
            {open ? 'Masquer la transcription' : 'Voir la transcription'}
          </button>
          {open && (
            <button className="link-btn" onClick={() => setFr(!fr)}>
              {fr ? 'Masquer le français' : 'Afficher le français'}
            </button>
          )}
        </div>
        {open && (
          <ul className="examples">
            {p.lines.map((l, i) => (
              <li key={i} className="example" style={playing && line === i ? { outline: '2px solid var(--blue-text)' } : undefined}>
                <span className="grow">
                  <span className="en" lang="en"><b>{l.name} :</b> {l.en}</span>
                  {fr && <span className="fr">{l.fr}</span>}
                </span>
                <button type="button" className="speak" disabled={!canSpeak()} aria-label={`Écouter à partir de la réplique ${i + 1}`} onClick={() => playFrom(i)}>
                  <Icon name="speaker" size={20} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
