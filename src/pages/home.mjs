import { hero, section, link, LOGOS, partnerLink } from '../layout.mjs';
import { DEMO_URL, LAB_URL, AEGISIQ_URL, SITE_URL, ORG } from '../site.mjs';

// The five-step agent loop shared by both products (blueprint 1.4).
export const LOOP = [
  ['Watch', 'Ingests raw overnight PSG streams (EDF) over encrypted clinic connections.', 'Ingests continuous endpoint, cloud, identity, and security telemetry across isolated pipelines.'],
  ['Investigate', 'Filters signal noise, aligns channels into 30-second epochs, and scores sleep stages and respiratory events under AASM rules.', 'Correlates alerts and context under analyst RBAC permissions, eliminates false positives, and executes threat hunts.'],
  ['Draft', 'Generates structured hypnograms, AHI/ODI indices, and clinician-ready draft reports.', 'Drafts executive incident summaries, custom detection rules, and step-by-step containment plans.'],
  ['Approve', 'Sleep technologists and physicians review, edit, and sign off on every diagnostic report.', 'Analysts govern configurable HITL tiers, from Read-Only investigation to gated containment with kill switches.'],
  ['Record', 'Logs every preprocessing step, model inference, and clinician edit back to the raw study.', 'Writes every prompt, tool call, query, and reasoning trace into an immutable, append-only audit log.'],
];

export const loopTable = () => `
<div class="table-scroll" role="region" aria-label="Five-step agent loop" tabindex="0">
<table class="loop-table">
  <caption class="sr-only">The five-step agent loop in each product</caption>
  <thead><tr><th scope="col">Step</th><th scope="col">Stage</th><th scope="col">Aegis Sleep Scoring Tool</th><th scope="col">AegisIQ (Agentic SOC)</th></tr></thead>
  <tbody>${LOOP.map(([stage, sleep, soc], i) => `<tr><td class="mono">0${i + 1}</td><th scope="row">${stage}</th><td>${sleep}</td><td>${soc}</td></tr>`).join('')}</tbody>
</table>
</div>`;

export default {
  path: '/',
  title: 'Ascend Aegis | Agentic AI for Clinical Sleep Diagnostics & SOC Operations',
  description:
    'Ascend Aegis builds verifiable agentic AI for high-stakes overnight workflows: the Aegis Sleep Scoring Tool (in clinical validation with MedSleep Inc.) and AegisIQ Agentic SOC.',
  ogTitle: 'AI agents that keep watch. Humans who make the call.',
  ogDescription: 'One verifiable agentic architecture built for AASM sleep diagnostics and continuous security operations.',
  updated: '2026-12-13',
  schema: [
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#products`,
      name: 'Ascend Aegis products',
      itemListElement: [
        { '@type': 'ListItem', position: 1, url: `${SITE_URL}/products/sleep-scoring/`, name: 'Aegis Sleep Scoring Tool' },
        { '@type': 'ListItem', position: 2, url: `${SITE_URL}/products/aegisiq/`, name: 'AegisIQ Agentic SOC' },
      ],
    },
  ],
  body: () => `
${hero({
  eyebrow: 'Ascend Aegis Corporation · Agentic AI for High-Stakes Operations',
  title: 'AI agents that keep watch. Humans who make the call.',
  lead: 'Ascend Aegis Corporation builds verifiable agentic AI for overnight clinical diagnostics and continuous cybersecurity operations. Both platforms monitor data streams too large for human teams to inspect manually. They investigate raw data, draft structured outputs, and require qualified human approval before finalizing any record.',
  actions: [
    ['Explore Products', '/products/'],
    ['View Security Roadmap', '/security/', 'ghost'],
  ],
})}

<section class="proof" aria-label="Proof points">
  <div class="wrap">
    <dl class="proof-grid">
      <div><dt>Clinical Validation</dt><dd class="partner-dd"><span>Active partner:</span> ${partnerLink(LOGOS.medsleep('MedSleep Inc.', 30), 'partner-logo')}</dd></div>
      <div><dt>Validation Benchmark</dt><dd>95.39% target accuracy across multi-site expansion</dd></div>
      <div><dt>Agentic SOC Lab</dt><dd>Production detection rules &amp; AI agents live on simulated telemetry</dd></div>
      <div><dt>Compliance Architecture</dt><dd>SaMD (FDA 510(k) / Health Canada) &amp; SOC 2 / ISO 42001 tracks</dd></div>
    </dl>
  </div>
</section>

${section({
  id: 'platform',
  eyebrow: 'The Platform',
  title: 'Two regulated verticals. One verifiable engine.',
  intro: 'Both products watch over critical operations that run all night. The agents carry the multi-step analytical load; physicians and security analysts retain final authority.',
  body: `<div class="cards cols-2">
  <article class="card product-card card-sleep">
    <div class="product-head">${LOGOS.aegis()}<p class="badge"><span class="dot" aria-hidden="true"></span>Clinical Validation · Partner: MedSleep Inc.</p></div>
    <h3>Aegis Sleep Scoring Tool</h3>
    <p>An AASM-compliant agentic sleep scoring platform that ingests overnight polysomnography (PSG) recordings, checks signal integrity, scores 30-second epochs, and drafts physician-ready reports.</p>
    <p class="card-links">${link('How Sleep Scoring Works <span aria-hidden="true">→</span>', '/products/sleep-scoring/')}${link('Open Live Demo', DEMO_URL, 'Initiate_SleepDemo')}</p>
  </article>
  <article class="card product-card card-soc">
    <div class="product-head">${LOGOS.aegisiq()}<p class="badge badge-soc"><span class="dot" aria-hidden="true"></span>Live in Aegis Labs · Simulated Events / Production Engine</p></div>
    <h3>AegisIQ — Agentic SOC</h3>
    <p>An autonomous Security Operations Centre where AI agents triage alerts, investigate context under strict RBAC boundaries, hunt threats, and draft containment plans behind human approval gates.</p>
    <p class="card-links">${link('How AegisIQ Works <span aria-hidden="true">→</span>', '/products/aegisiq/')}${link('Visit aegisiq.ca', AEGISIQ_URL)}${link('Enter Live Lab', LAB_URL, 'Initiate_AegisIQLab')}</p>
  </article>
</div>`,
})}

${section({
  id: 'agent-loop',
  eyebrow: 'Shared Architecture',
  title: 'Agentic execution. Generative drafting. Human sign-off.',
  intro: 'Agentic AI performs the multi-step operational investigation; generative AI drafts the human-readable documentation. Neither acts without a verifiable audit trail.',
  body: loopTable(),
})}

${section({
  id: 'compliance',
  eyebrow: 'Regulatory &amp; Enterprise Trust',
  title: 'Compliance engineered as a moat, not an afterthought.',
  intro: 'We build to clear hospital procurement, SaMD regulatory review, and enterprise Third-Party Risk Management (TPRM) from day one.',
  body: `<div class="cards cols-2">
  <article class="card card-sleep"><h3>Clinical &amp; SaMD Track</h3><p>ISO 13485:2016 QMS, IEC 62304 software lifecycle, peer-reviewed publication, and parallel FDA 510(k) and Health Canada Class II submissions.</p></article>
  <article class="card card-soc"><h3>Enterprise SOC &amp; AI Assurance Track</h3><p>SOC 2 Type II, ISO/IEC 27001 &amp; 42001, Zero-Data-Retention (ZDR) isolation, prompt-injection hardening, and third-party AI red teaming.</p></article>
</div>
<p class="more"><a href="/security/">Read Full Dual-Track Roadmap <span aria-hidden="true">→</span></a></p>`,
})}

${section({
  id: 'edges',
  eyebrow: 'Technical Defensibility',
  title: 'Built for noisy real-world environments.',
  body: `<div class="cards cols-3">
  <article class="card"><h3>Signal Quality Before Inference</h3><p>Clinical sensors drop and enterprise logs break. Our pipelines rejoin split streams, isolate artifacts, and flag low-confidence intervals before an agent drafts a finding.</p></article>
  <article class="card"><h3>Edge &amp; Mesh Resilience</h3><p>Designed to keep operating across bandwidth-constrained, remote, and sovereign environments without fragile cloud-only assumptions.</p></article>
  <article class="card"><h3>Proprietary Signal Transferability</h3><p>Our time-aware diagnostic foundation transfers beyond sleep medicine—establishing our regulatory expansion pathway into Cardiac Ultrasound (Echocardiography).</p></article>
</div>`,
})}

<section class="band" aria-labelledby="band-title">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="wrap band-inner">
    <h2 id="band-title">Inspect the work directly.</h2>
    <p>Test the interactive sleep demo, step inside the live AegisIQ lab, or request our pre-seed validation and regulatory dossier.</p>
    <div class="actions">
      <a class="btn btn-light" href="mailto:${ORG.email}?subject=Ascend%20Aegis%20Pre-Seed%20Inquiry" data-meta-event="Lead_InvestorInquiry">Request Pre-Seed Dossier</a>
      <a class="btn btn-outline-light" href="/products/">Explore Live Product Demos</a>
    </div>
  </div>
</section>`,
};
