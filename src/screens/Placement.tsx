import { useState } from 'react';
import { LEVELS, UNITS } from '../content';
import { PLACEMENT, placementLevel } from '../content/placement';
import type { Level } from '../content/types';
import { Icon } from '../components/Icon';
import { Rich } from '../components/Rich';
import { recordPlacement } from '../engine/store';
import type { Nav } from '../App';
import { Session } from './Session';

export function Placement({ nav }: { nav: Nav }) {
  const [phase, setPhase] = useState<'intro' | 'test' | 'done'>('intro');
  const [level, setLevel] = useState<Level | null>(null);
  const [byLevel, setByLevel] = useState<Record<Level, number>>({ A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 });
  const [missed, setMissed] = useState<typeof PLACEMENT>([]);

  if (phase === 'test') {
    return (
      <Session
        exercises={PLACEMENT}
        mode="placement"
        title="Test de niveau"
        onQuit={() => setPhase('intro')}
        onFinish={(r) => {
          const counts: Record<Level, number> = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 };
          for (const q of PLACEMENT) if (r.firstTry[q.id]) counts[q.level]++;
          const lvl = placementLevel(counts);
          setByLevel(counts);
          setLevel(lvl);
          setMissed(PLACEMENT.filter((q) => !r.firstTry[q.id]));
          recordPlacement(lvl, r.correct);
          setPhase('done');
        }}
      />
    );
  }

  if (phase === 'done') {
    const start = level ? UNITS.find((u) => LEVELS.indexOf(u.level) === LEVELS.indexOf(level) + 1) ?? UNITS[UNITS.length - 1] : UNITS[0];
    return (
      <div className="page results">
        <div className="trophy">
          <Icon name="target" size={64} />
        </div>
        <span className="eyebrow">Ton niveau</span>
        <p className="score-big">{level ?? 'A0'}</p>
        <p className="lead" style={{ maxWidth: 340 }}>
          {level === null && 'Pas de souci : on commence par les bases, et tout est expliqué en français.'}
          {level === 'A1' && 'Tu as les bases. On consolide et on attaque le niveau A2.'}
          {level === 'A2' && 'Tu te débrouilles. Le B1 est ta prochaine marche.'}
          {level === 'B1' && "Bon niveau intermédiaire. Le B2, c'est le niveau visé pour un VIE."}
          {level === 'B2' && 'Très bien ! Révise les points B2 pour être solide en entretien.'}
        </p>
        <div className="card level-bars">
          {LEVELS.filter((l) => PLACEMENT.some((q) => q.level === l)).map((l) => (
            <div key={l} className="level-bar">
              <span>{l}</span>
              <div className="bar"><div className="bar-fill" style={{ width: `${(byLevel[l] / 6) * 100}%` }} /></div>
              <span className="muted">{byLevel[l]}/6</span>
            </div>
          ))}
        </div>
        <p className="small muted">Les unités jusqu'à ton niveau sont ouvertes. Refais-les pour gagner des étoiles.</p>
        <div className="stack" style={{ width: '100%', gap: 10 }}>
          <button className="btn signature wide" onClick={() => nav({ name: 'unit', id: start.id })}>
            Commencer : {start.title}
          </button>
          <button className="btn wide" onClick={() => nav({ name: 'grammar' })}>Voir le parcours</button>
        </div>
        {missed.length > 0 && (
          <section className="mistakes">
            <h3>Les questions ratées</h3>
            {missed.map((q) => (
              <div key={q.id} className="card soft">
                <p className="muted small">{q.level} · {q.prompt}</p>
                <p className="good">✓ {q.options[q.answer]}</p>
                <div className="fb-box" style={{ background: 'var(--paper)' }}><Rich text={q.explain} /></div>
              </div>
            ))}
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'home' })} aria-label="Retour"><Icon name="arrow-left" size={20} /></button>
        <span className="tag ink">Test de niveau</span>
      </div>
      <div className="stack" style={{ gap: 6, marginTop: 6 }}>
        <h1>Trouvons ton niveau</h1>
        <p className="lead">
          24 questions, de A1 à B2. Pas de correction pendant le test : réponds au feeling, et touche « Je ne sais pas » plutôt
          que de deviner. Les explications arrivent à la fin.
        </p>
      </div>
      <ul className="card raised checks">
        <li><Icon name="bolt" /> Environ 5 minutes</li>
        <li><Icon name="target" /> Résultat sur l'échelle européenne (A1 → B2)</li>
        <li><Icon name="lock" /> Ouvre directement les unités de ton niveau</li>
        <li><Icon name="review" /> À refaire quand tu veux depuis ton profil</li>
      </ul>
      <button className="btn signature wide" onClick={() => setPhase('test')}>C'est parti</button>
      <button className="link-btn center" onClick={() => nav({ name: 'unit', id: UNITS[0].id })}>Passer et commencer au début</button>
    </div>
  );
}
