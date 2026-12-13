// Site-wide settings. Change SITE_URL if the production domain changes.
export const SITE_URL = (process.env.SITE_URL || 'https://www.aaegis-ai.com').replace(/\/$/, '');
export const DEMO_URL = 'https://sleep.aaegis-ai.com/';
export const GA_ID = process.env.GA_ID ?? 'G-RCNG3XFX6B';

export const LAB_URL = 'https://lab.aegisiq.ca/login';
export const AEGISIQ_URL = 'https://aegisiq.ca/';

export const ORG = {
  name: 'Ascend Aegis Corporation',
  shortName: 'Ascend Aegis',
  brand: 'Aegis',
  tagline: 'AI agents that keep watch. Humans who make the call.',
  blurb: 'Agentic AI for overnight clinical diagnostics and continuous cybersecurity operations.',
  summary:
    'Ascend Aegis Corporation builds verifiable agentic AI for overnight clinical diagnostics and continuous cybersecurity operations: the Aegis Sleep Scoring Tool (in clinical validation with MedSleep Inc.) and AegisIQ Agentic SOC. Agents investigate and draft; qualified humans approve every final record.',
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

// Primary navigation (blueprint section 0): five flat items.
export const NAV = [
  { label: 'Products', href: '/products/' },
  { label: 'Security', href: '/security/' },
  { label: 'News', href: '/news/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'Company', href: '/company/' },
];

// Footer columns 2 and 3. Column 1 (identity) and 4 (contact) are built in layout.mjs.
export const FOOTER = [
  {
    heading: 'Products',
    links: [
      ['Products Overview', '/products/'],
      ['Aegis Sleep Scoring Tool', '/products/sleep-scoring/'],
      ['Sleep Scoring Live Demo', DEMO_URL, 'Initiate_SleepDemo'],
      ['AegisIQ Agentic SOC', '/products/aegisiq/'],
      ['AegisIQ Site', AEGISIQ_URL],
      ['AegisIQ Live Lab', LAB_URL, 'Initiate_AegisIQLab'],
    ],
  },
  {
    heading: 'Company & Standards',
    links: [
      ['Security & Regulatory Roadmap', '/security/'],
      ['News', '/news/'],
      ['Resources', '/resources/'],
      ['Company', '/company/'],
      ['AI Assistant Directory (llms.txt)', '/llms.txt'],
    ],
  },
];
