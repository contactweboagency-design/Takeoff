import type { UserProfile } from '../engine/profile';
import { Avatar } from './Avatar';

/** Carte d'identité du profil : bandeau de couleur, photo, prénom, phrase. Sert aussi d'aperçu pendant la personnalisation. */
export function ProfileHero({ profile, level, action, placeholder = 'Ton profil' }: { profile: UserProfile; level: string; action?: React.ReactNode; placeholder?: string }) {
  return (
    <section className="card raised hero">
      <div className="hero-cover" data-tint={profile.color}>
        <svg viewBox="0 0 400 110" preserveAspectRatio="xMaxYMid meet" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M150 96c70 0 88-20 118-44s48-26 78-28" strokeDasharray="0.01 10" strokeWidth="5" />
          <path d="M382 14 352 25l12 5 5 12z" fill="currentColor" />
        </svg>
        {action}
      </div>
      <div className="hero-body">
        <Avatar profile={profile} size={104} />
        <h1>{profile.name || placeholder}</h1>
        {profile.motto && <p className="lead">{profile.motto}</p>}
        <span className="tag">Niveau {level}</span>
      </div>
    </section>
  );
}
