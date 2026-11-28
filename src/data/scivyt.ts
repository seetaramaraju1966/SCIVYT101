export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#who' },
  { label: 'Products', href: '#ecosystem' },
  { label: 'Campaigns', href: '#partner' },
] as const;

export const RAIL_ITEMS = [
  { label: 'INTRO', href: '#hero' },
  { label: 'WHO WE ARE', href: '#who' },
  { label: 'ECOSYSTEM', href: '#ecosystem' },
  { label: 'IMPACT', href: '#numbers' },
  { label: 'PARTNER', href: '#partner' },
] as const;

export const PILLARS = [
  {
    num: '01',
    title: 'Academic Excellence',
    description:
      'Curriculum-aligned learning systems that prioritize conceptual clarity, critical thinking, and ethical scholarship.',
    delay: 'd1',
  },
  {
    num: '02',
    title: 'Research Innovation',
    description:
      'Digital ecosystems that simplify collaboration, publishing, and visibility for researchers worldwide.',
    delay: 'd2',
  },
  {
    num: '03',
    title: 'Hybrid Intelligence',
    description:
      'Human expertise enhanced by AI, ensuring quality, speed, and integrity across academic workflows.',
    delay: 'd3',
  },
] as const;

export const PARTNER_LOGOS = Array.from({ length: 10 }, (_, i) => ({
  src: `https://scivyt.com/partners/${i + 1}.png`,
  alt: `Partner institution ${i + 1}`,
}));

export const PLATFORMS = [
  {
    index: 0,
    verb: 'Learn',
    num: '01',
    name: 'Yetzu',
    tag: 'Academic & Research Mentorship',
    description:
      'The operating system for modern learning ecosystems — mentorship, learning journeys and administration at institutional scale.',
    delay: 'd1',
  },
  {
    index: 1,
    verb: 'Write',
    num: '02',
    name: 'Beentu AI',
    tag: 'AI Academic Writing Assistant',
    description:
      'A research-first writing assistant that elevates clarity, compliance, and research quality without compromising integrity.',
    delay: 'd2',
  },
  {
    index: 2,
    verb: 'Submit',
    num: '03',
    name: 'Submit Right',
    tag: 'Academic Publication Services',
    description:
      'End-to-end submission and publication support — expert editing, journal selection and reviewer response, with precision.',
    delay: 'd3',
  },
  {
    index: 3,
    verb: 'Publish',
    num: '04',
    name: 'VITUOR',
    tag: 'Peer-Reviewed Medical Journal',
    description:
      'An international, double-blind peer-reviewed, open-access medical journal advancing credible scientific discourse.',
    delay: 'd4',
  },
  {
    index: 4,
    verb: 'Impact',
    num: '05',
    name: 'Nationcite',
    tag: "India's Research Impact Portal",
    description:
      "Verified academic rankings, researcher profiles, and institutional analytics — a single source of truth for India's research.",
    delay: 'd5',
  },
] as const;

export const STATS = [
  {
    k: 'Global presence',
    count: 3,
    suffix: '',
    label: 'Continents',
    delay: 'd1',
  },
  {
    k: 'Research support',
    count: 2000,
    suffix: '+',
    label: 'Manuscripts assisted',
    delay: 'd2',
  },
  {
    k: 'Academic reach',
    count: 50,
    suffix: '+',
    label: 'Institutions',
    delay: 'd3',
  },
] as const;

export const VALUES = [
  'Education',
  'Research',
  'Integrity',
  'Accessibility',
  'Mentorship',
  'AI',
  'Visibility',
  'Global Collaboration',
] as const;

export const OFFICES = [
  {
    city: 'Hyderabad, India — HQ',
    address: 'Unit 602A, Capital Park, Image Garden Road, Madhapur 500081',
  },
  {
    city: 'Bishkek, Kyrgyzstan',
    address: 'House 12, 31 Archa-Beshik Street, 720047',
  },
  {
    city: 'Lincolnshire, Illinois, USA',
    address: '102 Rivershire Lane, 60069',
  },
] as const;
