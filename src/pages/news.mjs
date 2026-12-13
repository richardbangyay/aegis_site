import { hero, section } from '../layout.mjs';
import { articlePage, articleList } from '../article.mjs';
import { SITE_URL, ORG } from '../site.mjs';

// Newest first. To publish a post, add an entry at the top of this list.
// NOTE: dates are placeholders ([YYYY-MM-DD] in the blueprint). Replace them with
// the real publication dates before going live.
const D = '2026-12-13';

export const BOILERPLATE = `
<h2>About Ascend Aegis Corporation</h2>
<p>Ascend Aegis Corporation is a Toronto-based artificial intelligence company building verifiable agentic systems for high-stakes overnight operations. Its platform spans clinical diagnostics—led by the AASM-compliant Aegis Sleep Scoring Tool in clinical validation with MedSleep Inc.—and cybersecurity operations through AegisIQ, an Agentic Security Operations Centre engineered with strict human-in-the-loop governance and immutable audit trails. Learn more at <a href="https://www.aaegis-ai.com">www.aaegis-ai.com</a>.</p>
<p><strong>Media &amp; investor inquiries:</strong> <a href="mailto:${ORG.email}">${ORG.email}</a></p>`;

export const NEWS = [
  {
    path: '/news/medsleep-clinical-validation/',
    date: D,
    tag: 'Clinical',
    title: 'Ascend Aegis Advances Clinical Validation of Aegis Sleep Scoring Tool with MedSleep Inc.',
    short: 'MedSleep clinical validation',
    description:
      'Multi-site validation evaluates AASM-compliant agentic polysomnography scoring across diverse patient cohorts ahead of peer-reviewed submission and Class II SaMD filings.',
    content: `
<p><strong>Toronto, Ontario</strong> — Ascend Aegis Corporation is advancing multi-site clinical validation of the <a href="/products/sleep-scoring/">Aegis Sleep Scoring Tool</a> with clinical partner MedSleep Inc.</p>
<p>The validation evaluates AASM-compliant agentic polysomnography (PSG) scoring across diverse patient demographics, verifying diagnostic consistency against credentialed human scorers and solidifying the tool’s 95.39% accuracy benchmark.</p>
<p>The work precedes submission of validation data for peer-reviewed publication and parallel Class II Software as a Medical Device (SaMD) filings with the U.S. FDA (510(k)) and Health Canada. Details are in the <a href="/security/#clinical-samd">Clinical &amp; SaMD Regulatory Roadmap</a>.</p>
<p>The Aegis Sleep Scoring Tool is currently undergoing clinical validation and is restricted to pilot evaluation and investigational use. It is not yet cleared by Health Canada or the U.S. FDA for standalone clinical diagnosis.</p>`,
    related: [['Aegis Sleep Scoring Tool', '/products/sleep-scoring/'], ['Security & Regulatory Roadmap', '/security/']],
  },
  {
    path: '/news/aegisiq-live-lab-launch/',
    date: D,
    tag: 'Cybersecurity',
    title: 'Ascend Aegis Opens Live Lab Environment for AegisIQ Agentic SOC',
    short: 'AegisIQ live lab launch',
    description:
      'Security teams and investors can inspect production detection rules, RBAC-governed autonomous triage, and human-in-the-loop response drafting running on clearly labeled simulated telemetry at lab.aegisiq.ca.',
    content: `
<p><strong>Toronto, Ontario</strong> — Ascend Aegis Corporation has opened a live lab environment for <a href="/products/aegisiq/">AegisIQ</a>, its Agentic Security Operations Centre, at <a href="https://lab.aegisiq.ca/login" data-meta-event="Initiate_AegisIQLab">lab.aegisiq.ca</a>.</p>
<p>Inside the lab, security teams and investors can inspect production detection rules, RBAC-governed autonomous triage, and human-in-the-loop response drafting. All telemetry events in the lab are simulated and explicitly labeled as simulated; the detection platform, rules, orchestration layer and AI agents are the real production system.</p>
<p>Security teams can request early access and a guided walkthrough at <a href="mailto:${ORG.technicalEmail}">${ORG.technicalEmail}</a>.</p>`,
    related: [['AegisIQ Agentic SOC', '/products/aegisiq/'], ['Enterprise Security & AI Governance roadmap', '/security/#agentic-soc']],
  },
  {
    path: '/news/dual-track-regulatory-roadmap/',
    date: D,
    tag: 'Regulatory',
    title: 'Ascend Aegis Publishes Dual-Track SaMD and Agentic AI Security Roadmap',
    short: 'Dual-track regulatory roadmap',
    description:
      'New governance blueprint details 24-month execution milestones spanning ISO 13485, FDA 510(k), Health Canada Class II clearance, SOC 2 Type II, ISO/IEC 42001, and independent AI red teaming.',
    content: `
<p><strong>Toronto, Ontario</strong> — Ascend Aegis Corporation has published its dual-track <a href="/security/">Security &amp; Regulatory Roadmap</a>, a 24-month execution plan covering both of its products.</p>
<p>The clinical track follows the Software as a Medical Device (SaMD) framework: ISO 13485:2016 quality systems and IEC 62304 software lifecycle, multi-site validation and peer-reviewed publication, then parallel FDA 510(k) and Health Canada Class II submissions.</p>
<p>The enterprise track for AegisIQ moves from SOC 2 Type II and ISO/IEC 27001 through native agent guardrails to ISO/IEC 42001 AI governance, independent AI red teaming, and sovereign public-sector readiness.</p>`,
    related: [['Security & Regulatory Roadmap', '/security/'], ['Products', '/products/']],
  },
].map((a) => ({ ...a, content: a.content + BOILERPLATE }));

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
    title: 'News | Ascend Aegis Corporation',
    crumb: 'News',
    description: 'Official news releases, clinical validation milestones, product announcements, and regulatory updates from Ascend Aegis Corporation.',
    updated: NEWS[0].date,
    schema: [
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/news/#list`,
        itemListElement: NEWS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE_URL + a.path, name: a.title })),
      },
    ],
    body: () => `
${hero({ eyebrow: 'Newsroom', title: 'News &amp; Releases', lead: 'Official announcements from Ascend Aegis Corporation covering clinical validation, product launches, and regulatory milestones.' })}
<div class="wrap"><div class="press-bar">
  <span>Media &amp; Investor Inquiries: <a href="mailto:${ORG.email}" data-meta-event="Lead_InvestorInquiry">${ORG.email}</a></span>
  <span><a href="mailto:${ORG.email}?subject=Press%20kit%20request">Download Official Press Kit (.zip) <span aria-hidden="true">→</span></a> <span class="muted">(available on request while the kit is packaged)</span></span>
  <span><a href="/news/feed.xml">RSS feed</a></span>
</div></div>
${section({ body: articleList(NEWS) + `<div class="boilerplate">${BOILERPLATE}</div>` })}`,
  },
  ...NEWS.map((a) => articlePage(a, { kind: 'NewsArticle', parent: '/news/', parentLabel: 'News', related: a.related })),
];
