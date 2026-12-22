import { Icon } from './Icon';
import { Rich } from './Rich';

/** Une question à choix sous un audio ou un texte (podcasts, TOEIC). */
export function QuestionCard({
  prompt,
  options,
  answer,
  explain,
  selected,
  revealed,
  onSelect,
  audioOnly
}: {
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
  selected?: number;
  revealed: boolean;
  onSelect: (i: number) => void;
  /** Les choix sont seulement lus à voix haute : on n'affiche que leur lettre. */
  audioOnly?: boolean;
}) {
  const hide = audioOnly && !revealed;
  return (
    <div className="card">
      <strong>{prompt}</strong>
      <div className={`options ${hide ? 'letters' : ''}`} role="radiogroup" aria-label={prompt}>
        {options.map((o, i) => {
          const sel = selected === i;
          const cls = `option ${sel ? 'selected' : ''} ${revealed && i === answer ? 'correct' : ''} ${revealed && sel && i !== answer ? 'wrong' : ''}`;
          return (
            <button key={i} type="button" role="radio" aria-checked={sel} aria-label={hide ? `Réponse ${'ABCD'[i]}` : undefined} className={cls} disabled={revealed} onClick={() => onSelect(i)}>
              <span className="kbd">{'ABCD'[i]}</span>
              {!hide && <span className="grow">{o}</span>}
              {revealed && i === answer && <Icon name="check" />}
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className="fb-box" style={{ background: 'var(--paper)' }}>
          <Rich text={explain} />
        </div>
      )}
    </div>
  );
}
