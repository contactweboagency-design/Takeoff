import { useState } from 'react';
import { NAME_MAX, profileOf } from '../engine/profile';
import { getSnapshot, login, saveProfile } from '../engine/store';
import { Icon } from './Icon';

/** Création de compte / connexion. Utilisé au premier lancement et dans le profil. */
export function AuthForm({ onDone, initialMode = 'register' }: { onDone?: () => void; initialMode?: 'login' | 'register' }) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState(() => profileOf(getSnapshot().state).name);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [invite, setInvite] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await login(email, password, mode, invite || undefined);
      if (mode === 'register' && name.trim() && name.trim() !== profileOf(getSnapshot().state).name) saveProfile({ name });
      onDone?.();
    } catch (err) {
      const msg = (err as Error).message;
      setError(/404/.test(msg) ? "Le serveur de synchro n'est pas encore en ligne." : msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="stack" onSubmit={submit}>
      <div className="segmented" role="tablist">
        <button type="button" role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'on' : ''} onClick={() => setMode('register')}>
          Inscription
        </button>
        <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'on' : ''} onClick={() => setMode('login')}>
          Connexion
        </button>
      </div>
      {mode === 'register' && (
        <label className="field">
          Prénom
          <span className="input">
            <Icon name="profile" size={22} />
            <input value={name} maxLength={NAME_MAX} autoComplete="given-name" autoCapitalize="words" placeholder="Comment on t'appelle ?" onChange={(e) => setName(e.target.value)} />
          </span>
        </label>
      )}
      <label className="field">
        E-mail
        <span className="input">
          <Icon name="mail" size={22} />
          <input type="email" autoComplete="email" required placeholder="toi@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} />
        </span>
      </label>
      <label className="field">
        Mot de passe
        <span className="input">
          <Icon name="key" size={22} />
          <input
            type="password"
            autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </span>
        {mode === 'register' && <span className="help">8 caractères minimum.</span>}
      </label>
      {mode === 'register' && (
        <label className="field">
          Code d'invitation
          <span className="input">
            <Icon name="lock" size={22} />
            <input value={invite} autoCapitalize="off" placeholder="Si tu en as défini un" onChange={(e) => setInvite(e.target.value)} />
          </span>
          <span className="help">Le code SIGNUP_CODE choisi dans Vercel, demandé une seule fois.</span>
        </label>
      )}
      {error && <p className="form-error">{error}</p>}
      <button className="btn signature wide" disabled={busy}>
        {busy ? 'Un instant…' : mode === 'register' ? 'Créer mon compte' : 'Me connecter'}
      </button>
    </form>
  );
}
