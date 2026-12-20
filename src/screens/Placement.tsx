import { useState } from 'react';
import { LEVELS, UNITS } from '../content';
import { PLACEMENT, placementLevel } from '../content/placement';
import type { Level } from '../content/types';
import { Rich } from '../components/Rich';
import { recordPlacement } from '../engine/store';
import type { Nav } from '../App';
import { Session } from './Session';

export function Placement({ nav }: { nav: Nav }) {
  const [phase, setPhase] = useState<'intro' | 'test' | 'done'>('intro');
  const [level, setLevel] = useState<Level | null>(null);
  const [byLevel, setByLevel] = useState<Record<Level, number>>({ A1: 0, A2: 0, B1: 0, B2: 0 });
  const [missed, setMissed] = useState<typeof PLACEMENT>([]);

  if (phase === 'test') {
    return (
      <Session
        exercises={PLACEMENT}
        mode="placement"
        title="Test de niveau"
        onQuit={() => setPhase('intro')}
        onFinish={(r) => {
          const counts: Record<Level, number> = { A1: 0, A2: 0, B1: 0, B2: 0 };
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
        <h1>Ton niveau : {level ?? 'Débutant (avant A1)'}</h1>
        <p className="muted lead">
          {level === null && "Pas de souci : on commence par les bases, et tout est expliqué en français."}
          {level === 'A1' && 'Tu as les bases. On va consolider et attaquer le niveau A2.'}
          {level === 'A2' && 'Tu te débrouilles. Le B1 est ta prochaine marche.'}
          {level === 'B1' && 'Bon niveau intermédiaire. Le B2, c\'est le niveau visé pour un VIE.'}
          {level === 'B2' && 'Très bien ! Révise les points B2 pour être solide en entretien.'}
        </p>
        <div className="level-bars">
          {LEVELS.map((l) => (
            <div key={l} className="level-bar">
              <span>{l}</span>
              <div className="bar"><div className="bar-fill" style={{ width: `${(byLevel[l] / 6) * 100}%` }} /></div>
              <span className="muted">{byLevel[l]}/6</span>
            </div>
          ))}
        </div>
        <p className="small muted">
          Les unités jusqu'à ton niveau sont débloquées. Tu peux les refaire pour gagner des étoiles.
        </p>
        <div className="row wrap center">
          <button className="btn primary" onClick={() => nav({ name: 'unit', id: start.id })}>
            Commencer : {start.title} →
          </button>
          <button className="btn" onClick={() => nav({ name: 'home' })}>Voir le parcours</button>
        </div>
        {missed.length > 0 && (
          <section className="mistakes">
            <h2>Les questions ratées</h2>
            {missed.map((q) => (
              <div key={q.id} className="card mistake">
                <p className="muted small">{q.level} · {q.prompt}</p>
                <p><span className="good">✓ {q.options[q.answer]}</span></p>
                <p className="small"><Rich text={q.explain} /></p>
              </div>
            ))}
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="page">
      <button className="back" onClick={() => nav({ name: 'home' })}>← Accueil</button>
      <h1>Test de niveau</h1>
      <p className="lead">
        24 questions, du plus simple (A1) au plus avancé (B2). Pas de correction pendant le test : réponds à l'instinct, et
        touche « Je ne sais pas » plutôt que de deviner. Les explications arrivent à la fin.
      </p>
      <ul className="checks">
        <li>⏱️ Environ 5 minutes</li>
        <li>📊 Résultat sur l'échelle européenne (A1 → B2)</li>
        <li>🔓 Débloque les unités de ton niveau</li>
        <li>🔁 Tu peux le refaire quand tu veux depuis ton profil</li>
      </ul>
      <button className="btn primary wide" onClick={() => setPhase('test')}>C'est parti</button>
    </div>
  );
}
