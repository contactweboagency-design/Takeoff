import { useEffect, useMemo, useState } from 'react';
import { UNIT_BY_ID } from '../content';
import { Icon } from '../components/Icon';
import { Rich } from '../components/Rich';
import { SpeakButton } from '../components/SpeakButton';
import { cardById, deckSession, deckStats, DECK_BY_ID, DECKS, dueFlashIds, KEPT, keptDeck } from '../engine/decks';
import { isNewCard } from '../engine/srs';
import { speak } from '../engine/speech';
import { getSnapshot, logActivity, recordFlash, toggleKeep, useStore } from '../engine/store';
import type { Nav } from '../App';

/** Liste des paquets de cartes mémoire. */
export function Cards({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const due = dueFlashIds(state.flash).length;
  const kept = keptDeck(state.flash);
  const keptStats = deckStats(kept, state.flash);
  const groups = [...new Set(DECKS.map((d) => d.group))];
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'space', id: 'vocab' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Cartes mémoire<span className="hl">.</span>
        </h1>
        <p className="lead">Tu vois le mot en français, tu cherches l'anglais dans ta tête, puis tu retournes la carte. Takeoff te la remontre juste avant que tu l'oublies : demain, dans 3 jours, dans une semaine…</p>
      </div>

      <section className="card dark">
        <span className="tag" style={{ alignSelf: 'flex-start' }}>Aujourd'hui</span>
        <h2>{due ? `${due} carte${due > 1 ? 's' : ''} à revoir` : 'Rien à revoir pour l’instant'}</h2>
        <p className="muted">{due ? 'Quelques minutes suffisent. C’est la révision qui fait rester les mots.' : 'Choisis un paquet ci-dessous pour apprendre de nouveaux mots.'}</p>
        <button className="btn signature wide" disabled={!due} onClick={() => nav({ name: 'deck', id: 'due' })}>
          Réviser mes cartes
        </button>
      </section>

      <section className="stack">
        <div className="level-head">
          <h3>Mes mots gardés</h3>
        </div>
        {kept.cards.length ? (
          <div className="units">
            <button className="unit-card" onClick={() => nav({ name: 'deck', id: KEPT })}>
              <span className="unit-badge" aria-hidden="true"><Icon name="bookmark" size={22} /></span>
              <span className="unit-text">
                <strong>{kept.cards.length} mot{kept.cards.length > 1 ? 's' : ''} gardé{kept.cards.length > 1 ? 's' : ''}</strong>
                <span>{kept.cards.slice(-3).map((c) => c.word.en).join(', ')}</span>
              </span>
              {keptStats.due ? <span className="tag">{keptStats.due}</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
            </button>
          </div>
        ) : (
          <p className="muted">Dans une histoire ou un podcast, touche « Garder ce mot » : il arrivera ici.</p>
        )}
      </section>

      {groups.map((g) => (
        <section key={g} className="stack">
          <div className="level-head">
            <h3>{g}</h3>
          </div>
          <div className="units">
            {DECKS.filter((d) => d.group === g).map((d) => {
              const st = deckStats(d, state.flash);
              return (
                <button key={d.id} className="unit-card" onClick={() => nav({ name: 'deck', id: d.id })}>
                  <span className="unit-badge" style={{ fontSize: 22 }} aria-hidden="true">
                    {d.cards[0].word.emoji ?? '🃏'}
                  </span>
                  <span className="unit-text">
                    <strong>{d.title}</strong>
                    <span>
                      {st.learned}/{st.total} retenus{st.due ? ` · ${st.due} à revoir` : st.fresh ? ` · ${st.fresh} nouveaux` : ''}
                    </span>
                  </span>
                  {st.due ? <span className="tag">{st.due}</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

/** Une séance de cartes : dues d'abord, puis nouvelles. « Pas encore » → la carte revient en fin de séance. */
export function DeckSession({ id, nav }: { id: string; nav: Nav }) {
  const { state } = useStore();
  const deck = id === 'due' ? null : id === KEPT ? keptDeck(state.flash) : DECK_BY_ID[id];
  const initial = useMemo(() => deckSession(deck, getSnapshot().state.flash), [id]);
  const [queue, setQueue] = useState<string[]>(initial);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Record<string, boolean>>({});
  // Sens de la carte : français → anglais (par défaut) ou anglais → français.
  const [reverse, setReverse] = useState(false);

  const cardId = queue[pos];
  const card = cardId ? cardById(cardId) : undefined;

  useEffect(() => {
    if (flipped && card && !reverse && state.settings.tts) speak(card.word.en, { voice: state.settings.voice });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!card) return;
      if (!flipped && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setFlipped(true);
      } else if (flipped && (e.key === '1' || e.key === 'ArrowLeft')) answer(false);
      else if (flipped && (e.key === '2' || e.key === 'ArrowRight' || e.key === 'Enter')) answer(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const back = () => nav({ name: 'cards' });

  if (deck === undefined) {
    return (
      <div className="page">
        <p>Paquet introuvable.</p>
        <button className="btn" onClick={back}>Retour</button>
      </div>
    );
  }

  const answer = (knew: boolean) => {
    if (!cardId) return;
    const first = known[cardId] === undefined;
    if (first) {
      recordFlash(cardId, knew);
      setKnown((k) => ({ ...k, [cardId]: knew }));
    }
    // Pas encore su : on la remontre en fin de séance (une seule fois).
    if (!knew && first) setQueue((q) => [...q, cardId]);
    setFlipped(false);
    if (pos + 1 >= queue.length && (knew || !first)) logActivity('cards');
    setPos((p) => p + 1);
  };

  if (!card) {
    const ids = Object.keys(known);
    const ok = ids.filter((k) => known[k]).length;
    return (
      <div className="page results">
        <div className="trophy">
          <Icon name={ids.length ? 'trophy' : 'cards'} size={56} />
        </div>
        <h1>{ids.length ? 'Séance terminée' : 'Tout est à jour'}</h1>
        {ids.length ? (
          <>
            <div className="score-big">
              {ok}
              <span>/{ids.length}</span>
            </div>
            <p className="lead">Les cartes que tu savais reviendront plus tard. Les autres reviennent demain.</p>
          </>
        ) : (
          <p className="lead">{id === KEPT && !deck?.cards.length ? 'Tu n’as pas encore de mot gardé. Dans une histoire ou un podcast, touche « Garder ce mot ».' : deck ? 'Tu as déjà vu tous les mots de ce paquet et aucune carte n’est à revoir aujourd’hui. Reviens demain !' : 'Aucune carte à revoir aujourd’hui.'}</p>
        )}
        {deck && deckSession(deck, state.flash).length > 0 && (
          <button className="btn signature wide" onClick={() => { setQueue(deckSession(deck, getSnapshot().state.flash)); setPos(0); setKnown({}); }}>
            Continuer avec d'autres mots
          </button>
        )}
        {!deck && dueFlashIds(state.flash).some((c) => known[c] === undefined) && (
          <button className="btn signature wide" onClick={() => { setQueue(deckSession(null, Object.fromEntries(Object.entries(getSnapshot().state.flash ?? {}).filter(([c]) => known[c] === undefined)))); setPos(0); setKnown({}); }}>
            Continuer les révisions
          </button>
        )}
        {deck && UNIT_BY_ID[deck.id] && (
          <button className="btn wide" onClick={() => nav({ name: 'unit', id: deck.id })}>Ouvrir la leçon</button>
        )}
        <button className="btn wide" onClick={back}>Retour aux cartes</button>
      </div>
    );
  }

  const w = card.word;
  const isNew = isNewCard(state.flash?.[cardId]) && known[cardId] === undefined;
  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn bare" onClick={back} aria-label="Quitter">
          <Icon name="close" size={26} />
        </button>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${Math.round((pos / queue.length) * 100)}%` }} />
        </div>
        <span className="session-count">
          {pos + 1}/{queue.length}
        </span>
      </header>
      <main className="session-body">
        <div className="session-tags">
          <span className="tag blue">{isNew ? 'Nouveau mot' : 'Révision'}</span>
          <span className="tag outline">{deck?.title ?? 'Mes cartes'}</span>
          <button className="tag outline" onClick={() => { setReverse(!reverse); setFlipped(false); }}>
            {reverse ? 'Anglais → français' : 'Français → anglais'}
          </button>
        </div>
        <button className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(true)} aria-live="polite">
          {w.emoji && <span className="flash-emoji" aria-hidden="true">{w.emoji}</span>}
          <span className="flash-front">{reverse ? w.en : w.fr}</span>
          {flipped ? (
            <span className="flash-back">
              <span className="flash-answer">{reverse ? w.fr : w.en}</span>
              {w.ex && <span className="word-ex">« {w.ex} »{w.exFr ? <span className="fr"> · {w.exFr}</span> : null}</span>}
              {w.note && <span className="word-note"><Rich text={w.note} /></span>}
            </span>
          ) : (
            <span className="muted small">{reverse ? 'Que veut dire ce mot ?' : 'Comment on le dit en anglais ?'} Touche pour retourner.</span>
          )}
        </button>
        {flipped && (
          <div className="row" style={{ justifyContent: 'center' }}>
            {/* Les phrases des histoires ne sont pas enregistrées une par une : on lit le mot seul. */}
            <SpeakButton text={w.ex && !cardId.startsWith('lu:') ? `${w.en}. ${w.ex}` : w.en} />
            {/^(lu|pod):/.test(cardId) && (
              <button className="link-btn" onClick={() => { toggleKeep(cardId); setQueue((q) => q.filter((c, i) => i < pos || c !== cardId)); setFlipped(false); }}>
                Retirer ce mot
              </button>
            )}
          </div>
        )}
      </main>
      <footer className="session-foot">
        {flipped ? (
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <button className="btn wide" onClick={() => answer(false)}>
              Pas encore
            </button>
            <button className="btn ink wide" onClick={() => answer(true)}>
              Je savais
            </button>
          </div>
        ) : (
          <button className="btn ink wide" onClick={() => setFlipped(true)}>
            Retourner la carte
          </button>
        )}
      </footer>
    </div>
  );
}
