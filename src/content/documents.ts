/** CV et lettre de motivation en anglais : rubriques à remplir, conseils et exemples. */
export type DocKind = 'cv' | 'letter';

export interface DocField {
  id: string;
  /** Titre de la rubrique tel qu'il s'imprime sur le CV. */
  heading: string;
  label: string;
  help: string;
  example: string;
  rows: number;
  max: number;
}

/** Coordonnées : elles restent dans la sauvegarde de Luc et ne sont JAMAIS envoyées à l'IA. */
export const CONTACT_FIELDS = [
  { id: 'name', label: 'Prénom et nom', placeholder: 'Alex Martin' },
  { id: 'email', label: 'E-mail', placeholder: 'alex@example.com' },
  { id: 'phone', label: 'Téléphone (avec +33)', placeholder: '+33 6 00 00 00 00' },
  { id: 'city', label: 'Ville', placeholder: 'Strasbourg, France' },
  { id: 'link', label: 'LinkedIn ou portfolio', placeholder: 'linkedin.com/in/…' }
] as const;

export const CV_FIELDS: DocField[] = [
  {
    id: 'title',
    heading: '',
    label: 'Poste visé',
    help: 'Reprends le titre exact de l’offre.',
    example: 'Digital Marketing Assistant (V.I.E)',
    rows: 1,
    max: 120
  },
  {
    id: 'profile',
    heading: 'Profile',
    label: 'Accroche',
    help: '2 ou 3 phrases : qui tu es, ce que tu sais faire, ce que tu cherches. Sans « I ».',
    example:
      'Digital marketing student with two years of agency experience in social media and content creation. Comfortable managing client accounts and reporting on results. Looking for a V.I.E in an English-speaking country.',
    rows: 4,
    max: 600
  },
  {
    id: 'experience',
    heading: 'Experience',
    label: 'Expériences',
    help: 'La plus récente en premier. Une ligne par mission, avec un verbe d’action au prétérit (Managed, Created) et un chiffre quand tu en as un.',
    example:
      'Digital Marketing Apprentice, Agency X, Strasbourg (Sept 2025 – present)\n- Manage the Instagram and LinkedIn accounts of 4 clients\n- Create 12 posts and 3 short videos per month\n\nMarketing Intern, Shop Y, Metz (Apr – June 2025)\n- Launched a newsletter sent to 800 subscribers',
    rows: 10,
    max: 2200
  },
  {
    id: 'education',
    heading: 'Education',
    label: 'Formation',
    help: 'Explique le diplôme au lieu de le traduire mot à mot : « Bac+5 » ne veut rien dire à l’étranger.',
    example: "Master's degree in Digital Marketing and Communication, ISCOM Strasbourg (2025 – 2027)\nWork-study programme: alternating between school and an agency",
    rows: 4,
    max: 800
  },
  {
    id: 'skills',
    heading: 'Skills',
    label: 'Compétences et langues',
    help: 'Tes outils, puis tes langues avec leur vrai niveau. Le recruteur le vérifiera à l’oral.',
    example: 'Tools: Canva, Meta Ads, Google Analytics, WordPress\nLanguages: French (native), English (B1, improving every day)',
    rows: 4,
    max: 700
  },
  {
    id: 'interests',
    heading: 'Interests',
    label: 'Projets et centres d’intérêt',
    help: 'Facultatif. Un projet perso concret vaut mieux qu’une liste de loisirs.',
    example: 'Run a personal YouTube channel about short-form video editing',
    rows: 2,
    max: 400
  }
];

export const LETTER_FIELDS: DocField[] = [
  {
    id: 'job',
    heading: '',
    label: 'Entreprise et poste',
    help: 'Pour que l’IA adapte la lettre.',
    example: 'Brand X, Dublin, Social Media Executive (V.I.E)',
    rows: 1,
    max: 160
  },
  {
    id: 'body',
    heading: '',
    label: 'Ta lettre',
    help: '4 petits paragraphes : pourquoi tu écris, ce que tu as fait, pourquoi cette entreprise, et tes disponibilités.',
    example:
      'Dear Hiring Manager,\n\nI am writing to apply for the Social Media Executive position in Dublin, advertised on Mon Volontariat International.\n\nI am currently completing a Master’s degree in Digital Marketing while working in an agency. I manage the social media accounts of four clients and I report on the results every month.\n\nYour recent campaign caught my attention because it speaks to young people with humour. I would love to help you do the same on short video.\n\nI am available from September and would be happy to talk to you.\n\nKind regards,\nAlex Martin',
    rows: 14,
    max: 3000
  }
];

export const DOC_FIELDS: Record<DocKind, DocField[]> = { cv: CV_FIELDS, letter: LETTER_FIELDS };

export const MAX_OFFER = 3000;

/** Ce qui change par rapport à un CV ou une lettre à la française. */
export const DOC_RULES: Record<DocKind, string[]> = {
  cv: [
    'Pas de photo, d’âge, de nationalité ni de situation familiale.',
    'Une page suffit. Deux au maximum, sauf aux États-Unis où on dit « résumé » et où on reste sur une page.',
    'Des verbes d’action et des résultats, pas une liste de tâches.',
    'Le même vocabulaire que l’offre : beaucoup de CV sont d’abord lus par un logiciel.'
  ],
  letter: [
    'Une demi-page à une page, avec des phrases courtes.',
    '« Dear Hiring Manager » si tu n’as pas de nom, « Dear Ms Smith » si tu en as un.',
    'Parle de ce que tu apportes à l’entreprise, pas seulement de ce que le VIE t’apporte.',
    'Termine par « Kind regards », jamais par une longue formule à la française.'
  ]
};
