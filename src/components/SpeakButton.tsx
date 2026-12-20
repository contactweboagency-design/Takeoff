import { Icon } from './Icon';
import { canSpeak, speak } from '../engine/speech';
import { useStore } from '../engine/store';

export function SpeakButton({ text, label = 'Écouter' }: { text: string; label?: string }) {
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
        speak(text, { voice: state.settings.voice });
      }}
    >
      <Icon name="speaker" size={20} />
    </button>
  );
}
