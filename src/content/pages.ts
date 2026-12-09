export interface PageMeta {
  slug: string;
  chapter: string;
  label: string;
  devanagari?: string;
  title: string;
  description: string;
  source?: string;
}

export const pages: Record<string, PageMeta> = {
  about: {
    slug: 'about',
    chapter: '02 / THE PROJECT',
    label: 'The Project',
    devanagari: 'वृन्दावन',
    title: 'Rooted in Braj.\nConceived for Generations.',
    description:
      'The institutional story of Vrindavan Heritage Tower, an initiative of Hare Krishna Movement Vrindavan inspired by Srila Prabhupada’s vision.',
    source: 'about-us',
  },
  vision: {
    slug: 'vision',
    chapter: '03 / VISION & PURPOSE',
    label: 'Vision & Purpose',
    devanagari: 'भक्ति और संस्कृति',
    title: 'A Cultural Inheritance.\nA Living Future.',
    description:
      'Preserving the sacred heritage of Braj while cultivating spiritual learning, cultural arts, and community service.',
    source: 'vision-and-mission',
  },
  architecture: {
    slug: 'architecture',
    chapter: '04 / ARCHITECTURE',
    label: 'Architecture',
    devanagari: 'वास्तुकला',
    title: 'Monumental Form.\nAncestral Proportion.',
    description:
      'Explore the proposed 700-foot architecture of Vrindavan Heritage Tower, informed by Sri Madan Mohan Ji and Sri Govind Ji temples.',
    source: 'architecture-of-vht',
  },
  heritage: {
    slug: 'heritage',
    chapter: '05 / LIVING HERITAGE',
    label: 'Living Heritage',
    devanagari: 'ब्रज परंपरा',
    title: 'Heritage Is Not the Past.\nIt Is a Living Tradition.',
    description:
      'Encounter the cultural, ecological, and devotional memory of Vrindavan and the Yamuna riverfront of Braj.',
    source: 'the-braj-heritage',
  },
  campus: {
    slug: 'campus',
    chapter: '06 / CAMPUS & MASTERPLAN',
    label: 'Campus & Masterplan',
    devanagari: 'परिसर',
    title: 'Architecture Within\na Sacred Landscape.',
    description:
      'The proposed masterplan and biodiversity conservation vision uniting cultural infrastructure with the ecology of Braj.',
    source: 'biodiversity-park',
  },
  experiences: {
    slug: 'experiences',
    chapter: '07 / EXPERIENCES',
    label: 'Experiences',
    devanagari: 'अनुभव',
    title: 'Devotion, Performance,\nand Living Dialogue.',
    description:
      'Spiritual practice, classical arts, and educational engagement rooted in Vrindavan’s living traditions.',
    source: 'experience-braj',
  },
  exhibitions: {
    slug: 'exhibitions',
    chapter: '08 / EXHIBITIONS & EDUCATION',
    label: 'Exhibitions & Education',
    devanagari: 'श्रीमद्भगवद्गीता',
    title: 'Tradition in\nContemporary Dialogue.',
    description:
      'The proposed Bhagavad-gita Museum, performing arts spaces, and the Institute for Values and Ethics.',
    source: 'exhibitions-expos',
  },
  hospitality: {
    slug: 'hospitality',
    chapter: '09 / HOSPITALITY',
    label: 'Hospitality',
    devanagari: 'अतिथि गृह',
    title: 'Space to Pause.\nTime to Reflect.',
    description:
      'The phased guest accommodation vision of Atithi Griha alongside the inaugurated Braj Nidhi Guest House.',
    source: 'guest-accommodation',
  },
  gallery: {
    slug: 'gallery',
    chapter: '10 / THE ARCHIVE',
    label: 'The Archive',
    devanagari: 'चित्र संग्रह',
    title: 'Architectural Plates &\nDocumentary Archive.',
    description:
      'A curated visual index separating proposed architectural renders and design studies from documentary photography.',
  },
  development: {
    slug: 'development',
    chapter: '11 / DEVELOPMENT',
    label: 'Development & Milestones',
    devanagari: 'विकास यात्रा',
    title: 'An Architecture\nUnfolding in Time.',
    description:
      'Verified institutional and site milestones from the original 2006 mandir to ongoing phased development.',
    source: 'journey-and-milestones',
  },
  contact: {
    slug: 'contact',
    chapter: '12 / CONTACT & VISITS',
    label: 'Contact & Enquiries',
    devanagari: 'संपर्क',
    title: 'Institutional Enquiries\n& Visitor Guidance.',
    description:
      'Verified contact channels, directions, and guidance for planning a visit or cultural enquiry in Vrindavan.',
    source: 'connect-with-us',
  },
  'site-information': {
    slug: 'site-information',
    chapter: 'COLOPHON / DISCLOSURES',
    label: 'Site Information',
    title: 'Design Attribution &\nProject Disclosures.',
    description:
      'Asset provenance, typography, proposed-versus-completed distinctions, and non-transactional preview status.',
  },
};
