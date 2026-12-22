import { useMemo, useState } from 'react';
import { ACCENT_GUIDE_BY_ID, COMPARE, GUESS_LINES } from '../content/accents';
import { Icon } from '../components/Icon';
import { Rich } from '../components/Rich';
import { SpeakButton } from '../components/SpeakButton';
import { Tabs, useTab } from '../components/Tabs';
import { ACCENT_INFO, ACCENTS, hasAccent, type Accent } from '../engine/accents';
import { englishVoices, isIOS, speak, stopSpeech } from '../engine/speech';
import { recordPractice } from '../engine/store';
import type { Nav } from '../App';
import { saveBest } from './Listen';

/** Accents réellement disponibles sur l'appareil. */
function available(): Accent[] {
  const voices = englishVoices();
  // iPhone : les quatre accents sont installés d'origine, même quand la liste arrive en retard.
  return isIOS() ? ACCENTS : ACCENTS.filter((a) => hasAccent(voices, a));
}

export function AccentScreen({ id, nav }: { id: string; nav: Nav }) {
  const g = ACCENT_GUIDE_BY_ID[id];
  const [tab, setTab] = useTab<'sounds' | 'words' | 'compare'>('accent', 'sounds');
  if (!g) return <div className="page"><p>Accent introuvable.</p></div>;
  const missing = !available().includes(g.id);
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'listen' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">Accents · {g.level}</span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>{g.title}</h1>
        <p className="lead">{g.intro}</p>
      </div>
      {missing && (
        <section className="card error">
          <p className="small">Cet appareil n'a pas de voix avec cet accent : tu entendras une autre voix anglaise. Sur iPhone et sur Mac, les quatre accents sont en général déjà installés.</p>
        </section>
      )}
      <Tabs label="Rubrique" value={tab} onChange={setTab} tabs={[{ id: 'sounds', label: 'Les sons' }, { id: 'words', label: 'Les mots' }, { id: 'compare', label: 'Comparer' }]} />

      {tab === 'sounds' &&
        g.sounds.map((s) => (
          <section key={s.title} className="card">
            <h3>{s.title}</h3>
            <div><Rich text={s.explain} /></div>
            <div className="example">
              <span className="grow">
                <span className="en">{s.example.en}</span>
                <span className="fr">{s.example.fr}</span>
              </span>
              <SpeakButton text={s.example.en} accent={g.id} />
            </div>
          </section>
        ))}

      {tab === 'words' && (
        <ul className="examples">
          {g.words.map((w) => (
            <li key={w.en} className="example">
              <span className="grow">
                <span className="en">{w.en}</span>
                <span className="fr">{w.fr}</span>
                {w.note && <span className="small muted">{w.note}</span>}
              </span>
              <SpeakButton text={w.en} accent={g.id} />
            </li>
          ))}
        </ul>
      )}

      {tab === 'compare' &&
        COMPARE.map((c) => (
          <section key={c.en} className="card">
            <strong>{c.en}</strong>
            <span className="small muted">{c.fr}</span>
            <div className="row">
              {ACCENTS.map((a) => (
                <button key={a} className="btn sm" onClick={() => speak(c.en, { accent: a })} aria-label={`Écouter, accent ${ACCENT_INFO[a].label.toLowerCase()}`}>
                  {ACCENT_INFO[a].short}
                </button>
              ))}
            </div>
          </section>
        ))}

      <button className="btn signature wide" onClick={() => nav({ name: 'dialogue', id: g.dialogue })}>
        <Icon name="headphones" size={22} /> Écouter une conversation
      </button>
    </div>
  );
}

const shuffle = <T,>(a: T[]): T[] => {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

export function GuessAccent({ nav }: { nav: Nav }) {
  const [round, setRound] = useState(0);
  const choices = useMemo(available, [round]);
  // Chaque accent revient aussi souvent que les autres.
  const rounds = useMemo(() => {
    const accents = shuffle(GUESS_LINES.map((_, i) => choices[i % Math.max(1, choices.length)]));
    return shuffle(GUESS_LINES).map((line, i) => ({ line, accent: accents[i] }));
  }, [round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<Accent | null>(null);
  const [score, setScore] = useState(0);
  const back = () => {
    stopSpeech();
    nav({ name: 'listen' });
  };

  if (choices.length < 2) {
    return (
      <div className="page">
        <h1>Quel accent ?</h1>
        <section className="card error">
          <p>Cet appareil n'a qu'un seul accent anglais installé, le jeu n'est donc pas possible ici. Essaie sur ton téléphone.</p>
        </section>
        <button className="btn wide" onClick={back}>Retour à l'écoute</button>
      </div>
    );
  }

  // Toujours la voix de l'appareil : seuls deux accents sont enregistrés, la qualité du son donnerait la réponse.
  const item = rounds[pos];
  if (!item) {
    const pct = Math.round((score / rounds.length) * 100);
    return (
      <div className="page results">
        <div className={`trophy ${pct >= 75 ? '' : 'soft'}`}>
          <Icon name={pct >= 75 ? 'trophy' : 'target'} size={64} />
        </div>
        <h1>{pct >= 75 ? 'Belle oreille !' : 'On continue !'}</h1>
        <p className="score-big">{pct}<span>&nbsp;%</span></p>
        <p className="lead">{score}/{rounds.length} accents reconnus.</p>
        <div className="stack" style={{ width: '100%', gap: 10 }}>
          <button className="btn signature wide" onClick={() => { setPos(0); setScore(0); setPicked(null); setRound(round + 1); }}>Recommencer</button>
          <button className="btn wide" onClick={back}>Retour à l'écoute</button>
        </div>
      </div>
    );
  }

  const pick = (a: Accent) => {
    if (picked) return;
    const ok = a === item.accent;
    setPicked(a);
    if (ok) setScore(score + 1);
    recordPractice(ok, ok ? 5 : 0);
  };
  const next = () => {
    if (pos + 1 === rounds.length) saveBest('guess', Math.round((score / rounds.length) * 100));
    setPicked(null);
    setPos(pos + 1);
    const n = rounds[pos + 1];
    if (n) speak(n.line.en, { accent: n.accent, device: true });
  };

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn bare" onClick={back} aria-label="Quitter">
          <Icon name="close" size={26} />
        </button>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${(pos / rounds.length) * 100}%` }} />
        </div>
        <span className="session-count">{pos + 1}/{rounds.length}</span>
      </header>
      <main className="session-body">
        <p className="ex-prompt">D'où vient cette voix ?</p>
        <button className="btn ink big-listen" onClick={() => speak(item.line.en, { accent: item.accent, device: true })}>
          <Icon name="speaker" size={24} /> Écouter
        </button>
        <div className="options">
          {choices.map((a) => (
            <button key={a} className={`option ${picked && a === item.accent ? 'correct' : ''} ${picked === a && a !== item.accent ? 'wrong' : ''}`} disabled={!!picked} onClick={() => pick(a)}>
              <span className="grow">{ACCENT_INFO[a].label}</span>
              <span className="small muted">{ACCENT_INFO[a].place}</span>
            </button>
          ))}
        </div>
      </main>
      {picked && (
        <footer className={`feedback ${picked === item.accent ? 'ok' : 'ko'}`} role="status">
          <div className="feedback-inner">
            <p className="fb-title">
              <Icon name={picked === item.accent ? 'check' : 'cross'} size={30} /> {ACCENT_INFO[item.accent].label}
            </p>
            <p className="fb-answer">{item.line.en}</p>
            <p className="small muted">{item.line.fr}</p>
            <button className="btn ink wide" onClick={next} autoFocus>Continuer</button>
          </div>
        </footer>
      )}
    </div>
  );
}
