import { hero, section } from '../layout.mjs';
import { ORG } from '../site.mjs';

const phase = ([n, title, months, focus, items]) => `
<li class="phase">
  <div class="phase-head"><span class="phase-num">Phase ${n}</span><span class="phase-months">${months}</span></div>
  <h3>${title}</h3>
  <p class="phase-focus"><strong>Focus:</strong> ${focus}</p>
  <ul>${items.map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`).join('')}</ul>
</li>`;

const CLINICAL = [
  [1, 'Infrastructure &amp; Quality Systems', 'Months 0–6', 'Building the Institutional Backbone', [
    ['ISO 13485:2016 Certification', 'Implementation of a comprehensive Quality Management System (QMS) tailored for AI-driven diagnostics.'],
    ['SOC 2 Type II Finalization', 'Leveraging our Crimson Security Inc. partnership to ensure the diagnostic engine meets global standards for data sovereignty and cybersecurity.'],
    ['IEC 62304 Compliance', 'Establishing life-cycle requirements for medical device software to ensure safe and repeatable code deployment.'],
  ]],
  [2, 'Clinical Validation &amp; Peer Review', 'Months 6–12', 'Strengthening the “Gold Standard” Proof', [
    ['MedSleep Pilot Expansion', 'Completing multi-site clinical validation to solidify the 95.39% accuracy metrics across diverse patient demographics.'],
    ['Peer-Reviewed Publication', 'Submission of validation data to leading sleep medicine journals (such as the Journal of Clinical Sleep Medicine)—a decisive trust signal moving the product from software to science.'],
    ['Pivotal Study Initiation', 'Launching the final clinical trial required for formal regulatory submission.'],
  ]],
  [3, 'Market Authorization &amp; Clearance', 'Months 12–18', 'Achieving Formal Market Entry', [
    ['FDA 510(k) Submission (USA)', 'Filing as a Class II Software as a Medical Device (SaMD) for automated sleep scoring.'],
    ['Health Canada Class II Medical Device Establishment License', 'Parallel submission to capture the North American market, leveraging the MedSleep partnership for Canadian clinical proof.'],
    ['HIPAA / GDPR Audit', 'Finalizing jurisdictional privacy audits to support seamless global data handling.'],
  ]],
  [4, 'Vertical Expansion &amp; Global Scaling', 'Months 18–24+', 'Transitioning to a Multi-Vertical Platform', [
    ['CE Mark (MDR) Submission', 'Initiating European market entry protocols.'],
    ['Cardiac Ultrasound (Echocardiography) Pilot', 'Utilizing Proprietary Signal Transferability to begin the regulatory pathway for our second diagnostic vertical.'],
    ['Post-Market Surveillance', 'Implementing real-time AI performance monitoring to maintain accuracy and safety as the platform scales to 1,000+ labs.'],
  ]],
];

const SOC = [
  [1, 'Foundational Cloud &amp; Data Security', 'Months 1–6', 'Passing Baseline Enterprise TPRM Checks', [
    ['SOC 2 Type 1 &amp; Type 2', 'Establishing baseline controls for security, availability, and confidentiality with audit scope explicitly covering the AI orchestration layer and telemetry ingestion pipelines.'],
    ['ISO/IEC 27001:2022 Certification', 'Building a globally recognized Information Security Management System (ISMS), paired with ISO/IEC 27017 (cloud security) and ISO/IEC 27018 (PII protection in the cloud).'],
    ['Data Isolation &amp; Zero-Data-Retention (ZDR)', 'Architecting multi-tenant logical isolation so customer telemetry and prompts never leak across tenants, executing binding ZDR agreements with third-party foundation model providers (e.g., Anthropic, OpenAI, AWS Bedrock), and guaranteeing customer data is never used to train base models.'],
    ['Regional Data Residency', 'Standing up sovereign and regional cloud instances (Canada, EU, US) so regulated buyers meet local privacy laws including PIPEDA and GDPR without cross-border friction.'],
  ]],
  [2, 'Agentic Architecture &amp; Product Guardrails', 'Months 4–9', 'Live Verifiable Controls During Proof-of-Value (PoV) Trials', [
    ['Strict RBAC Inheritance', 'AI agents execute queries and actions strictly under the invoking analyst’s Role-Based Access Control (RBAC) permissions, preventing privilege escalation through natural-language prompts.'],
    ['Configurable Human-in-the-Loop (HITL) Gates', 'Granular autonomy tiers allowing buyers to run agents in Read-Only / Investigation mode before enabling Autonomous Containment (host isolation, token revocation) with mandatory approval workflows and instant kill switches.'],
    ['Immutable Audit Trails', 'Append-only logging of every prompt, tool call, raw telemetry query, and reasoning step so security teams can replay and verify every agent verdict.'],
    ['Indirect Prompt Injection Hardening', 'Input sanitization and instruction-hierarchy guardrails ensuring malicious payloads hidden in attacker command lines, filenames, or email bodies cannot hijack agent workflows.'],
  ]],
  [3, 'AI Governance &amp; Assurance Certifications', 'Months 8–14', 'Differentiating Through Dedicated AI Assurance', [
    ['ISO/IEC 42001 Certification', 'Implementing and auditing an Artificial Intelligence Management System (AIMS) to prove formal governance over AI lifecycle risks, bias, and transparency.'],
    ['NIST AI RMF &amp; EU AI Act Alignment', 'Publishing a formal compliance mapping across the NIST AI Risk Management Framework (Govern, Map, Measure, Manage) and EU AI Act transparency and human-oversight obligations.'],
    ['CSA STAR Level 2 &amp; AIUC-1 Assurance', 'Registering on the Cloud Security Alliance STAR Registry and completing agentic-specific assurance assessments (AIUC-1) to validate autonomous workflow safety.'],
    ['Third-Party AI Red Teaming', 'Commissioning independent offensive security testing against prompt injection, tool misuse, and cross-tenant data extraction, with published executive summaries of findings and remediations.'],
  ]],
  [4, 'Public Sector &amp; High-Regulation Expansion', 'Months 12–24+', 'High-Assurance Sovereign &amp; Tier-1 Financial Readiness', [
    ['FedRAMP High &amp; Sovereign Equivalents', 'Initiating U.S. FedRAMP authorization alongside national cloud frameworks—including Canada’s CCCS ITSP.50.103, Australia’s IRAP, and Germany’s BSI C5.'],
    ['Self-Serve Trust Center', 'Consolidating SOC 2 reports, ISO certificates, sub-processor lists, ZDR attestations, AI red-team summaries, and pre-filled CAIQ / SIG security questionnaires into an automated portal to compress enterprise procurement cycles.'],
  ]],
];

export default {
  path: '/security/',
  title: 'Security & Regulatory Roadmap | Ascend Aegis Corporation',
  crumb: 'Security',
  description:
    'Explore Ascend Aegis’s dual-track roadmap: FDA 510(k), Health Canada, and ISO 13485 clearance for clinical diagnostics alongside SOC 2, ISO 27001, and ISO 42001 for AegisIQ.',
  updated: '2026-12-13',
  body: () => `
${hero({
  eyebrow: 'Security &amp; Regulatory Roadmap',
  title: 'De-risking market entry through clinical rigor and global compliance.',
  lead: 'Ascend Aegis takes a proactive regulatory and security posture, treating compliance as a competitive moat rather than an afterthought. Our clinical roadmap follows the Software as a Medical Device (SaMD) framework, while our Agentic SOC security architecture progresses from foundational cloud certifications to dedicated AI governance, third-party red teaming, and sovereign public-sector readiness.',
})}
<section class="section">
  <div class="wrap">
    <div class="tabs" data-tabs data-meta-event-tab="ViewContent_SecurityRoadmap">
      <div role="tablist" aria-label="Roadmaps" class="tablist">
        <button role="tab" id="tab-clinical" aria-controls="clinical-samd" aria-selected="true">Clinical &amp; SaMD Regulatory Roadmap <span class="tab-sub">(Aegis Sleep)</span></button>
        <button role="tab" id="tab-soc" aria-controls="agentic-soc" aria-selected="false" tabindex="-1">Enterprise Security &amp; AI Governance <span class="tab-sub">(AegisIQ SOC)</span></button>
      </div>
      <div role="tabpanel" id="clinical-samd" aria-labelledby="tab-clinical" class="tabpanel" tabindex="0">
        <h2>The path to global clinical clearance</h2>
        <p class="intro">Built on the Software as a Medical Device (SaMD) framework to maintain verifiable diagnostic standards across sleep medicine and future signal-based verticals.</p>
        <ol class="phases phases-sleep">${CLINICAL.map(phase).join('')}</ol>
      </div>
      <div role="tabpanel" id="agentic-soc" aria-labelledby="tab-soc" class="tabpanel" tabindex="0">
        <h2>Enterprise TPRM &amp; Agentic SOC assurance roadmap</h2>
        <p class="intro">Winning enterprise procurement requires progressive trust—moving from foundational cloud isolation to native agent guardrails, formal AI governance, and sovereign public-sector readiness.</p>
        <ol class="phases phases-soc">${SOC.map(phase).join('')}</ol>
      </div>
    </div>
  </div>
</section>
${section({
  body: `<div class="evaluate"><div>
  <h3>Need documentation for hospital IT, TPRM, or investor diligence?</h3>
  <p>Request our architecture overview, privacy boundaries, or compliance timeline directly from our engineering team.</p>
  <a class="btn btn-primary" href="mailto:${ORG.technicalEmail}?subject=Security%20%26%20Compliance%20Documentation%20Request" data-meta-event="Lead_TechnicalInquiry">Contact ${ORG.technicalEmail}</a>
</div></div>`,
})}`,
};
