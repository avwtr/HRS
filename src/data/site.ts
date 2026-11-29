export const site = {
  name: 'Heterodox Research Society',
  tagline: 'Advancing Radical, Open, Decentralized Science',
  established: 'Est. 2025',
  email: 'alex@heterodoxlabs.com',
  address: '273 Granby St, Suite 250, Norfolk, VA',
  legal: 'Heterodox Research Society is a Virginia 501(c)(3) nonprofit.',
};

export interface NavItem {
  label: string;
  href: string;
  column: string;
}

export const nav: NavItem[] = [
  { label: 'About', href: '/about', column: '/images/column-about.png' },
  { label: 'Research', href: '/research', column: '/images/column-research.png' },
  { label: 'Content', href: '/content', column: '/images/column-content.png' },
  { label: 'Shop', href: 'https://shop.heterodoxlabs.com', column: '/images/column-shop.png' },
  { label: 'Patronage', href: '/patronage', column: '/images/column-patronage.png' },
];
