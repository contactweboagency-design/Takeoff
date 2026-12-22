import { Icon } from './Icon';
import { canSpeak, speak } from '../engine/speech';
import type { Accent } from '../engine/accents';
import { useStore } from '../engine/store';

export function SpeakButton({ text, label = 'Écouter', accent }: { text: string; label?: string; accent?: Accent }) {
  const { state } = useStore();
  if (!canSpeak() || !state.settings.tts) return null;
  return (
    <button
      type="button"
      className="speak"
      aria-label={label}
      title={label}
      onClick={(e) => {
        e.stopPropagation();
        speak(text, { voice: state.settings.voice, accent });
      }}
    >
      <Icon name="speaker" size={20} />
    </button>
  );
}
