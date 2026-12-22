import { useState } from 'react';
import { changeEmail, changePassword, deleteAccount, logout, resetProgress, syncNow, useStore } from '../engine/store';
import { useOnline } from '../engine/network';
import { AuthForm } from './AuthForm';
import { Icon, type IconName } from './Icon';

/** Onglet « Compte » : synchro, e-mail, mot de passe, déconnexion, suppression. */
export function AccountPanel() {
  const { auth } = useStore();
  const [open, setOpen] = useState<'email' | 'password' | 'delete' | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const toggle = (id: typeof open) => {
    setDone(null);
    setOpen(open === id ? null : id);
  };
  const finish = (message: string) => {
    setOpen(null);
    setDone(message);
  };

  if (!auth) {
    return (
      <>
        {done && <p className="card success" role="status">{done}</p>}
        <section className="card raised">
          <h3>Retrouve tout sur ton Mac et ton téléphone</h3>
          <p className="small muted">Pour l'instant, ta progression est gardée sur cet appareil seulement. Elle sera envoyée sur ton compte.</p>
          <AuthForm />
        </section>
        <button
          className="link-btn center"
          onClick={() => {
            if (window.confirm('Effacer toute la progression de cet appareil ? Sans compte, elle ne peut pas être récupérée.')) resetProgress();
          }}
        >
          Effacer la progression de cet appareil
        </button>
      </>
    );
  }

  return (
    <>
      <SyncCard />
      {done && <p className="card success" role="status">{done}</p>}
      <section className="card settings">
        <Row icon="mail" label="E-mail" value={auth.email} open={open === 'email'} onClick={() => toggle('email')} />
        {open === 'email' && (
          <SecureForm
            submit="Changer mon e-mail"
            field={{ label: 'Nouvel e-mail', type: 'email', autoComplete: 'email' }}
            run={async (password, email) => {
              await changeEmail(password, email);
              finish("C'est fait. Connecte-toi avec ce nouvel e-mail la prochaine fois.");
            }}
          />
        )}
        <Row icon="key" label="Mot de passe" value="Modifier" open={open === 'password'} onClick={() => toggle('password')} />
        {open === 'password' && (
          <SecureForm
            submit="Changer mon mot de passe"
            field={{ label: 'Nouveau mot de passe', type: 'password', autoComplete: 'new-password', help: '8 caractères minimum. Tes autres appareils restent connectés.' }}
            run={async (password, next) => {
              await changePassword(password, next);
              finish('Ton mot de passe est changé.');
            }}
          />
        )}
        <button className="setting setting-btn" onClick={logout}>
          <Icon name="lock" size={22} />
          <span className="grow">Se déconnecter</span>
          <Icon name="arrow-right" size={18} />
        </button>
      </section>

      <button className="link-btn center" aria-expanded={open === 'delete'} onClick={() => toggle('delete')}>
        Supprimer mon compte
      </button>
      {open === 'delete' && (
        <section className="card error">
          <strong>Suppression définitive</strong>
          <p className="small">Ton compte, ta progression, ton profil, tes CV et tes candidatures sont effacés du serveur et de cet appareil. Impossible de revenir en arrière.</p>
          <SecureForm
            submit="Supprimer définitivement"
            run={async (password) => {
              await deleteAccount(password);
              finish('Ton compte et tes données sont supprimés.');
            }}
          />
        </section>
      )}
    </>
  );
}

function Row({ icon, label, value, open, onClick }: { icon: IconName; label: string; value: string; open: boolean; onClick: () => void }) {
  return (
    <button className="setting setting-btn" aria-expanded={open} onClick={onClick}>
      <Icon name={icon} size={22} />
      <span className="grow">{label}</span>
      <span className="small muted setting-value">{value}</span>
      <Icon name={open ? 'close' : 'arrow-right'} size={18} />
    </button>
  );
}

/** Formulaire qui redemande le mot de passe actuel, avec au plus un champ à modifier. */
function SecureForm({ field, submit, run }: { field?: { label: string; type: 'email' | 'password'; autoComplete: string; help?: string }; submit: string; run: (password: string, value: string) => Promise<void> }) {
  const online = useOnline();
  const [value, setValue] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <form
      className="stack secure-form"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        try {
          await run(password, value);
        } catch (err) {
          setError((err as Error).message);
          setBusy(false);
        }
      }}
    >
      {field && (
        <label className="field">
          {field.label}
          <span className="input">
            <input type={field.type} autoComplete={field.autoComplete} required minLength={field.type === 'password' ? 8 : undefined} value={value} onChange={(e) => setValue(e.target.value)} />
          </span>
          {field.help && <span className="help">{field.help}</span>}
        </label>
      )}
      <label className="field">
        Mot de passe actuel
        <span className="input">
          <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </span>
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className={`btn sm ${field ? 'ink' : 'signature'}`} disabled={busy || !online}>
        {busy ? 'Un instant…' : online ? submit : 'Il faut internet'}
      </button>
    </form>
  );
}

function SyncCard() {
  const { sync } = useStore();
  const time = sync.at ? new Date(sync.at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '';
  const title =
    sync.status === 'synced'
      ? `Synchronisé${time ? ` à ${time}` : ''}`
      : sync.status === 'syncing'
        ? 'Synchronisation…'
        : sync.status === 'offline'
          ? 'Hors ligne : la synchro reprendra seule'
          : sync.status === 'error'
            ? (sync.message ?? 'Erreur de synchronisation')
            : 'Connecté';
  return (
    <button className={`card sync ${sync.status === 'error' || sync.status === 'offline' ? 'warn' : 'success'}`} onClick={() => void syncNow()} title="Synchroniser maintenant">
      <Icon name="cloud" />
      <span className="grow">
        <strong>{title}</strong>
        <span className="small muted">Touche pour synchroniser maintenant</span>
      </span>
      <Icon name="review" size={20} />
    </button>
  );
}
