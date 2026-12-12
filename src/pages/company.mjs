import { hero, section, cards, steps, statusTable, faqSection, intendedUse, demoCta, contactCta, cta, prose } from '../layout.mjs';
import { SITE_URL, ORG, DEMO_URL } from '../site.mjs';

export const companyFaqs = [
  ['What does Ascend Aegis do?', 'Ascend Aegis Corporation, based in Toronto, is an agentic AI company. Its agents do the long first pass on high-stakes work and a person makes the decision. Its first product, the Aegis Sleep Scoring Tool, scores overnight sleep studies and is in validation with Canadian sleep clinics. Its second product, AegisIQ Agentic SOC, is a security operations centre run by AI agents and is running in the Aegis lab.'],
  ['What is the difference between generative and agentic AI?', 'Generative AI writes and summarises, for example a draft sleep report or an incident summary. Agentic AI carries a task through several steps, for example checking a recording for quality problems and scoring it, or gathering context on a security alert and proposing a response. In Aegis products a qualified person reviews and approves every result.'],
  ['What is AegisIQ Agentic SOC?', 'AegisIQ Agentic SOC is a security operations centre run by AI agents (SOC). Agents triage alerts, investigate cases, run threat hunts, and draft detections, response plans and reports. Any response action waits for an analyst to approve it, and every agent step is written to an audit log. It is running in our lab and security teams can request early access.'],
  ['Which medical fields does Aegis work in?', 'Sleep medicine is the first field and the only one with a product in validation. The team also has experience in cardiac image analysis and clinical image analysis, which apply to cardiology and radiology, and in the data quality and record-keeping that cell therapy manufacturing depends on. Each new field needs its own clinical partners, data and regulatory work.'],
  ['What are edge computing and mesh networking, and why does Aegis use them?', 'Edge computing means analysis runs close to where the data is created, such as inside a clinic. Mesh networking means sites and devices can connect to each other, not only to one central server. Together they are designed to let Aegis keep working when an internet connection is slow, interrupted or unavailable.'],
  ['Is the Aegis Sleep Scoring Tool approved for clinical use?', 'Not yet. The Sleep Scoring Tool is limited to validation, pilot evaluation and investigational research. Aegis is working through a Health Canada Medical Device Establishment Licence (MDEL) and FDA requirements.'],
  ['Can I try the Aegis Sleep Scoring Tool?', `Yes, with public or de-identified data. The demo at <a href="${DEMO_URL}">sleep.aaegis-ai.com</a> scores EDF studies under the AASM Manual v3. Request an access code on the demo site. See <a href="/demo/">About the demo</a>.`],
  ['Where is Ascend Aegis located?', `${ORG.address.street}, ${ORG.address.city}, ${ORG.address.region}, Canada ${ORG.address.postalCode}.`],
  ['How do I contact Aegis?', `For general enquiries, email <a href="mailto:${ORG.email}">${ORG.email}</a>. For technical questions about either product, security or validation, email <a href="mailto:${ORG.technicalEmail}">${ORG.technicalEmail}</a>.`],
];

const socFaqs = [
  ['What is an agentic SOC?', 'A security operations centre (SOC) where AI agents carry out the repetitive steps of security work: triaging alerts, gathering evidence, investigating cases and drafting responses. Analysts direct the work and make the decisions.'],
  ['Does AegisIQ Agentic SOC take actions on its own?', 'No. Agents can investigate and propose actions, but a response action only runs after an analyst approves it. Every step is recorded in the audit log.'],
  ['Is AegisIQ Agentic SOC available?', 'AegisIQ Agentic SOC is running in our lab environment. A small number of security teams can request early access.'],
  ['How does it relate to the Aegis Sleep Scoring Tool?', 'Both products use the same Aegis agent loop: watch, investigate, draft, approve, record. The Sleep Scoring Tool watches a night of sleep. AegisIQ Agentic SOC watches a network.'],
];

const securityFaqs = [
  ['Where is Aegis data hosted?', 'In a secured, SOC-certified hosting environment, with encryption and audit logging.'],
  ['Is Aegis SOC 2 or ISO 27001 certified?', 'Aegis runs in a SOC-certified environment and is working toward its own SOC 2 and ISO 27001 certification. Both are shown as planned in the roadmap on this page.'],
  ['What privacy laws does Aegis design for?', "Canada's PIPEDA, Ontario's PHIPA and the US HIPAA."],
  ['Is the Sleep Scoring Tool a licensed medical device?', 'Not yet. Aegis is preparing for a Health Canada Medical Device Establishment Licence (MDEL) and an FDA 510(k) pre-submission. Until then the Sleep Scoring Tool is limited to validation, pilot evaluation and investigational research.'],
];

const loopSteps = [
  { title: 'Watch', text: 'Agents take in the raw stream as it arrives.', sleep: 'Overnight sleep study signals', soc: 'Security alerts and logs' },
  { title: 'Investigate', text: 'Agents check quality, gather context and follow leads, step by step.', sleep: 'Signal quality checks and AASM scoring', soc: 'Alert spot-checks, case investigation, threat hunts' },
  { title: 'Draft', text: 'Generative AI writes up what was found and proposes what to do next.', sleep: 'Draft sleep report', soc: 'Draft response plan, detection or report' },
  { title: 'Approve', text: 'A qualified person reviews the draft and makes the decision.', sleep: 'Sleep physician signs off', soc: 'Analyst approves or rejects each action' },
  { title: 'Record', text: 'Every step by agents and people is kept in an audit trail.', sleep: 'Full record for regulators', soc: 'Audit log of every agent action' },
];

export default [
  {
    path: '/soc/',
    title: 'AegisIQ Agentic SOC | Agentic security operations centre',
    crumb: 'AegisIQ Agentic SOC',
    breadcrumbs: [['Products', '/sleep-tool/']],
    description:
      'AegisIQ Agentic SOC is a security operations centre run by AI agents. AI agents triage alerts, investigate cases, run threat hunts and draft detections and responses. An analyst approves every action.',
    updated: '2026-12-12',
    about: [`${SITE_URL}/soc/#product`],
    faqs: socFaqs,
    schema: [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/soc/#product`,
        name: 'AegisIQ Agentic SOC',
        applicationCategory: 'SecurityApplication',
        operatingSystem: 'Web',
        url: `${SITE_URL}/soc/`,
        description:
          'An agentic security operations centre. AI agents triage alerts, investigate cases, run threat hunts and draft detections, response plans and reports. An analyst approves every action and every step is written to an audit log. Running in the Aegis lab; early access open to security teams.',
        publisher: { '@id': `${SITE_URL}/#organization` },
        featureList: ['Alert triage', 'Case investigation', 'Response planning with approval queue', 'Threat hunting', 'Detection engineering', 'Reporting', 'Full audit log'],
      },
    ],
    body: () => `
${hero({
  eyebrow: 'Product 02 · AegisIQ Agentic SOC',
  title: 'An agentic SOC that never stops watching.',
  lead: 'AegisIQ Agentic SOC agents triage alerts, investigate cases, hunt for threats and draft the response, around the clock. Your analysts approve every action, and every step is on the record.',
  actions: [
    ['Request early access', `mailto:${ORG.email}?subject=AegisIQ%20Agentic%20SOC%20early%20access`],
    ['How it works', '#how-it-works', 'ghost'],
  ],
  aside: `<p class="pill pill-soc">Running in the Aegis lab · early access open</p>
  <ol class="flow">${['Alert', 'Spot-check', 'Case', 'Investigate', 'Propose response', 'Analyst approves', 'Audit log'].map((s) => `<li>${s}</li>`).join('')}</ol>`,
})}
${section({
  id: 'how-it-works',
  eyebrow: 'What the agents do',
  title: 'The repetitive work of a SOC, done by agents',
  intro: 'Security teams get more alerts than they can read. AegisIQ Agentic SOC gives each part of the work to an agent, so analysts spend their time on decisions instead of first-pass triage.',
  body: cards([
    { title: 'Alert triage', text: 'Agents spot-check incoming alerts, add context and separate the noise from the alerts that need a case.' },
    { title: 'Case investigation', text: 'For each case, an agent gathers evidence, follows leads step by step and writes up what it found, with notes analysts can add to.' },
    { title: 'Response planning', text: 'Agents propose response actions, such as containment steps or escalation. Each action waits in an approval queue.' },
    { title: 'Threat hunting', text: 'Analysts start a hunt from a hypothesis. Agents search across the data and return what matches, with the reasoning shown.' },
    { title: 'Detection engineering', text: 'Agents draft new detection rules from what investigations and hunts turn up, ready for an engineer to review.' },
    { title: 'Reporting', text: 'Agents draft incident and period reports. A lead reviews and approves them before they are shared.' },
  ]),
})}
${section({
  tone: 'muted',
  eyebrow: 'Human in command',
  title: 'Agents propose. Analysts decide.',
  intro: 'An agent that can act on a network has to be held to account. AegisIQ Agentic SOC is built around three guardrails.',
  body: cards([
    { title: 'Approval before action', text: 'No response action runs until an analyst approves it. Analysts can approve, reject or escalate.' },
    { title: 'Everything on the record', text: 'Every agent step, note, approval and decision is written to an audit log you can review.' },
    { title: 'Reasoning you can check', text: 'Agents show the evidence and steps behind each finding, so analysts can check the work instead of trusting it.' },
  ]),
})}
${faqSection(socFaqs, 'About AegisIQ Agentic SOC')}
${cta({
  title: 'Request early access to AegisIQ Agentic SOC',
  text: 'We are opening AegisIQ Agentic SOC to a small number of security teams who want to try it on real alert volume and help shape it.',
  actions: [['Request early access', `mailto:${ORG.email}?subject=AegisIQ%20Agentic%20SOC%20early%20access`, 'primary']],
})}`,
  },

  {
    path: '/how-it-works/',
    title: 'How Aegis agents work | The five-step agent loop',
    crumb: 'How it works',
    description:
      'Every Aegis product follows the same five steps: watch, investigate, draft, approve, record. Agentic AI does the first pass, generative AI writes it up, and a person approves every decision.',
    updated: '2026-12-12',
    body: () => `
${hero({
  eyebrow: 'The Aegis agent loop',
  title: 'Agents do the first pass. People make the call.',
  lead: 'Every Aegis product follows the same five steps. Agentic AI carries the work through its steps, and generative AI writes it up. No decision is made without a person approving it.',
})}
${section({
  eyebrow: 'Five steps',
  title: 'Watch, investigate, draft, approve, record',
  body: steps(
    loopSteps.map((s) => ({
      title: s.title,
      text: s.text,
      extra: `<dl class="split"><div class="tag-sleep"><dt>Sleep Scoring Tool</dt><dd>${s.sleep}</dd></div><div class="tag-soc"><dt>AegisIQ Agentic SOC</dt><dd>${s.soc}</dd></div></dl>`,
    }))
  ),
})}
${section({
  tone: 'muted',
  eyebrow: 'Two kinds of AI',
  title: 'Generative AI and agentic AI, working together',
  body: cards(
    [
      { title: 'Agentic AI', text: 'Carries a task through several steps, for example checking a recording for quality problems and scoring it, or gathering context on a security alert and proposing a response.' },
      { title: 'Generative AI', text: 'Writes and summarises, for example a draft sleep report or an incident summary.' },
      { title: 'A qualified person', text: 'Reviews and approves every result. A sleep physician signs off a sleep report; an analyst approves or rejects each security action.' },
    ],
    3
  ) + `<p><a class="more" href="/resources/agentic-vs-generative-ai/">Read: agentic vs generative AI <span aria-hidden="true">→</span></a></p>`,
})}
${section({
  eyebrow: 'Where AI agents struggle',
  title: 'Built for the edges',
  body: prose(`<p>AI agents struggle at the edges: noisy signals, experts who disagree, systems that lose connection, and regulators and auditors who need a full record. Aegis is designed around each of these:</p>
  <ul>
    <li><strong>Noisy signals:</strong> signal quality checks run before the model sees the data. See <a href="/our-solution/">how the Sleep Scoring Tool works</a>.</li>
    <li><strong>Experts who disagree:</strong> accuracy is measured against agreement between experts. See <a href="/clinical-validation/">clinical validation</a>.</li>
    <li><strong>Lost connections:</strong> edge computing and mesh networking. See <a href="/architecture/">architecture</a>.</li>
    <li><strong>A full record:</strong> every agent and human step goes to an audit trail. See <a href="/security-compliance/">security &amp; compliance</a>.</li>
  </ul>`),
})}
${demoCta()}`,
  },

  {
    path: '/architecture/',
    title: 'Edge and mesh architecture | Ascend Aegis',
    crumb: 'Architecture',
    breadcrumbs: [['Company', '/about/']],
    description:
      'Aegis agents use edge computing and mesh networking so they can keep working in clinics and on networks when an internet connection is slow, interrupted or lost.',
    updated: '2026-12-12',
    body: () => `
${hero({
  eyebrow: 'Architecture',
  title: 'Built to keep working when networks and conditions fail',
  lead: 'Many AI tools depend on a constant connection to one central server. Aegis agents are designed around two ideas instead, so they can keep watch in a clinic or on a network when the connection is poor.',
})}
${section({
  eyebrow: 'Two ideas',
  title: 'Edge computing and mesh networking',
  body: cards(
    [
      { title: 'Edge computing', text: 'Agents run close to where the data is created, such as inside a clinic or a customer network, and not only in a remote data centre.' },
      { title: 'Mesh networking', text: 'Sites and devices can connect to each other, not just to one central point, so data has more than one route.' },
    ],
    2
  ),
})}
${section({
  tone: 'muted',
  eyebrow: 'Design goals',
  title: 'What the architecture is for',
  body: `<div class="split-2">
  ${prose(`<ul>
    <li>Work continues when an internet connection is slow or lost.</li>
    <li>No single point of failure for the whole network.</li>
    <li>Suited to remote clinics, regional hospitals and areas with unreliable infrastructure.</li>
  </ul>`)}
  <figure class="mesh">
    <svg viewBox="0 0 320 220" role="img" aria-labelledby="mesh-t">
      <title id="mesh-t">Five clinic sites connected to each other in a mesh, with the link to the central cloud down</title>
      <g stroke="#9fb3cc" stroke-width="1.5"><line x1="60" y1="120" x2="160" y2="180"/><line x1="160" y1="180" x2="260" y2="120"/><line x1="60" y1="120" x2="110" y2="80"/><line x1="110" y1="80" x2="210" y2="80"/><line x1="210" y1="80" x2="260" y2="120"/><line x1="110" y1="80" x2="160" y2="180"/><line x1="210" y1="80" x2="160" y2="180"/></g>
      <line x1="160" y1="22" x2="160" y2="70" stroke="#e40014" stroke-width="1.5" stroke-dasharray="4 4"/>
      <rect x="110" y="6" width="100" height="22" rx="11" fill="#0a2254"/><text x="160" y="21" fill="#fff" font-size="10" text-anchor="middle">Central cloud</text>
      <text x="168" y="50" fill="#e40014" font-size="9">link down</text>
      <g fill="#166fb8">${[[60, 120, 'A'], [110, 80, 'B'], [210, 80, 'C'], [260, 120, 'D'], [160, 180, 'E']].map(([x, y, l]) => `<circle cx="${x}" cy="${y}" r="14"/><text x="${x}" y="${y + 4}" fill="#fff" font-size="10" text-anchor="middle">${l}</text>`).join('')}</g>
    </svg>
    <figcaption>If the link to the central cloud is lost, clinic sites stay connected to each other and keep processing studies.</figcaption>
  </figure></div>`,
})}
${section({
  eyebrow: 'In practice',
  title: 'What it means for each product',
  body: cards(
    [
      { title: 'Aegis Sleep Scoring Tool', href: '/our-solution/', text: 'Analysis can run close to the clinic, and sites can connect to each other as well as to the central cloud. The goal is that scoring continues when an internet connection is slow or lost.', cta: 'How the Sleep Scoring Tool works' },
      { title: 'Security & compliance', href: '/security-compliance/', text: 'The edge and mesh architecture is designed so that processing can continue when a connection to the central cloud is slow or lost, with audit trails at each stage.', cta: 'Security details' },
    ],
    2
  ) + `<p><a class="more" href="/resources/edge-computing-and-mesh-networking/">Read: edge computing and mesh networking explained <span aria-hidden="true">→</span></a></p>`,
})}
${contactCta()}`,
  },

  {
    path: '/security-compliance/',
    title: 'Security & Compliance | Ascend Aegis',
    crumb: 'Security & compliance',
    description:
      'Aegis runs in a secured, SOC-certified environment and is working toward SOC 2 and ISO 27001, Health Canada MDEL and FDA requirements.',
    updated: '2026-12-12',
    faqs: securityFaqs,
    body: () => `
${hero({
  eyebrow: 'Security & compliance',
  title: 'Trust, security and regulatory status',
  lead: 'We build a security operations product, so we hold ourselves to the same standard. Patient data is handled in a secured, SOC-certified environment, and Aegis is working toward its own SOC 2 and ISO 27001 certification and toward medical device licensing.',
  actions: [[`Security questions: ${ORG.technicalEmail}`, `mailto:${ORG.technicalEmail}?subject=Security%20and%20compliance%20question`]],
})}
${section({
  eyebrow: 'Controls',
  title: 'How Aegis protects data',
  body: cards(
    [
      { title: 'Secured, SOC-certified hosting', text: 'Aegis systems run in a hosting environment that holds SOC certification. Access is controlled, activity is logged, and data is encrypted.' },
      { title: 'Patient privacy first', text: 'Aegis is built to support the requirements of PIPEDA in Canada, PHIPA in Ontario and HIPAA in the United States.' },
      { title: 'Audit trails', text: 'Each processing stage records what was done to a study, so a result can be traced back to the original recording.' },
      { title: 'Designed for disruption', text: 'The <a href="/architecture/">edge and mesh architecture</a> is designed so that processing can continue when a connection to the central cloud is slow or lost.' },
    ],
    4
  ),
})}
${section({
  tone: 'muted',
  eyebrow: 'Roadmap',
  title: 'Certification and regulatory status',
  body:
    statusTable([
      ['Secured data infrastructure', 'Encrypted data routing, audit logging and token-based authentication.', 'Active'],
      ['SOC-certified hosting environment', 'The environment where Aegis systems and data run.', 'In place'],
      ['Health Canada MDEL', 'Preparing procedures for a Medical Device Establishment Licence.', 'In progress'],
      ['FDA 510(k) pre-submission', 'Compiling software-as-a-medical-device documentation and starting pre-submission discussions.', 'Scheduled'],
      ['Aegis SOC 2', "Aegis's own SOC 2 certification.", 'Planned'],
      ['Aegis ISO 27001', "Aegis's own information security management certification.", 'Planned'],
    ]) + intendedUse(),
})}
${faqSection(securityFaqs, 'Security and compliance questions')}
${cta({
  title: 'Security and compliance enquiries',
  text: 'Hospital IT, privacy and procurement teams can request documentation and ask questions.',
  actions: [[`Email ${ORG.technicalEmail}`, `mailto:${ORG.technicalEmail}?subject=Security%20and%20compliance%20question`, 'primary']],
})}`,
  },

  {
    path: '/vision/',
    title: 'Our vision | Ascend Aegis',
    crumb: 'Vision',
    breadcrumbs: [['Company', '/about/']],
    description:
      "AI that expands access to expert diagnostics, wherever they're needed. Ascend Aegis is building an intelligent diagnostic platform beyond sleep medicine.",
    updated: '2026-12-12',
    body: () => `
${hero({
  eyebrow: 'Our vision',
  title: "AI that expands access to expert diagnostics, wherever they're needed.",
  lead: "Today's healthcare AI is largely built for a single specialty, a single workflow, or a single clinical environment. Our vision is different.",
})}
${section({
  body: prose(`<p>We are building an intelligent diagnostic platform capable of supporting clinicians across medical disciplines, extending high-quality diagnostic capabilities beyond traditional healthcare settings and into the places where expertise is hardest to access.</p>`),
})}
${section({
  tone: 'muted',
  eyebrow: 'Built on a foundation',
  title: 'Start with what already exists.',
  body: prose(`<p>Today, Ascend Aegis is transforming sleep diagnostics by automating complex scoring workflows, reducing turnaround times, and helping clinics deliver care more efficiently.</p><p>Tomorrow, the same platform can support far more.</p>`),
})}
${section({
  eyebrow: 'One platform. Many applications.',
  title: 'Rather than isolated solutions, a unified platform.',
  body: prose(`<p>Rather than developing isolated AI solutions for individual specialties, our vision is a unified platform that continuously learns, adapts, and expands.</p><p>As new diagnostic capabilities are added, healthcare organizations gain access to an increasingly comprehensive ecosystem without replacing existing infrastructure.</p>`),
})}
${section({
  tone: 'muted',
  eyebrow: 'Looking ahead',
  title: 'Expert diagnostics, wherever care is delivered.',
  body: prose(`<p>We envision a future where expert diagnostic insight is available regardless of geography, infrastructure, or clinical specialty.</p><p>By combining scalable cloud infrastructure, responsible artificial intelligence, and clinician-centred design, Ascend Aegis aims to help make high-quality diagnostics more accessible, more efficient, and available wherever care is delivered.</p>`),
})}
${contactCta()}`,
  },

  {
    path: '/about/',
    type: 'AboutPage',
    title: 'About Ascend Aegis | Agentic AI company in Toronto',
    crumb: 'About',
    description:
      'Ascend Aegis Corporation is a Toronto agentic AI company. The team brings clinical medicine, medical AI research, data integrity and product delivery experience to high-stakes work.',
    updated: '2026-12-12',
    body: () => `
${hero({
  eyebrow: 'About Aegis',
  title: 'AI agents that keep watch',
  lead: 'Ascend Aegis Corporation is an agentic AI company in Toronto. Our agents do the long first pass on high-stakes work, and a person makes the decision.',
  aside: `<dl class="facts">
    <div><dt>Legal name</dt><dd>${ORG.name}</dd></div>
    <div><dt>Headquarters</dt><dd>${ORG.address.street}, ${ORG.address.city}, ${ORG.address.region}</dd></div>
    <div><dt>Products</dt><dd><a href="/sleep-tool/">Aegis Sleep Scoring Tool</a>, <a href="/soc/">AegisIQ Agentic SOC</a></dd></div>
    <div><dt>Clinical partner</dt><dd><a href="${ORG.partner.url}" rel="noopener">${ORG.partner.name}</a></dd></div>
  </dl>`,
})}
${section({
  eyebrow: 'Expertise',
  title: 'What the Aegis team knows',
  intro: 'AI agents struggle at the edges: noisy signals, experts who disagree, systems that lose connection, and regulators and auditors who need a full record. The team has worked on each of these.',
  body: cards(
    [
      { title: 'Clinical medicine', text: 'Specialists certified in internal medicine, intensive care and sleep medicine, with more than 30 years of practice, hospital program leadership and clinical research that uses AI.' },
      { title: 'Medical AI research', text: 'Peer-reviewed work in clinical image analysis, including models that outline heart structures in ultrasound and estimate ejection fraction. Current work applies time-aware models to recordings such as sleep studies.' },
      { title: 'Data integrity and resilience', text: 'Experience cleaning interference out of national weather radar data and implementing a national emergency alerting standard. Both are systems that must stay accurate and available under pressure, with audit trails behind them.' },
      { title: 'Product delivery', text: 'Founders who have built, shipped and sold software, hired and trained engineers, and taken products from concept to deployment in regulated sectors.' },
    ],
    2
  ),
})}
${section({
  tone: 'muted',
  eyebrow: 'How we work',
  title: 'A person approves every decision',
  body: prose(`<p>Every Aegis product follows the same <a href="/how-it-works/">five-step agent loop</a>: watch, investigate, draft, approve, record. Agents carry the work through its steps and generative AI writes it up, but a qualified person, a sleep physician or a security analyst, makes every decision, and each step is kept in an audit trail.</p>`),
})}
${section({
  eyebrow: 'More about Aegis',
  title: 'Keep reading',
  body: cards([
    { title: 'Vision', href: '/vision/', text: 'An intelligent diagnostic platform beyond sleep medicine.', cta: 'Our vision' },
    { title: 'Architecture', href: '/architecture/', text: 'Edge computing and mesh networking for unreliable connections.', cta: 'Read more' },
    { title: 'News', href: '/news/', text: 'Product, validation and company updates.', cta: 'Latest news' },
  ]),
})}
${contactCta()}`,
  },

  {
    path: '/investors/',
    title: 'Investors | Ascend Aegis',
    crumb: 'Investors',
    breadcrumbs: [['Company', '/about/']],
    description:
      'Information for investors in Ascend Aegis, the Toronto agentic AI company behind the Aegis Sleep Scoring Tool and AegisIQ Agentic SOC. Request materials and validation data.',
    updated: '2026-12-12',
    body: () => `
${hero({
  eyebrow: 'Investors',
  title: 'Investing in Ascend Aegis',
  lead: 'Aegis builds agentic AI for high-stakes work, starting with sleep medicine and security operations. Investors and prospective investors can request materials directly from the team.',
  actions: [[`Email ${ORG.email}`, `mailto:${ORG.email}?subject=Investor%20enquiry`]],
})}
${section({
  eyebrow: 'At a glance',
  title: 'Where Aegis stands',
  body: statusTable([
    ['Aegis Sleep Scoring Tool', 'Clinical validation with Canadian sleep centres; 4,000 patient files ingested for training.', 'In validation'],
    ['Sleep Scoring Tool demo', `Public demo at <a href="${DEMO_URL}">sleep.aaegis-ai.com</a> with clinical partner ${ORG.partner.name}.`, 'Live'],
    ['Regulatory', 'Health Canada MDEL in progress; FDA 510(k) pre-submission scheduled.', 'In progress'],
    ['AegisIQ Agentic SOC', 'Agentic security operations centre running in the Aegis lab.', 'Early access'],
  ]),
})}
${section({
  tone: 'muted',
  eyebrow: 'Materials',
  title: 'What we share on request',
  body: prose(`<p>Validation results are shared with clinics, partners and investors together with the study design behind them. Technical documentation is available from <a href="mailto:${ORG.technicalEmail}">${ORG.technicalEmail}</a>.</p>`),
})}
${contactCta('Investor enquiry')}`,
  },

  {
    path: '/contact/',
    type: 'ContactPage',
    title: 'Contact Ascend Aegis',
    crumb: 'Contact',
    breadcrumbs: [['Company', '/about/']],
    description:
      'Contact Ascend Aegis in Toronto. General enquiries: info@aaegis-ai.com. Technical, security and validation questions: technical@aaegis-ai.com.',
    updated: '2026-12-12',
    body: () => `
${hero({
  eyebrow: 'Contact',
  title: 'Talk to Aegis',
  lead: 'Sleep clinics, security teams interested in early access to AegisIQ Agentic SOC, investors and collaborators can write to us directly.',
})}
${section({
  body: cards([
    { title: 'General enquiries', text: `<a href="mailto:${ORG.email}?subject=Enquiry%20about%20Aegis">${ORG.email}</a><br>Partnerships, investors, press and everything else.` },
    { title: 'Technical, security and validation', text: `<a href="mailto:${ORG.technicalEmail}">${ORG.technicalEmail}</a><br>Integration, data formats, security documentation and validation material.` },
    { title: 'Sleep clinic demos', text: `<a href="mailto:${ORG.email}?subject=Demo%20request%20from%20a%20sleep%20clinic">Request a clinic demo</a><br>Or try the <a href="/demo/">online demo</a> with de-identified data.` },
    { title: 'AegisIQ Agentic SOC early access', text: `<a href="mailto:${ORG.email}?subject=AegisIQ%20Agentic%20SOC%20early%20access">Request early access</a><br>For security teams with real alert volume.` },
    { title: 'Office', text: `<address>${ORG.name}<br>${ORG.address.street}<br>${ORG.address.city}, ${ORG.address.region}, Canada ${ORG.address.postalCode}</address>` },
  ]),
})}
${demoCta()}`,
  },

  {
    path: '/faq/',
    title: 'FAQ | Common questions about Ascend Aegis',
    crumb: 'FAQ',
    breadcrumbs: [['Resources', '/resources/']],
    description:
      'Answers to common questions about Ascend Aegis, the Aegis Sleep Scoring Tool, AegisIQ Agentic SOC, agentic AI, edge computing, regulatory status and how to contact the team.',
    updated: '2026-12-12',
    faqs: companyFaqs,
    body: () => `
${hero({ eyebrow: 'FAQ', title: 'Common questions about Aegis', lead: 'Short answers to the questions we hear most. Each product page has its own questions too.' })}
${faqSection(companyFaqs, 'Company questions', 'Aegis')}
${section({
  tone: 'muted',
  title: 'More questions by topic',
  body: cards(
    [
      { title: 'Sleep Scoring Tool', href: '/sleep-tool/#faq', cta: 'Sleep Scoring Tool questions' },
      { title: 'Demo', href: '/demo/#faq', cta: 'Demo questions' },
      { title: 'Validation', href: '/clinical-validation/#faq', cta: 'Validation questions' },
      { title: 'AegisIQ Agentic SOC', href: '/soc/#faq', cta: 'SOC questions' },
    ],
    4
  ),
})}
${contactCta()}`,
  },
];
