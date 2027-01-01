/** Icônes de la barre d'onglets : au trait, une seule couleur. */
const PATHS = {
  valise: 'M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M7 7h10a3.5 3.5 0 0 1 3.5 3.5v6A3.5 3.5 0 0 1 17 20H7a3.5 3.5 0 0 1-3.5-3.5v-6A3.5 3.5 0 0 1 7 7zM3.5 12h17',
  repasser: 'M3 18h18v-2a7 7 0 0 0-7-7H9M3 18c0-3 2-5 5-5h13M9 9V6h8',
  parler: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21',
  explorer: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM15.5 8.5l-2 5-5 2 2-5z'
} as const;
export type TabIconName = keyof typeof PATHS;

export const TabIcon = ({ name }: { name: TabIconName }) => (
  <svg className="icon" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
);
