import { Icon } from './Icon';
import { speak } from '../engine/speech';
import { useStore } from '../engine/store';

/** Écouter une phrase, à vitesse normale ou lentement. */
export function ListenButtons({ text }: { text: string }) {
  const { state } = useStore();
  const play = (rate?: number) => speak(text, { voice: state.settings.voice, rate });
  return (
    <div className="listen-row">
      <button type="button" className="btn ink big-listen" onClick={() => play()}>
        <Icon name="speaker" size={26} /> Écouter
      </button>
      <button type="button" className="btn" onClick={() => play(0.65)}>
        <Icon name="slow" size={22} /> Lentement
      </button>
    </div>
  );
}
