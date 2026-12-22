import type { ProgressState } from './state';

// Ce que Luc choisit pour son profil : prénom, phrase, photo ou avatar, couleur.
// Fait partie de la sauvegarde (state.ts), donc identique sur le téléphone et l'ordi.
// Chargé aussi par le serveur : pas d'accès au navigateur ici.

export const PROFILE_COLORS = ['vermillon', 'amber', 'lime', 'blue', 'night'] as const;
export type ProfileColor = (typeof PROFILE_COLORS)[number];

export const AVATAR_ICONS = ['plane', 'globe', 'flame', 'bolt', 'star', 'trophy', 'headphones', 'mic', 'chat', 'book', 'game'] as const;
export type AvatarIcon = (typeof AVATAR_ICONS)[number];

export type AvatarKind = 'initial' | 'icon' | 'photo';

export interface UserProfile {
  name: string;
  /** Phrase affichée sous le prénom. */
  motto: string;
  color: ProfileColor;
  avatar: AvatarKind;
  icon: AvatarIcon;
  /** Photo carrée, déjà recadrée et réduite (data URL). */
  photo?: string;
  updatedAt: number;
}

export const NAME_MAX = 30;
export const MOTTO_MAX = 80;
/** La photo voyage avec chaque synchro : elle doit rester légère. */
export const PHOTO_MAX_CHARS = 90_000;

export const DEFAULT_PROFILE: UserProfile = { name: '', motto: '', color: 'vermillon', avatar: 'initial', icon: 'plane', updatedAt: 0 };

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const oneOf = <T extends string>(list: readonly T[], v: unknown, fallback: T): T => (list.includes(v as T) ? (v as T) : fallback);

/** Nettoie un profil reçu (autre appareil, serveur, formulaire). */
export function coerceProfile(raw: unknown): UserProfile | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const r = raw as Partial<UserProfile>;
  if (typeof r.updatedAt !== 'number') return undefined;
  const photo = typeof r.photo === 'string' && r.photo.length <= PHOTO_MAX_CHARS && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(r.photo) ? r.photo : undefined;
  const avatar = oneOf<AvatarKind>(['initial', 'icon', 'photo'], r.avatar, 'initial');
  return {
    name: text(r.name, NAME_MAX),
    motto: text(r.motto, MOTTO_MAX),
    color: oneOf(PROFILE_COLORS, r.color, DEFAULT_PROFILE.color),
    avatar: avatar === 'photo' && !photo ? 'initial' : avatar,
    icon: oneOf(AVATAR_ICONS, r.icon, DEFAULT_PROFILE.icon),
    ...(photo ? { photo } : {}),
    updatedAt: r.updatedAt
  };
}

export const profileOf = (s: ProgressState): UserProfile => s.profile ?? DEFAULT_PROFILE;
export const initialOf = (name: string) => [...name.trim()][0]?.toLocaleUpperCase('fr') ?? '';
export const greeting = (name: string) => (name ? `Salut ${name}, on décolle ?` : 'Salut, on décolle ?');
