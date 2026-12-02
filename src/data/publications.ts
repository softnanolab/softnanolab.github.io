export interface PublicationAuthor {
  name: string;
  isTeamMember: boolean;
  externalLink?: string;
}

export interface Publication {
  id: number;
  year: string;
  title: string;
  journal: string;
  authors: PublicationAuthor[];
  link: string;
  date: string; // ISO date for sorting
  logo?: { src: string; alt: string };
  codeLink?: string;
  dataLink?: string;
}

export const publications: Publication[] = [
  {
    id: 11,
    year: '2026',
    title:
      'Statistical mechanical theory of the forces induced by multivalent nanoparticles and their biological relevance',
    journal: 'The Journal of Chemical Physics',
    authors: [
      { name: 'Meng Liu', isTeamMember: false },
      { name: 'Daniele Visco', isTeamMember: false },
      { name: 'Dr. Stefano Angioletti-Uberti', isTeamMember: true },
    ],
    link: 'https://doi.org/10.1063/5.0354028',
    date: '2026-11-16',
  },
  {
    id: 10,
    year: '2026',
    title: 'BAGEL-CAR: Reflections on the Bits to Binders Competition',
    logo: { src: '/logos/bagel-car-logo.png', alt: 'BAGEL-CAR car logo' },
    journal: 'bioRxiv',
    authors: [
      { name: 'Jakub Lála', isTeamMember: true },
      { name: 'Dr. Stefano Angioletti-Uberti', isTeamMember: true },
    ],
    link: 'https://www.biorxiv.org/content/10.64898/2026.09.02.748856v1',
    date: '2026-09-04',
  },
  {
    id: 5,
    year: '2026',
    title:
      'An Energy Landscape Approach to Miniaturizing Enzymes using Protein Language Model Embeddings',
    journal: 'bioRxiv',
    authors: [
      { name: 'Jakub Lála', isTeamMember: true },
      { name: 'Harsh Agrawal', isTeamMember: true },
      { name: 'Fanfei Dong', isTeamMember: false },
      { name: 'Jude Wells', isTeamMember: true },
      { name: 'Dr. Stefano Angioletti-Uberti', isTeamMember: true },
    ],
    link: 'https://www.biorxiv.org/content/10.64898/2026.03.04.709378v1',
    date: '2026-03-05',
    codeLink: 'https://github.com/softnanolab/bagel/tree/main/scripts/mini-enzymes',
    dataLink: 'https://zenodo.org/records/18854113',
  },
  {
    id: 4,
    year: '2026',
    title:
      'Validation and Analysis of 12,000 AI-driven CAR-T Designs in the Bits to Binders Competition',
    journal: 'Molecular Systems Biology',
    authors: [
      { name: 'Colin W. Kosonocky', isTeamMember: false },
      { name: 'Alex M. Abel', isTeamMember: false },
      { name: 'Aaron L. Feller', isTeamMember: false },
      { name: 'Amanda E. Cifuentes Rieffer', isTeamMember: false },
      { name: 'Phillip R. Woolley', isTeamMember: false },
      { name: 'Jakub Lála', isTeamMember: true },
      { name: 'Daryl R. Barth', isTeamMember: false },
      { name: 'Tynan Gardner', isTeamMember: false },
      { name: 'Stephen C. Ekker', isTeamMember: false },
      { name: 'Andy D. Ellington', isTeamMember: false },
      { name: 'Wesley A. Wierson', isTeamMember: false },
      { name: 'Edward M. Marcotte', isTeamMember: false },
    ],
    link: 'https://doi.org/10.1038/s44320-026-00246-1',
    date: '2026-10-08',
  },
  {
    id: 3,
    year: '2026',
    title: 'Mind the gap: An embedding guide to safely travel in sequence space',
    journal: 'PLOS Computational Biology',
    authors: [
      {
        name: 'Adam Wu',
        isTeamMember: false,
        externalLink: 'https://www.linkedin.com/in/akhwu/',
      },
      { name: 'Jakub Lála', isTeamMember: true },
      { name: 'Quentin Trolliet', isTeamMember: true },
      { name: 'Abhinav Rajendran', isTeamMember: true },
      { name: 'Dr. Stefano Angioletti-Uberti', isTeamMember: true },
    ],
    link: 'https://doi.org/10.1371/journal.pcbi.1014433',
    date: '2026-07-09',
  },
  {
    id: 1,
    year: '2025',
    title: 'BAGEL: Protein Engineering via Exploration of an Energy Landscape',
    journal: 'PLOS Computational Biology',
    authors: [
      { name: 'Jakub Lála', isTeamMember: true },
      { name: 'Ayham Al-Saffar', isTeamMember: true },
      { name: 'Dr. Stefano Angioletti-Uberti', isTeamMember: true },
    ],
    link: 'https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1013774',
    date: '2025-12-03',
    codeLink: 'https://github.com/softnanolab/bagel',
  },
  {
    id: 2,
    year: '2025',
    title: 'Harnessing Protein-Folding Algorithms to Drug Intrinsically Disordered Epitopes',
    journal: 'bioRxiv',
    authors: [
      { name: 'Jakub Lála', isTeamMember: true },
      { name: 'Dr. Stefano Angioletti-Uberti', isTeamMember: true },
    ],
    link: 'https://www.biorxiv.org/content/10.1101/2025.11.11.687846v1.abstract',
    date: '2025-11-11',
  },
  {
    id: 7,
    year: '2026',
    title: 'Why does targeting differences in receptor population require multivalent effects?',
    journal: 'Current Opinion in Solid State and Materials Science',
    authors: [
      { name: 'Dr. Stefano Angioletti-Uberti', isTeamMember: true },
      { name: 'Daniele Visco', isTeamMember: false },
      { name: 'Jure Dobnikar', isTeamMember: false },
    ],
    link: 'https://doi.org/10.1016/j.cossms.2026.101271',
    date: '2026-06-04',
  },
  {
    id: 8,
    year: '2025',
    title:
      'A simple model for the barrier properties of brushes with an arbitrary chain length distribution',
    journal: 'The Journal of Chemical Physics',
    authors: [
      { name: 'Leon A. Smook', isTeamMember: false },
      { name: 'Sissi de Beer', isTeamMember: false },
      { name: 'Dr. Stefano Angioletti-Uberti', isTeamMember: true },
    ],
    link: 'https://doi.org/10.1063/5.0285586',
    date: '2025-09-07',
  },
  {
    id: 6,
    year: '2025',
    title: 'Receptor clustering tunes and sharpens the selectivity of multivalent binding',
    journal: 'Proceedings of the National Academy of Sciences',
    authors: [
      { name: 'Zhaoping Xie', isTeamMember: false },
      { name: 'Dr. Stefano Angioletti-Uberti', isTeamMember: true },
      { name: 'Jure Dobnikar', isTeamMember: false },
      { name: 'Daan Frenkel', isTeamMember: false },
      { name: 'Tine Curk', isTeamMember: false },
    ],
    link: 'https://www.pnas.org/doi/10.1073/pnas.2417159122',
    date: '2025-02-18',
  },
  {
    id: 9,
    year: '2025',
    title:
      'A triad of somatic mutagenesis converges in self-reactive B cells to cause a virus-induced autoimmune disease',
    journal: 'Immunity',
    authors: [
      { name: 'Clara Young', isTeamMember: false },
      { name: 'Mandeep Singh', isTeamMember: false },
      { name: 'Katherine J. L. Jackson', isTeamMember: false },
      { name: 'Matt A. Field', isTeamMember: false },
      { name: 'Timothy J. Peters', isTeamMember: false },
      { name: 'Dr. Stefano Angioletti-Uberti', isTeamMember: true },
      { name: 'et al.', isTeamMember: false },
    ],
    link: 'https://www.cell.com/immunity/fulltext/S1074-7613(24)00575-2',
    date: '2025-02-11',
  },
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

// Featured publications: the Reflections paper first, then the latest publication,
// then the other hand-picked papers (BAGEL, Mind the gap, enzyme miniaturization).
const FEATURED_IDS = [10, 1, 3, 5];

export const getFeaturedPublications = (): Publication[] => {
  const [pinnedFirst, ...pinnedRest] = FEATURED_IDS.map((id) =>
    publications.find((pub) => pub.id === id)
  ).filter((pub): pub is Publication => Boolean(pub));
  const latest = publications[0];
  const ordered = [pinnedFirst, latest, ...pinnedRest];
  return ordered.filter((pub, i) => pub && ordered.indexOf(pub) === i);
};
