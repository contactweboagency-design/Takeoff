import type { Word } from '../content/types';
import { Rich } from './Rich';
import { SpeakButton } from './SpeakButton';

/** Fiches de vocabulaire : image, mot, traduction, exemple, remarque. */
export function WordList({ words }: { words: Word[] }) {
  return (
    <ul className="words">
      {words.map((w, i) => (
        <li key={i} className="word">
          {w.emoji && (
            <span className="word-emoji" aria-hidden="true">
              {w.emoji}
            </span>
          )}
          <span className="grow">
            <span className="word-en">{w.en}</span>
            <span className="word-fr">{w.fr}</span>
            {w.ex && (
              <span className="word-ex">
                « {w.ex} »{w.exFr ? <span className="fr"> · {w.exFr}</span> : null}
              </span>
            )}
            {w.note && (
              <span className="word-note">
                <Rich text={w.note} />
              </span>
            )}
          </span>
          <SpeakButton text={w.ex ? `${w.en}. ${w.ex}` : w.en} />
        </li>
      ))}
    </ul>
  );
}
