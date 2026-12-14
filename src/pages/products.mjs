import { hero, section, link, button, steps, intendedUse, LOGOS, partnerLink } from '../layout.mjs';
import { DEMO_URL, LAB_URL, AEGISIQ_URL, SITE_URL, ORG } from '../site.mjs';
import { loopTable } from './home.mjs';

const U = '2026-12-13';
const org = { '@id': `${SITE_URL}/#organization` };

const overview = {
  path: '/products/',
  type: 'CollectionPage',
  title: 'Products | Aegis Sleep Scoring Tool & AegisIQ Agentic SOC',
  crumb: 'Products',
  description:
    'Explore Ascend Aegis Corporation’s two agentic AI platforms: the AASM-compliant Aegis Sleep Scoring Tool and the AegisIQ Agentic SOC.',
  updated: U,
  body: () => `
${hero({
  eyebrow: 'Products',
  title: 'Agentic systems engineered for clinical and security accountability.',
  lead: 'Every Ascend Aegis product follows the same engineering standard: autonomous multi-step investigation paired with deterministic human approval gates and full auditability.',
  actions: [
    ['Aegis Sleep Scoring Tool', '#sleep-scoring'],
    ['AegisIQ Agentic SOC', '#aegisiq', 'ghost'],
  ],
})}
${section({
  body: `<div class="cards cols-2">
  <article class="card product-card card-sleep" id="sleep-scoring">
    <div class="product-head">${LOGOS.aegis()}<p class="badge"><span class="dot" aria-hidden="true"></span>In Clinical Validation · Partner: MedSleep Inc.</p></div>
    <h2 class="h3">Aegis Sleep Scoring Tool</h2>
    <p>An AASM-compliant agentic polysomnography (PSG) scoring platform. It ingests full-night EDF recordings, checks signal integrity, scores Wake, N1, N2, N3, REM, arousals and respiratory events in 30-second epochs, and drafts a hypnogram and clinical report for physician sign-off.</p>
    <ul>
      <li>Clinical partner: MedSleep Inc.</li>
      <li>Scoring standard: American Academy of Sleep Medicine (AASM)</li>
      <li>Target path: FDA 510(k) Class II SaMD &amp; Health Canada Class II</li>
    </ul>
    <div class="actions">${button(['How Sleep Scoring Works', '/products/sleep-scoring/', 'primary'])}${button(['Open Live Demo', DEMO_URL, 'ghost', 'Initiate_SleepDemo'])}</div>
  </article>
  <article class="card product-card card-soc" id="aegisiq">
    <div class="product-head">${LOGOS.aegisiq()}<p class="badge badge-soc"><span class="dot" aria-hidden="true"></span>Live in Aegis Labs · Simulated Events / Production Engine</p></div>
    <h2 class="h3">AegisIQ — Agentic SOC</h2>
    <p>An Agentic Security Operations Centre where AI agents triage alerts, investigate under the invoking analyst’s RBAC permissions, hunt threats, and draft containment plans behind configurable human-in-the-loop approval gates.</p>
    <ul>
      <li>Production detection engine, rules and agents</li>
      <li>Simulated, explicitly labeled lab telemetry</li>
      <li>Immutable, append-only audit trail</li>
    </ul>
    <div class="actions">${button(['How AegisIQ Works', '/products/aegisiq/', 'primary'])}${button(['Visit aegisiq.ca', AEGISIQ_URL, 'ghost'])}${button(['Enter Live Lab', LAB_URL, 'ghost', 'Initiate_AegisIQLab'])}</div>
  </article>
</div>`,
})}
${section({
  eyebrow: 'Shared Architecture',
  title: 'One five-step loop in both products',
  intro: 'Watch → Investigate → Draft → Approve → Record. Agents carry the analytical load; qualified people sign off.',
  body: loopTable(),
})}`,
};

const sleep = {
  path: '/products/sleep-scoring/',
  title: 'Aegis Sleep Scoring Tool | AASM-Compliant Agentic PSG Scoring',
  crumb: 'Aegis Sleep Scoring Tool',
  breadcrumbs: [['Products', '/products/']],
  description:
    'Agentic sleep study scoring following AASM guidelines. Currently in clinical validation with MedSleep Inc. Test the live demo at sleep.aaegis-ai.com.',
  updated: U,
  metaView: 'ViewContent_SleepTool',
  schema: [
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/products/sleep-scoring/#product`,
      name: 'Aegis Sleep Scoring Tool',
      applicationCategory: 'MedicalApplication',
      operatingSystem: 'Web',
      description: 'Agentic polysomnography (PSG) scoring platform built to follow AASM standards, in clinical validation with MedSleep Inc.',
      url: `${SITE_URL}/products/sleep-scoring/`,
      publisher: org,
    },
  ],
  body: () => `
${hero({
  logo: LOGOS.aegis('Aegis Sleep Scoring Tool emblem', 56),
  pill: 'In Clinical Validation · Partner: MedSleep Inc.',
  title: 'Aegis Sleep Scoring Tool',
  lead: 'The Aegis Sleep Scoring Tool is an agentic polysomnography (PSG) scoring platform built to follow American Academy of Sleep Medicine (AASM) standards. Developed in active clinical validation with MedSleep Inc., the system turns full-night raw sleep recordings into structured hypnograms and draft clinical reports ready for physician review.',
  actions: [
    ['Launch Live Demo', DEMO_URL, 'primary', 'Initiate_SleepDemo'],
    ['View Clinical Regulatory Roadmap', '/security/#clinical-samd', 'ghost'],
  ],
})}
${section({
  id: 'how-it-works',
  title: 'How the Aegis Sleep Scoring Tool works',
  body: steps([
    { title: 'Encrypted Study Intake <span class="stage">Watch</span>', text: 'Clinics transmit standard EDF polysomnography files—covering EEG, EOG, EMG, and ECG channels—over encrypted, logged pipelines without disrupting existing sleep lab capture hardware.' },
    { title: 'Signal Integrity &amp; Preprocessing <span class="stage">Investigate — Part 1</span>', text: 'Before scoring begins, automated preprocessing rejoins fragmented recordings, aligns multi-rate sensor channels into standard 30-second epochs, and flags electrode drift or noise artifacts.' },
    { title: 'Whole-Night AASM Scoring <span class="stage">Investigate — Part 2</span>', text: 'Time-aware deep learning models evaluate full-night sleep architecture rather than isolated slices—classifying Wake, N1, N2, N3, REM, arousals, and respiratory events aligned with AASM scoring standards.' },
    { title: 'Structured Report Drafting <span class="stage">Draft</span>', text: 'Generative synthesis compiles the complete hypnogram, summary clinical indices (including AHI and ODI), and a draft narrative report tailored for rapid clinical verification.' },
    { title: 'Clinician Review &amp; Traceable Record <span class="stage">Approve &amp; Record</span>', text: 'Registered sleep technologists and physicians review, adjust, and sign off on every study. Every preprocessing adjustment, model output, and human edit is permanently linked to the source study for regulatory audit and HL7/FHIR workflow exchange.' },
  ]),
})}
${section({
  id: 'clinical-validation',
  title: 'Clinical validation with MedSleep Inc.',
  intro: `Human sleep scoring relies on inter-rater agreement between credentialed experts. Ascend Aegis is conducting multi-site clinical validation alongside ${partnerLink('MedSleep Inc.')} to verify diagnostic consistency across diverse patient demographics—solidifying our 95.39% accuracy benchmark ahead of peer-reviewed publication and formal regulatory submission.`,
  body: `<dl class="metric-row">
  <div><dt>Clinical Partner</dt><dd>${partnerLink(LOGOS.medsleep(), 'partner-logo')}</dd></div>
  <div><dt>Scoring Standard</dt><dd>American Academy of Sleep Medicine (AASM)</dd></div>
  <div><dt>Target Regulatory Path</dt><dd>FDA 510(k) Class II SaMD &amp; Health Canada Class II</dd></div>
</dl>`,
})}
${section({
  id: 'evaluate',
  body: `<div class="evaluate">
  <div>
    <h3>Evaluate the platform</h3>
    <p>Authorized clinicians, researchers, and diligence reviewers can test the scoring workflow using public or de-identified EDF sleep studies.</p>
    ${button(['Go to sleep.aaegis-ai.com', DEMO_URL, 'primary', 'Initiate_SleepDemo'])}
  </div>
  ${intendedUse()}
</div>`,
})}`,
};

const aegisiq = {
  path: '/products/aegisiq/',
  title: 'AegisIQ | Agentic Security Operations Centre (SOC) by Ascend Aegis',
  crumb: 'AegisIQ Agentic SOC',
  breadcrumbs: [['Products', '/products/']],
  description:
    'AegisIQ is an Agentic SOC running real detection engines, rules, and AI agents inside a live lab environment with strict RBAC and human-in-the-loop containment.',
  updated: U,
  metaView: 'ViewContent_AegisIQ',
  schema: [
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/products/aegisiq/#product`,
      name: 'AegisIQ Agentic SOC',
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'Web',
      description: 'Agentic Security Operations Centre with RBAC-bound AI agents, configurable human-in-the-loop gates and immutable audit trails.',
      url: `${SITE_URL}/products/aegisiq/`,
      sameAs: [AEGISIQ_URL],
      publisher: org,
    },
  ],
  body: () => `
${hero({
  logo: LOGOS.aegisiq('AegisIQ Agentic SOC logo', 56),
  pill: 'Running in Aegis Labs · Simulated Telemetry / Real Engine',
  title: 'AegisIQ — Agentic Security Operations Centre',
  lead: 'AegisIQ is an Agentic Security Operations Centre (SOC) engineered to automate continuous alert triage, multi-step threat investigation, and incident response drafting. AI agents operate strictly inside analyst role boundaries and configurable human-in-the-loop (HITL) approval gates.',
  actions: [
    ['Visit aegisiq.ca', AEGISIQ_URL],
    ['Access Live Lab', LAB_URL, 'ghost', 'Initiate_AegisIQLab'],
  ],
})}
<div class="wrap">
  <aside class="disclosure" aria-labelledby="lab-disclosure">
    <p class="eyebrow">Live Lab Disclosure</p>
    <h3 id="lab-disclosure">Simulated events. Production detection engine.</h3>
    <p>AegisIQ is running live in our labs today. All telemetry events inside the lab environment are simulated and explicitly labeled as simulated—while the underlying detection platform, detection rules, orchestration layer, and autonomous AI agents are the real production system.</p>
  </aside>
</div>
${section({
  id: 'how-it-works',
  title: 'How AegisIQ works',
  body: steps([
    { title: 'Isolated Telemetry Ingestion <span class="stage">Watch</span>', text: 'Ingests continuous security alerts and logs across logically isolated tenant pipelines designed for Zero-Data-Retention (ZDR) and regional data residency.' },
    { title: 'RBAC-Bound Investigation <span class="stage">Investigate</span>', text: 'Autonomous agents correlate multi-source alerts, execute telemetry queries strictly under the invoking analyst’s RBAC permissions, eliminate noise, and hunt for lateral movement.' },
    { title: 'Detection &amp; Containment Drafting <span class="stage">Draft</span>', text: 'Agents synthesize verifiable timelines, executive incident briefs, new detection rules, and step-by-step containment plans with cited evidence.' },
    { title: 'Configurable Human-in-the-Loop Gates <span class="stage">Approve</span>', text: 'Security teams select exact autonomy tiers—running agents in Read-Only Investigation mode before authorizing gated Autonomous Containment (such as host isolation or token revocation) backed by mandatory approvals and instant kill switches.' },
    { title: 'Immutable Replay &amp; Audit <span class="stage">Record</span>', text: 'Every prompt, tool call, raw telemetry query, reasoning trace, and analyst decision is committed to an append-only audit log for post-incident forensics and enterprise TPRM verification.' },
  ]),
})}
${section({
  id: 'guardrails',
  title: 'Security controls engineered into the agent layer',
  body: `<div class="cards cols-4">
  <article class="card card-soc"><h3>Strict RBAC Inheritance</h3><p>Agents cannot escalate privileges through natural-language prompts.</p></article>
  <article class="card card-soc"><h3>Indirect Prompt Injection Hardening</h3><p>Input sanitization and instruction-hierarchy controls stop attacker payloads hidden in command lines, filenames, or email bodies from hijacking workflows.</p></article>
  <article class="card card-soc"><h3>Zero-Data-Retention (ZDR)</h3><p>Binding ZDR architecture ensures customer telemetry and prompts never train base foundation models.</p></article>
  <article class="card card-soc"><h3>Instant Kill Switches</h3><p>Security leads can pause autonomous containment immediately while keeping read-only triage active.</p></article>
</div>
<p class="more"><a href="/security/#agentic-soc">Review Full Enterprise SOC Security Roadmap <span aria-hidden="true">→</span></a></p>`,
})}
${section({
  body: `<div class="evaluate"><div><h3>Request early access</h3><p>Security teams can request a guided walkthrough of the live lab and early access to AegisIQ.</p>
  <a class="btn btn-primary" href="mailto:${ORG.technicalEmail}?subject=AegisIQ%20early%20access" data-meta-event="Lead_TechnicalInquiry">Request early access</a></div></div>`,
})}`,
};

export default [overview, sleep, aegisiq];
