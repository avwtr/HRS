export const thesis = {
  series: 'Heterodox Research Society Thesis I',
  title: 'Of Restless Minds and Unfinished Worlds',
  author: 'Alexander Vawter',
  href: '/research/thesis',
  pdf: '/research/hrs-research-thesis-i.pdf',
  icon: '/images/thesis-mark.png',
};

export const programs = {
  electromagnetic: {
    name: 'Electromagnetic Biology',
    motto: 'De Vita Vibrante',
    href: '/research/electromagnetic-biology',
    icon: '/images/program-electromagnetic.png',
    iconAlt: 'Engraved stamp of a hand growing into the branches of a tree',
    aim: 'To explore a wholly new interpretation of the organism and the life expressed through it, pursuing both practical advances in human biology and medicine and a deeper understanding of how life emerges and functions.',
    /** The program's public lab on Arche. */
    archeLab: 'electromagnetic-biology',
  },
  agency: {
    name: 'Human Agency in the Scientific Process',
    motto: 'De Inquisitione Humana',
    href: '/research/human-agency',
    icon: '/images/program-agency.png',
    iconAlt: 'Engraved stamp of a classical bust, chin resting on hand in thought',
    aim: 'To construct a framework for understanding the role of humans and artificial agents in the scientific process, examining which tools and research arrangements lead to discovery, material advances, and flourishing, beyond the predetermined roles each is supposed to follow.',
    archeLab: 'de-inquisitione-humana',
  },
} as const;

export type Program = (typeof programs)[keyof typeof programs];
