import { useState } from 'react';
import { COUNTRIES, COUNTRY_BY_ID } from '../content/countries';
import { Icon } from '../components/Icon';
import { Tabs, useTab } from '../components/Tabs';
import { dayKey } from '../engine/date';
import { deleteApplication, FOLLOW_UP_DAYS, isDue, listApplications, newApplication, nextLabel, saveApplication, STATUS, STATUS_BY_ID, withStatus } from '../engine/applications';
import type { Application, ApplicationStatus } from '../engine/state';
import { useStore } from '../engine/store';
import type { Nav } from '../App';

const OFFERS_URL = 'https://mon-vie-via.businessfrance.fr/';
const shortDate = (key: string) => new Date(`${key}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

export function Applications({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const [tab, setTab] = useTab<'open' | 'done'>('applications', 'open');
  const all = listApplications(state);
  const done = all.filter((a) => a.status === 'offer' || a.status === 'closed');
  const open = all.filter((a) => !done.includes(a));
  const shown = tab === 'open' ? open : done;
  const add = () => nav({ name: 'application', id: newApplication().id });
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'vie' })} aria-label="Retour au parcours VIE">
          <Icon name="arrow-left" size={20} />
        </button>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Mes candidatures<span className="hl">.</span>
        </h1>
        <p className="lead">Où tu en es avec chaque entreprise, et quand la relancer.</p>
      </div>
      <button className="btn signature wide" onClick={add}>
        Ajouter une candidature
      </button>
      {all.length > 0 && (
        <Tabs
          label="Candidatures"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: 'open', label: 'En cours', count: open.length },
            { id: 'done', label: 'Terminées', count: done.length }
          ]}
        />
      )}
      <div className="units">
        {shown.map((a) => (
          <button key={a.id} className={`unit-card ${isDue(a) ? 'next' : ''}`} onClick={() => nav({ name: 'application', id: a.id })}>
            <span className="unit-text">
              <strong>{a.company || a.role}</strong>
              <span>{[a.company && a.role, COUNTRY_BY_ID[a.country]?.name].filter(Boolean).join(' · ')}</span>
              {a.nextDate && tab === 'open' && (
                <span className={isDue(a) ? 'bad' : ''}>
                  {nextLabel(a)} {a.nextDate < dayKey() ? `depuis le ${shortDate(a.nextDate)}` : a.nextDate === dayKey() ? "aujourd'hui" : `le ${shortDate(a.nextDate)}`}
                </span>
              )}
            </span>
            <span className="tag" style={{ background: STATUS_BY_ID[a.status]?.color, color: a.status === 'sent' || a.status === 'interview' ? undefined : 'var(--ink)' }}>{a.status === 'closed' ? 'Fermée' : STATUS_BY_ID[a.status]?.label}</span>
          </button>
        ))}
      </div>
      {shown.length === 0 && <p className="muted center">{tab === 'done' ? 'Rien de terminé pour le moment.' : 'Aucune candidature en cours. Ajoute la première offre qui te plaît, même si tu n’as pas encore postulé.'}</p>}
      <a className="btn wide" href={OFFERS_URL} target="_blank" rel="noreferrer">
        Voir les offres de VIE
      </a>
      <p className="small muted center">Mon Volontariat International, le site officiel de Business France.</p>
    </div>
  );
}

export function ApplicationScreen({ id, nav }: { id: string; nav: Nav }) {
  const { state } = useStore();
  const [blank] = useState(() => ({ ...newApplication(), id }));
  const stored = state.applications?.[id];
  const [draft, setDraft] = useState<Application>(blank);
  const [confirm, setConfirm] = useState(false);
  const saved = !!stored && !stored.deleted;
  const a = saved ? stored : draft;
  // Enregistrement au fil de la frappe, dès qu'il y a une entreprise ou un poste.
  const save = (next: Application) => {
    setDraft(next);
    if (saved || next.company.trim() || next.role.trim()) saveApplication(next);
  };
  const set = (patch: Partial<Application>) => save({ ...a, ...patch });
  const back = () => nav({ name: 'applications' });
  const link = /^https?:\/\//i.test(a.url.trim()) ? a.url.trim() : null;

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={back} aria-label="Retour aux candidatures">
          <Icon name="arrow-left" size={20} />
        </button>
        {saved && <span className="tag outline">Enregistré</span>}
      </div>
      <h1>{a.company || 'Nouvelle candidature'}</h1>
      <label className="field">
        Entreprise
        <span className="input">
          <input value={a.company} maxLength={120} onChange={(e) => set({ company: e.target.value })} />
        </span>
      </label>
      <label className="field">
        Poste
        <span className="input">
          <input value={a.role} maxLength={160} onChange={(e) => set({ role: e.target.value })} />
        </span>
      </label>
      <label className="field">
        Pays
        <span className="input">
          <select value={a.country} onChange={(e) => set({ country: e.target.value })}>
            <option value="">À préciser</option>
            {COUNTRIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
            <option value="other">Autre pays</option>
          </select>
        </span>
      </label>
      <fieldset className="field plain">
        <legend>Étape</legend>
        <div className="filters">
          {STATUS.map((s) => (
            <button key={s.id} className={`tag ${a.status === s.id ? 'ink' : 'outline'}`} aria-pressed={a.status === s.id} onClick={() => save(withStatus(a, s.id as ApplicationStatus))}>
              {s.label}
            </button>
          ))}
        </div>
        {a.status === 'sent' && <span className="help">Sans réponse, relance au bout de {FOLLOW_UP_DAYS} jours environ.</span>}
      </fieldset>
      {a.status !== 'closed' && (
        <label className="field">
          {a.status === 'todo' ? 'À envoyer avant le' : a.status === 'sent' ? 'Relancer le' : a.status === 'interview' ? "Date de l'entretien" : 'Répondre avant le'}
          <span className="input">
            <input type="date" value={a.nextDate} onChange={(e) => set({ nextDate: e.target.value })} />
          </span>
        </label>
      )}
      <label className="field">
        Lien de l'offre
        <span className="input">
          <input type="url" inputMode="url" value={a.url} maxLength={500} placeholder="https://…" onChange={(e) => set({ url: e.target.value })} />
        </span>
        {link && (
          <a href={link} target="_blank" rel="noreferrer">
            Ouvrir l'offre
          </a>
        )}
      </label>
      <label className="field">
        Notes
        <textarea className="answer-box" rows={4} maxLength={2000} value={a.notes} placeholder="Contact, questions à poser, ce qu'on t'a dit…" onChange={(e) => set({ notes: e.target.value })} />
      </label>
      {a.status === 'interview' && (
        <button className="btn wide" onClick={() => nav({ name: 'vie' })}>
          M'entraîner à l'entretien
        </button>
      )}
      <button className="btn signature wide" onClick={back}>
        Terminé
      </button>
      {saved && (
        <button
          className="link-btn center"
          onClick={() => {
            if (!confirm) return setConfirm(true);
            deleteApplication(id);
            back();
          }}
        >
          {confirm ? 'Confirmer la suppression' : 'Supprimer cette candidature'}
        </button>
      )}
    </div>
  );
}
