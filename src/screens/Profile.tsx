import { useEffect, useState } from 'react';
import { LEVELS, UNITS } from '../content';
import { englishVoices, speak } from '../engine/speech';
import { accuracy, estimatedLevel, lastDays, levelProgress, streak, totalXp } from '../engine/stats';
import { login, logout, resetProgress, syncNow, updateSettings, useStore } from '../engine/store';
import type { Nav } from '../App';

function AccountBox() {
  const { auth, sync } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [invite, setInvite] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (auth) {
    const label: Record<string, string> = {
      synced: '✓ Synchronisé',
      syncing: '⟳ Synchronisation…',
      offline: '⚠︎ Hors ligne : la synchro reprendra toute seule',
      error: `⚠︎ ${sync.message ?? 'Erreur de synchronisation'}`,
      local: ''
    };
    return (
      <div className="card">
        <p>
          Connecté : <strong>{auth.email}</strong>
        </p>
        <p className={`small ${sync.status === 'error' ? 'bad' : 'muted'}`}>
          {label[sync.status]}
          {sync.at && sync.status === 'synced' ? ` à ${new Date(sync.at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : ''}
        </p>
        <p className="small muted">Connecte-toi avec le même compte sur ton téléphone et ton Mac : la progression est la même partout.</p>
        <div className="row">
          <button className="btn" onClick={() => void syncNow()}>Synchroniser</button>
          <button className="btn ghost" onClick={logout}>Se déconnecter</button>
        </div>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await login(email, password, mode, invite || undefined);
    } catch (err) {
      const msg = (err as Error).message;
      setError(/404|Erreur serveur \(404\)/.test(msg) ? "Le serveur de synchro n'est pas encore en ligne." : msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card" onSubmit={submit}>
      <p>
        <strong>{mode === 'register' ? 'Crée ton compte' : 'Connexion'}</strong> pour retrouver ta progression sur tous tes
        appareils.
      </p>
      <p className="small muted">Sans compte, tout est enregistré sur cet appareil. Ta progression actuelle sera gardée.</p>
      <label>
        E-mail
        <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Mot de passe (8 caractères min.)
        <input
          type="password"
          autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {mode === 'register' && (
        <label>
          Code d'invitation (si demandé)
          <input value={invite} onChange={(e) => setInvite(e.target.value)} autoCapitalize="off" />
        </label>
      )}
      {error && <p className="bad small">{error}</p>}
      <div className="row">
        <button className="btn primary" disabled={busy}>
          {busy ? '…' : mode === 'register' ? 'Créer le compte' : 'Se connecter'}
        </button>
        <button type="button" className="link-btn" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Pas de compte ? En créer un' : "J'ai déjà un compte"}
        </button>
      </div>
    </form>
  );
}

export function Profile({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const [voices, setVoices] = useState(englishVoices());
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const h = () => setVoices(englishVoices());
    window.speechSynthesis.addEventListener('voiceschanged', h);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', h);
  }, []);
  const days = lastDays(state, 7);
  const max = Math.max(state.settings.dailyGoal, ...days.map((d) => d.xp));
  const acc = accuracy(state);
  const done = UNITS.filter((u) => (state.units[u.id]?.best ?? 0) >= 80).length;

  return (
    <div className="page">
      <h1>Profil</h1>

      <h2 className="section-title">Compte et synchronisation</h2>
      <AccountBox />

      <h2 className="section-title">Ta progression</h2>
      <section className="stats-row">
        <div className="stat"><span className="stat-val">{estimatedLevel(state)}</span><span className="stat-lbl">niveau</span></div>
        <div className="stat"><span className="stat-val">{streak(state)}🔥</span><span className="stat-lbl">série</span></div>
        <div className="stat"><span className="stat-val">{totalXp(state)}</span><span className="stat-lbl">XP au total</span></div>
        <div className="stat"><span className="stat-val">{acc === null ? '–' : `${acc}%`}</span><span className="stat-lbl">réussite</span></div>
      </section>
      <div className="card">
        <p className="fb-label">7 derniers jours</p>
        <div className="chart" role="img" aria-label="XP des 7 derniers jours">
          {days.map((d) => (
            <div key={d.day} className="chart-col">
              <div className="chart-bar" style={{ height: `${(d.xp / max) * 100}%` }} title={`${d.xp} XP`} />
              <span className="small muted">
                {new Date(d.day + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'narrow' })}
              </span>
            </div>
          ))}
        </div>
        <p className="fb-label">Unités réussies : {done}/{UNITS.length}</p>
        <div className="level-bars">
          {LEVELS.map((l) => {
            const p = levelProgress(state, l);
            return (
              <div key={l} className="level-bar">
                <span>{l}</span>
                <div className="bar"><div className="bar-fill" style={{ width: `${(p.done / p.total) * 100}%` }} /></div>
                <span className="muted">{p.done}/{p.total}</span>
              </div>
            );
          })}
        </div>
        {state.placement && (
          <p className="small muted">
            Test de niveau du {new Date(state.placement.at).toLocaleDateString('fr-FR')} : {state.placement.level ?? 'Débutant'} (
            {state.placement.score}/24)
          </p>
        )}
        <button className="btn ghost" onClick={() => nav({ name: 'placement' })}>
          {state.placement ? 'Refaire le test de niveau' : 'Faire le test de niveau'}
        </button>
      </div>

      <h2 className="section-title">Réglages</h2>
      <div className="card">
        <label>
          Objectif quotidien
          <select value={state.settings.dailyGoal} onChange={(e) => updateSettings({ dailyGoal: Number(e.target.value) })}>
            <option value={30}>Tranquille · 30 XP (≈ 5 min)</option>
            <option value={50}>Normal · 50 XP (≈ 10 min)</option>
            <option value={100}>Sérieux · 100 XP (≈ 20 min)</option>
            <option value={200}>Intense · 200 XP (≈ 40 min)</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={state.settings.tts} onChange={(e) => updateSettings({ tts: e.target.checked })} />
          Boutons 🔊 pour écouter les phrases en anglais
        </label>
        {state.settings.tts && voices.length > 0 && (
          <label>
            Voix anglaise
            <div className="row">
              <select value={state.settings.voice ?? ''} onChange={(e) => updateSettings({ voice: e.target.value || undefined })}>
                <option value="">Automatique</option>
                {voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              <button type="button" className="btn" onClick={() => speak('Hello! Welcome to Takeoff.', { voice: state.settings.voice })}>
                Tester
              </button>
            </div>
          </label>
        )}
      </div>

      <h2 className="section-title">Installer l'app</h2>
      <div className="card small">
        <p><strong>iPhone</strong> : ouvre le site dans Safari → bouton Partager → « Sur l'écran d'accueil ».</p>
        <p><strong>Android</strong> : menu ⋮ de Chrome → « Installer l'application ».</p>
        <p><strong>Mac</strong> : Chrome → icône d'installation dans la barre d'adresse, ou Safari → Fichier → « Ajouter au Dock ».</p>
      </div>

      <h2 className="section-title">Zone sensible</h2>
      <div className="card">
        <button
          className="btn danger"
          onClick={() => {
            if (window.confirm('Effacer la progression de cet appareil ? (Celle du compte en ligne sera de nouveau fusionnée à la prochaine synchro.)')) resetProgress();
          }}
        >
          Effacer la progression locale
        </button>
      </div>
      <p className="small muted center">Takeoff V1 · grammaire</p>
    </div>
  );
}
