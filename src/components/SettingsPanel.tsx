import { useEffect, useState } from 'react';
import { ACCENT_INFO, ACCENTS, type AccentChoice } from '../engine/accents';
import { offlineReady, type OfflineReady } from '../engine/network';
import { englishVoices, speak } from '../engine/speech';
import { updateSettings, useStore } from '../engine/store';
import { setTheme, useTheme, type ThemeChoice } from '../engine/theme';
import { Icon } from './Icon';
import { Reminders } from './Reminders';

/** Dit si l'app est déjà téléchargée en entier, et ce qui marche sans réseau. */
function OfflineCard({ hasLocalVoice }: { hasLocalVoice: boolean }) {
  const [ready, setReady] = useState<OfflineReady | null>(null);
  useEffect(() => {
    const check = () => void offlineReady().then(setReady);
    check();
    const t = setInterval(check, 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="card soft">
      <div className="row" style={{ flexWrap: 'nowrap' }}>
        <Icon name={ready === 'ready' ? 'check' : 'offline'} size={24} />
        <strong>{ready === 'ready' ? 'Prêt pour le mode hors ligne' : ready === 'unsupported' ? 'Pas disponible dans ce navigateur' : 'Téléchargement en cours…'}</strong>
      </div>
      <p className="small muted">Sans réseau, tu gardes les leçons, les révisions, les cartes, l'écoute, les jeux et tes statistiques. Ta progression s'envoie toute seule au retour du réseau.</p>
      <p className="small muted">Il faut internet pour ce que l'IA corrige : conversations, appels, oral, écriture, CV et questions au prof.</p>
      {!hasLocalVoice && <p className="small">Cet appareil n'a pas de voix anglaise installée : sans réseau, seules les phrases déjà écoutées ont le son.</p>}
    </section>
  );
}

/** Onglet « Réglages » du profil. */
export function SettingsPanel({ onReplayTutorial, onWidget }: { onReplayTutorial: () => void; onWidget: () => void }) {
  const { state } = useStore();
  const [voices, setVoices] = useState(englishVoices());
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const h = () => setVoices(englishVoices());
    window.speechSynthesis.addEventListener('voiceschanged', h);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', h);
  }, []);
  const theme = useTheme();

  return (
    <>
      <section className="card settings">
        <label className="setting">
          <Icon name="moon" size={22} />
          <span className="grow">Apparence</span>
          <select value={theme} onChange={(e) => setTheme(e.target.value as ThemeChoice)}>
            <option value="auto">Comme l'appareil</option>
            <option value="light">Claire</option>
            <option value="dark">Sombre</option>
          </select>
        </label>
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
                updateSettings({ accent });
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
            <span className="grow">
              Voix de l'IA
              <span className="small muted" style={{ display: 'block' }}>Pour ses réponses en direct. Tout le reste est lu par une voix enregistrée.</span>
            </span>
            <select
              value={state.settings.voice ?? ''}
              onChange={(e) => {
                const voice = e.target.value || undefined;
                updateSettings({ voice });
                speak('Hello! Welcome to Takeoff.', { voice, device: true });
              }}
            >
              <option value="">Automatique</option>
              {voices.map((v) => (
                <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
              ))}
            </select>
          </label>
        )}
        <button className="setting setting-btn" onClick={onReplayTutorial}>
          <Icon name="bulb" size={22} />
          <span className="grow">Revoir le tuto</span>
          <Icon name="arrow-right" size={18} />
        </button>
      </section>

      <h3 className="section-title">Rappels quotidiens</h3>
      <Reminders />
      <button className="card quick" onClick={onWidget}>
        <span className="tile"><Icon name="phone" size={26} /></span>
        <span className="grow">
          <strong>Widget iPhone</strong>
          <span className="muted small">Ta série et le compte à rebours sur ton écran d'accueil</span>
        </span>
        <Icon name="arrow-right" size={22} />
      </button>

      <h3 className="section-title">Sans internet</h3>
      <OfflineCard hasLocalVoice={voices.length === 0 || voices.some((v) => v.localService)} />

      <details className="card soft small install">
        <summary>Installer l'app sur ton téléphone ou ton ordi</summary>
        <p><strong>iPhone</strong> : ouvre le site dans Safari, bouton Partager, puis « Sur l'écran d'accueil ». Indispensable pour recevoir les rappels (iOS 16.4 minimum).</p>
        <p><strong>Mac</strong> : Safari, menu Fichier, « Ajouter au Dock ». Ou Chrome, icône d'installation dans la barre d'adresse.</p>
        <p><strong>Android</strong> : menu ⋮ de Chrome, « Installer l'application ».</p>
      </details>
    </>
  );
}
