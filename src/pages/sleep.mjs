import { hero, section, cards, steps, statusTable, faqSection, intendedUse, demoCta, cta, prose } from '../layout.mjs';
import { SITE_URL, DEMO_URL, ORG } from '../site.mjs';

const sleepProduct = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/sleep-tool/#product`,
  name: 'Aegis Sleep Scoring Tool',
  applicationCategory: 'HealthApplication',
  applicationSubCategory: 'Polysomnography scoring software',
  operatingSystem: 'Web',
  url: `${SITE_URL}/sleep-tool/`,
  description:
    'Software that scores overnight sleep studies (polysomnography) following AASM rules and prepares a draft report for a sleep physician to review and sign off. In clinical validation with Canadian sleep clinics.',
  publisher: { '@id': `${SITE_URL}/#organization` },
  creator: { '@id': `${SITE_URL}/#organization` },
  featureList: [
    'Sleep staging in 30-second epochs (wake, N1, N2, N3, REM)',
    'Apneas, hypopneas, desaturations, arousals and leg movements under the AASM Manual v3',
    'AHI and ODI under both the 3% or arousal rule and the 4% rule',
    'Agreement with technologist scoring',
    'Draft report for physician sign-off',
  ],
  sameAs: [DEMO_URL],
  isAccessibleForFree: false,
  disclaimer:
    'Not currently offered for independent commercial diagnostic use. Limited to validation, pilot evaluation and investigational research while Health Canada MDEL and FDA requirements are completed.',
};

const sleepFaqs = [
  ['What is the Aegis Sleep Scoring Tool?', 'The Aegis Sleep Scoring Tool is software that scores overnight sleep studies (polysomnography) and prepares a draft report for a sleep physician to review and sign off.'],
  ['What is sleep study scoring?', 'A sleep study records brain activity, eye movement, muscle tone, heart rhythm and breathing through the night. Scoring divides the recording into 30-second segments and labels each one as wake, light sleep, deep sleep or REM sleep, following American Academy of Sleep Medicine (AASM) rules. Done by hand, it can take a technologist hours per study.'],
  ['Does the Sleep Scoring Tool replace sleep technologists or physicians?', 'No. It prepares a draft. Clinical staff review the result and a physician signs off.'],
  ['Is the Sleep Scoring Tool approved for clinical use?', 'Not yet. It is limited to validation, pilot evaluation and investigational research while Health Canada MDEL and FDA requirements are completed.'],
  ['Can I try the Sleep Scoring Tool?', `Yes. A public demo at <a href="${DEMO_URL}">sleep.aaegis-ai.com</a> scores public or de-identified EDF studies. You need an access code, which you can request with a work email and organization.`],
];

const solutionFaqs = [
  ['What data does the Aegis Sleep Scoring Tool need?', 'A complete overnight polysomnography recording from the clinic\'s sleep equipment. The scoring standard relies most on brain activity (EEG), and the tool is designed to use eye (EOG), muscle (EMG) and heart (ECG) signals as validation progresses.'],
  ['What does the Sleep Scoring Tool output?', 'A draft report with the sleep stage for each 30-second segment, a chart of the night, and summary measures, for clinician review and physician sign-off.'],
  ['Can the Sleep Scoring Tool connect to our existing systems?', 'It is designed to fit existing clinic workflows and to exchange results using healthcare standards such as HL7 and FHIR. Integration details are agreed with each clinic.'],
  ['Who do I contact with technical questions?', `Email <a href="mailto:${ORG.technicalEmail}">${ORG.technicalEmail}</a>.`],
];

const validationFaqs = [
  ['How is the Aegis Sleep Scoring Tool validated?', 'By comparing its scoring with studies scored by experts, using measures such as epoch-by-epoch agreement, correlation of the apnea-hypopnea index (AHI), and time to a draft report. Validation sessions with clinical partners are held weekly and led by Aegis\'s Chief Medical Officer.'],
  ['Why compare against experts rather than a single correct answer?', 'Two expert scorers do not always agree on every 30-second segment. Agreement between experts is therefore the realistic benchmark for an automated tool.'],
  ['Does Aegis publish accuracy figures?', 'Results are shared with clinics, partners and investors on request, with the study design that produced them. Aegis does not publish headline figures on this site until the validation study is complete.'],
  ['How do I request validation data?', `Email <a href="mailto:${ORG.technicalEmail}?subject=Request%20for%20validation%20data">${ORG.technicalEmail}</a>.`],
];

const clinicFaqs = [
  ['What does a sleep clinic need to try the Aegis Sleep Scoring Tool?', 'A conversation about how studies are recorded and scored today. The Aegis team then shows how the tool handles a study and how results reach your reviewers. Use is currently limited to pilot evaluation.'],
  ['Will it change how my staff work?', 'The aim is minimal disruption. Staff keep their role in review. The tool prepares the first draft, and your clinicians correct it and sign off.'],
  ['Is patient data secure?', 'Data is handled in a secured, SOC-certified environment with encryption and audit logging. See <a href="/security-compliance/">Security &amp; Compliance</a>.'],
  ['Can we use it for routine diagnosis today?', 'Not yet. The Sleep Scoring Tool is limited to validation, pilot evaluation and investigational research while MDEL and FDA requirements are completed.'],
];

const demoFaqs = [
  ['What is the Aegis Sleep Scoring Tool demo?', `A web demo at <a href="${DEMO_URL}">sleep.aaegis-ai.com</a> where you upload an overnight PSG as EDF or EDF+ and the Aegis agent scores sleep stages, apneas, hypopneas, desaturations, arousals and leg movements under the AASM Manual v3.`],
  ['How do I get an access code?', 'Request one on the demo site with your work email and organization. The Aegis team reviews each request.'],
  ['Can I upload patient data?', 'No. Use a public dataset or a fully de-identified study only. The demo is not a medical device and is not for diagnosis. As a safeguard, a patient name, birth date or recording date in an EDF header is blanked before scoring and never shown or stored.'],
  ['What happens to my files?', 'Files go to a private temporary folder and are deleted as soon as scoring ends, even if it fails. They are never copied, backed up or used for training. Results are held in memory for 15 minutes, then erased.'],
  ['Can I compare the result with my technologist\'s scoring?', 'Yes. Add the Sleepware RML file for the same study and the demo reports how closely the agent agrees with it.'],
  ['Which hypopnea rule does the demo use?', 'Both are always reported. You choose which one is the headline AHI: the 3% or arousal rule (AASM recommended, D.1A) or the 4% rule (CMS / acceptable, D.1B).'],
  ['Are the demo results final?', 'No. Results are preliminary. The staging model is still being trained and validated, so stage-dependent numbers such as total sleep time and every per-hour index will change once it is.'],
];

const crumbsProducts = [['Products', '/sleep-tool/']];
const productsSleep = [['Products', '/sleep-tool/'], ['Aegis Sleep Scoring Tool', '/sleep-tool/']];

export default [
  {
    path: '/sleep-tool/',
    title: 'Aegis Sleep Scoring Tool | Sleep study scoring for clinician review',
    crumb: 'Aegis Sleep Scoring Tool',
    breadcrumbs: crumbsProducts,
    description:
      'The Aegis Sleep Scoring Tool scores overnight sleep studies following AASM rules and prepares a draft report for physician review. In validation with Canadian sleep clinics.',
    updated: '2026-12-12',
    about: [`${SITE_URL}/sleep-tool/#product`],
    faqs: sleepFaqs,
    schema: [sleepProduct],
    body: () => `
${hero({
  eyebrow: 'Product 01 · Aegis Sleep Scoring Tool',
  title: 'Sleep study scoring, prepared for clinician review.',
  lead: 'The Aegis Sleep Scoring Tool reads an overnight sleep study, scores it following AASM rules and prepares a draft report. Clinical staff review it and a physician signs off.',
  actions: [
    ['Try the demo', '/demo/'],
    ['Request a clinic demo', '/for-clinics/', 'ghost'],
  ],
})}
${section({
  eyebrow: 'The problem',
  title: 'Scoring by hand is slow and varies between scorers',
  body: prose(`<p>Every sleep study has to be divided into 30-second segments and labelled by a trained technologist. For a full night that is around a thousand segments, and the work can take hours per study.</p>
  <p>Two expert scorers do not always agree on every segment. A consistent first draft gives clinics a common starting point and frees skilled staff for review and patient care.</p>`),
})}
${section({
  tone: 'muted',
  eyebrow: 'How it fits',
  title: 'From recording to signed report',
  intro: 'The clinic sends a study over a secured connection, the tool scores it, and clinical staff review the draft before a physician signs off.',
  body: steps([
    { title: 'Secure intake', text: 'Studies arrive from the clinic over an encrypted connection.' },
    { title: 'Preparation', text: 'Signals are aligned and cut into 30-second segments.' },
    { title: 'Analysis', text: 'The AI model labels each segment as wake, N1, N2, N3 or REM.' },
    { title: 'Draft report', text: 'A chart of the night with summary measures such as AHI.' },
    { title: 'Clinician review', text: 'Staff review and correct the draft. A physician signs off.' },
  ]) + `<p><a class="more" href="/our-solution/">See the full pipeline <span aria-hidden="true">→</span></a></p>`,
})}
${section({
  eyebrow: 'Where it stands',
  title: 'Status of the Sleep Scoring Tool',
  body:
    statusTable([
      ['Clinical validation', 'With Canadian sleep centres. Weekly sessions led by our Chief Medical Officer, a board-certified sleep physician.', 'In progress'],
      ['Training data', '4,000 patient files ingested for training.', 'Ingested'],
      ['Health Canada MDEL', 'Medical Device Establishment Licence.', 'In progress'],
      ['FDA', '510(k) pre-submission.', 'Scheduled'],
      ['Availability', 'Validation, pilot evaluation and investigational research only.', 'Limited'],
    ]) +
    intendedUse() +
    `<p class="links-inline"><a href="/clinical-validation/">Clinical validation →</a> <a href="/security-compliance/">Security &amp; compliance →</a></p>`,
})}
${faqSection(sleepFaqs, 'Sleep Scoring Tool questions')}
${demoCta()}
${cta({
  title: 'Request a demo or ask a question',
  text: 'Tell us about your clinic and how studies are scored today. We will show how the Sleep Scoring Tool handles a study.',
  actions: [[`Email ${ORG.email}`, `mailto:${ORG.email}?subject=Sleep%20Scoring%20Tool%20demo%20request`, 'primary']],
})}`,
  },

  {
    path: '/our-solution/',
    title: 'How the Aegis Sleep Scoring Tool works | Five steps from recording to report',
    crumb: 'How the Sleep Scoring Tool works',
    breadcrumbs: productsSleep,
    description:
      'How the Aegis Sleep Scoring Tool turns an overnight sleep study into a draft report: secure intake, preparation, AI analysis, report and clinician sign-off.',
    updated: '2026-12-12',
    about: [`${SITE_URL}/sleep-tool/#product`],
    faqs: solutionFaqs,
    body: () => `
${hero({
  eyebrow: 'Sleep Scoring Tool · Our solution',
  title: 'How the Aegis Sleep Scoring Tool works',
  lead: 'The tool turns a raw overnight recording into a draft report. Each stage is checked and logged, and a clinician makes the final call.',
  actions: [
    ['Try the demo', '/demo/'],
    [`Technical questions: ${ORG.technicalEmail}`, `mailto:${ORG.technicalEmail}`, 'ghost'],
  ],
})}
${section({
  eyebrow: 'The pipeline',
  title: 'Five steps from recording to report',
  body: steps([
    { title: 'Secure intake', text: 'Studies arrive from the clinic over an encrypted connection. Every transfer is logged.' },
    { title: 'Preparation', text: 'Recordings that were split into pieces are joined. Signals recorded at different speeds are aligned to a common timeline and cut into 30-second segments, as the AASM manual specifies.' },
    { title: 'Analysis', text: 'The AI model reads the signals across the whole night, because each stage of sleep depends on what came before it. It labels each segment as wake, N1, N2, N3 or REM.' },
    { title: 'Draft report', text: 'The labels are assembled into a chart of the night with summary measures such as the apnea-hypopnea index (AHI).' },
    { title: 'Clinician review', text: 'Staff review and correct the draft. A physician signs off.' },
  ]),
})}
${section({
  tone: 'muted',
  eyebrow: 'Signals',
  title: 'What the tool reads',
  intro: 'A sleep study records many channels at once. The first versions focus on the brain-activity signal the scoring standard relies on most. Further channels are added as validation proceeds.',
  body: cards(
    [
      { title: 'EEG · brain activity', text: 'Separates wake from light sleep, deep sleep and REM.' },
      { title: 'EOG · eye movement', text: 'Helps identify REM sleep.' },
      { title: 'EMG · muscle tone', text: 'Supports REM identification and arousal detection.' },
      { title: 'ECG · heart rhythm', text: 'Relates cardiac rhythm to breathing events such as apnea.' },
    ],
    4
  ),
})}
${section({
  eyebrow: 'Signal quality',
  title: 'Clean data first',
  body: prose(`<p>Sleep recordings pick up electrical interference and movement. The engineering team has done this kind of work before, separating real signal from interference in national weather radar data. The same approach is applied to physiological recordings before the AI model sees them.</p>
  <p>Each stage keeps a record of what was done to the data, so a result can be traced back to the original recording.</p>`),
})}
${section({
  tone: 'muted',
  eyebrow: 'Deployment',
  title: 'Designed to keep working',
  body: prose(`<p>The Sleep Scoring Tool runs on the Aegis <a href="/architecture/">edge and mesh architecture</a>. Analysis can run close to the clinic, and sites can connect to each other as well as to the central cloud. The goal is that scoring continues when an internet connection is slow or lost.</p>
  <p>Data is stored and processed in a secured, SOC-certified environment. See <a href="/security-compliance/">Security &amp; Compliance</a>.</p>`) + `<div class="wrap">${intendedUse()}</div>`,
})}
${faqSection(solutionFaqs, 'Technical questions')}
${cta({
  title: 'Ask the technical team',
  text: 'Integration, data formats, security questions and validation material are handled by the technical team.',
  actions: [[`Email ${ORG.technicalEmail}`, `mailto:${ORG.technicalEmail}`, 'primary']],
})}`,
  },

  {
    path: '/clinical-validation/',
    title: 'Clinical validation | Aegis Sleep Scoring Tool',
    crumb: 'Clinical validation',
    breadcrumbs: productsSleep,
    description:
      'How Ascend Aegis validates the Aegis Sleep Scoring Tool against expert sleep scoring, with weekly sessions led by a board-certified sleep physician.',
    updated: '2026-12-12',
    about: [`${SITE_URL}/sleep-tool/#product`],
    faqs: validationFaqs,
    body: () => `
${hero({
  eyebrow: 'Sleep Scoring Tool · Clinical validation',
  title: 'Clinical validation',
  lead: 'Automated scoring should not cost a clinic diagnostic confidence. Aegis tests the Sleep Scoring Tool against expert scoring, with sleep physicians in the loop.',
  actions: [[`Request validation data`, `mailto:${ORG.technicalEmail}?subject=Request%20for%20validation%20data`]],
})}
${section({
  eyebrow: 'Method',
  title: 'What we measure',
  intro: 'Each measure answers a question a sleep physician would ask.',
  body: cards([
    { title: 'Epoch-by-epoch agreement', text: "How often the tool's label for a 30-second segment matches the expert's label." },
    { title: 'AHI correlation', text: "How closely the tool's apnea-hypopnea index tracks the index from physician-scored studies." },
    { title: 'Time to draft report', text: 'How long it takes to go from the raw recording to a report ready for review.' },
  ]),
})}
${section({
  tone: 'muted',
  eyebrow: 'The benchmark',
  title: 'Experts are the reference, and experts disagree',
  body: prose(`<p>Sleep scoring involves judgement. Two experienced scorers rarely match on every segment, so the fair target is the level of agreement between experts, not perfection.</p>
  <p>The data science team has research experience in label noise and disagreement between raters. That shapes how the model is trained and how results are reported.</p>`),
})}
${section({
  eyebrow: 'Clinical oversight',
  title: 'Led by a sleep physician',
  body: prose(`<p>Aegis's Chief Medical Officer is board-certified in internal medicine, intensive care medicine and sleep medicine, and a Fellow of the American Academy of Sleep Medicine. He leads weekly validation sessions with clinical partners and checks that the tool's output meets sleep medicine standards.</p>
  <p>The model has been developed with Canadian sleep centres. 4,000 patient files have been ingested for training.</p>`),
})}
${section({
  tone: 'muted',
  eyebrow: 'Results',
  title: 'Validation data on request',
  body: prose(`<p>We share results with clinics, partners and investors together with the study design behind them. Technical documentation is available on request.</p>`) + `<div class="wrap">${intendedUse()}</div>`,
})}
${faqSection(validationFaqs, 'Validation questions')}
${cta({
  title: 'Request validation data',
  text: 'Tell us who you are and what you need to evaluate. The technical team will reply with the material that applies.',
  actions: [[`Email ${ORG.technicalEmail}`, `mailto:${ORG.technicalEmail}?subject=Request%20for%20validation%20data`, 'primary']],
})}`,
  },

  {
    path: '/for-clinics/',
    title: 'For sleep clinics | Aegis Sleep Scoring Tool',
    crumb: 'For sleep clinics',
    breadcrumbs: productsSleep,
    description:
      'Aegis Sleep Scoring Tool for sleep clinics: a first-draft sleep study score for your reviewers, built with Canadian sleep centres. Request a demo.',
    updated: '2026-12-12',
    about: [`${SITE_URL}/sleep-tool/#product`],
    faqs: clinicFaqs,
    body: () => `
${hero({
  eyebrow: 'Sleep Scoring Tool · For clinics',
  title: 'For sleep clinics',
  lead: 'Aegis is built with Canadian sleep centres to take the first pass of manual scoring off your team, so skilled staff can spend their time on review and patients.',
  actions: [
    ['Request a clinic demo', `mailto:${ORG.email}?subject=Demo%20request%20from%20a%20sleep%20clinic`],
    ['Try the online demo', '/demo/', 'ghost'],
  ],
})}
${section({
  eyebrow: 'Why clinics pilot Aegis',
  title: 'What changes for your team',
  body: cards(
    [
      { title: 'Clinician time', text: 'Manual scoring can take hours per study. The tool prepares a draft so staff start from a scored study.' },
      { title: 'Consistency', text: 'The same method is applied to every study, which reduces variation between scorers.' },
      { title: 'Fits your workflow', text: 'Designed to work with the equipment and review process your clinic already uses, with minimal disruption.' },
      { title: 'Built with clinics', text: 'Developed and validated with Canadian sleep centres, with a sleep physician leading clinical oversight.' },
    ],
    4
  ) + intendedUse(),
})}
${faqSection(clinicFaqs, 'Clinic questions')}
${cta({
  title: 'See Aegis run a study',
  text: 'Describe how your clinic records and scores studies today. Our clinical team will show how Aegis scores a study and how it fits with your systems.',
  actions: [[`Email ${ORG.email}`, `mailto:${ORG.email}?subject=Demo%20request%20from%20a%20sleep%20clinic`, 'primary']],
})}`,
  },

  {
    path: '/demo/',
    title: 'Aegis Sleep Scoring Tool demo | Score a PSG under AASM v3',
    crumb: 'Sleep Scoring Tool demo',
    breadcrumbs: productsSleep,
    description:
      'Try the Aegis Sleep Scoring Tool demo: upload a public or de-identified overnight PSG (EDF/EDF+) and see sleep stages, apneas, hypopneas, desaturations, arousals and leg movements scored under the AASM Manual v3.',
    updated: '2026-12-12',
    about: [`${SITE_URL}/sleep-tool/#product`],
    faqs: demoFaqs,
    schema: [
      {
        '@type': 'WebApplication',
        '@id': `${DEMO_URL}#app`,
        name: 'Aegis Sleep Scoring Tool demo',
        url: DEMO_URL,
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Web',
        browserRequirements: 'Requires a modern web browser and an access code.',
        description:
          'Demonstration of the Aegis Sleep Scoring Tool. Scores public or de-identified EDF/EDF+ polysomnography recordings under the AASM Manual v3 and compares against optional technologist (Sleepware RML) scoring. Not for diagnosis; not a medical device.',
        isPartOf: { '@id': `${SITE_URL}/sleep-tool/#product` },
        provider: { '@id': `${SITE_URL}/#organization` },
        contributor: { '@type': 'Organization', name: ORG.partner.name, url: ORG.partner.url },
      },
    ],
    body: () => `
${hero({
  eyebrow: 'Aegis Sleep Scoring Tool · Demo · AASM v3',
  title: 'Score a sleep study. Review it like a physician.',
  lead: 'Upload an overnight PSG as EDF. The Aegis agent scores sleep stages, apneas, hypopneas, desaturations, arousals and leg movements under the AASM Manual v3, and drafts the numbers a sleep physician signs off. Add your technologist\'s RML scoring to see how closely it agrees.',
  actions: [
    ['Open the demo', DEMO_URL],
    ['Request an access code', DEMO_URL + '#upload', 'ghost'],
  ],
  aside: `<dl class="facts">
    <div><dt>Scores</dt><dd>8 AASM v3 variables</dd></div>
    <div><dt>Indices</dt><dd>AHI and ODI under 3% and 4% rules</dd></div>
    <div><dt>Validation</dt><dd>Agreement with your RML scoring</dd></div>
    <div><dt>Your files</dt><dd>Deleted as soon as scoring ends</dd></div>
    <div><dt>Status</dt><dd>Preliminary · in clinical validation</dd></div>
    <div><dt>Clinical partner</dt><dd><a href="${ORG.partner.url}" rel="noopener">${ORG.partner.name}</a></dd></div>
  </dl>`,
})}
<div class="wrap"><aside class="notice notice-warn" aria-label="Demonstration only">
  <h2 class="h4">Demonstration only. Not for diagnosis.</h2>
  <p>The demo is not a medical device. Upload public or fully de-identified studies only, never patient data. Results must not be used to diagnose, treat or report on any patient, and a qualified sleep physician must review every study.</p>
</aside></div>
${section({
  eyebrow: 'Using the demo',
  title: 'Three steps to a scored study',
  body: steps([
    { title: 'Get an access code', text: 'Request one on the demo site with your work email and organization. The Aegis team reviews each request.' },
    { title: 'Upload a study', text: 'Add an EDF or EDF+ recording (several chunks of one night are joined in time order, up to 6 GB). Optionally add Sleepware RML technologist scoring for the same study, and pick 3% or arousal, or 4%, as the headline hypopnea rule.' },
    { title: 'Review the result', text: 'See the scored night and the indices a sleep physician signs off, and, if you added RML scoring, how closely the agent agrees with your technologist.' },
  ]) + `<p><a class="btn btn-primary" href="${DEMO_URL}" rel="noopener">Open sleep.aaegis-ai.com</a></p>`,
})}
${section({
  tone: 'muted',
  eyebrow: 'How it works',
  title: 'Scored in the order a technologist scores',
  body: steps([
    { title: 'Sleep stages', text: '30-second epochs from EEG, EOG and chin EMG, smoothed across the night and checked against the AASM N3 slow-wave rule.' },
    { title: 'Desaturations', text: 'SpO2 drops of 3% and 4% from a moving baseline, with artefacts removed.' },
    { title: 'Arousals', text: 'Abrupt EEG frequency shifts of 3 s or more after 10 s of sleep, with the chin EMG rule in REM.' },
    { title: 'Respiratory events', text: 'Obstructive, central and mixed apneas, and hypopneas under both the 3% or arousal rule and the 4% rule.' },
    { title: 'Leg movements', text: 'Candidate LMs, periodic series and their arousals, excluding movements tied to breathing events.' },
  ]),
})}
${section({
  eyebrow: 'Your data',
  title: 'How uploads are handled',
  body: cards([
    { title: 'Deleted after scoring', text: 'Files go to a private temporary folder and are deleted the moment scoring ends, even if it fails. They are never copied, backed up or used for training.' },
    { title: 'Headers blanked', text: 'EDF headers can hold a patient name, birth date and recording date. Those fields are overwritten before the signals are read, and nothing from them is shown or logged.' },
    { title: 'Results expire', text: 'Results are held in memory only, for 15 minutes, then erased. You can delete them yourself at any time.' },
  ]),
})}
${faqSection(demoFaqs, 'Demo questions')}
${cta({
  title: 'Ready to try it?',
  text: 'The demo runs on its own secure subdomain so uploads stay isolated from the rest of the site.',
  actions: [
    ['Open the demo', DEMO_URL, 'primary'],
    ['Talk to the clinical team', `mailto:${ORG.email}?subject=Sleep%20Scoring%20Tool%20demo`, 'ghost'],
  ],
})}`,
  },
];
