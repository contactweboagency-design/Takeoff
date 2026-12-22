import { useState } from 'react';
import { ALLOWANCE_FROM, ALLOWANCE_SOURCES, CHECKED_AT, COUNTRY_BY_ID, EFFORT_LABEL, sortCountries, topAllowance, VIE_RULES, VIE_SOURCE, vieDeadlines, type CountrySort, type Source } from '../content/countries';
import { TRACKS } from '../content/library';
import { Icon } from '../components/Icon';
import { Tabs, useTab } from '../components/Tabs';
import { savePlan, useStore } from '../engine/store';
import type { Nav } from '../App';

const euros = (n: number) => `${Math.round(n).toLocaleString('fr-FR')} €`;
const frDate = (key: string) => new Date(`${key}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/^1 /, '1er ');
const BIRTH_KEY = 'takeoff:birth';

function Sources({ list }: { list: Source[] }) {
  return (
    <section className="card soft">
      <span className="eyebrow">Sources, lues le {frDate(CHECKED_AT)}</span>
      <ul className="sources small">
        {list.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>{' '}
            <span className="muted">{s.unread ? '· officiel, non relu' : s.official ? '· officiel' : '· non officiel'}</span>
          </li>
        ))}
      </ul>
      <p className="small muted">Ces règles changent souvent. Vérifie-les avec l'entreprise et Business France avant de t'engager.</p>
    </section>
  );
}

function Rules() {
  // La date de naissance reste sur l'appareil.
  const [birth, setBirth] = useState(() => localStorage.getItem(BIRTH_KEY) ?? '');
  const limits = vieDeadlines(birth);
  return (
    <>
      <section className="card">
        <label className="field">
          Ta date de naissance
          <span className="input">
            <input
              type="date"
              value={birth}
              onChange={(e) => {
                setBirth(e.target.value);
                localStorage.setItem(BIRTH_KEY, e.target.value);
              }}
            />
          </span>
          <span className="help">Elle reste sur cet appareil.</span>
        </label>
        {limits && (
          <p>
            Tu dois candidater <b>avant le {frDate(limits.applyBefore)}</b> et partir <b>au plus tard le {frDate(limits.leaveBy)}</b>.
          </p>
        )}
      </section>
      <section className="card">
        <ul className="facts">
          {VIE_RULES.map((r) => (
            <li key={r.title}>
              <strong>{r.title}</strong>
              <span>{r.text}</span>
            </li>
          ))}
        </ul>
      </section>
      <Sources list={[VIE_SOURCE]} />
    </>
  );
}

export function Countries({ nav }: { nav: Nav }) {
  const [tab, setTab] = useTab<'compare' | 'rules'>('countries', 'compare');
  const [sort, setSort] = useTab<CountrySort>('countries-sort', 'visa');
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'vie' })} aria-label="Retour au parcours VIE">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className="tag outline">Vérifié le {frDate(CHECKED_AT)}</span>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h1>
          Choisir mon pays<span className="hl">.</span>
        </h1>
        <p className="lead">Où partir en VIE pour vivre en anglais, et ce que chaque pays demande.</p>
      </div>
      <Tabs
        label="Rubrique"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'compare', label: 'Comparer' },
          { id: 'rules', label: 'Règles du VIE' }
        ]}
      />
      {tab === 'rules' ? (
        <Rules />
      ) : (
        <>
          <label className="sort small">
            Classer par
            <select value={sort} onChange={(e) => setSort(e.target.value as CountrySort)}>
              <option value="visa">visa le plus simple</option>
              <option value="money">indemnité la plus haute</option>
              <option value="time">durée la plus longue</option>
            </select>
          </label>
          <div className="card compare">
            <table>
              <thead>
                <tr>
                  <th scope="col">Pays</th>
                  <th scope="col">Par mois</th>
                  <th scope="col">Durée max.</th>
                  <th scope="col">Visa</th>
                </tr>
              </thead>
              <tbody>
                {sortCountries(sort).map((c) => (
                  <tr key={c.id} onClick={() => nav({ name: 'country', id: c.id })}>
                    <th scope="row">
                      <button className="link-btn ink">
                        <span aria-hidden>{c.flag}</span> {c.name}
                      </button>
                    </th>
                    <td>{euros(topAllowance(c))}</td>
                    <td>{c.unsure ? 'à confirmer' : `${c.maxMonths} mois`}</td>
                    <td>
                      <span className={`effort e${c.effort}`}>{EFFORT_LABEL[c.effort]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small muted">
            Indemnité de la zone la mieux payée, au {frDate(ALLOWANCE_FROM)}. Elle est revue tous les trois mois et suit le coût de la vie : un montant élevé veut souvent dire des loyers élevés. Touche un pays pour le détail.
          </p>
        </>
      )}
    </div>
  );
}

export function CountryScreen({ id, nav }: { id: string; nav: Nav }) {
  const { state } = useStore();
  const c = COUNTRY_BY_ID[id];
  if (!c) {
    return (
      <div className="page">
        <p>Pays introuvable.</p>
        <button className="btn" onClick={() => nav({ name: 'countries' })}>Retour</button>
      </div>
    );
  }
  const culture = TRACKS.flatMap((t) => t.units).find((u) => u.id === `cult-${c.id}`);
  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'countries' })} aria-label="Retour au comparateur">
          <Icon name="arrow-left" size={20} />
        </button>
        <span className={`effort e${c.effort}`}>{EFFORT_LABEL[c.effort]}</span>
      </div>
      <h1>
        <span aria-hidden>{c.flag}</span> {c.name}
      </h1>
      <section className="card raised">
        <span className="eyebrow">Indemnité totale par mois</span>
        <ul className="amounts">
          {c.allowance.map((a) => (
            <li key={a.place}>
              <span>{a.place}</span>
              <strong>{euros(a.eur)}</strong>
            </li>
          ))}
        </ul>
        <p className="small muted">Barème au {frDate(ALLOWANCE_FROM)}, sans impôt sur le revenu en France.</p>
      </section>
      <section className="card">
        <ul className="facts">
          <li>
            <strong>Visa</strong>
            <span>{c.visa}</span>
          </li>
          <li>
            <strong>Durée</strong>
            <span>{c.durationNote}</span>
          </li>
          <li>
            <strong>Anglais</strong>
            <span>{c.accent}</span>
          </li>
        </ul>
      </section>
      <section className="card success">
        <div className="row">
          <Icon name="bulb" size={22} />
          <strong>À vérifier</strong>
        </div>
        <p className="small">{c.check}</p>
      </section>
      {state.plan?.country === c.id ? (
        <p className="small muted center">C'est ton pays visé : ton programme en tient compte.</p>
      ) : (
        <button className="btn wide" onClick={() => savePlan({ country: c.id })}>
          Choisir comme pays visé
        </button>
      )}
      {culture && (
        <button className="btn wide" onClick={() => nav({ name: 'unit', id: culture.id })}>
          Les codes du travail sur place
        </button>
      )}
      <Sources list={[...c.sources, ...ALLOWANCE_SOURCES]} />
    </div>
  );
}
