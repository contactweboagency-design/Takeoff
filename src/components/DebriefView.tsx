import type { ReactNode } from 'react';
import type { Accent } from '../engine/accents';
import type { Debrief } from '../engine/coach';
import { CoachErrors } from './CoachErrors';
import { Icon } from './Icon';
import { SpeakButton } from './SpeakButton';

interface Props {
  debrief: Debrief;
  title: string;
  accent?: Accent;
  onClose: () => void;
  onRestart: () => void;
  backLabel: string;
  children?: ReactNode;
}

/** Bilan de fin de conversation (par écrit, au micro ou en appel vocal). */
export function DebriefView({ debrief, title, accent, onClose, onRestart, backLabel, children }: Props) {
  return (
    <div className="page">
      <div className="lesson-top">
        <span className="tag blue">Débrief · {title}</span>
        <button className="icon-btn bare" aria-label="Fermer" onClick={onClose}>
          <Icon name="close" size={24} />
        </button>
      </div>
      <div className="results" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="score-big">
          {debrief.score}
          <span>%</span>
        </div>
        <p className="lead">{debrief.summary}</p>
      </div>
      {debrief.strengths.length > 0 && (
        <section className="card success">
          <h3>Tes points forts</h3>
          <ul className="checks">
            {debrief.strengths.map((s, i) => (
              <li key={i}>
                <Icon name="check" size={22} /> {s}
              </li>
            ))}
          </ul>
        </section>
      )}
      {debrief.errors.length > 0 && (
        <section className="stack">
          <h3 className="section-title">À corriger</h3>
          <CoachErrors errors={debrief.errors} />
        </section>
      )}
      {debrief.vocab.length > 0 && (
        <section className="stack">
          <h3 className="section-title">Expressions utiles</h3>
          <ul className="examples">
            {debrief.vocab.map((v, i) => (
              <li key={i} className="example">
                <span className="grow">
                  <span className="en">{v.en}</span>
                  <span className="fr">{v.fr}</span>
                </span>
                <SpeakButton text={v.en} accent={accent} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {debrief.next && (
        <div className="trap" style={{ background: 'var(--paper-2)' }}>
          <Icon name="bulb" size={22} />
          <span>
            <strong className="t">Pour la prochaine fois</strong>
            {debrief.next}
          </span>
        </div>
      )}
      {children}
      <button className="btn signature wide" onClick={onRestart}>
        Recommencer
      </button>
      <button className="btn wide" onClick={onClose}>{backLabel}</button>
    </div>
  );
}
