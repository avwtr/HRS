export const site = {
  name: 'Heterodox Research Society',
  tagline: 'Advancing Radical, Open, Decentralized Science',
  established: 'Est. 2025',
  email: 'alex@heterodoxlabs.com',
  address: '273 Granby St, Suite 250, Norfolk, VA',
  legal: 'Heterodox Research Society is a Virginia 501(c)(3) nonprofit.',
};

export interface NavChild {
  label: string;
  href: string;
  note?: string;
  icon?: string;
  /** The icon is light line-work drawn for the green plate, so it gets no light tile. */
  iconOnField?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  column: string;
  children?: NavChild[];
}

export const researchPages: NavChild[] = [
  { label: 'Overview', href: '/research', note: 'Our programs at a glance', icon: '/images/column-research.png', iconOnField: true },
  { label: 'Research Thesis', href: '/research/thesis', note: 'Of Restless Minds and Unfinished Worlds', icon: '/images/thesis-mark.png' },
  { label: 'Electromagnetic Biology', href: '/research/electromagnetic-biology', note: 'De Vita Vibrante', icon: '/images/program-electromagnetic.png' },
  { label: 'Human Agency in the Scientific Process', href: '/research/human-agency', note: 'De Inquisitione Humana', icon: '/images/program-agency.png' },
];

export const nav: NavItem[] = [
  { label: 'About', href: '/about', column: '/images/column-about.png' },
  { label: 'Research', href: '/research', column: '/images/column-research.png', children: researchPages },
  { label: 'Events', href: '/events', column: '/images/column-events.png' },
  { label: 'Library', href: '/library', column: '/images/column-library.png' },
  { label: 'Patronage', href: '/patronage', column: '/images/column-patronage.png' },
];
