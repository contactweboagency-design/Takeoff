import { VIE_UNITS } from '../content';
import { SCENARIOS } from '../content/conversations';
import { WRITING_TASKS } from '../content/writing';
import { Icon } from '../components/Icon';
import { UnitCard } from '../components/UnitCard';
import { isCompleted, stars } from '../engine/stats';
import { useStore } from '../engine/store';
import type { Nav } from '../App';
import { chatReturn } from './Conversation';
import { COUNTRIES } from '../content/countries';
import { isDue, listApplications } from '../engine/applications';
import { Tabs, useTab } from '../components/Tabs';

export function Vie({ nav }: { nav: Nav }) {
  chatReturn.to = 'vie';
  const { state, auth } = useStore();
  const doneVocab = VIE_UNITS.filter((u) => isCompleted(state, u.id)).length;
  const firstTodo = VIE_UNITS.find((u) => !isCompleted(state, u.id));
  const hasPitch = !!state.pitch?.en;
  const applications = listApplications(state);
  const toDo = applications.filter((a) => isDue(a)).length;
  const cvScore = state.documents?.cv?.feedback?.score;
  const [tab, setTab] = useTab<'vocab' | 'oral' | 'write'>('vie', 'vocab');

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'home' })} aria-label="Retour">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">
          Vocabulaire {doneVocab}/{VIE_UNITS.length}
        </span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Parcours VIE<span className="hl">.</span>
        </h1>
        <p className="lead">Tout pour décrocher ton VIE en marketing : les mots du métier, ton pitch, les entretiens, les e-mails et LinkedIn.</p>
      </div>

      {!auth && (
        <section className="card error">
          <p className="small">Le pitch, les entretiens et la correction des e-mails passent par l'IA : connecte-toi dans Profil. Le vocabulaire marche sans compte.</p>
        </section>
      )}

      <section className="card dark">
        <span className="tag" style={{ alignSelf: 'flex-start' }}>Étape 1</span>
        <h2>Ton pitch perso</h2>
        <p className="muted">
          {hasPitch
            ? 'Ton pitch est prêt. Entraîne-toi à le dire à voix haute : c’est la première question de chaque entretien.'
            : 'Réponds à 6 questions (en français si tu veux) : l’IA écrit ta présentation en anglais et t’explique chaque tournure.'}
        </p>
        <button className="btn signature wide" onClick={() => nav({ name: 'pitch' })}>
          {hasPitch ? 'Revoir et répéter mon pitch' : 'Créer mon pitch'}
        </button>
      </section>

      <h3 className="section-title">Candidater</h3>
      <div className="today">
        <button className="today-item" onClick={() => nav({ name: 'countries' })}>
          <Icon name="globe" size={26} />
          <span className="grow">
            <strong>Pays</strong>
            <span className="small muted">{COUNTRIES.length} à comparer</span>
          </span>
        </button>
        <button className="today-item" onClick={() => nav({ name: 'documents' })}>
          <Icon name="memo" size={26} />
          <span className="grow">
            <strong>CV et lettre</strong>
            <span className="small muted">{cvScore !== undefined ? `CV : ${cvScore}%` : 'En anglais'}</span>
          </span>
        </button>
        <button className={`today-item ${toDo ? 'hot' : ''}`} onClick={() => nav({ name: 'applications' })}>
          <Icon name="plane" size={26} />
          <span className="grow">
            <strong>Suivi</strong>
            <span className="small muted">{toDo ? `${toDo} à faire` : applications.length ? `${applications.length} candidature${applications.length > 1 ? 's' : ''}` : 'Candidatures'}</span>
          </span>
        </button>
      </div>

      <h3 className="section-title">T'entraîner</h3>
      <Tabs
        label="Rubrique"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'vocab', label: 'Vocabulaire' },
          { id: 'oral', label: 'Entretiens' },
          { id: 'write', label: 'E-mails' }
        ]}
      />

      {tab === 'vocab' && (
      <div className="units">
        {VIE_UNITS.map((u, i) => (
          <UnitCard
            key={u.id}
            unit={u}
            index={i + 1}
            done={isCompleted(state, u.id)}
            next={firstTodo?.id === u.id}
            locked={false}
            stars={stars(state, u.id)}
            best={state.units[u.id]?.best}
            onClick={() => nav({ name: 'unit', id: u.id })}
          />
        ))}
      </div>

      )}

      {tab === 'oral' && (
      <div className="units">
        {SCENARIOS.filter((s) => s.vie).map((s) => (
          <button key={s.id} className="unit-card" onClick={() => nav({ name: 'chat', id: s.id })}>
            <span className="unit-badge" style={{ background: 'var(--lime)', color: 'var(--on-color)', border: 0 }}>
              <Icon name="chat" size={22} />
            </span>
            <span className="unit-text">
              <strong>{s.title}</strong>
              <span>
                Dès {s.minLevel} · {s.subtitle}
              </span>
            </span>
            <span className="unit-go">
              <Icon name="arrow-right" size={18} />
            </span>
          </button>
        ))}
      </div>

      )}

      {tab === 'write' && (
      <div className="units">
        {WRITING_TASKS.map((t) => {
          const best = state.writing?.[t.id]?.best;
          return (
            <button key={t.id} className="unit-card" onClick={() => nav({ name: 'write', id: t.id })}>
              <span className="unit-badge" style={{ background: t.kind === 'email' ? 'var(--amber)' : 'var(--blue)', color: t.kind === 'email' ? 'var(--on-color)' : '#fff', border: 0 }}>
                <Icon name={t.kind === 'email' ? 'mail' : 'profile'} size={22} />
              </span>
              <span className="unit-text">
                <strong>{t.title}</strong>
                <span>
                  {t.kind === 'email' ? 'E-mail' : 'LinkedIn'} · {t.level}
                </span>
              </span>
              {best !== undefined ? <span className="tag soft">{best}%</span> : <span className="unit-go"><Icon name="arrow-right" size={18} /></span>}
            </button>
          );
        })}
      </div>

      )}

      <section className="card soft">
        <div className="row">
          <Icon name="bulb" size={22} />
          <strong>Le bon ordre</strong>
        </div>
        <p className="small muted">
          1. Les mots du métier. 2. Ton pitch, jusqu'à le dire sans lire. 3. L'appel RH puis l'entretien. 4. Les questions pièges et le cas marketing.
          En parallèle : un e-mail ou un post par semaine.
        </p>
      </section>
    </div>
  );
}
