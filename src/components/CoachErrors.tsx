import type { CoachError } from '../engine/coach';
import { SpeakButton } from './SpeakButton';

const KIND_LABEL: Record<string, string> = {
  grammaire: 'Grammaire',
  vocabulaire: 'Vocabulaire',
  ordre: 'Ordre des mots',
  oubli: 'Mot oublié',
  prononciation: 'Prononciation'
};

export function CoachErrors({ errors }: { errors: CoachError[] }) {
  if (!errors.length) return null;
  return (
    <ul className="coach-errors">
      {errors.map((e, i) => (
        <li key={i} className="fb-box">
          {e.kind && <span className="fb-label">{KIND_LABEL[e.kind] ?? e.kind}</span>}
          <div className="fb-answer">
            <span className="grow">
              {e.said && (
                <>
                  <s className="bad">{e.said}</s> →{' '}
                </>
              )}
              <b className="good">{e.better}</b>
            </span>
            <SpeakButton text={e.better} />
          </div>
          <span>{e.why}</span>
        </li>
      ))}
    </ul>
  );
}
