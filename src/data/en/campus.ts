export interface CampusProject {
  slug: string;
  name: string;
  description: string;
  url?: string;
  status: 'live' | 'wip' | 'planned';
  statusNote?: string;
  color: string;
  accent?: string;
  license?: { code: string; content?: string };
  repo?: string;
  repoPublished: boolean;
  logo?: string;
}

export const campus: CampusProject[] = [
  {
    slug: 'imkercampus',
    name: 'ImkerCampus',
    description:
      'Free learning and information portal about honeybees, beekeeping and honey – for curious minds, new beekeepers and school classes (German only). Five topics with chapters, self-tests and teaching material.',
    url: 'https://afeldman.github.io/imkercampus/',
    status: 'wip',
    statusNote: 'Texts are AI drafts; expert review pending.',
    color: '#2E4A38',
    accent: '#8F5400',
    license: { code: 'MIT', content: 'CC BY-SA 4.0' },
    repo: 'https://github.com/afeldman/imkercampus',
    repoPublished: true,
    logo: '/campus/imkercampus.svg',
  },
  {
    slug: 'honigcampus',
    name: 'HonigCampus',
    description:
      'Learning platform for the honey expert assessment of the Chamber of Agriculture NRW (German only). Every question comes with an explanation and a source.',
    status: 'wip',
    statusNote: 'Testing phase.',
    color: '#2E4A38',
    accent: '#8F5400',
    repoPublished: false,
    logo: '/campus/honigcampus.svg',
  },
  {
    slug: 'saeurerechner',
    name: 'Säurerechner',
    description:
      'Calculator for mixing acid solutions in beekeeping – coming as a browser app (German only).',
    status: 'planned',
    statusNote: 'Command-line tool in Go today; web app to follow.',
    color: '#2E4A38',
    accent: '#8F5400',
    license: { code: 'MIT' },
    repo: 'https://github.com/afeldman/acid_interblend',
    repoPublished: true,
    logo: '/campus/hexagon.svg',
  },
  {
    slug: 'honigmanager',
    name: 'Honigmanager',
    description:
      'Management app for beekeepers: colonies, apiaries, inspections, inventory and traceability, with a section for bee and honey experts. Notifications via ntfy.',
    status: 'planned',
    statusNote: 'Being rebuilt on Supabase.',
    color: '#2E4A38',
    accent: '#8F5400',
    repoPublished: false,
    logo: '/campus/hexagon.svg',
  },
  {
    slug: 'wiesencampus',
    name: 'WiesenCampus',
    description: 'Learning platform for meadow and pasture experts (German only).',
    status: 'planned',
    color: '#2E4A38',
    accent: '#8F5400',
    repoPublished: false,
    logo: '/campus/hexagon.svg',
  },
  {
    slug: 'bienencampus',
    name: 'BienenCampus',
    description: 'Learning platform for bee health experts (German only).',
    status: 'planned',
    color: '#2E4A38',
    accent: '#8F5400',
    repoPublished: false,
    logo: '/campus/hexagon.svg',
  },
];
