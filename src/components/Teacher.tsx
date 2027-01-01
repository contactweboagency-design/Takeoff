import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { Exercise } from '../content/types';
import { SKILLS } from '../content/level-test';
import { api } from '../engine/api';
import { levelText, skillLevels } from '../engine/assessment';
import type { TeacherAnswer, TeacherProfile, Turn } from '../engine/coach';
import { countryLabel } from '../engine/plan';
import type { ProgressState } from '../engine/state';
import { getSnapshot, recordMistakes, useStore } from '../engine/store';
import { Bagou } from './Bagou';
import { CoachErrors } from './CoachErrors';
import { correctAnswerText, questionText } from './ExerciseView';
import { Icon } from './Icon';
import { AiOffline } from './Offline';
import { useOnline } from '../engine/network';
import { Rich } from './Rich';
import { SpeakButton } from './SpeakButton';

/** Ce que Luc regarde quand il ouvre le prof. */
export interface TeacherContext {
  /** Rappel affiché en haut (la phrase dont on parle). */
  title: string;
  /** Texte envoyé à l'IA. */
  text: string;
  /** Pas encore répondu : le prof donne un indice, jamais la réponse. */
  hint?: boolean;
}

// ---------- Ouverture depuis n'importe quel écran ----------

let current: TeacherContext | null = null;
const listeners = new Set<() => void>();
function setCurrent(c: TeacherContext | null) {
  current = c;
  listeners.forEach((l) => l());
}
export const openTeacher = (c: TeacherContext) => setCurrent(c);

export function AskButton({ context, label = 'Une question ? Demande à Bagou', className = 'ask-btn' }: { context: TeacherContext; label?: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => openTeacher(context)}>
      <Bagou size={26} /> {label}
    </button>
  );
}

const question = (ex: Exercise) =>
  ex.type === 'hear' ? `Comprendre à l'oreille : ${ex.en}\nOptions : ${ex.options.join(' / ')}` : ex.type === 'dictate' ? `Écrire la phrase entendue : ${ex.en}` : ex.type === 'say' ? `Répéter à voix haute : ${ex.en}` : ex.type === 'mcq' ? `${ex.prompt}\nOptions : ${ex.options.join(' / ')}` : ex.type === 'fill' ? `Compléter : ${ex.sentence}` : `Traduire en anglais : « ${ex.fr} »`;

export function exerciseContext(ex: Exercise, given: string, correct: boolean): TeacherContext {
  const answer = correctAnswerText(ex);
  return {
    title: answer,
    text: `Exercice : ${question(ex)}\nRéponse de Luc : ${given || '(aucune)'} (${correct ? 'juste' : 'fausse'})\nBonne réponse : ${answer}\nExplication déjà affichée : ${ex.explain}`
  };
}

export const exerciseHint = (ex: Exercise): TeacherContext => ({
  title: questionText(ex),
  text: `Exercice en cours : ${question(ex)}`,
  hint: true
});

function profileOf(s: ProgressState): TeacherProfile {
  const skills = skillLevels(s);
  return {
    level: s.placement?.level,
    skills: Object.fromEntries(SKILLS.filter((k) => skills[k]?.level).map((k) => [k, levelText(skills[k]!.level)])),
    country: countryLabel(s.plan?.country),
    departure: s.plan?.departure,
    mistakes: Object.values(s.mistakes ?? {})
      .sort((a, b) => b.count - a.count || b.updatedAt - a.updatedAt)
      .slice(0, 6)
      .map(({ said, better, why }) => ({ said, better, why }))
  };
}

// ---------- Discussion ----------

interface Message {
  role: 'user' | 'assistant';
  text: string;
  answer?: TeacherAnswer;
}

const SUGGEST = ['Pourquoi on dit ça ?', "Donne-moi d'autres exemples", 'Quelle différence avec le français ?'];
const SUGGEST_HINT = ['Donne-moi un indice', 'Rappelle-moi la règle'];
const SUGGEST_FREE = ['Quand utiliser le present perfect ?', 'Comment me présenter au téléphone ?', 'Quelles sont mes erreurs les plus fréquentes ?'];

// La discussion libre (onglet « Bagou ») reste affichée tant que l'app est ouverte.
let freeChat: Message[] = [];

export function TeacherChat({ context }: { context?: TeacherContext }) {
  const { auth } = useStore();
  const online = useOnline();
  const [messages, setMessages] = useState<Message[]>(() => (context ? [] : freeChat));
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!context) freeChat = messages;
    if (messages.length) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, busy, context]);

  if (!auth) {
    return (
      <div className="card error">
        <strong>Connecte-toi pour parler à Bagou</strong>
        <p className="small">C'est l'IA qui te répond : il faut un compte (gratuit).</p>
        <button className="btn sm ink" style={{ alignSelf: 'flex-start' }} onClick={() => { setCurrent(null); location.hash = '#/profile'; }}>
          Aller au profil
        </button>
      </div>
    );
  }

  const ask = async (q: string) => {
    const query = q.trim();
    if (!query || busy || !online) return;
    const history: Turn[] = messages.map((m) => ({ role: m.role, content: m.text }));
    setMessages((m) => [...m, { role: 'user', text: query }]);
    setText('');
    setBusy(true);
    setError(null);
    try {
      const { answer } = await api.ask(auth.token, { question: query, context: context?.text, hint: context?.hint, history, profile: profileOf(getSnapshot().state) });
      recordMistakes([answer.correction], 'prof');
      setMessages((m) => [...m, { role: 'assistant', text: answer.reply, answer }]);
    } catch (e) {
      // La question revient dans le champ : rien à retaper.
      setMessages((m) => m.slice(0, -1));
      setText(query);
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const suggestions = context?.hint ? SUGGEST_HINT : context ? SUGGEST : SUGGEST_FREE;

  return (
    <div className="teacher-chat">
      <div className="chat stack" aria-live="polite">
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="bubble-group">
              <div className="bubble me">{m.text}</div>
            </div>
          ) : (
            <div key={i} className="bubble ai teacher-answer">
              <Rich text={m.text} />
              {m.answer?.examples.map((e) => (
                <span key={e.en} className="teacher-ex">
                  <span className="grow">
                    <span className="en">{e.en}</span>
                    <span className="small muted">{e.fr}</span>
                  </span>
                  <SpeakButton text={e.en} />
                </span>
              ))}
              {m.answer?.correction && <CoachErrors errors={[m.answer.correction]} />}
            </div>
          )
        )}
        {busy && <div className="bubble ai typing" aria-label="Bagou réfléchit"><span /><span /><span /></div>}
        <div ref={endRef} />
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <AiOffline what="demander à Bagou">Bagou répond grâce à l'IA. En attendant, toutes les règles sont dans le Mémo (onglet Explorer), sans internet.</AiOffline>
      {messages.length === 0 && !busy && online && (
        <div className="filters">
          {suggestions.map((q) => (
            <button key={q} className="suggest" onClick={() => void ask(q)}>{q}</button>
          ))}
        </div>
      )}
      <div className="row" style={{ flexWrap: 'nowrap' }}>
        <textarea
          className="answer-box teacher-input"
          rows={1}
          placeholder={context ? 'Pose ta question…' : 'Une question sur l’anglais ?'}
          aria-label="Ta question à Bagou"
          value={text}
          maxLength={600}
          readOnly={busy}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void ask(text);
            }
          }}
        />
        <button className="icon-btn" style={{ width: 54, height: 54 }} aria-label="Envoyer" disabled={busy || !online || !text.trim()} onClick={() => void ask(text)}>
          <Icon name="arrow-right" size={22} />
        </button>
      </div>
    </div>
  );
}

/** Panneau du prof, par-dessus l'écran en cours (monté une fois dans App). */
export function TeacherSheet() {
  const context = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current
  );
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!context) return;
    const before = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const close = () => setCurrent(null);
    // Même si le champ perd le focus, le clavier ne doit pas valider l'exercice caché derrière.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (ref.current?.contains(e.target as Node)) return;
      e.stopImmediatePropagation();
    };
    window.addEventListener('hashchange', close);
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('hashchange', close);
      before?.focus?.({ preventScroll: true });
    };
  }, [context]);

  if (!context) return null;
  return (
    <div className="sheet-back" onClick={() => setCurrent(null)}>
      <div
        ref={ref}
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Demande à Bagou"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        // Les raccourcis de l'exercice (Entrée, 1 à 4) ne doivent pas réagir pendant qu'on écrit au prof.
        onKeyDown={(e) => e.stopPropagation()}
      >
        <div className="spread">
          <div className="row"><Bagou size={56} mood="attend" /><h2>Demande à Bagou</h2></div>
          <button className="icon-btn bare" onClick={() => setCurrent(null)} aria-label="Fermer">
            <Icon name="close" size={24} />
          </button>
        </div>
        <p className="teacher-about">{context.title}</p>
        <TeacherChat context={context} />
      </div>
    </div>
  );
}

