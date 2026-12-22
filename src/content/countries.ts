/**
 * Comparateur de pays pour un VIE. Les chiffres et les règles CHANGENT (barème revu chaque trimestre) :
 * chaque fiche garde ses sources et la date à laquelle elles ont été lues. Pour mettre à jour,
 * relire les sources, corriger les valeurs, puis changer CHECKED_AT et ALLOWANCE_FROM.
 */
export const CHECKED_AT = '2026-12-22';
/** Date d'effet du barème des indemnités. */
export const ALLOWANCE_FROM = '2026-10-01';
/** Part fixe de l'indemnité, incluse dans les totaux ci-dessous. */
export const FIXED_ALLOWANCE = 772.87;

/** Codes partagés avec le reste de l'app (fiches culture « cult-uk », etc.). */
export type CountryId = 'uk' | 'ireland' | 'us' | 'canada' | 'australia' | 'nz' | 'singapore' | 'malta';

export interface Source {
  label: string;
  url: string;
  official: boolean;
  /** Texte officiel cité mais que nous n'avons pas pu ouvrir : affiché comme tel. */
  unread?: boolean;
}

export interface Country {
  id: CountryId;
  name: string;
  flag: string;
  /** Indemnité mensuelle totale en euros, par zone. La plus haute sert au classement. */
  allowance: { place: string; eur: number }[];
  /** Durée maximale réaliste en mois pour quelqu'un de tout juste diplômé. */
  maxMonths: number;
  /** Vrai quand la durée dépend d'un visa qu'aucune source officielle ne précise. */
  unsure?: boolean;
  durationNote: string;
  /** 1 = aucune démarche de visa, 2 = visa à prévoir, 3 = dossier exigeant. */
  effort: 1 | 2 | 3;
  visa: string;
  /** Ce que Luc doit vérifier ou demander. */
  check: string;
  accent: string;
  sources: Source[];
}

export const EFFORT_LABEL = { 1: 'Aucun visa', 2: 'Visa à prévoir', 3: 'Dossier exigeant' } as const;

export const ALLOWANCE_SOURCES: Source[] = [
  { label: 'Barème VIE au 1er octobre 2026 (Juristique, d’après l’arrêté)', url: 'https://www.juristique.org/actualite/bareme-remuneration-vie-octobre-2026', official: false },
  { label: 'Arrêté du 15 septembre 2026 (Légifrance)', url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054855141', official: true, unread: true }
];

export const VIE_SOURCE: Source = { label: 'Le VIE, fiche Service Public (vérifiée le 5 juin 2026)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F10040', official: true };

export const VIE_RULES: { title: string; text: string }[] = [
  { title: 'Âge', text: 'Entre 18 et 28 ans : tu dois avoir moins de 28 ans quand tu candidates, et partir au plus tard le jour de tes 29 ans, sans dérogation.' },
  { title: 'Nationalité', text: 'Être français ou d’un pays de l’Espace économique européen, avec un casier judiciaire vierge.' },
  { title: 'Diplôme', text: 'Aucun diplôme exigé en général. Certains pays ou certaines entreprises en demandent un.' },
  { title: 'Durée', text: 'De 6 à 24 mois, avec au moins 183 jours par an à l’étranger. Certains visas limitent plus.' },
  { title: 'Argent', text: 'Une part fixe de 772,87 € plus une part qui dépend du pays, sans impôt sur le revenu en France. La part du pays baisse de 20 % si l’entreprise te loge.' },
  { title: 'Voyage et congés', text: 'Aller-retour payé, bagages compris jusqu’à 150 kg, et 2,5 jours de congé par mois.' }
];

export const COUNTRIES: Country[] = [
  {
    id: 'ireland',
    name: 'Irlande',
    flag: '🇮🇪',
    allowance: [{ place: 'Tout le pays', eur: 3520.38 }],
    maxMonths: 24,
    durationNote: 'Jusqu’à 24 mois : aucun visa ne vient limiter la mission.',
    effort: 1,
    visa: 'Aucun visa ni permis de travail pour un citoyen de l’Union européenne. Il faut seulement un numéro PPS et s’inscrire auprès de Revenue.',
    check: 'Commence ta recherche de logement avant de partir, surtout à Dublin.',
    accent: 'Accent irlandais, chantant et parfois rapide.',
    sources: [{ label: 'Venir travailler depuis l’UE (Citizens Information)', url: 'https://www.citizensinformation.ie/en/moving-country/working-in-ireland/migrant-workers/coming-from-eu-to-work/', official: true }]
  },
  {
    id: 'malta',
    name: 'Malte',
    flag: '🇲🇹',
    allowance: [{ place: 'Tout le pays', eur: 2225.2 }],
    maxMonths: 24,
    durationNote: 'Jusqu’à 24 mois : aucun visa ne vient limiter la mission.',
    effort: 1,
    visa: 'Aucun permis de travail pour un citoyen de l’Union européenne.',
    check: 'L’anglais y est langue officielle avec le maltais. Vérifie que ton équipe travaille bien en anglais.',
    accent: 'Anglais proche du britannique, avec un accent méditerranéen.',
    sources: [{ label: 'Travailler dans un autre pays de l’UE (Your Europe)', url: 'https://europa.eu/youreurope/citizens/work/work-abroad/index_en.htm', official: true }]
  },
  {
    id: 'uk',
    name: 'Royaume-Uni',
    flag: '🇬🇧',
    allowance: [
      { place: 'Londres', eur: 3815.75 },
      { place: 'Autres villes', eur: 2732.26 }
    ],
    maxMonths: 12,
    durationNote: 'Les programmes utilisés pour les VIE donnent 12 mois. Business France parle de 2 ans possibles, en 1 an + 1 an.',
    effort: 2,
    visa: 'Visa « Government Authorised Exchange », avec un organisme parrain (AIESEC, BUNAC ou Fragomen). Frais publics : 340 £, plus 1 035 £ par an en général pour la santé.',
    check: 'Demande à l’entreprise qui paie le visa et la surtaxe santé, et si la deuxième année est prévue.',
    accent: 'Accent britannique, très différent d’une région à l’autre.',
    sources: [
      { label: 'Visa Government Authorised Exchange (GOV.UK)', url: 'https://www.gov.uk/government-authorised-exchange', official: true },
      { label: 'Programmes autorisés et durées (GOV.UK)', url: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-government-authorised-exchange-schemes', official: true },
      { label: 'Le VIE au Royaume-Uni, mars 2026 (Business France)', url: 'https://vie.businessfrance.fr/retour-sur-le-webinaire-uk-v-i-e-au-royaume-uni-de-plus-en-plus-facile-pour-les-entreprises/', official: true }
    ]
  },
  {
    id: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    allowance: [
      { place: 'Vancouver', eur: 3378.78 },
      { place: 'Ottawa', eur: 2649.28 }
    ],
    maxMonths: 24,
    durationNote: 'Expérience internationale Canada permet jusqu’à 2 ans.',
    effort: 2,
    visa: 'Permis « Jeunes professionnels » d’Expérience internationale Canada : c’est la catégorie que le Canada indique pour un VIE. Il faut être tiré au sort dans un bassin, puis déposer un dossier complet en 20 jours.',
    check: 'Le tirage prend du temps : inscris-toi au bassin dès que l’entreprise est d’accord. Montant de Toronto non publié dans le barème consulté. Vise une ville anglophone.',
    accent: 'Accent nord-américain, souvent jugé facile à comprendre.',
    sources: [
      { label: 'Qui peut participer, VIE cité (Canada.ca, 7 décembre 2026)', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec/eligibility.html', official: true },
      { label: 'Règles des Jeunes professionnels (Canada.ca)', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec/about.html', official: true }
    ]
  },
  {
    id: 'us',
    name: 'États-Unis',
    flag: '🇺🇸',
    allowance: [
      { place: 'New York', eur: 5088.87 },
      { place: 'Californie', eur: 5151.29 },
      { place: 'Floride', eur: 4268.89 },
      { place: 'Texas, Illinois', eur: 3813.78 }
    ],
    maxMonths: 12,
    durationNote: '12 mois en « Intern ». 18 mois en « Trainee », qui demande un diplôme et un an d’expérience hors des États-Unis.',
    effort: 3,
    visa: 'Visa J-1 avec un organisme parrain et un plan de formation. En « Intern », tu dois être étudiant ou diplômé depuis 12 mois au plus au début de la mission.',
    check: 'La date de ton diplôme compte : ne laisse pas passer un an après le master. Demande au parrain si ton alternance compte comme expérience.',
    accent: 'Accent américain, celui des séries et de YouTube.',
    sources: [{ label: 'Règles Intern et Trainee, 22 CFR 62.22 (eCFR)', url: 'https://www.ecfr.gov/current/title-22/chapter-I/subchapter-G/part-62/subpart-B/section-62.22', official: true }]
  },
  {
    id: 'australia',
    name: 'Australie',
    flag: '🇦🇺',
    allowance: [
      { place: 'Sydney', eur: 3684.82 },
      { place: 'Autres villes', eur: 3435.37 }
    ],
    maxMonths: 24,
    unsure: true,
    durationNote: 'Jusqu’à 24 mois selon le visa obtenu par l’entreprise.',
    effort: 3,
    visa: 'L’entreprise s’occupe du visa. Aucune source officielle trouvée ne dit lequel est utilisé pour les VIE. Le visa Training (407) dure jusqu’à 2 ans et doit être demandé hors d’Australie depuis le 12 novembre 2026.',
    check: 'Demande dès le premier entretien quel visa est prévu, sa durée et le délai.',
    accent: 'Accent australien, voyelles très particulières et beaucoup d’abréviations.',
    sources: [
      { label: 'Travailler en Australie, le VIE (chambre de commerce franco-australienne)', url: 'https://www.facci.com.au/resources/working-in-australia-as-a-french-national-a-practical-guide-1.html', official: false },
      { label: 'Nouvelles règles du visa Training 407 (Home Affairs)', url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/changes-to-training-visa-407-application-rules', official: true }
    ]
  },
  {
    id: 'nz',
    name: 'Nouvelle-Zélande',
    flag: '🇳🇿',
    allowance: [{ place: 'Auckland, Christchurch', eur: 2614.52 }],
    maxMonths: 24,
    unsure: true,
    durationNote: 'Jusqu’à 24 mois selon le visa obtenu par l’entreprise.',
    effort: 3,
    visa: 'Aucun visa réservé aux VIE trouvé sur les sites officiels. Le visa de travail classique (AEWV) demande un employeur agréé et une licence, ou deux ans d’expérience dans le métier.',
    check: 'Demande à l’entreprise si elle est « accredited employer » et quel visa elle prévoit.',
    accent: 'Accent néo-zélandais, proche de l’australien.',
    sources: [{ label: 'Accredited Employer Work Visa (Immigration New Zealand)', url: 'https://www.immigration.govt.nz/visas/accredited-employer-work-visa/', official: true }]
  },
  {
    id: 'singapore',
    name: 'Singapour',
    flag: '🇸🇬',
    allowance: [{ place: 'Tout le pays', eur: 4063.89 }],
    maxMonths: 24,
    durationNote: 'Employment Pass valable jusqu’à 24 mois.',
    effort: 2,
    visa: 'Employment Pass, grâce à un accord entre la France et Singapour limité à 300 VIE en même temps.',
    check: 'Les places sont limitées : demande à l’entreprise si le quota est atteint.',
    accent: 'Anglais local rapide, le « Singlish », mélangé à d’autres langues.',
    sources: [{ label: 'Le VIE à Singapour, décembre 2025 (chambre de commerce française)', url: 'https://www.fccsingapore.com/news/n/news/do-you-know-about-the-international-corporate-volunteer-program-vie-in-singapore.html', official: false }]
  }
];

export const COUNTRY_BY_ID: Record<string, Country> = Object.fromEntries(COUNTRIES.map((c) => [c.id, c]));

export type CountrySort = 'money' | 'time' | 'visa';

export const topAllowance = (c: Country) => Math.max(...c.allowance.map((a) => a.eur));

export function sortCountries(by: CountrySort): Country[] {
  const visa = (a: Country, b: Country) => a.effort - b.effort;
  const money = (a: Country, b: Country) => topAllowance(b) - topAllowance(a);
  const time = (a: Country, b: Country) => Number(!!a.unsure) - Number(!!b.unsure) || b.maxMonths - a.maxMonths;
  const order = by === 'money' ? [money] : by === 'time' ? [time, visa, money] : [visa, money];
  return [...COUNTRIES].sort((a, b) => order.reduce((r, f) => r || f(a, b), 0));
}

/** Dates limites du VIE à partir de la date de naissance (AAAA-MM-JJ). */
export function vieDeadlines(birth: string): { applyBefore: string; leaveBy: string } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth);
  if (!m) return null;
  const at = (age: number) => {
    const d = new Date(Date.UTC(Number(m[1]) + age, Number(m[2]) - 1, Number(m[3])));
    return d.toISOString().slice(0, 10);
  };
  return { applyBefore: at(28), leaveBy: at(29) };
}
