import { hero, section, cards, steps, demoCta, contactCta, button } from '../layout.mjs';
import { DEMO_URL, SITE_URL } from '../site.mjs';
import { latestNews } from './news.mjs';

export default {
  path: '/',
  title: 'Ascend Aegis | AI agents that keep watch',
  description:
    'Ascend Aegis is an agentic AI company in Toronto. Its agents do the long first pass on high-stakes work, and a person makes the decision. Products: the Aegis Sleep Scoring Tool for sleep studies and AegisIQ Agentic SOC, a security operations centre run by AI agents.',
  updated: '2026-12-12',
  schema: [
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#products`,
      name: 'Aegis products',
      itemListElement: [
        { '@type': 'ListItem', position: 1, item: { '@id': `${SITE_URL}/sleep-tool/#product` }, url: `${SITE_URL}/sleep-tool/` },
        { '@type': 'ListItem', position: 2, item: { '@id': `${SITE_URL}/soc/#product` }, url: `${SITE_URL}/soc/` },
      ],
    },
  ],
  body: () => `
${hero({
  eyebrow: 'Ascend Aegis · Agentic AI · Toronto',
  title: 'Purpose-built AI.<br>Powerful possibilities.',
  lead: 'Our AI agents handle complex analysis, surface critical insights and support human experts across high-stakes environments, from healthcare diagnostics to cybersecurity operations.',
  actions: [
    ['Try the Sleep Scoring Tool demo', '/demo/'],
    ['See our products', '/sleep-tool/', 'ghost'],
  ],
  aside: `<dl class="facts">
    <div><dt>Company</dt><dd>Ascend Aegis Corporation, Toronto</dd></div>
    <div><dt>Focus</dt><dd>Agentic AI for high-stakes work</dd></div>
    <div><dt>Product 01</dt><dd>Aegis Sleep Scoring Tool · in clinical validation</dd></div>
    <div><dt>Product 02</dt><dd>AegisIQ Agentic SOC · running in our lab</dd></div>
    <div><dt>Principle</dt><dd>A person approves every decision</dd></div>
  </dl>`,
})}
${section({
  eyebrow: 'Products',
  title: 'Two products, one way of working',
  intro: 'Both products keep watch over something that runs all night and is too large for people to read in full. The agents do that reading. People make the decisions.',
  body: cards(
    [
      {
        kicker: 'Product 01 · Watches a night of sleep',
        title: 'Aegis Sleep Scoring Tool',
        href: '/sleep-tool/',
        meta: 'In clinical validation',
        tone: 'sleep',
        text: 'Agents check an overnight sleep study for quality problems, score it in 30-second segments following AASM rules, and prepare a draft report. A sleep physician reviews it and signs off.',
        list: ['Validation with Canadian sleep clinics', 'Health Canada MDEL in progress', 'Draft report, physician sign-off'],
        cta: 'Explore the Sleep Scoring Tool',
      },
      {
        kicker: 'Product 02 · Watches your network',
        title: 'AegisIQ Agentic SOC',
        href: '/soc/',
        meta: 'Running in our lab',
        tone: 'soc',
        text: 'An agentic security operations centre. Agents triage alerts, investigate cases, run threat hunts and draft detections and response plans. An analyst approves every action before it happens.',
        list: ['Investigation and response agents', 'Approval gate on every action', 'Full audit trail of agent work'],
        cta: 'Explore AegisIQ Agentic SOC',
      },
    ],
    2
  ),
})}
${section({
  tone: 'muted',
  eyebrow: 'The Aegis agent loop',
  title: 'Agents do the first pass. People make the call.',
  intro: 'Every Aegis product follows the same five steps: watch, investigate, draft, approve, record. No decision is made without a person approving it.',
  body: `<ol class="loop">${['Watch', 'Investigate', 'Draft', 'Approve', 'Record']
    .map((s, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${s}</li>`)
    .join('')}</ol><p><a class="more" href="/how-it-works/">See how the agent loop works <span aria-hidden="true">→</span></a></p>`,
})}
${section({
  eyebrow: 'Explore',
  title: 'Find what you came for',
  body: cards([
    { title: 'Sleep Scoring Tool demo', href: '/demo/', text: 'Upload a public or de-identified PSG and see AASM v3 scoring, AHI and ODI, and agreement with technologist scoring.', cta: 'About the demo' },
    { title: 'Clinical validation', href: '/clinical-validation/', text: 'How the Sleep Scoring Tool is tested against expert scoring, with weekly sessions led by a board-certified sleep physician.', cta: 'Read the method' },
    { title: 'Security & compliance', href: '/security-compliance/', text: 'SOC-certified hosting, PIPEDA, PHIPA and HIPAA design, and the MDEL, FDA, SOC 2 and ISO 27001 roadmap.', cta: 'See the roadmap' },
    { title: 'Edge and mesh architecture', href: '/architecture/', text: 'Why Aegis agents are designed to keep working when an internet connection is slow or lost.', cta: 'Read about the architecture' },
    { title: 'Resources', href: '/resources/', text: 'Plain-language guides to sleep study scoring, AHI rules, agentic AI and agentic SOCs.', cta: 'Browse resources' },
    { title: 'About the team', href: '/about/', text: 'Clinical medicine, medical AI research, data integrity and product delivery in regulated sectors.', cta: 'Meet Aegis' },
  ]),
})}
${section({
  tone: 'muted',
  eyebrow: 'News',
  title: 'Latest from Aegis',
  body: latestNews(3) + `<p><a class="more" href="/news/">All news <span aria-hidden="true">→</span></a></p>`,
})}
${demoCta()}
${contactCta()}
`,
};
