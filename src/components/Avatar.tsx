import { initialOf, type UserProfile } from '../engine/profile';
import { Icon } from './Icon';

/** Photo, icône ou initiale choisie dans « Mon profil ». */
export function Avatar({ profile, size = 64, className }: { profile: UserProfile; size?: number; className?: string }) {
  const { avatar, photo, icon, name, color } = profile;
  const initial = initialOf(name);
  return (
    <span className={`avatar ${avatar === 'icon' ? 'with-icon' : ''} ${className ?? ''}`} data-tint={color} style={{ width: size, height: size, fontSize: size * 0.46 }} aria-hidden="true">
      {avatar === 'photo' && photo ? <img src={photo} alt="" /> : avatar === 'icon' ? <Icon name={icon} size={Math.round(size * 0.56)} /> : initial || <Icon name="profile" size={Math.round(size * 0.56)} />}
    </span>
  );
}
