import { AccountPanel } from '../components/AccountPanel';
import { Icon } from '../components/Icon';
import { ProfileHero } from '../components/ProfileHero';
import { SettingsPanel } from '../components/SettingsPanel';
import { Tabs, useTab } from '../components/Tabs';
import { dayKey } from '../engine/date';
import { badgeViews, GOALS, weekStart, weekStats, weekTargets } from '../engine/motivation';
import { countryLabel, daysBetween } from '../engine/plan';
import { profileOf } from '../engine/profile';
import { accuracy, levelName, streak, totalXp } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav } from '../App';

type ProfileTab = 'me' | 'settings' | 'account';

/** Profil : la carte d'identité, puis trois onglets (moi, réglages, compte). */
export function Profile({ nav, onReplayTutorial }: { nav: Nav; onReplayTutorial: () => void }) {
  const { state } = useStore();
  const [tab, setTab] = useTab<ProfileTab>('profile', 'me');
  const profile = profileOf(state);
  return (
    <div className="page">
      <ProfileHero
        profile={profile}
        level={levelName(state)}
        action={
          <button className="btn sm hero-edit" onClick={() => nav({ name: 'me' })}>
            {profile.updatedAt ? 'Modifier' : 'Personnaliser'}
          </button>
        }
      />
      <Tabs<ProfileTab>
        label="Profil"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'me', label: 'Moi' },
          { id: 'settings', label: 'Réglages' },
          { id: 'account', label: 'Compte' }
        ]}
      />
      {tab === 'me' && <MeTab nav={nav} onAccount={() => setTab('account')} />}
      {tab === 'settings' && <SettingsPanel onReplayTutorial={onReplayTutorial} onWidget={() => nav({ name: 'widget' })} />}
      {tab === 'account' && <AccountPanel />}
    </div>
  );
}

function MeTab({ nav, onAccount }: { nav: Nav; onAccount: () => void }) {
  const { state, auth } = useStore();
  const acc = accuracy(state);
  const targets = weekTargets(state);
  const week = weekStats(state, weekStart());
  const goalsDone = GOALS.filter((g) => week.goals[g.id] >= targets[g.id]).length;
  const badges = badgeViews(state).reduce((n, v) => n + v.won, 0);
  const { country, departure } = state.plan ?? {};
  const days = departure ? daysBetween(dayKey(), departure) : 0;
  return (
    <>
      {!auth && (
        <button className="card sync warn" onClick={onAccount}>
          <Icon name="cloud" />
          <span className="grow">
            <strong>Sauvegardé sur cet appareil seulement</strong>
            <span className="small muted">Crée un compte ou connecte-toi pour tout retrouver partout</span>
          </span>
          <Icon name="arrow-right" size={20} />
        </button>
      )}

      <div className="stat-grid">
        <div className="card"><Icon name="flame" size={22} /><span className="stat-val">{streak(state)} j</span><span className="stat-lbl">série</span></div>
        <div className="card"><Icon name="bolt" size={22} /><span className="stat-val">{totalXp(state)}</span><span className="stat-lbl">XP au total</span></div>
        <div className="card"><Icon name="target" size={22} /><span className="stat-val">{acc === null ? '–' : `${acc} %`}</span><span className="stat-lbl">réussite</span></div>
      </div>

      <button className="card quick" onClick={() => nav({ name: 'coach', id: 'plan' })}>
        <span className="tile"><Icon name="plane" size={26} /></span>
        <span className="grow">
          <strong>{country ? `Cap : ${countryLabel(country) ?? 'Autre pays'}` : 'Ton cap'}</strong>
          <span className="muted small">{days > 0 ? `Départ dans ${days} jour${days > 1 ? 's' : ''}` : country ? 'Ajoute ta date de départ' : 'Choisis ton pays et ta date de départ'}</span>
        </span>
        <Icon name="arrow-right" size={22} />
      </button>

      <button className="card quick" onClick={() => nav({ name: 'stats' })}>
        <span className="tile"><Icon name="chart" size={26} /></span>
        <span className="grow">
          <strong>Statistiques et badges</strong>
          <span className="muted small">{goalsDone}/{GOALS.length} objectifs de la semaine · {badges} badge{badges > 1 ? 's' : ''}</span>
        </span>
        <Icon name="arrow-right" size={22} />
      </button>
    </>
  );
}
