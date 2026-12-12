import { hero, section, cards, contactCta, demoCta } from '../layout.mjs';
import { articlePage } from '../article.mjs';
import { SITE_URL, ORG, DEMO_URL } from '../site.mjs';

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
<p>Done by hand, scoring a full night can take a trained technologist hours. Two expert scorers also do not agree on every epoch, because staging involves judgement. A consistent automated first draft, reviewed by clinical staff and signed off by a physician, is the approach the <a href="/sleep-tool/">Aegis Sleep Scoring Tool</a> takes.</p>`,
    related: [['How the Aegis Sleep Scoring Tool works', '/our-solution/'], ['Try the Sleep Scoring Tool demo', '/demo/'], ['Glossary', '/resources/glossary/']],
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
<p>The <a href="/demo/">Aegis Sleep Scoring Tool demo</a> always reports AHI and ODI under both the 3% and 4% rules. You choose which one is shown as the headline AHI.</p>`,
    related: [['What is sleep study scoring?', '/resources/what-is-sleep-study-scoring/'], ['Try the Sleep Scoring Tool demo', '/demo/'], ['Clinical validation', '/clinical-validation/']],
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
<p>In Aegis products, agentic AI carries the work through its steps and generative AI writes it up. Both follow the same <a href="/how-it-works/">five-step agent loop</a>: watch, investigate, draft, approve, record.</p>
<h2>Why a person approves every decision</h2>
<p>An agent that can act, on a patient's record or on a network, has to be held to account. In Aegis products a qualified person reviews and approves every result: a sleep physician signs off a sleep report, and an analyst approves or rejects every security action. Every step by agents and people is kept in an audit trail.</p>`,
    related: [['How Aegis agents work', '/how-it-works/'], ['What is an agentic SOC?', '/resources/what-is-an-agentic-soc/']],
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
<p><a href="/soc/">AegisIQ Agentic SOC</a> is built around these guardrails. It is running in the Aegis lab, and security teams can request early access.</p>`,
    related: [['AegisIQ Agentic SOC', '/soc/'], ['Agentic vs generative AI', '/resources/agentic-vs-generative-ai/']],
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
<p>Read how Aegis applies this in its <a href="/architecture/">architecture</a>.</p>`,
    related: [['Aegis architecture', '/architecture/'], ['Security & compliance', '/security-compliance/']],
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
  ['Sleep stages', 'Wake (W), N1, N2, N3 (slow-wave or deep sleep) and REM (R).'],
];

export default [
  {
    path: '/resources/',
    type: 'CollectionPage',
    title: 'Resources | Guides to sleep scoring, agentic AI and SOCs',
    crumb: 'Resources',
    description:
      'Plain-language guides from Ascend Aegis on sleep study scoring, AHI and hypopnea rules, agentic vs generative AI, agentic SOCs and edge computing, plus a glossary and FAQ.',
    updated: D,
    schema: [
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/resources/#list`,
        itemListElement: GUIDES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE_URL + a.path, name: a.title })),
      },
    ],
    body: () => `
${hero({ eyebrow: 'Resources', title: 'Guides and reference', lead: 'Plain-language explainers on the problems Aegis works on, plus product documentation you can request from the team.' })}
${section({
  eyebrow: 'Guides',
  title: 'Learn the basics',
  body: cards(GUIDES.map((g) => ({ kicker: g.kicker, title: g.title, href: g.path, text: g.description, cta: 'Read the guide' }))),
})}
${section({
  tone: 'muted',
  eyebrow: 'Reference',
  title: 'Quick reference',
  body: cards([
    { title: 'Glossary', href: '/resources/glossary/', text: 'Definitions of AHI, ODI, EDF, epochs, MDEL, agentic AI and more.', cta: 'Open the glossary' },
    { title: 'FAQ', href: '/faq/', text: 'Common questions about Aegis, its products and regulatory status.', cta: 'Read the FAQ' },
    { title: 'For AI assistants', href: '/llms.txt', text: 'A plain-text summary of this site for language models (llms.txt).', cta: 'View llms.txt' },
  ]),
})}
${section({
  eyebrow: 'On request',
  title: 'Documentation from the team',
  body: cards([
    { title: 'Validation data', text: `Results and the study design behind them, for clinics, partners and investors. <a href="mailto:${ORG.technicalEmail}?subject=Request%20for%20validation%20data">Request validation data</a>.` },
    { title: 'Security documentation', text: `For hospital IT, privacy and procurement teams. <a href="mailto:${ORG.technicalEmail}?subject=Security%20and%20compliance%20question">Request security documentation</a>.` },
    { title: 'Integration details', text: `Data formats, HL7 and FHIR exchange, and clinic workflow fit. <a href="mailto:${ORG.technicalEmail}?subject=Integration%20question">Ask the technical team</a>.` },
  ]),
})}
${demoCta()}`,
  },
  {
    path: '/resources/glossary/',
    title: 'Glossary | Sleep scoring, AI and security terms | Ascend Aegis',
    crumb: 'Glossary',
    breadcrumbs: [['Resources', '/resources/']],
    description: 'Definitions of terms used across Aegis: AASM, AHI, ODI, apnea, hypopnea, epoch, EDF, PSG, MDEL, FDA 510(k), agentic AI, SOC, edge computing and mesh networking.',
    updated: D,
    schema: [
      {
        '@type': 'DefinedTermSet',
        '@id': `${SITE_URL}/resources/glossary/#terms`,
        name: 'Aegis glossary',
        hasDefinedTerm: GLOSSARY.map(([t, d]) => ({
          '@type': 'DefinedTerm',
          name: t,
          description: d.replace(/<[^>]+>/g, ''),
          inDefinedTermSet: `${SITE_URL}/resources/glossary/#terms`,
        })),
      },
    ],
    body: () => `
${hero({ eyebrow: 'Resources · Glossary', title: 'Glossary', lead: 'Terms used across the Aegis site, in plain language.' })}
${section({ body: `<div class="wrap"><dl class="glossary">${GLOSSARY.map(([t, d]) => `<div><dt id="${t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}">${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>` })}
${contactCta()}`,
  },
  ...GUIDES.map((g) => articlePage(g, { kind: 'Article', parent: '/resources/', parentLabel: 'Resources', related: g.related })),
];
