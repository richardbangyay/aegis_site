import { hero, section, contactCta } from '../layout.mjs';
import { articlePage, articleList } from '../article.mjs';
import { SITE_URL, DEMO_URL, ORG } from '../site.mjs';

// Newest first. To publish a post, add an entry at the top of this list.
// NOTE: dates below are placeholders set to the site launch date. Replace them
// with the real announcement dates before going live.
export const NEWS = [
  {
    path: '/news/sleep-tool-demo-launch/',
    date: '2026-12-12',
    tag: 'Product',
    title: 'Aegis Sleep Scoring Tool demo now open at sleep.aaegis-ai.com',
    short: 'Sleep Scoring Tool demo launch',
    description:
      'Sleep professionals can now upload a public or de-identified overnight PSG and see how the Aegis agent scores it under the AASM Manual v3, with clinical partner MedSleep Inc.',
    summary: [
      'The demo scores EDF/EDF+ sleep studies under the AASM Manual v3.',
      'It reports sleep stages, apneas, hypopneas, desaturations, arousals and leg movements, with AHI and ODI under both the 3% and 4% rules.',
      'Optional Sleepware RML technologist scoring shows how closely the agent agrees.',
      'Access codes are reviewed by the Aegis team. The demo is not for diagnosis or patient data.',
    ],
    content: `
<p>Ascend Aegis has opened a public demonstration of the Aegis Sleep Scoring Tool at <a href="${DEMO_URL}">sleep.aaegis-ai.com</a>. Sleep technologists, physicians and researchers can upload an overnight polysomnography (PSG) recording and see how the Aegis agent scores it.</p>
<h2>What the demo does</h2>
<p>The demo accepts EDF and EDF+ recordings, joining several chunks of one night in time order. The agent scores eight AASM v3 variables in the order a technologist would: sleep stages, desaturations, arousals, respiratory events and leg movements. It reports the apnea-hypopnea index (AHI) and oxygen desaturation index (ODI) under both the 3% or arousal rule and the 4% rule, and the user picks which one is the headline AHI.</p>
<p>Users who add their technologist's Sleepware RML scoring for the same study can see how closely the agent agrees with it.</p>
<h2>Built for de-identified data</h2>
<p>The demo is not a medical device and is not for diagnosis. It is meant for public or fully de-identified studies only. As a safeguard, patient name, birth date and recording date fields in an EDF header are blanked before scoring. Uploaded files are deleted as soon as scoring ends, and results are held in memory for 15 minutes.</p>
<h2>Preliminary results</h2>
<p>The Sleep Scoring Tool is in clinical validation. Stage-dependent numbers in the demo, such as total sleep time and every per-hour index, will change as the staging model is trained and validated. The demo's clinical partner is <a href="${ORG.partner.url}" rel="noopener">${ORG.partner.name}</a>.</p>
<p><a href="/demo/">Read about the demo</a> or <a href="${DEMO_URL}">open it now</a>.</p>`,
    related: [['About the Sleep Scoring Tool demo', '/demo/'], ['How the Sleep Scoring Tool works', '/our-solution/'], ['AHI and the 3% vs 4% hypopnea rule', '/resources/ahi-3-vs-4-percent-rule/']],
  },
  {
    path: '/news/clinical-validation-update/',
    date: '2026-12-12',
    tag: 'Validation',
    title: 'Sleep Scoring Tool clinical validation: 4,000 patient files ingested',
    short: 'Clinical validation update',
    description:
      'The Aegis Sleep Scoring Tool has ingested 4,000 patient files for training and is in clinical validation with Canadian sleep centres, with weekly sessions led by a board-certified sleep physician.',
    summary: [
      '4,000 patient files have been ingested for training.',
      'Validation runs with Canadian sleep centres, in weekly sessions led by the Aegis Chief Medical Officer.',
      'Health Canada MDEL is in progress and an FDA 510(k) pre-submission is scheduled.',
    ],
    content: `
<p>The Aegis Sleep Scoring Tool continues its clinical validation with Canadian sleep centres. The model has been developed with these centres and 4,000 patient files have been ingested for training.</p>
<h2>Physician-led validation</h2>
<p>Weekly validation sessions are led by the Aegis Chief Medical Officer, who is board-certified in internal medicine, intensive care medicine and sleep medicine, and a Fellow of the American Academy of Sleep Medicine.</p>
<p>The tool is measured on epoch-by-epoch agreement with expert scorers, correlation of the apnea-hypopnea index with physician-scored studies, and time to a draft report. Because two expert scorers rarely agree on every segment, the benchmark is agreement between experts. <a href="/clinical-validation/">Read the validation method</a>.</p>
<h2>Regulatory progress</h2>
<p>Aegis is preparing procedures for a Health Canada Medical Device Establishment Licence (MDEL), and an FDA 510(k) pre-submission is scheduled. Until these are complete, the Sleep Scoring Tool is limited to validation, pilot evaluation and investigational research.</p>
<p>Clinics, partners and investors can request validation data from <a href="mailto:${ORG.technicalEmail}">${ORG.technicalEmail}</a>.</p>`,
    related: [['Clinical validation', '/clinical-validation/'], ['Security & compliance roadmap', '/security-compliance/']],
  },
  {
    path: '/news/aegis-soc-early-access/',
    date: '2026-12-12',
    tag: 'Product',
    title: 'AegisIQ Agentic SOC opens early access for security teams',
    short: 'AegisIQ Agentic SOC early access',
    description:
      'AegisIQ Agentic SOC, a security operations centre run by AI agents running in the Aegis lab, is opening early access to a small number of security teams who want to try it on real alert volume.',
    summary: [
      'AegisIQ Agentic SOC agents triage alerts, investigate cases, hunt threats and draft detections, responses and reports.',
      'No response action runs until an analyst approves it, and every step goes to an audit log.',
      'A small number of security teams can request early access.',
    ],
    content: `
<p>AegisIQ Agentic SOC is a security operations centre run by AI agents. It is running in the Aegis lab, and Ascend Aegis is now opening early access to a small number of security teams.</p>
<h2>What early access includes</h2>
<p>Early-access teams try AegisIQ Agentic SOC on real alert volume and help shape it. Agents spot-check incoming alerts, open and investigate cases, run hunts from analyst hypotheses, and draft detection rules, response plans and reports.</p>
<h2>Analysts stay in command</h2>
<p>Every response action waits in an approval queue until an analyst approves, rejects or escalates it. Agents show the evidence and reasoning behind each finding, and every agent step, note, approval and decision is written to an audit log.</p>
<p><a href="/soc/">Learn about AegisIQ Agentic SOC</a> or email <a href="mailto:${ORG.email}?subject=AegisIQ%20Agentic%20SOC%20early%20access">${ORG.email}</a> to request early access.</p>`,
    related: [['AegisIQ Agentic SOC', '/soc/'], ['What is an agentic SOC?', '/resources/what-is-an-agentic-soc/']],
  },
];

export const latestNews = (n) => articleList(NEWS.slice(0, n));

export function rss() {
  const items = NEWS.map(
    (a) => `<item><title>${a.title.replace(/&/g, '&amp;')}</title><link>${SITE_URL}${a.path}</link><guid>${SITE_URL}${a.path}</guid><pubDate>${new Date(a.date + 'T12:00:00Z').toUTCString()}</pubDate><description>${a.description.replace(/&/g, '&amp;')}</description></item>`
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Ascend Aegis news</title><link>${SITE_URL}/news/</link><description>Product, validation and company updates from Ascend Aegis.</description><language>en-ca</language>
${items}
</channel></rss>
`;
}

export default [
  {
    path: '/news/',
    type: 'CollectionPage',
    title: 'News | Ascend Aegis',
    crumb: 'News',
    description: 'Product, clinical validation and company updates from Ascend Aegis, maker of the Aegis Sleep Scoring Tool and AegisIQ Agentic SOC.',
    updated: NEWS[0].date,
    schema: [
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/news/#list`,
        itemListElement: NEWS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE_URL + a.path, name: a.title })),
      },
    ],
    body: () => `
${hero({ eyebrow: 'News', title: 'News from Aegis', lead: 'Product, clinical validation and company updates. Subscribe with the <a href="/news/feed.xml">RSS feed</a>.' })}
${section({ body: articleList(NEWS) })}
${contactCta('Press enquiry')}`,
  },
  ...NEWS.map((a) => articlePage(a, { kind: 'NewsArticle', parent: '/news/', parentLabel: 'News', related: a.related })),
];
