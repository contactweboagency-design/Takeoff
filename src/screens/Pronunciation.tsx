import { useMemo, useState } from 'react';
import { SOUND_BY_ID, SOUNDS } from '../content/pronunciation';
import { Icon } from '../components/Icon';
import { Rich } from '../components/Rich';
import { SpeakButton } from '../components/SpeakButton';
import { canSpeak, speak } from '../engine/speech';
import { recordGame, recordPractice, useStore } from '../engine/store';
import type { Nav } from '../App';
import { oralReturn } from './OralSession';
import { oralBest } from './Speak';

export function Pronunciation({ nav }: { nav: Nav }) {
  const { state } = useStore();
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'library' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Prononciation<span className="hl">.</span>
        </h1>
        <p className="lead">Les sons qui piègent les Français. Pour chacun : l'explication, un jeu d'écoute, puis tu t'enregistres et l'IA te donne une note.</p>
      </div>
      <div className="units">
        {SOUNDS.map((s) => {
          const ear = state.games?.[`pron:${s.id}`]?.best;
          const oral = oralBest()[`pron-${s.id}`];
          return (
            <button key={s.id} className="unit-card" onClick={() => nav({ name: 'sound', id: s.id })}>
              <span className="unit-badge" style={{ fontSize: 22 }} aria-hidden="true">
                {s.emoji}
              </span>
              <span className="unit-text">
                <strong>{s.title}</strong>
                <span>
                  {s.level} · {s.subtitle}
                </span>
              </span>
              {ear !== undefined || oral !== undefined ? <span className="tag soft">{ear !== undefined ? `👂 ${ear}%` : `🎤 ${oral}%`}</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const ROUNDS = 8;

/** Un son : explication, jeu « écoute et choisis », puis enregistrement. */
export function SoundScreen({ id, nav }: { id: string; nav: Nav }) {
  const sound = SOUND_BY_ID[id];
  const { state } = useStore();
  const [round, setRound] = useState(-1);
  const [seed, setSeed] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [record, setRecord] = useState(false);

  // Pour chaque manche : une paire et le mot lu (au hasard).
  const plan = useMemo(() => {
    if (!sound) return [];
    return Array.from({ length: ROUNDS }, (_, i) => {
      const pair = sound.pairs[(i + seed) % sound.pairs.length];
      const target = pair[Math.random() < 0.5 ? 0 : 1];
      const options = Math.random() < 0.5 ? [...pair] : [pair[1], pair[0]];
      return { target, options };
    });
  }, [sound, seed]);

  if (!sound) {
    return (
      <div className="page">
        <p>Son introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'pron' })}>Retour</button>
      </div>
    );
  }

  const say = (w: string) => speak(w, { voice: state.settings.voice, rate: 0.85 });
  const start = () => {
    setSeed(Math.floor(Math.random() * 100));
    setScore(0);
    setPicked(null);
    setRecord(false);
    setRound(0);
  };

  // Jeu d'écoute en cours
  if (round >= 0 && round < ROUNDS) {
    const r = plan[round];
    const ok = picked === r.target;
    const choose = (w: string) => {
      if (picked) return;
      setPicked(w);
      const good = w === r.target;
      if (good) setScore((s) => s + 1);
      recordPractice(good, good ? 5 : 0);
    };
    const next = () => {
      setPicked(null);
      if (round + 1 >= ROUNDS) {
        const finalScore = Math.round((score / ROUNDS) * 100);
        setRecord(recordGame(`pron:${sound.id}`, finalScore));
      }
      setRound(round + 1);
    };
    return (
      <div className="session">
        <header className="session-top">
          <button className="icon-btn bare" onClick={() => setRound(-1)} aria-label="Quitter">
            <Icon name="close" size={26} />
          </button>
          <div className="bar">
            <div className="bar-fill" style={{ width: `${(round / ROUNDS) * 100}%` }} />
          </div>
          <span className="session-count">
            {round + 1}/{ROUNDS}
          </span>
        </header>
        <main className="session-body">
          <div className="session-tags">
            <span className="tag blue">Écoute et choisis</span>
            <span className="tag outline">{sound.title}</span>
          </div>
          <p className="muted">Écoute le mot (autant de fois que tu veux), puis touche celui que tu as entendu.</p>
          <button className="btn signature wide big-listen" onClick={() => say(r.target)} autoFocus>
            <Icon name="speaker" size={28} /> Écouter
          </button>
          <div className="pair-choices">
            {r.options.map((w) => (
              <button
                key={w}
                className={`option pair ${picked ? (w === r.target ? 'correct' : w === picked ? 'wrong' : '') : ''}`}
                onClick={() => choose(w)}
                disabled={!!picked}
              >
                <strong>{w}</strong>
                {picked && <span className="small muted">{sound.meanings[w]}</span>}
              </button>
            ))}
          </div>
        </main>
        {picked ? (
          <footer className={`feedback ${ok ? 'ok' : 'ko'}`} role="status">
            <div className="feedback-inner">
              <p className="fb-title">
                <Icon name={ok ? 'check' : 'cross'} size={30} /> {ok ? 'Bien entendu !' : `C'était « ${r.target} »`}
              </p>
              <div className="row">
                {r.options.map((w) => (
                  <button key={w} className="chip" onClick={() => say(w)}>
                    🔊 {w}
                  </button>
                ))}
              </div>
              <p className="small">Compare les deux : réécoute-les l'un après l'autre.</p>
              <div className="fb-actions">
                <button className="btn ink" onClick={next} autoFocus>
                  Continuer
                </button>
              </div>
            </div>
          </footer>
        ) : (
          <footer className="session-foot" />
        )}
      </div>
    );
  }

  const ear = state.games?.[`pron:${sound.id}`]?.best;
  const finished = round >= ROUNDS;
  return (
    <div className="page lesson">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'pron' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">
          {sound.level} · Prononciation
        </span>
      </div>
      <div className="stack" style={{ gap: 6, marginTop: 6 }}>
        <h1>
          <span aria-hidden="true">{sound.emoji}</span> {sound.title}
        </h1>
        <p className="lead">{sound.subtitle}</p>
      </div>

      {finished && (
        <section className="card dark">
          <span className="tag" style={{ alignSelf: 'flex-start' }}>
            {record ? 'Nouveau record !' : 'Jeu d’écoute terminé'}
          </span>
          <h2>
            {score}/{ROUNDS} bien entendus
          </h2>
          <p className="muted">{score >= 7 ? 'Ton oreille fait bien la différence. Maintenant, à toi de le dire !' : 'Réécoute les paires ci-dessous, puis refais le jeu : l’oreille s’entraîne vite.'}</p>
        </section>
      )}

      <div className="card raised rule-card">
        <span className="eyebrow">Le son</span>
        <Rich text={sound.explain} className="rule" />
      </div>
      <div className="trap">
        <Icon name="bulb" />
        <span>
          <strong className="t">Comment faire</strong>
          {sound.tip}
        </span>
      </div>

      <section className="lesson-section">
        <h3>Les paires à comparer</h3>
        <ul className="examples">
          {sound.pairs.map(([a, b]) => (
            <li key={a} className="example">
              <span className="grow">
                <span className="en">
                  {a} / {b}
                </span>
                <span className="fr">
                  {sound.meanings[a]} / {sound.meanings[b]}
                </span>
              </span>
              <SpeakButton text={`${a}. ${b}.`} />
            </li>
          ))}
        </ul>
      </section>

      {!canSpeak() && <p className="small muted">Ton navigateur ne peut pas lire les mots à voix haute : le jeu d'écoute ne marchera pas ici.</p>}

      <div className="sticky-cta stack" style={{ gap: 8 }}>
        <button className="btn signature wide" disabled={!canSpeak()} onClick={start}>
          {finished || ear !== undefined ? 'Rejouer' : 'Jeu d’écoute'} · {ROUNDS} mots
        </button>
        <button
          className="btn wide"
          onClick={() => {
            oralReturn.to = { name: 'sound', id: sound.id };
            nav({ name: 'oral', id: `pron-${sound.id}` });
          }}
        >
          <Icon name="mic" size={20} /> M'enregistrer · note par l'IA
        </button>
      </div>
    </div>
  );
}
