import { useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { PhotoCropper } from '../components/PhotoCropper';
import { ProfileHero } from '../components/ProfileHero';
import { loadPhoto } from '../engine/photo';
import { AVATAR_ICONS, initialOf, MOTTO_MAX, NAME_MAX, PROFILE_COLORS, profileOf, type AvatarIcon, type ProfileColor } from '../engine/profile';
import { levelName } from '../engine/stats';
import { saveProfile, useStore } from '../engine/store';
import type { Nav } from '../App';

const COLOR_NAME: Record<ProfileColor, string> = { vermillon: 'Vermillon', amber: 'Ambre', lime: 'Citron vert', blue: 'Bleu', night: 'Nuit' };
const ICON_NAME: Record<AvatarIcon, string> = {
  plane: 'Avion', globe: 'Globe', flame: 'Flamme', bolt: 'Éclair', star: 'Étoile', trophy: 'Trophée',
  headphones: 'Casque', mic: 'Micro', chat: 'Bulle', book: 'Livre', game: 'Manette'
};

/** « Mon profil » : prénom, phrase, photo ou avatar, couleur, avec l'aperçu en direct. */
export function ProfileEdit({ nav }: { nav: Nav }) {
  const { state, auth } = useStore();
  const [draft, setDraft] = useState(() => profileOf(state));
  const [source, setSource] = useState<HTMLCanvasElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const set = (patch: Partial<typeof draft>) => setDraft((d) => ({ ...d, ...patch }));

  const pick = async (f: File | undefined) => {
    if (!f) return;
    setError(null);
    try {
      setSource(await loadPhoto(f));
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'profile' })} aria-label="Retour au profil sans enregistrer">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <h1>
        Mon profil<span className="hl">.</span>
      </h1>
      <ProfileHero profile={draft} level={levelName(state)} placeholder="Ton prénom" />

      <form
        className="stack profile-form"
        onSubmit={(e) => {
          e.preventDefault();
          const { updatedAt: _, ...profile } = draft;
          saveProfile(profile);
          nav({ name: 'profile' });
        }}
      >
        <label className="field">
          Prénom
          <span className="input">
            <Icon name="profile" size={22} />
            <input value={draft.name} maxLength={NAME_MAX} autoComplete="given-name" autoCapitalize="words" enterKeyHint="done" placeholder="Comment on t'appelle ?" onChange={(e) => set({ name: e.target.value })} />
          </span>
        </label>
        <label className="field">
          Ta phrase
          <span className="input">
            <Icon name="target" size={22} />
            <input value={draft.motto} maxLength={MOTTO_MAX} enterKeyHint="done" placeholder="Ex. : cap sur Dublin en 2027" onChange={(e) => set({ motto: e.target.value })} />
          </span>
          <span className="help">Facultatif. Un objectif, une devise, ce qui te motive.</span>
        </label>

        <fieldset className="field plain">
          <legend>Photo</legend>
          <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { void pick(e.target.files?.[0]); e.target.value = ''; }} />
          <div className="row">
            <button type="button" className="btn sm ink" onClick={() => file.current?.click()}>
              {draft.photo ? 'Changer de photo' : 'Ajouter une photo'}
            </button>
            {draft.photo && (
              <button type="button" className="btn sm" onClick={() => set({ photo: undefined, avatar: draft.avatar === 'photo' ? 'initial' : draft.avatar })}>
                Retirer
              </button>
            )}
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
        </fieldset>

        <fieldset className="field plain">
          <legend>Avatar affiché</legend>
          <div className="avatar-grid">
            {draft.photo && (
              <button type="button" className="avatar-pick" aria-label="Ma photo" aria-pressed={draft.avatar === 'photo'} onClick={() => set({ avatar: 'photo' })}>
                <img src={draft.photo} alt="" />
              </button>
            )}
            <button type="button" className="avatar-pick" aria-label="Mon initiale" aria-pressed={draft.avatar === 'initial'} onClick={() => set({ avatar: 'initial' })}>
              {initialOf(draft.name) || <Icon name="profile" size={26} />}
            </button>
            {AVATAR_ICONS.map((icon) => (
              <button type="button" key={icon} className="avatar-pick" aria-label={ICON_NAME[icon]} aria-pressed={draft.avatar === 'icon' && draft.icon === icon} onClick={() => set({ avatar: 'icon', icon })}>
                <Icon name={icon} size={26} />
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="field plain">
          <legend>Couleur</legend>
          <div className="row">
            {PROFILE_COLORS.map((color) => (
              <button type="button" key={color} className="color-pick" data-tint={color} aria-label={COLOR_NAME[color]} aria-pressed={draft.color === color} onClick={() => set({ color })} />
            ))}
          </div>
        </fieldset>

        <button className="btn signature wide sticky-cta">Enregistrer</button>
        <p className="small muted center">{auth ? 'Enregistré sur ton compte, visible sur tous tes appareils.' : 'Enregistré sur cet appareil. Avec un compte, tu le retrouves partout.'}</p>
      </form>

      {source && (
        <PhotoCropper
          source={source}
          onCancel={() => setSource(null)}
          onDone={(photo) => {
            set({ photo, avatar: 'photo' });
            setSource(null);
          }}
        />
      )}
    </div>
  );
}
