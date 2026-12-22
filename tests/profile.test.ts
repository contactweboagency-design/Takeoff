import { describe, expect, it } from 'vitest';
import { clampCrop, coverSize } from '../src/engine/photo';
import { coerceProfile, DEFAULT_PROFILE, greeting, initialOf, PHOTO_MAX_CHARS, type UserProfile } from '../src/engine/profile';
import { coerceState, emptyState, mergeStates } from '../src/engine/state';

const photo = 'data:image/jpeg;base64,AAAA';
const profile = (p: Partial<UserProfile>): UserProfile => ({ ...DEFAULT_PROFILE, updatedAt: 1, ...p });

describe('profil', () => {
  it('nettoie ce qui est reçu', () => {
    expect(coerceProfile(undefined)).toBeUndefined();
    expect(coerceProfile({ name: 'Luc' })).toBeUndefined();
    const p = coerceProfile({ name: '  Luc  ', motto: 4, color: 'rose', avatar: 'photo', icon: 'x', photo: 'https://example.com/a.jpg', updatedAt: 5 });
    expect(p).toEqual({ name: 'Luc', motto: '', color: 'vermillon', avatar: 'initial', icon: 'plane', updatedAt: 5 });
    expect(coerceProfile(profile({ avatar: 'photo', photo }))).toMatchObject({ avatar: 'photo', photo });
    expect(coerceProfile(profile({ photo: photo + 'A'.repeat(PHOTO_MAX_CHARS) }))?.photo).toBeUndefined();
  });

  it('se synchronise : la dernière modification gagne, même pour retirer la photo', () => {
    const phone = { ...emptyState(), profile: profile({ name: 'Luc', avatar: 'photo', photo, updatedAt: 10 }) };
    const mac = { ...emptyState(), profile: profile({ name: 'Luc', updatedAt: 20 }) };
    expect(mergeStates(phone, mac).profile).toEqual(mac.profile);
    expect(mergeStates(mac, phone).profile).toEqual(mac.profile);
    // Un appareil pas encore à jour envoie une sauvegarde sans profil : rien n'est perdu.
    expect(mergeStates(phone, emptyState()).profile).toEqual(phone.profile);
    expect(coerceState(JSON.parse(JSON.stringify(phone))).profile).toEqual(phone.profile);
  });

  it('accueil et initiale', () => {
    expect(greeting('Luc')).toBe('Salut Luc, on décolle ?');
    expect(greeting('')).toBe('Salut, on décolle ?');
    expect(initialOf(' élise')).toBe('É');
    expect(initialOf('')).toBe('');
  });
});

describe('recadrage', () => {
  it('garde toujours le cadre rempli', () => {
    expect(coverSize(400, 200, 1)).toEqual({ w: 2, h: 1 });
    // Paysage sans zoom : on peut glisser sur les côtés, pas en hauteur.
    expect(clampCrop(400, 200, { zoom: 1, x: 9, y: 9 })).toEqual({ zoom: 1, x: 0.5, y: 0 });
    expect(clampCrop(200, 200, { zoom: 2, x: -9, y: 0.2 })).toEqual({ zoom: 2, x: -0.5, y: 0.2 });
    expect(clampCrop(200, 200, { zoom: 0.2, x: 0, y: 0 }).zoom).toBe(1);
  });
});
