import { hero, section, cards, contactCta, link, isExt } from '../layout.mjs';
import { articlePage } from '../article.mjs';
import { SITE_URL, ORG, DEMO_URL, LAB_URL } from '../site.mjs';

const D = '2026-12-12';

export const GUIDES = [
  {
    path: '/resources/what-is-sleep-study-scoring/',
    date: D,
    kicker: 'Guide · Sleep medicine',
    title: 'What is sleep study scoring?',
    short: 'What is sleep study scoring?',
    description:
      'A plain-language guide to polysomnography (PSG) scoring: 30-second epochs, the five AASM sleep stages, the signals used, the events scored and why scoring by hand takes hours.',
    keywords: ['sleep study scoring', 'polysomnography', 'PSG', 'AASM', 'sleep stages', 'epoch'],
    summary: [
      'A sleep study (polysomnography, PSG) records brain activity, eye movement, muscle tone, heart rhythm and breathing through the night.',
      'Scoring divides the night into 30-second epochs and labels each as W, N1, N2, N3 or REM following AASM rules.',
      'Scorers also mark respiratory events, desaturations, arousals and leg movements.',
      'A full night is around a thousand epochs, and scoring by hand can take a technologist hours.',
    ],
    content: `
<h2>What a sleep study records</h2>
<p>An in-lab sleep study, or polysomnography (PSG), records many signals at once through the night:</p>
<ul>
<li><strong>EEG</strong> (electroencephalography): brain activity, the main signal for sleep staging.</li>
<li><strong>EOG</strong> (electrooculography): eye movement, which helps identify REM sleep.</li>
<li><strong>EMG</strong> (electromyography): chin and leg muscle tone, used for REM, arousals and leg movements.</li>
<li><strong>ECG</strong>: heart rhythm.</li>
<li><strong>Respiratory signals</strong>: airflow, breathing effort and blood oxygen saturation (SpO2).</li>
</ul>
<h2>Epochs and sleep stages</h2>
<p>Scoring divides the recording into 30-second segments called epochs. Each epoch is labelled with one stage under the American Academy of Sleep Medicine (AASM) scoring manual:</p>
<ul>
<li><strong>W</strong>: wake.</li>
<li><strong>N1</strong>: light sleep, the transition from wake.</li>
<li><strong>N2</strong>: light sleep marked by features such as sleep spindles and K-complexes.</li>
<li><strong>N3</strong>: deep, slow-wave sleep.</li>
<li><strong>R</strong>: REM sleep, with rapid eye movements and low muscle tone.</li>
</ul>
<p>An eight-hour night contains around 960 epochs. Because each stage depends on what came before it, scorers read the night as a sequence, not as isolated segments.</p>
<h2>Events that are scored</h2>
<p>Beyond staging, scorers mark apneas and hypopneas (pauses and reductions in breathing), oxygen desaturations, arousals (brief shifts toward wakefulness) and periodic leg movements. These feed summary measures such as the <a href="/resources/ahi-3-vs-4-percent-rule/">apnea-hypopnea index (AHI)</a>.</p>
<h2>Why scoring is slow and variable</h2>
<p>Done by hand, scoring a full night can take a trained technologist hours. Two expert scorers also do not agree on every epoch, because staging involves judgement. A consistent automated first draft, reviewed by clinical staff and signed off by a physician, is the approach the <a href="/products/sleep-scoring/">Aegis Sleep Scoring Tool</a> takes.</p>`,
    related: [['How the Aegis Sleep Scoring Tool works', '/products/sleep-scoring/'], ['Evaluate the Sleep Scoring Tool', '/products/sleep-scoring/#evaluate'], ['Glossary', '/resources/glossary/']],
  },
  {
    path: '/resources/ahi-3-vs-4-percent-rule/',
    date: D,
    kicker: 'Guide · Sleep medicine',
    title: 'AHI explained: the 3% vs 4% hypopnea rule',
    short: 'AHI and the 3% vs 4% rule',
    description:
      'What the apnea-hypopnea index (AHI) and oxygen desaturation index (ODI) measure, how AASM rule 1A (3% or arousal) and rule 1B (4%) define a hypopnea differently, and why the choice changes the number.',
    keywords: ['AHI', 'apnea-hypopnea index', 'hypopnea rule', '3% rule', '4% rule', 'ODI', 'AASM'],
    summary: [
      'AHI is the number of apneas and hypopneas per hour of sleep.',
      'The AASM recommended rule (1A) counts a hypopnea with a 3% desaturation or an arousal; the acceptable rule (1B), used by CMS in the US, needs a 4% desaturation.',
      'The 3% or arousal rule counts more events, so the same night can give a higher AHI.',
      'The Aegis Sleep Scoring Tool demo reports both and lets you choose the headline number.',
    ],
    content: `
<h2>What AHI measures</h2>
<p>The apnea-hypopnea index (AHI) is the number of apneas plus hypopneas per hour of sleep. It is the main summary measure for sleep-disordered breathing. In adults, an AHI under 5 is generally considered normal, 5 to under 15 mild, 15 to under 30 moderate, and 30 or more severe.</p>
<h2>Apneas and hypopneas</h2>
<p>An <strong>apnea</strong> is a near-complete stop in airflow (a drop of 90% or more) lasting at least 10 seconds. Apneas are classed as obstructive, central or mixed depending on whether breathing effort continues.</p>
<p>A <strong>hypopnea</strong> is a partial reduction in airflow (a drop of 30% or more) lasting at least 10 seconds that is linked to a fall in blood oxygen or an arousal. How that link is defined is where the two rules differ.</p>
<h2>Rule 1A: 3% or arousal</h2>
<p>The AASM recommended rule counts a hypopnea when the airflow reduction comes with a desaturation of at least 3% or ends in an arousal.</p>
<h2>Rule 1B: 4%</h2>
<p>The acceptable rule counts a hypopnea only when the airflow reduction comes with a desaturation of at least 4%. Arousals alone do not qualify. This is the definition used by the US Centers for Medicare &amp; Medicaid Services (CMS).</p>
<h2>Why the choice matters</h2>
<p>Because rule 1A also counts events with smaller desaturations and events that end in an arousal, it usually finds more hypopneas than rule 1B. The same night can therefore have a higher AHI under the 3% or arousal rule. A report should always say which rule was used.</p>
<h2>ODI</h2>
<p>The oxygen desaturation index (ODI) counts drops in blood oxygen of a set size (commonly 3% or 4%) per hour, whether or not a breathing event is scored.</p>
<h2>How the Aegis demo handles it</h2>
<p>The <a href="/products/sleep-scoring/#evaluate">Aegis Sleep Scoring Tool demo</a> always reports AHI and ODI under both the 3% and 4% rules. You choose which one is shown as the headline AHI.</p>`,
    related: [['What is sleep study scoring?', '/resources/what-is-sleep-study-scoring/'], ['Evaluate the Sleep Scoring Tool', '/products/sleep-scoring/#evaluate'], ['Clinical validation', '/products/sleep-scoring/#clinical-validation']],
  },
  {
    path: '/resources/agentic-vs-generative-ai/',
    date: D,
    kicker: 'Guide · AI',
    title: 'Agentic AI vs generative AI: what is the difference?',
    short: 'Agentic vs generative AI',
    description:
      'Generative AI writes and summarises. Agentic AI carries a task through several steps. How the two work together in high-stakes settings, and why a person should approve every decision.',
    keywords: ['agentic AI', 'generative AI', 'AI agents', 'human in the loop'],
    summary: [
      'Generative AI produces content: text, summaries, drafts.',
      'Agentic AI pursues a goal across several steps, choosing what to check or do next.',
      'In high-stakes work the two combine: agents do the first pass, generative AI writes it up, and a qualified person decides.',
    ],
    content: `
<h2>Generative AI</h2>
<p>Generative AI writes and summarises. Given an input, it produces content: a draft sleep report, an incident summary, an explanation of a finding. It answers a request; it does not decide what to do next.</p>
<h2>Agentic AI</h2>
<p>Agentic AI carries a task through several steps toward a goal. It decides which step comes next, gathers what it needs and follows leads. Examples include checking a sleep recording for quality problems and then scoring it, or gathering context on a security alert, investigating it and proposing a response.</p>
<h2>How they work together</h2>
<p>In Aegis products, agentic AI carries the work through its steps and generative AI writes it up. Both follow the same <a href="/#agent-loop">five-step agent loop</a>: watch, investigate, draft, approve, record.</p>
<h2>Why a person approves every decision</h2>
<p>An agent that can act, on a patient's record or on a network, has to be held to account. In Aegis products a qualified person reviews and approves every result: a sleep physician signs off a sleep report, and an analyst approves or rejects every security action. Every step by agents and people is kept in an audit trail.</p>`,
    related: [['The five-step agent loop', '/#agent-loop'], ['What is an agentic SOC?', '/resources/what-is-an-agentic-soc/']],
  },
  {
    path: '/resources/what-is-an-agentic-soc/',
    date: D,
    kicker: 'Guide · Security',
    title: 'What is an agentic SOC?',
    short: 'What is an agentic SOC?',
    description:
      'An agentic security operations centre uses AI agents for the repetitive steps of security work: alert triage, investigation, threat hunting, detection engineering and reporting, with analysts approving every action.',
    keywords: ['agentic SOC', 'security operations centre', 'AI SOC', 'alert triage', 'threat hunting'],
    summary: [
      'A security operations centre (SOC) monitors, investigates and responds to security alerts.',
      'In an agentic SOC, AI agents do the repetitive first-pass work.',
      'Guardrails matter: approval before action, a full audit log and reasoning analysts can check.',
    ],
    content: `
<h2>The problem</h2>
<p>Security teams get more alerts than they can read. Much of an analyst's day goes to first-pass triage: deciding which alerts are noise and which need a case.</p>
<h2>What agents do in an agentic SOC</h2>
<ul>
<li><strong>Alert triage:</strong> spot-check incoming alerts, add context and separate noise from alerts that need a case.</li>
<li><strong>Case investigation:</strong> gather evidence, follow leads step by step and write up what was found.</li>
<li><strong>Response planning:</strong> propose containment or escalation steps, each waiting for approval.</li>
<li><strong>Threat hunting:</strong> search across the data from an analyst's hypothesis and return matches with the reasoning shown.</li>
<li><strong>Detection engineering:</strong> draft new detection rules from what investigations and hunts turn up.</li>
<li><strong>Reporting:</strong> draft incident and period reports for a lead to approve.</li>
</ul>
<h2>Guardrails</h2>
<p>An agent that can act on a network has to be held to account. Three guardrails make that practical: no response action runs until an analyst approves it; every agent step, note, approval and decision is written to an audit log; and agents show the evidence behind each finding so analysts can check the work instead of trusting it.</p>
<h2>AegisIQ Agentic SOC</h2>
<p><a href="/products/aegisiq/">AegisIQ Agentic SOC</a> is built around these guardrails. It is running in the Aegis lab, and security teams can request early access.</p>`,
    related: [['AegisIQ Agentic SOC', '/products/aegisiq/'], ['Agentic vs generative AI', '/resources/agentic-vs-generative-ai/']],
  },
  {
    path: '/resources/edge-computing-and-mesh-networking/',
    date: D,
    kicker: 'Guide · Architecture',
    title: 'Edge computing and mesh networking, explained',
    short: 'Edge computing and mesh networking',
    description:
      'What edge computing and mesh networking mean, and why AI systems for clinics and security operations are designed to keep working when an internet connection is slow, interrupted or lost.',
    keywords: ['edge computing', 'mesh networking', 'resilience', 'healthcare AI'],
    summary: [
      'Edge computing runs analysis close to where data is created, such as inside a clinic.',
      'Mesh networking lets sites connect to each other, not only to one central server.',
      'Together they remove the single point of failure of a cloud-only design.',
    ],
    content: `
<h2>Edge computing</h2>
<p>Edge computing means analysis runs close to where the data is created, such as inside a clinic or a customer network, and not only in a remote data centre. Data does not have to make a round trip to the cloud before work can start.</p>
<h2>Mesh networking</h2>
<p>Mesh networking means sites and devices can connect to each other, not only to one central point, so data has more than one route.</p>
<h2>Why use them together</h2>
<p>Many AI tools depend on a constant connection to one central server. If that link is slow or lost, the work stops. With edge computing and mesh networking, if the link to the central cloud is lost, clinic sites can stay connected to each other and keep processing studies. The design goals are that work continues when a connection is slow or lost, that there is no single point of failure for the whole network, and that the system suits remote clinics, regional hospitals and areas with unreliable infrastructure.</p>
<p>Read how Aegis applies this in its <a href="/#edges">architecture</a>.</p>`,
    related: [['Built for the edges', '/#edges'], ['Security & Regulatory Roadmap', '/security/']],
  },
];

const GLOSSARY = [
  ['AASM', 'The American Academy of Sleep Medicine, which publishes the scoring manual used to score sleep studies.'],
  ['AHI (apnea-hypopnea index)', 'The number of apneas and hypopneas per hour of sleep. See <a href="/resources/ahi-3-vs-4-percent-rule/">AHI explained</a>.'],
  ['Agentic AI', 'AI that carries a task through several steps toward a goal, deciding what to check or do next.'],
  ['Apnea', 'A near-complete stop in airflow lasting at least 10 seconds; obstructive, central or mixed.'],
  ['Arousal', 'An abrupt shift in EEG frequency of 3 seconds or more after at least 10 seconds of sleep.'],
  ['Audit trail', 'A record of every step taken by agents and people, so a result can be traced back to its source.'],
  ['EDF / EDF+', 'European Data Format, a standard file format for storing polysomnography and other physiological recordings.'],
  ['Edge computing', 'Running analysis close to where data is created, such as inside a clinic.'],
  ['EEG, EOG, EMG, ECG', 'Recordings of brain activity, eye movement, muscle tone and heart rhythm.'],
  ['Epoch', 'A 30-second segment of a sleep recording, the unit that receives one sleep stage label.'],
  ['FDA 510(k)', 'A US premarket submission showing a medical device is substantially equivalent to a legally marketed device.'],
  ['Generative AI', 'AI that writes and summarises, such as a draft report.'],
  ['Hypopnea', 'A partial reduction in airflow lasting at least 10 seconds, linked to a desaturation or an arousal.'],
  ['MDEL', 'Medical Device Establishment Licence, issued by Health Canada.'],
  ['Mesh networking', 'A network design where sites connect to each other, not only to a central server.'],
  ['ODI (oxygen desaturation index)', 'The number of blood-oxygen drops of a set size (such as 3% or 4%) per hour.'],
  ['PSG (polysomnography)', 'An overnight sleep study that records many physiological signals at once.'],
  ['RML', 'The Sleepware scoring file format that holds a technologist\'s scored events for a study.'],
  ['SOC (security operations centre)', 'A team and set of tools that monitor, investigate and respond to security alerts.'],
  ['RBAC (role-based access control)', 'Permissions tied to a user\'s role. AegisIQ agents act only with the permissions of the analyst who invoked them.'],
  ['HITL (human-in-the-loop)', 'A design where a qualified person must approve an AI system\'s output or action before it takes effect.'],
  ['ISO 13485', 'The international standard for quality management systems for medical device makers.'],
  ['ISO/IEC 42001', 'The international standard for an artificial intelligence management system (AIMS), covering governance of AI lifecycle risk.'],
  ['SaMD (Software as a Medical Device)', 'Software intended for a medical purpose that is itself the medical device, regulated by bodies such as the FDA and Health Canada.'],
  ['SOC 2', 'An independent audit report on a service organisation\'s controls for security, availability and confidentiality. Type II covers how controls operated over a period.'],
  ['ZDR (zero data retention)', 'An arrangement in which an AI model provider does not store prompts or outputs, so customer data is never used for training.'],
  ['Sleep stages', 'Wake (W), N1, N2, N3 (slow-wave or deep sleep) and REM (R).'],
];

const soon = (kicker, title, text) => ({ cat: kicker.split(' · ')[0], kicker, title, text, soon: true });

const RESOURCES = [
  soon('Blog · Clinical AI', 'Why Clinical Diagnostics Need Agentic Workflows—Not Chatbot Wrappers', 'How separating multi-step signal verification from generative report drafting eliminates silent failure modes in regulated healthcare.'),
  soon('Blog · Clinical Ethics', 'The 3% vs. 4% Hypopnea Threshold: Clinical Impact and Diagnostic Responsibility', 'Why scoring rule definitions matter for patient access to care—and how transparent AI scoring preserves clinician judgment.'),
  soon('Blog · Security Engineering', 'Designing Autonomous SOC Agents That Cannot Escalate Privileges', 'Practical architectural patterns for RBAC inheritance, prompt-injection defense, and verifiable kill switches in live SOC environments.'),
  soon('Use Case · Sleep Medicine', 'Reducing Overnight PSG Scoring Bottlenecks in Multi-Site Sleep Clinics', 'Automating epoch-level AASM staging and draft report generation so registered technologists and physicians focus on complex borderline cases and final sign-off.'),
  soon('Use Case · Enterprise SOC', 'Eliminating Overnight Alert Fatigue with Gated Agentic Triage', 'Deploying read-only investigation agents to correlate telemetry and draft containment plans before human analysts authorize response actions.'),
  soon('Use Case · Edge Operations', 'Maintaining Diagnostic Continuity in Low-Connectivity & Remote Clinics', 'Applying edge computing and mesh networking principles to keep clinical workflows resilient when cloud bandwidth degrades.'),
  ...[
    ['What Is Sleep Study Scoring? A Technical Primer on Polysomnography (PSG)', '/resources/what-is-sleep-study-scoring/'],
    ['AHI Explained: Understanding the AASM 3% vs. CMS 4% Hypopnea Scoring Rule', '/resources/ahi-3-vs-4-percent-rule/'],
    ['Agentic AI vs. Generative AI: Operational Differences in Regulated Industries', '/resources/agentic-vs-generative-ai/'],
    ['What Is an Agentic SOC? Architecture, HITL Gates, and Audit Trails Explained', '/resources/what-is-an-agentic-soc/'],
    ['Edge Computing & Mesh Networking for Clinical and Security Resilience', '/resources/edge-computing-and-mesh-networking/'],
  ].map(([title, href]) => ({ cat: 'Guide', kicker: 'Guide', title, href, text: GUIDES.find((g) => g.path === href).description, cta: 'Read the guide' })),
  { cat: 'Docs', kicker: 'Docs · Sleep Demo Quickstart', title: 'Testing the Aegis Sleep Scoring Tool at sleep.aaegis-ai.com', text: 'EDF format and de-identification guide.', href: DEMO_URL, cta: 'Open Demo', ev: 'Initiate_SleepDemo' },
  { cat: 'Docs', kicker: 'Docs · AegisIQ Lab Guide', title: 'Navigating the Live AegisIQ Lab', text: 'Simulated telemetry labels, rules and agent trace inspection.', href: LAB_URL, cta: 'Open Lab', ev: 'Initiate_AegisIQLab' },
  { cat: 'Docs', kicker: 'Docs · Clinical Integration Overview', title: 'EDF Ingestion, Audit Traceability, and HL7/FHIR Exchange Specifications', text: 'Available to clinical partners and diligence teams on request.', href: `mailto:${ORG.technicalEmail}?subject=Clinical%20integration%20overview`, cta: 'Request the overview', ev: 'Lead_TechnicalInquiry' },
  { cat: 'Docs', kicker: 'Docs · Technical Glossary & FAQ', title: 'Definitions for AASM, AHI, ODI, SaMD, ISO 13485, SOC 2, ZDR, HITL, RBAC, and ISO/IEC 42001', text: 'Plain-language definitions of the terms used across this site.', href: '/resources/glossary/', cta: 'Open the glossary' },
  { cat: 'Docs', kicker: 'Docs · Machine-Readable Index', title: 'AI Assistant & Crawler Directory (/llms.txt)', text: 'A plain-text map of this site for language models and AI assistants.', href: '/llms.txt', cta: 'View llms.txt' },
];

const CATS = [['all', 'All'], ['blogs', 'Blogs', 'Blog'], ['use-cases', 'Use Cases', 'Use Case'], ['guides', 'Guides', 'Guide'], ['docs', 'Docs', 'Docs']];
const slugOf = (cat) => CATS.find((c) => c[2] === cat)[0];

const resourceCard = (r) => `
  <article class="card resource-card" data-category="${slugOf(r.cat)}">
    <p class="kicker">${r.kicker}${r.soon ? ' <span class="soon">Coming soon</span>' : ''}</p>
    <h3>${r.href ? link(r.title, r.href, r.ev) : r.title}</h3>
    <p>${r.text}</p>
    ${r.cta ? `<p class="card-cta">${link(`${r.cta}${isExt(r.href) ? '' : ' <span aria-hidden="true">→</span>'}`, r.href, r.ev)}</p>` : ''}
  </article>`;

export default [
  {
    path: '/resources/',
    type: 'CollectionPage',
    title: 'Resources | Blogs, Use Cases, Guides & Docs — Ascend Aegis',
    crumb: 'Resources',
    description:
      'Technical documentation, clinical sleep scoring guides, agentic SOC use cases, and engineering insights from Ascend Aegis Corporation.',
    updated: '2026-12-13',
    schema: [
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/resources/#list`,
        itemListElement: GUIDES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE_URL + a.path, name: a.title })),
      },
    ],
    body: () => `
${hero({ eyebrow: 'Resources', title: 'Research, guides, and technical documentation.', lead: 'Plain-language primers, operational use cases, and architecture references for sleep physicians, security leaders, and technical diligence teams.' })}
<section class="section">
  <div class="wrap" data-filter>
    <div role="tablist" aria-label="Filter resources" class="tablist tablist-pills">
      ${CATS.map(([slug, label], i) => `<button role="tab" id="rtab-${slug}" data-filter-cat="${slug}" aria-controls="resource-grid" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${label}</button>`).join('')}
    </div>
    <div class="cards cols-3" id="resource-grid" role="tabpanel" aria-labelledby="rtab-all" aria-live="polite">${RESOURCES.map(resourceCard).join('')}</div>
  </div>
</section>`,
  },
  {
    path: '/resources/glossary/',
    title: 'Glossary | Sleep scoring, AI and security terms | Ascend Aegis',
    crumb: 'Glossary',
    breadcrumbs: [['Resources', '/resources/']],
    description: 'Definitions of terms used across Aegis: AASM, AHI, ODI, apnea, hypopnea, epoch, EDF, PSG, MDEL, FDA 510(k), agentic AI, SOC, edge computing, mesh networking, SaMD, ISO 13485, SOC 2, ZDR, HITL, RBAC and ISO/IEC 42001.',
    updated: D,
    schema: [
      {
        '@type': 'DefinedTermSet',
        '@id': `${SITE_URL}/resources/glossary/#terms`,
        name: 'Aegis glossary',
        hasDefinedTerm: [...GLOSSARY].sort((x, y) => x[0].localeCompare(y[0])).map(([t, d]) => ({
          '@type': 'DefinedTerm',
          name: t,
          description: d.replace(/<[^>]+>/g, ''),
          inDefinedTermSet: `${SITE_URL}/resources/glossary/#terms`,
        })),
      },
    ],
    body: () => `
${hero({ eyebrow: 'Resources · Glossary', title: 'Glossary', lead: 'Terms used across the Aegis site, in plain language.' })}
${section({ body: `<div class="wrap"><dl class="glossary">${[...GLOSSARY].sort((x, y) => x[0].localeCompare(y[0])).map(([t, d]) => `<div><dt id="${t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}">${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>` })}
${contactCta()}`,
  },
  ...GUIDES.map((g) => articlePage(g, { kind: 'Article', parent: '/resources/', parentLabel: 'Resources', related: g.related })),
];
