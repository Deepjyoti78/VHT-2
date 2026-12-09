export interface NavItem {
  chapter: string;
  label: string;
  href: string;
  subtitle: string;
}

export const project = {
  name: 'Vrindavan Heritage Tower',
  shortName: 'VHT',
  conceptTitle: 'Monument of Living Heritage',
  institution: 'Hare Krishna Movement Vrindavan',
  location: 'Vrindavan, Uttar Pradesh, India',
  region: 'Braj · Uttar Pradesh · India',
  email: 'communications@vcm.org.in',
  telephone: '+91 90846 97714',
  telephoneHref: '+919084697714',
  officialWebsite: 'https://www.vhtofficial.com/',
  mandirWebsite: 'https://vcm.org.in/',
  mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Vrindavan+Chandrodaya+Mandir',
  description:
    'An architectural and cultural monument in the sacred land of Braj, uniting contemporary vertical engineering with the living spiritual heritage of Vrindavan.',
  disclosure:
    'Architectural visualisations and elevation studies illustrate proposed development. Visiting access, spiritual schedules, and guest accommodation arrangements must be confirmed directly with the project team.',
};

export const primaryNavLinks = [
  { label: 'THE PROJECT', href: '/about' },
  { label: 'ARCHITECTURE', href: '/architecture' },
  { label: 'HERITAGE', href: '/heritage' },
];

export const exhibitionIndex: NavItem[] = [
  {
    chapter: '01',
    label: 'The Monument',
    href: '/',
    subtitle: 'Exhibition overview & architectural prologue',
  },
  {
    chapter: '02',
    label: 'The Project',
    href: '/about',
    subtitle: 'Institutional lineage & Hare Krishna Movement Vrindavan',
  },
  {
    chapter: '03',
    label: 'Vision & Purpose',
    href: '/vision',
    subtitle: 'Cultural preservation, learning & community service',
  },
  {
    chapter: '04',
    label: 'Architecture',
    href: '/architecture',
    subtitle: 'Proposed 700 ft tower & Braj temple inspiration',
  },
  {
    chapter: '05',
    label: 'Living Heritage',
    href: '/heritage',
    subtitle: 'Braj landscapes, Yamuna memory & sacred groves',
  },
  {
    chapter: '06',
    label: 'Campus & Masterplan',
    href: '/campus',
    subtitle: 'Aerial campus vision & biodiversity conservation',
  },
  {
    chapter: '07',
    label: 'Experiences',
    href: '/experiences',
    subtitle: 'Devotional life, music, dance & living tradition',
  },
  {
    chapter: '08',
    label: 'Exhibitions & Education',
    href: '/exhibitions',
    subtitle: 'Proposed Bhagavad-gita Museum & performing arts',
  },
  {
    chapter: '09',
    label: 'Hospitality',
    href: '/hospitality',
    subtitle: 'Atithi Griha vision & Braj Nidhi Guest House',
  },
  {
    chapter: '10',
    label: 'The Archive',
    href: '/gallery',
    subtitle: 'Curated renders, elevations & documentary plates',
  },
  {
    chapter: '11',
    label: 'Development',
    href: '/development',
    subtitle: 'Verified milestones from 2006 to the present',
  },
  {
    chapter: '12',
    label: 'Contact & Visits',
    href: '/contact',
    subtitle: 'Institutional enquiries & directions',
  },
];

export const scaleSpecifications = [
  {
    code: 'SPEC · 01',
    value: '700',
    unit: 'FT',
    label: 'Published proposed height',
    note: 'Approximate proposed architectural elevation published by VHT.',
  },
  {
    code: 'SPEC · 02',
    value: '70',
    unit: 'FLOORS',
    label: 'Published proposed storeys',
    note: 'Vertical temple-tower programme under proposed development.',
  },
  {
    code: 'REF · 03',
    value: '2',
    unit: 'TEMPLES',
    label: 'Classical Braj inspirations',
    note: 'Sri Madan Mohan Ji Temple & Sri Govind Ji Temple, Vrindavan.',
  },
];

export const verifiedMilestones = [
  {
    date: 'APRIL 2006',
    year: '2006',
    code: 'MS · 01',
    title: 'The First Temple & Deity Installation',
    text: 'Installation of Sri Radha Vrindavanchandra and inauguration of the original mandir in Vrindavan, establishing the spiritual foundation of the campus.',
    image: 'old-temple',
    imageAlt: 'Original temple structure from the official VHT milestone collection',
    imageNote: 'Documentary photograph · Original mandir',
  },
  {
    date: 'MARCH 2014',
    year: '2014',
    code: 'MS · 02',
    title: 'Bhoomi Puja Groundbreaking',
    text: 'Formal groundbreaking ceremony marking the commencement of the Vrindavan Heritage Tower architectural initiative.',
    image: 'campus-aerial-day',
    imageAlt: 'Daytime aerial architectural visualisation of the proposed tower and campus',
    imageNote: 'Architectural visualisation · Proposed masterplan',
  },
  {
    date: 'NOVEMBER 2014',
    year: '2014',
    code: 'MS · 03',
    title: 'Ananta Shesha Sthapana',
    text: 'Ceremonial Ananta Shesha Sthapana Puja conducted as part of the foundational rites for the proposed monument.',
    image: 'temple-night',
    imageAlt: 'Illuminated temple building at night in the official milestone collection',
    imageNote: 'Documentary photograph · Milestone collection',
  },
  {
    date: 'MARCH 2023',
    year: '2023',
    code: 'MS · 04',
    title: 'South Wing Altar Relocation',
    text: 'Relocation of the presiding Deities to the newly prepared altar in the South Wing, alongside continued phased campus development including the inaugurated second phase of Braj Nidhi Guest House.',
    image: 'braj-water',
    imageAlt: 'Temple architecture reflected in water at dusk from the official cultural collection',
    imageNote: 'Documentary photograph · Vrindavan heritage collection',
  },
];

export interface CampusView {
  id: string;
  code: string;
  label: string;
  image: string;
  alt: string;
  caption: string;
  status: string;
}

export const campusViews: CampusView[] = [
  {
    id: 'night',
    code: 'VIEW 01 · NOCTURNAL',
    label: 'Night Illumination Aerial',
    image: 'vht-night-aerial',
    alt: 'Night-time aerial architectural visualisation of the proposed Vrindavan Heritage Tower and surrounding campus',
    caption: 'Proposed masterplan · Nocturnal architectural visualisation (not an approved visitor map)',
    status: 'PROPOSED VISUALISATION',
  },
  {
    id: 'day',
    code: 'VIEW 02 · DAYLIGHT',
    label: 'Daylight Masterplan',
    image: 'campus-aerial-day',
    alt: 'Daytime aerial architectural visualisation of the proposed tower and surrounding landscaped campus',
    caption: 'Proposed campus & green belt · Daylight architectural visualisation',
    status: 'PROPOSED VISUALISATION',
  },
  {
    id: 'precinct',
    code: 'VIEW 03 · APPROACH',
    label: 'Plaza & Approach',
    image: 'tower-day',
    alt: 'Daytime architectural visualisation showing the approach pool and temple podium of Vrindavan Heritage Tower',
    caption: 'Central podium & water court · Proposed architectural perspective',
    status: 'PROPOSED VISUALISATION',
  },
];

export interface CampusProgramme {
  index: string;
  title: string;
  devanagari: string;
  status: 'PROPOSED PROGRAMME' | 'PHASED DEVELOPMENT' | 'ONGOING SPIRITUAL CENTRE';
  summary: string;
}

export const campusProgrammes: CampusProgramme[] = [
  {
    index: '01',
    title: 'Central Mandir & Monumental Tower',
    devanagari: 'मंदिर एवं शिखर',
    status: 'PROPOSED PROGRAMME',
    summary:
      'A proposed 700-foot vertical temple architecture drawing formal proportion from the historic sandstone temples of Braj. Ongoing worship currently takes place at Vrindavan Chandrodaya Mandir.',
  },
  {
    index: '02',
    title: 'Cultural & Exhibition Precinct',
    devanagari: 'संस्कृति एवं संग्रहालय',
    status: 'PROPOSED PROGRAMME',
    summary:
      'Planned home for the Bhagavad-gita Museum, performing arts auditorium, and the Institute for Values and Ethics.',
  },
  {
    index: '03',
    title: 'Biodiversity & Sacred Groves',
    devanagari: 'वन एवं जैव विविधता',
    status: 'PROPOSED PROGRAMME',
    summary:
      'Proposed conservation landscape dedicated to native Braj flora, avian habitats, pollinators, and ecological education.',
  },
  {
    index: '04',
    title: 'Atithi Griha & Braj Nidhi Hospitality',
    devanagari: 'अतिथि गृह',
    status: 'PHASED DEVELOPMENT',
    summary:
      'Phased pilgrim and cultural visitor accommodation. The official project reports the second phase of Braj Nidhi Guest House as inaugurated; availability must be confirmed directly.',
  },
];
