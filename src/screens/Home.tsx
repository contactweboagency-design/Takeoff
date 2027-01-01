import { UNIT_BY_ID } from '../content';
import { Avatar } from '../components/Avatar';
import { Bagou, Obj, Sky } from '../components/Bagou';
import type { BagouMood } from '../art/bagou';
import { profileOf } from '../engine/profile';
import { todayXp } from '../engine/stats';
import { currentSuitcase, isNapping, nextItem, type SuitcaseView } from '../engine/suitcase';
import { useStore } from '../engine/store';
import type { Nav } from '../App';

/** Durée d'une leçon : la lire, puis environ une demi-minute par exercice. */
const minutes = (unitId: string) => Math.round(UNIT_BY_ID[unitId].exercises.length * 0.5) + 2;

/** Les objets de la valise, en petit : ceux qui sont dedans, et la silhouette de ceux qui manquent. */
export function Slots({ view }: { view: SuitcaseView }) {
  const next = nextItem(view);
  const n = view.items.length;
  return (
    <div className="slots" style={{ gridTemplateColumns: `repeat(${n > 8 ? 5 : 8}, 1fr)` }} role="img" aria-label={`${view.packed} objets sur ${n} dans la valise`}>
      {view.items.map(({ item, state }) => (
        <span key={item.unit} className={item === next ? 'next' : ''}>
          <Obj name={item.object} size={state === 'missing' ? 27 : 32} ghost={state === 'missing'} creased={state === 'creased'} />
        </span>
      ))}
    </div>
  );
}

/** Accueil : une seule chose à faire, attraper le prochain objet. Le reste est dans Explorer. */
export function Home({ nav }: { nav: Nav }) {
  const { state } = useStore();
  const profile = profileOf(state);
  const view = currentSuitcase(state);
  const { suitcase } = view;
  const item = nextItem(view);
  const napping = isNapping(state);
  const fresh = !state.placement && !state.assessments && suitcase.id === '1' && view.packed === 0;

  const mood: BagouMood = napping ? 'dort' : view.departed || !item ? 'fier' : todayXp(state) > 0 ? 'content' : 'attend';
  const say = view.departed
    ? 'On a fait le tour du monde !'
    : !item
      ? 'Je suis plein à craquer !'
      : napping
        ? 'Zzz… On reprend quand tu veux.'
        : `Il me manque ${item.name}.`;
  const openCase = () => nav({ name: 'valise', id: suitcase.id });

  return (
    <div className="home">
      <Sky />
      <header className="home-top">
        <button className="home-pill" onClick={openCase}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <path d="M21 3 3 10.5l7 2.5 2.5 7L21 3zM10 13l4.5-4.5" />
          </svg>
          {view.departed ? suitcase.city : `Cap sur ${suitcase.city}`}
        </button>
        <button className="home-me" onClick={() => nav({ name: 'profile' })} aria-label="Mon profil">
          <Avatar profile={profile} size={44} />
        </button>
      </header>
      <h1>{say}</h1>
      <div className="home-scene">
        <Sky ground />
        <button className="home-bagou" onClick={openCase} aria-label="Ouvrir la valise">
          <Bagou size="100%" open mood={mood} label={suitcase.label} inside={view.items.filter((i) => i.state !== 'missing').map((i) => i.item.object)} />
        </button>
        {item && !napping && (
          <span className="home-next">
            <Obj name={item.object} size={84} />
          </span>
        )}
      </div>
      <section className="home-sheet">
        <div>
          <Slots view={view} />
          {view.departed ? (
            <button className="btn signature wide" onClick={() => nav({ name: 'explorer' })}>Continuer à explorer</button>
          ) : item ? (
            <>
              <div className="home-lesson">
                <h2>{UNIT_BY_ID[item.unit].title}</h2>
                <span>{minutes(item.unit)} min</span>
              </div>
              <button className="btn signature wide" onClick={() => nav({ name: 'unit', id: item.unit })}>Attraper {item.name}</button>
            </>
          ) : (
            <>
              <div className="home-lesson">
                <h2>Le contrôle avant {suitcase.city}</h2>
                <span>8 min</span>
              </div>
              <button className="btn signature wide" onClick={() => nav({ name: 'controle', id: suitcase.id })}>Passer le contrôle</button>
            </>
          )}
          {fresh ? (
            <button className="link-btn" onClick={() => nav({ name: 'placement' })}>Tu as déjà des bases ? Fais le test de niveau</button>
          ) : (
            !view.departed && <button className="link-btn" onClick={() => nav({ name: 'explorer' })}>J’ai envie d’autre chose</button>
          )}
        </div>
      </section>
    </div>
  );
}
