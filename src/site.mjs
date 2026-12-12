// Site-wide settings. Change SITE_URL if the production domain changes.
export const SITE_URL = (process.env.SITE_URL || 'https://www.aaegis-ai.com').replace(/\/$/, '');
export const DEMO_URL = 'https://sleep.aaegis-ai.com/';
export const GA_ID = process.env.GA_ID ?? 'G-RCNG3XFX6B';

export const ORG = {
  name: 'Ascend Aegis Corporation',
  shortName: 'Ascend Aegis',
  brand: 'Aegis',
  tagline: 'AI agents that keep watch',
  summary:
    'Ascend Aegis is an agentic AI company in Toronto. Its agents do the long first pass on high-stakes work, and a person makes the decision. Products: the Aegis Sleep Scoring Tool for sleep studies and AegisIQ Agentic SOC, a security operations centre run by AI agents.',
  email: 'info@aaegis-ai.com',
  technicalEmail: 'technical@aaegis-ai.com',
  address: {
    street: '325 Front Street W., 4th Floor',
    city: 'Toronto',
    region: 'Ontario',
    postalCode: 'M5V 2Y1',
    country: 'CA',
  },
  partner: { name: 'MedSleep Inc.', url: 'https://medsleep.com/' },
};

// Top navigation. Items with `children` render as a dropdown.
export const NAV = [
  {
    label: 'Products',
    href: '/sleep-tool/',
    children: [
      { label: 'Aegis Sleep Scoring Tool', href: '/sleep-tool/', note: 'Sleep study scoring' },
      { label: 'AegisIQ Agentic SOC', href: '/soc/', note: 'Agentic security operations' },
    ],
  },
  { label: 'How it works', href: '/how-it-works/' },
  { label: 'Security', href: '/security-compliance/' },
  { label: 'News', href: '/news/' },
  { label: 'Resources', href: '/resources/' },
  {
    label: 'Company',
    href: '/about/',
    children: [
      { label: 'About Aegis', href: '/about/', note: 'Team and expertise' },
      { label: 'Vision', href: '/vision/', note: 'Where the platform is going' },
      { label: 'Architecture', href: '/architecture/', note: 'Edge and mesh design' },
      { label: 'Investors', href: '/investors/', note: 'For current and prospective investors' },
      { label: 'Contact', href: '/contact/', note: 'Talk to the team' },
    ],
  },
];

export const FOOTER = [
  {
    heading: 'Products',
    links: [
      ['Aegis Sleep Scoring Tool', '/sleep-tool/'],
      ['Try the Sleep Scoring Tool demo', '/demo/'],
      ['How the Sleep Scoring Tool works', '/our-solution/'],
      ['Clinical validation', '/clinical-validation/'],
      ['For sleep clinics', '/for-clinics/'],
      ['AegisIQ Agentic SOC', '/soc/'],
    ],
  },
  {
    heading: 'Learn',
    links: [
      ['How Aegis agents work', '/how-it-works/'],
      ['Architecture', '/architecture/'],
      ['Security & compliance', '/security-compliance/'],
      ['Resources', '/resources/'],
      ['Glossary', '/resources/glossary/'],
      ['FAQ', '/faq/'],
    ],
  },
  {
    heading: 'Company',
    links: [
      ['About', '/about/'],
      ['Vision', '/vision/'],
      ['News', '/news/'],
      ['Investors', '/investors/'],
      ['Contact', '/contact/'],
    ],
  },
];
