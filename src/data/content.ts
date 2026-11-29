/*
 * Everything the Society produces, grouped by kind on the Content page.
 * Add new items to `content`; a kind with no items is left off the page.
 */
export type WorkKind = 'essay' | 'preprint' | 'video' | 'newsletter' | 'reading';

export interface Work {
  kind: WorkKind;
  title: string;
  by: string;
  href: string;
  /** e.g. "November 2026"; optional. */
  date?: string;
  note?: string;
}

export const kinds: { kind: WorkKind; heading: string }[] = [
  { kind: 'essay', heading: 'Essays' },
  { kind: 'preprint', heading: 'Preprints and papers' },
  { kind: 'video', heading: 'Videos' },
  { kind: 'newsletter', heading: 'Newsletters' },
  { kind: 'reading', heading: 'Reading list' },
];

export const content: Work[] = [
  { kind: 'essay', title: 'Of Restless Minds and Unfinished Worlds', by: 'Alexander Vawter', href: '/research/thesis', note: 'Heterodox Research Society Thesis I' },
  { kind: 'essay', title: 'An Attack on the Spirit of Knowledge', by: 'Alexander Vawter', href: 'https://www.heterodoxresearch.org/publications/an-attack-on-the-spirit-of-knowledge.pdf' },
  { kind: 'preprint', title: 'Something Hidden in the Scientific Process', by: 'Zachary Lubick and Alexander Vawter', href: 'https://www.heterodoxresearch.org/publications/something-hidden-in-the-scientific-process.pdf' },
  { kind: 'video', title: 'Science is an Anarchic Enterprise', by: 'On the founding essay', href: 'https://www.youtube.com/watch?v=Gaj-9Zbpoog' },
  { kind: 'newsletter', title: 'AI in Science and Questions to Ponder', by: 'Heterodox Research Society', href: 'https://www.heterodoxresearch.org/publications/ai-in-science-and-questions-to-ponder.pdf' },
  // Placeholder: replace public/content/hrs-reading-list.pdf with the real list.
  { kind: 'reading', title: 'Reading List', by: 'Heterodox Research Society', href: '/content/hrs-reading-list.pdf', note: 'Placeholder, PDF' },
];
