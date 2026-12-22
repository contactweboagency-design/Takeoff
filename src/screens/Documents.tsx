import { useState } from 'react';
import { COUNTRIES } from '../content/countries';
import { CONTACT_FIELDS, CV_FIELDS, DOC_FIELDS, DOC_RULES, MAX_OFFER, type DocKind } from '../content/documents';
import { CoachErrors } from '../components/CoachErrors';
import { AiOffline } from '../components/Offline';
import { useOnline } from '../engine/network';
import { Icon } from '../components/Icon';
import { Tabs, useTab } from '../components/Tabs';
import { api } from '../engine/api';
import { saveContact, saveDocument } from '../engine/applications';
import { recordMistakes, recordPractice, useStore } from '../engine/store';
import type { Nav } from '../App';

/** Texte à imprimer : les lignes qui commencent par « - » deviennent des puces. */
function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((l, i) => {
        const bullet = /^\s*[-•*]\s+/.test(l);
        return (
          <p key={i} className={bullet ? 'bullet' : l.trim() ? '' : 'gap'}>
            {l.replace(/^\s*[-•*]\s+/, '')}
          </p>
        );
      })}
    </>
  );
}

export function Documents({ nav }: { nav: Nav }) {
  const { state, auth } = useStore();
  const [kind, setKind] = useTab<DocKind>('documents', 'cv');
  const [step, setStep] = useTab<'write' | 'fix' | 'preview'>('documents-step', 'write');
  const online = useOnline();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previous, setPrevious] = useState<{ kind: DocKind; fields: Record<string, string> } | null>(null);
  const [copied, setCopied] = useState(false);

  const doc = state.documents?.[kind];
  const fields = doc?.fields ?? {};
  const contact = state.documents?.contact?.values ?? {};
  const feedback = doc?.feedback;
  const words = Object.values(fields).join(' ').split(/\s+/).filter(Boolean).length;
  const applied = !!feedback && Object.entries(feedback.improved).every(([k, v]) => fields[k] === v);
  const name = kind === 'cv' ? 'CV' : 'lettre';

  const correct = async () => {
    if (!auth) return setError("Connecte-toi (onglet Profil) : c'est l'IA qui corrige.");
    setBusy(true);
    setError(null);
    try {
      const r = await api.correctDocument(auth.token, { kind, fields, offer: doc?.offer, country: doc?.country, level: state.placement?.level });
      saveDocument(kind, { feedback: r.feedback });
      recordMistakes(r.feedback.errors, 'ecrit');
      recordPractice(r.feedback.score >= 70, feedback ? 10 : 30);
      setPrevious(null);
      setStep('fix');
      window.scrollTo({ top: 0 });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const apply = () => {
    if (!feedback) return;
    setPrevious({ kind, fields });
    saveDocument(kind, { fields: { ...fields, ...feedback.improved } });
  };

  const contactLine = [contact.email, contact.phone, contact.city, contact.link].filter(Boolean).join(' · ');
  const plain =
    kind === 'cv'
      ? [contact.name, fields.title, contactLine, ...CV_FIELDS.filter((f) => f.heading && fields[f.id]?.trim()).map((f) => `\n${f.heading.toUpperCase()}\n${fields[f.id].trim()}`)].filter(Boolean).join('\n')
      : (fields.body ?? '');
  const holes = plain.match(/\[[^\]\n]{1,40}\]/g) ?? [];

  const print = () => {
    // Le titre de la page devient le nom du fichier PDF.
    const title = document.title;
    document.title = `${contact.name || 'Takeoff'} - ${kind === 'cv' ? 'CV' : 'Cover letter'}`;
    window.print();
    setTimeout(() => (document.title = title), 1000);
  };

  return (
    <div className="page">
      <div className="lesson-top">
        <button className="icon-btn" onClick={() => nav({ name: 'vie' })} aria-label="Retour au parcours VIE">
          <Icon name="arrow-left" size={20} />
        </button>
        {feedback && <span className="tag">{feedback.score}%</span>}
      </div>
      <h1>
        CV et lettre<span className="hl">.</span>
      </h1>
      <div className="segmented" role="group" aria-label="Document">
        {(['cv', 'letter'] as const).map((k) => (
          <button
            key={k}
            className={kind === k ? 'on' : ''}
            aria-pressed={kind === k}
            disabled={busy}
            onClick={() => {
              setKind(k);
              setStep('write');
              setError(null);
            }}
          >
            {k === 'cv' ? 'Mon CV' : 'Ma lettre'}
          </button>
        ))}
      </div>
      <Tabs
        label="Étape"
        value={step}
        onChange={setStep}
        tabs={[
          { id: 'write', label: 'Écrire' },
          { id: 'fix', label: 'Correction' },
          { id: 'preview', label: 'Aperçu et PDF' }
        ]}
      />

      {step === 'write' && (
        <>
          <p className="lead">Écris en anglais. Si tu bloques sur une phrase, écris-la en français : l'IA la traduit et t'explique.</p>
          <details className="card">
            <summary>
              <strong>{kind === 'cv' ? 'Ce qui change par rapport à un CV français' : 'Ce qui change par rapport à une lettre française'}</strong>
            </summary>
            <ul className="checks small" style={{ marginTop: 10 }}>
              {DOC_RULES[kind].map((r) => (
                <li key={r}>
                  <Icon name="check" size={18} /> <span>{r}</span>
                </li>
              ))}
            </ul>
          </details>
          <details className="card">
            <summary>
              <strong>L'offre que tu vises</strong> <span className="small muted">{doc?.offer ? '· ajoutée' : '· conseillé'}</span>
            </summary>
            <div className="stack" style={{ marginTop: 10 }}>
              <label className="field">
                Pays
                <span className="input">
                  <select value={doc?.country ?? ''} onChange={(e) => saveDocument(kind, { country: e.target.value })}>
                    <option value="">Pas encore choisi</option>
                    {COUNTRIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
              <label className="field">
                Texte de l'offre
                <textarea className="answer-box" rows={5} maxLength={MAX_OFFER} value={doc?.offer ?? ''} placeholder="Colle l'annonce ici : l'IA te dira quels mots importants manquent." onChange={(e) => saveDocument(kind, { offer: e.target.value })} />
              </label>
            </div>
          </details>
          {kind === 'cv' && (
            <details className="card">
              <summary>
                <strong>Tes coordonnées</strong>
              </summary>
              <div className="stack" style={{ marginTop: 10 }}>
                <p className="small muted">Elles s'affichent sur ton CV, mais ne sont pas envoyées à l'IA.</p>
                {CONTACT_FIELDS.map((f) => (
                  <label key={f.id} className="field">
                    {f.label}
                    <span className="input">
                      <input value={contact[f.id] ?? ''} maxLength={160} placeholder={f.placeholder} onChange={(e) => saveContact({ ...contact, [f.id]: e.target.value })} />
                    </span>
                  </label>
                ))}
              </div>
            </details>
          )}
          {DOC_FIELDS[kind].map((f) => (
            <div key={`${kind}-${f.id}`} className="stack" style={{ gap: 4 }}>
              <label className="field">
                {f.label}
                <span className="help">{f.help}</span>
                <textarea className="answer-box doc" rows={f.rows} maxLength={f.max} lang="en" spellCheck value={fields[f.id] ?? ''} disabled={busy} onChange={(e) => saveDocument(kind, { fields: { ...fields, [f.id]: e.target.value } })} />
              </label>
              <details className="small">
                <summary className="muted">Voir un exemple</summary>
                <p lang="en" className="example-text">
                  {f.example}
                </p>
              </details>
            </div>
          ))}
          {error && <p className="form-error">{error}</p>}
          <AiOffline what="corriger">Continue à écrire : tout est gardé sur cet appareil. Tu lanceras la correction quand le réseau reviendra.</AiOffline>
          <button className="btn signature wide" disabled={busy || !online || words < 20} onClick={() => void correct()}>
            {busy ? 'Correction en cours…' : `Corriger ${kind === 'cv' ? 'mon CV' : 'ma lettre'}`}
          </button>
          <p className="small muted center">{words < 20 ? 'Écris au moins 20 mots pour lancer la correction.' : 'Remplis tout avant de corriger : le nombre de corrections gratuites par jour est limité.'}</p>
        </>
      )}

      {step === 'fix' &&
        (feedback ? (
          <>
            <div className="results" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="score-big">
                {feedback.score}
                <span>%</span>
              </div>
              <p className="lead">{feedback.summary}</p>
            </div>
            {feedback.advice.length > 0 && (
              <section className="card success">
                <h3>À améliorer</h3>
                <ul className="checks small">
                  {feedback.advice.map((t, i) => (
                    <li key={i}>
                      <Icon name="bulb" size={20} /> <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {feedback.keywords.length > 0 && (
              <section className="card soft">
                <span className="eyebrow">Mots de l'offre absents</span>
                <div className="filters" lang="en">
                  {feedback.keywords.map((k) => (
                    <span key={k} className="tag soft keyword">{k}</span>
                  ))}
                </div>
                <p className="small muted">Ajoute-les seulement si c'est vrai pour toi.</p>
              </section>
            )}
            {feedback.errors.length > 0 && (
              <details className="card" open>
                <summary>
                  <strong>Tes erreurs, expliquées ({feedback.errors.length})</strong>
                </summary>
                <div style={{ marginTop: 10 }}>
                  <CoachErrors errors={feedback.errors} />
                </div>
              </details>
            )}
            <section className="card raised">
              <span className="eyebrow">Version corrigée</span>
              {DOC_FIELDS[kind]
                .filter((f) => feedback.improved[f.id])
                .map((f) => (
                  <div key={f.id}>
                    {kind === 'cv' && <strong className="small">{f.label}</strong>}
                    <p lang="en" style={{ whiteSpace: 'pre-line' }}>
                      {feedback.improved[f.id]}
                    </p>
                  </div>
                ))}
              <p className="small muted">Relis tout : ne garde que ce qui est vrai et que tu saurais expliquer en entretien.</p>
              {applied ? (
                <button className="btn wide" onClick={() => setStep('preview')}>
                  Voir l'aperçu
                </button>
              ) : (
                <button className="btn ink wide" onClick={apply}>
                  Remplacer mon texte
                </button>
              )}
              {previous?.kind === kind && (
                <button
                  className="link-btn"
                  onClick={() => {
                    saveDocument(kind, { fields: previous.fields });
                    setPrevious(null);
                  }}
                >
                  Remettre mon texte d'avant
                </button>
              )}
            </section>
          </>
        ) : (
          <section className="card soft">
            <p>Écris d'abord {kind === 'cv' ? 'ton CV' : 'ta lettre'}, puis lance la correction : tes erreurs expliquées arriveront ici.</p>
            <button className="btn wide" onClick={() => setStep('write')}>
              Écrire
            </button>
          </section>
        ))}

      {step === 'preview' &&
        (plain.trim() ? (
          <>
            {holes.length > 0 && (
              <p className="form-error">
                Il reste {holes.length > 1 ? 'des passages' : 'un passage'} à compléter : {[...new Set(holes)].join(', ')}
              </p>
            )}
            <article className="print-doc" lang="en">
              {kind === 'cv' ? (
                <>
                  <header>
                    <h2>{contact.name || 'Your name'}</h2>
                    {fields.title && <p className="role">{fields.title}</p>}
                    {contactLine && <p className="contact">{contactLine}</p>}
                  </header>
                  {CV_FIELDS.filter((f) => f.heading && fields[f.id]?.trim()).map((f) => (
                    <section key={f.id}>
                      <h3>{f.heading}</h3>
                      <Lines text={fields[f.id].trim()} />
                    </section>
                  ))}
                </>
              ) : (
                <Lines text={plain} />
              )}
            </article>
            <button className="btn signature wide" onClick={print}>
              Imprimer ou enregistrer en PDF
            </button>
            <button
              className="btn wide"
              onClick={() =>
                void navigator.clipboard?.writeText(plain).then(() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                })
              }
            >
              {copied ? 'Copié' : `Copier ${kind === 'cv' ? 'le texte' : 'la lettre'}`}
            </button>
          </>
        ) : (
          <section className="card soft">
            <p>Ton aperçu apparaîtra ici dès que tu auras commencé à écrire {kind === 'cv' ? 'ton' : 'ta'} {name}.</p>
            <button className="btn wide" onClick={() => setStep('write')}>
              Écrire
            </button>
          </section>
        ))}
    </div>
  );
}
