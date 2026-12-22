import { useEffect, useState } from 'react';
import { LEVELS, UNITS } from '../content';
import { AuthForm } from '../components/AuthForm';
import { Icon } from '../components/Icon';
import { ACCENT_INFO, ACCENTS, type AccentChoice } from '../engine/accents';
import { englishVoices, speak } from '../engine/speech';
import { accuracy, estimatedLevel, lastDays, levelProgress, streak, totalXp } from '../engine/stats';
import { logout, resetProgress, syncNow, updateSettings, useStore } from '../engine/store';
import type { Nav } from '../App';
import { Reminders } from '../components/Reminders';

function SyncCard() {
  const { auth, sync } = useStore();
  const [showForm, setShowForm] = useState(false);
  if (!auth) {
    return showForm ? (
      <div className="card raised">
        <div className="spread">
          <h3>Synchroniser tes appareils</h3>
          <button className="icon-btn bare" onClick={() => setShowForm(false)} aria-label="Fermer"><Icon name="close" size={20} /></button>
        </div>
        <p className="small muted">Ta progression actuelle est gardée et envoyée sur ton compte.</p>
        <AuthForm onDone={() => setShowForm(false)} />
      </div>
    ) : (
      <button className="card sync warn" onClick={() => setShowForm(true)}>
        <Icon name="cloud" />
        <span className="grow">
          <strong>Sauvegardé sur cet appareil seulement</strong>
          <span className="small muted">Crée un compte pour retrouver tout sur ton Mac et ton téléphone</span>
        </span>
        <Icon name="arrow-right" size={20} />
      </button>
    );
  }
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
        <span className="small muted">{auth.email}</span>
      </span>
      <Icon name="review" size={20} />
    </button>
  );
}

export function Profile({ nav, onReplayTutorial }: { nav: Nav; onReplayTutorial: () => void }) {
  const { state, auth } = useStore();
  const [voices, setVoices] = useState(englishVoices());
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const h = () => setVoices(englishVoices());
    window.speechSynthesis.addEventListener('voiceschanged', h);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', h);
  }, []);
  const days = lastDays(state, 7);
  const max = Math.max(state.settings.dailyGoal, ...days.map((d) => d.xp));
  const weekXp = days.reduce((s, d) => s + d.xp, 0);
  const acc = accuracy(state);
  const done = UNITS.filter((u) => (state.units[u.id]?.best ?? 0) >= 80).length;
  const name = auth?.email.split('@')[0] ?? 'Toi';
  const initial = name[0]?.toUpperCase() ?? 'T';

  return (
    <div className="page">
      <div className="identity">
        <span className="avatar">{initial}</span>
        <div className="stack" style={{ gap: 6 }}>
          <h2>{auth ? name : 'Ton profil'}</h2>
          <span className="tag" style={{ alignSelf: 'flex-start' }}>Niveau estimé {estimatedLevel(state)}</span>
        </div>
      </div>

      <SyncCard />

      <section className="card">
        <div className="spread">
          <h3>Cette semaine</h3>
          <span className="muted" style={{ fontWeight: 600 }}>{weekXp} XP</span>
        </div>
        <div className="chart" role="img" aria-label="XP des 7 derniers jours">
          {days.map((d, i) => (
            <div key={d.day} className="chart-col" title={`${d.xp} XP`}>
              <div className={`chart-bar ${i === days.length - 1 ? 'today' : d.xp === 0 ? 'zero' : ''}`} style={{ height: `${Math.max(6, (d.xp / max) * 100)}%` }} />
              <span className="eyebrow">{new Date(d.day + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'narrow' })}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="stat-grid">
        <div className="card"><Icon name="flame" size={22} /><span className="stat-val">{streak(state)} j</span><span className="stat-lbl">série</span></div>
        <div className="card"><Icon name="bolt" size={22} /><span className="stat-val">{totalXp(state)}</span><span className="stat-lbl">XP au total</span></div>
        <div className="card"><Icon name="target" size={22} /><span className="stat-val">{acc === null ? '–' : `${acc} %`}</span><span className="stat-lbl">réussite</span></div>
      </div>

      <section className="card">
        <div className="spread">
          <h3>Unités réussies</h3>
          <span className="muted" style={{ fontWeight: 600 }}>{done}/{UNITS.length}</span>
        </div>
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
            Test de niveau du {new Date(state.placement.at).toLocaleDateString('fr-FR')} : {state.placement.level ?? 'débutant'} ({state.placement.score}/24)
          </p>
        )}
        <button className="btn sm" style={{ alignSelf: 'flex-start' }} onClick={() => nav({ name: 'placement' })}>
          {state.placement ? 'Refaire le test de niveau' : 'Faire le test de niveau'}
        </button>
      </section>

      <h3 className="section-title">Réglages</h3>
      <section className="card settings">
        <label className="setting">
          <Icon name="target" size={22} />
          <span className="grow">Objectif quotidien</span>
          <select value={state.settings.dailyGoal} onChange={(e) => updateSettings({ dailyGoal: Number(e.target.value) })}>
            <option value={30}>Tranquille · 30 XP</option>
            <option value={50}>Normal · 50 XP</option>
            <option value={100}>Sérieux · 100 XP</option>
            <option value={200}>Intense · 200 XP</option>
          </select>
        </label>
        <label className="setting">
          <Icon name="speaker" size={22} />
          <span className="grow">Écouter les phrases</span>
          <input className="toggle" type="checkbox" checked={state.settings.tts} onChange={(e) => updateSettings({ tts: e.target.checked })} />
        </label>
        {state.settings.tts && (
          <label className="setting">
            <Icon name="globe" size={22} />
            <span className="grow">Accent</span>
            <select
              value={state.settings.accent ?? ''}
              onChange={(e) => {
                const accent = (e.target.value || undefined) as AccentChoice | undefined;
                updateSettings({ accent, voice: undefined });
                speak('Hello! Welcome to Takeoff.', { accent });
              }}
            >
              <option value="">Automatique</option>
              {ACCENTS.map((a) => (
                <option key={a} value={a}>{ACCENT_INFO[a].label}</option>
              ))}
              <option value="mix">Mélangé</option>
            </select>
          </label>
        )}
        {state.settings.tts && voices.length > 0 && (
          <label className="setting">
            <Icon name="headphones" size={22} />
            <span className="grow">Voix anglaise</span>
            <select
              value={state.settings.voice ?? ''}
              onChange={(e) => {
                const voice = e.target.value || undefined;
                updateSettings({ voice, accent: undefined });
                speak('Hello! Welcome to Takeoff.', { voice });
              }}
            >
              <option value="">Automatique</option>
              {voices.map((v) => (
                <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
              ))}
            </select>
          </label>
        )}
        <button className="setting" style={{ background: 'none', border: 0, width: '100%', textAlign: 'left', borderBottom: 0 }} onClick={onReplayTutorial}>
          <Icon name="bulb" size={22} />
          <span className="grow">Revoir le tuto</span>
          <Icon name="arrow-right" size={18} />
        </button>
      </section>

      <h3 className="section-title">Rappels quotidiens</h3>
      <Reminders />

      <h3 className="section-title">Installer l'app</h3>
      <section className="card soft small">
        <p><strong>iPhone</strong> : ouvre le site dans Safari, bouton Partager, puis « Sur l'écran d'accueil ». Indispensable pour recevoir les rappels (iOS 16.4 minimum).</p>
        <p><strong>Mac</strong> : Safari, menu Fichier, « Ajouter au Dock ». Ou Chrome, icône d'installation dans la barre d'adresse.</p>
        <p><strong>Android</strong> : menu ⋮ de Chrome, « Installer l'application ».</p>
      </section>

      <div className="row center" style={{ gap: 18, marginTop: 4 }}>
        {auth && <button className="link-btn" onClick={logout}>Se déconnecter</button>}
        <button
          className="link-btn"
          onClick={() => {
            if (window.confirm('Effacer la progression de cet appareil ? (Celle du compte en ligne sera de nouveau fusionnée à la prochaine synchro.)')) resetProgress();
          }}
        >
          Effacer la progression locale
        </button>
      </div>
      <p className="small muted center">Takeoff V2 · grammaire, oral, écoute, VIE</p>
    </div>
  );
}
