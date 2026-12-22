import { ACCENT_INFO, ACCENTS, type AccentChoice } from '../engine/accents';
import { canSpeak } from '../engine/speech';
import { updateSettings, useStore } from '../engine/store';

/** Accent des voix (réglage commun à toute l'app, aussi dans le Profil). */
export function AccentPicker() {
  const { state } = useStore();
  if (!canSpeak()) return null;
  const { accent } = state.settings;
  const chip = (id: AccentChoice | undefined, label: string) => (
    <button key={label} className={`tag ${accent === id ? 'ink' : 'outline'}`} aria-pressed={accent === id} onClick={() => updateSettings({ accent: id, voice: undefined })}>
      {label}
    </button>
  );
  return (
    <div className="filters" role="group" aria-label="Accent des voix">
      {chip(undefined, 'Auto')}
      {ACCENTS.map((a) => chip(a, ACCENT_INFO[a].short))}
      {chip('mix', 'Mélangé')}
    </div>
  );
}
