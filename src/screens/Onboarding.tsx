import { useState } from 'react';
import { AuthForm } from '../components/AuthForm';
import { Icon } from '../components/Icon';
import { Logo, Mark } from '../components/Logo';
import { updateSettings, useStore } from '../engine/store';

const GOALS = [
  { xp: 30, label: 'Tranquille', time: '5 min' },
  { xp: 50, label: 'Normal', time: '10 min' },
  { xp: 100, label: 'Sérieux', time: '20 min' }
];

type Step = 'welcome' | 1 | 2 | 3 | 'auth';

/** Premier lancement : bienvenue, tuto en 3 étapes, puis compte. */
export function Onboarding({ onFinish, startAt = 'welcome' }: { onFinish: () => void; startAt?: Step }) {
  const [step, setStep] = useState<Step>(startAt);
  const { state, auth } = useStore();

  if (step === 'welcome') {
    return (
      <div className="onb dark">
        <div className="onb-inner">
          <div className="welcome-art">
            <Mark size={220} />
          </div>
          <div className="row">
            <span className="tag">Grammaire</span>
            <span className="tag blue">Expliqué en français</span>
          </div>
          <h1 className="display-xl">
            Ton anglais
            <br />
            va <span className="hl">décoller.</span>
          </h1>
          <p style={{ fontSize: '1.05rem' }}>
            Des leçons courtes, des exercices qui t'expliquent pourquoi tu t'es trompé, et un cap : le B2 pour ton VIE.
          </p>
          <div className="push" />
          <button className="btn signature wide" onClick={() => setStep(1)}>
            Découvrir Takeoff <Icon name="arrow-right" size={20} />
          </button>
          <button className="link-btn" style={{ color: 'var(--on-dark)' }} onClick={() => setStep('auth')}>
            J'ai déjà un compte · Se connecter
          </button>
        </div>
      </div>
    );
  }

  if (step === 'auth') {
    return (
      <div className="onb">
        <div className="onb-inner">
          <div className="onb-top">
            <Logo size={30} />
          </div>
          <div className="stack" style={{ gap: 4 }}>
            <h1>{auth ? 'Tu es connecté' : 'Crée ton compte'}</h1>
            <p className="lead">Ta progression sera la même sur ton Mac et ton téléphone.</p>
          </div>
          {auth ? (
            <p className="card success">Compte : {auth.email}</p>
          ) : (
            <AuthForm onDone={onFinish} />
          )}
          <div className="push" />
          <button className="link-btn ink center" onClick={onFinish}>
            {auth ? 'Continuer' : 'Continuer sans compte (sauvegarde sur cet appareil)'}
          </button>
        </div>
      </div>
    );
  }

  const n = step;
  const next = () => setStep(n === 3 ? 'auth' : ((n + 1) as Step));
  return (
    <div className="onb">
      <div className="onb-inner">
        <div className="onb-top">
          <div className="dots" aria-label={`Étape ${n} sur 3`}>
            {[1, 2, 3].map((i) => (
              <span key={i} className={i === n ? 'on' : ''} />
            ))}
          </div>
          <button className="link-btn" style={{ textDecoration: 'none' }} onClick={() => setStep('auth')}>
            Passer
          </button>
        </div>

        {n === 1 && (
          <div className="demo">
            <span className="tag" style={{ alignSelf: 'flex-start' }}>Unité 4 · A1</span>
            <h2>Le présent simple</h2>
            <div className="ess">
              <span className="eyebrow">L'essentiel</span>
              <br />
              he / she / it → on ajoute <span className="hl">-s</span>
            </div>
            <div className="mini">
              <span className="grow">
                <strong>She manages the social media.</strong>
                <span className="muted">Elle gère les réseaux sociaux.</span>
              </span>
              <span className="speak"><Icon name="speaker" size={20} /></span>
            </div>
          </div>
        )}
        {n === 2 && (
          <div className="demo">
            <span className="tag outline" style={{ alignSelf: 'flex-start' }}>Comment dit-on ?</span>
            <h3>« J'ai 24 ans »</h3>
            <div className="option wrong" style={{ boxShadow: 'none' }}>
              <span className="kbd">1</span>
              <span className="grow">I have 24 years.</span>
              <Icon name="cross" />
            </div>
            <div className="option correct" style={{ boxShadow: 'none' }}>
              <span className="kbd">2</span>
              <span className="grow">I am 24.</span>
              <Icon name="check" />
            </div>
            <div className="fb-box" style={{ background: 'var(--error-bg)' }}>
              <span className="fb-label"><Icon name="bulb" size={18} /> Pourquoi ?</span>
              L'âge se dit avec to be : I am 24. « I have 24 years » est du mot à mot.
            </div>
          </div>
        )}
        {n === 3 && (
          <div className="demo">
            <div className="mini-stats">
              <div><Icon name="flame" /><span className="v">7</span><span className="muted small">jours de suite</span></div>
              <div><Icon name="review" /><span className="v">5</span><span className="muted small">à revoir</span></div>
            </div>
            <span className="eyebrow">Objectif quotidien</span>
            {GOALS.map((g) => (
              <button key={g.xp} className={`goal ${state.settings.dailyGoal === g.xp ? 'on' : ''}`} onClick={() => updateSettings({ dailyGoal: g.xp })}>
                <span>{g.label}</span>
                <span>{g.time} · {g.xp} XP</span>
              </button>
            ))}
          </div>
        )}

        <span className="eyebrow hl" style={{ marginTop: 10 }}>Étape {n} sur 3</span>
        <h1>
          {n === 1 && 'Une leçon courte, une règle claire.'}
          {n === 2 && 'Une erreur ? On t\'explique pourquoi.'}
          {n === 3 && 'Tes erreurs reviennent au bon moment.'}
        </h1>
        <p className="lead">
          {n === 1 && "Chaque unité commence par l'essentiel en français, avec des exemples à écouter et les pièges typiques des Français."}
          {n === 2 && 'Pas juste « faux » : la bonne réponse, la règle et un exemple. La question revient en fin de séance pour bien l\'ancrer.'}
          {n === 3 && 'Chaque faute revient après 1, 3, 7, 16 puis 35 jours, jusqu\'à être acquise. Choisis ton rythme ci-dessus.'}
        </p>
        <div className="push" />
        <button className={`btn wide ${n === 3 ? 'signature' : 'ink'}`} onClick={next}>
          {n === 3 ? 'Créer mon compte' : 'Suivant'}
        </button>
      </div>
    </div>
  );
}
