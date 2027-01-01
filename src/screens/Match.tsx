import { useEffect, useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { ALL_CARDS, DECK_BY_ID, DECKS, shuffleWith } from '../engine/decks';
import { speak } from '../engine/speech';
import { recordGame, useStore } from '../engine/store';
import type { Word } from '../content/types';
import type { Nav } from '../App';

export const MATCH_SECONDS = 60;
const BOARD = 5;

export function Match({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const best = (id: string) => state.games?.[`match:${id}`]?.best;
  const groups = [...new Set(DECKS.map((d) => d.group))];
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'space', id: 'games' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Mots associés<span className="hl">.</span>
        </h1>
        <p className="lead">Relie chaque mot anglais à sa traduction. Tu as {MATCH_SECONDS} secondes : combien de paires peux-tu trouver ?</p>
      </div>
      <button className="card quick" onClick={() => nav({ name: 'play', id: 'all' })}>
        <span className="tile" style={{ background: 'var(--vermillon)', color: '#fff' }}>
          <Icon name="game" size={28} />
        </span>
        <span className="grow">
          <strong>Grand mélange</strong>
          <span className="muted small">Tous les mots de la bibliothèque</span>
        </span>
        {best('all') !== undefined ? <span className="tag soft">🏆 {best('all')}</span> : <Icon name="arrow-right" size={22} />}
      </button>
      {groups.map((g) => (
        <section key={g} className="stack">
          <div className="level-head">
            <h3>{g}</h3>
          </div>
          <div className="units">
            {DECKS.filter((d) => d.group === g).map((d) => (
              <button key={d.id} className="unit-card" onClick={() => nav({ name: 'play', id: d.id })}>
                <span className="unit-badge" style={{ fontSize: 22 }} aria-hidden="true">
                  {d.cards[0].word.emoji ?? '🎯'}
                </span>
                <span className="unit-text">
                  <strong>{d.title}</strong>
                  <span>{d.cards.length} mots</span>
                </span>
                {best(d.id) !== undefined ? <span className="tag soft">🏆 {best(d.id)}</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/** Version courte pour la colonne (les phrases longues sont coupées proprement). */
const short = (s: string) => (s.length > 38 ? `${s.slice(0, 36).trim()}…` : s);

export function MatchGame({ id, nav }: { id: string; nav: Nav }) {
  const deck = id === 'all' ? null : DECK_BY_ID[id];
  const { state } = useStore();
  // Un mot présent dans plusieurs paquets (his, her…) n'est proposé qu'une fois.
  const words: Word[] = useMemo(() => [...new Map((deck ? deck.cards : ALL_CARDS).map((c) => [c.word.en.toLowerCase(), c.word])).values()], [id]);
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState<'ready' | 'play' | 'over'>('ready');
  const [end, setEnd] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [order, setOrder] = useState<Word[]>([]);
  const [next, setNext] = useState(0);
  const [board, setBoard] = useState<Word[]>([]);
  const [right, setRight] = useState<Word[]>([]);
  const [sel, setSel] = useState<Word | null>(null);
  const [wrong, setWrong] = useState<Word | null>(null);
  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState(0);
  const [record, setRecord] = useState(false);

  const left = Math.max(0, Math.ceil((end - now) / 1000));

  useEffect(() => {
    if (phase !== 'play') return;
    const t = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === 'play' && left === 0) {
      setRecord(recordGame(`match:${id}`, score, score * 2));
      setPhase('over');
    }
  }, [left, phase]);

  if (deck === undefined) {
    return (
      <div className="page">
        <p>Paquet introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'match' })}>Retour</button>
      </div>
    );
  }

  const deal = (ord: Word[], from: number) => {
    // On reprend au début du paquet quand on l'a fini (le score continue).
    const pick: Word[] = [];
    for (let i = 0; i < BOARD; i++) pick.push(ord[(from + i) % ord.length]);
    const uniq = [...new Set(pick)];
    setBoard(uniq);
    setRight(shuffleWith(uniq, Math.random));
    setNext((from + BOARD) % ord.length);
  };

  const start = () => {
    const ord = shuffleWith(words, Math.random);
    setOrder(ord);
    setScore(0);
    setErrors(0);
    setSel(null);
    setRecord(false);
    deal(ord, 0);
    setEnd(Date.now() + MATCH_SECONDS * 1000);
    setNow(Date.now());
    setRun((r) => r + 1);
    setPhase('play');
  };

  const pickLeft = (w: Word) => {
    setSel(w);
    if (state.settings.tts) speak(w.en, { voice: state.settings.voice, rate: 1 });
  };

  const pickRight = (w: Word) => {
    if (!sel) return;
    if (w === sel) {
      const rest = board.filter((x) => x !== w);
      setScore((s) => s + 1);
      setSel(null);
      if (!rest.length) deal(order, next);
      else {
        setBoard(rest);
        setRight((r) => r.filter((x) => x !== w));
      }
    } else {
      setErrors((e) => e + 1);
      setWrong(w);
      setTimeout(() => setWrong(null), 400);
    }
  };

  const best = state.games?.[`match:${id}`]?.best;
  const title = deck?.title ?? 'Grand mélange';

  if (phase !== 'play') {
    return (
      <div className="page results">
        <div className="trophy">
          <Icon name={phase === 'over' ? 'trophy' : 'game'} size={56} />
        </div>
        <h1>{phase === 'over' ? (record ? 'Nouveau record !' : 'Temps écoulé !') : title}</h1>
        {phase === 'over' ? (
          <>
            <div className="score-big">
              {score}
              <span> paires</span>
            </div>
            <p className="lead">
              {errors ? `${errors} erreur${errors > 1 ? 's' : ''}. ` : 'Aucune erreur ! '}
              {best !== undefined ? `Ton record : ${best}.` : ''}
            </p>
          </>
        ) : (
          <p className="lead">
            Touche un mot anglais à gauche, puis sa traduction à droite. {MATCH_SECONDS} secondes chrono.
            {best !== undefined ? ` Ton record : ${best} paires.` : ''}
          </p>
        )}
        <button className="btn signature wide" onClick={start}>
          {phase === 'over' ? 'Rejouer' : 'Go !'}
        </button>
        <button className="btn wide" onClick={() => nav({ name: 'match' })}>Changer de paquet</button>
      </div>
    );
  }

  return (
    <div className="session" key={run}>
      <header className="session-top">
        <button className="icon-btn bare" onClick={() => setPhase('ready')} aria-label="Quitter">
          <Icon name="close" size={26} />
        </button>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${(left / MATCH_SECONDS) * 100}%` }} />
        </div>
        <span className={`session-count timer ${left <= 10 ? 'hurry' : ''}`}>{left}s</span>
      </header>
      <main className="session-body">
        <div className="session-tags">
          <span className="tag blue">Mots associés</span>
          <span className="tag outline">{title}</span>
          <span className="tag">{score} paires</span>
        </div>
        <div className="match-grid">
          <div className="match-col">
            {board.map((w) => (
              <button key={`l-${w.en}|${w.fr}`} className={`match-item ${sel === w ? 'sel' : ''}`} onClick={() => pickLeft(w)} lang="en">
                {w.emoji && <span aria-hidden="true">{w.emoji} </span>}
                {short(w.en)}
              </button>
            ))}
          </div>
          <div className="match-col">
            {right.map((w) => (
              <button key={`r-${w.en}|${w.fr}`} className={`match-item fr ${wrong === w ? 'wrong' : ''}`} onClick={() => pickRight(w)} disabled={!sel}>
                {short(w.fr)}
              </button>
            ))}
          </div>
        </div>
        <p className="small muted" style={{ textAlign: 'center' }}>{sel ? 'Maintenant, touche la traduction.' : 'Touche un mot anglais.'}</p>
      </main>
    </div>
  );
}
