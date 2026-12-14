import { hero, section } from '../layout.mjs';
import { ORG, CHAT_WIDGET_URL } from '../site.mjs';

const U = '2026-12-13';

export default [
  {
    path: '/company/',
    title: 'Company | Ascend Aegis Corporation',
    crumb: 'Company',
    description: 'Ascend Aegis Corporation, a Toronto-based company building verifiable agentic AI for overnight clinical diagnostics and continuous cybersecurity operations.',
    // Blueprint rule: keep noindex until leadership bios and corporate profile copy are published.
    noindex: true,
    updated: U,
    body: () => `
${hero({ eyebrow: 'Company', title: 'Ascend Aegis Corporation', lead: 'Corporate profile and leadership details are being finalized ahead of our upcoming announcement.' })}
${section({ body: `<p class="intro">For pre-seed investor, partnership, or press inquiries, reach our team at <a href="mailto:${ORG.email}" data-meta-event="Lead_InvestorInquiry">${ORG.email}</a>.</p>` })}`,
  },
  {
    path: '/privacy/',
    title: 'Privacy Policy | Ascend Aegis Corporation',
    crumb: 'Privacy Policy',
    description: 'Privacy policy for www.aaegis-ai.com.',
    noindex: true,
    updated: U,
    body: () => `
${hero({ eyebrow: 'Legal', title: 'Privacy Policy', lead: 'Our full privacy policy is being finalized.' })}
${section({ body: `<p class="intro">This site uses Google Analytics to measure visits. Questions about personal information can be sent to <a href="mailto:${ORG.email}">${ORG.email}</a>.</p>${CHAT_WIDGET_URL ? `
<h2>Aegis Assistant (AI chat)</h2>
<p>The chat assistant on this site is powered by Anthropic's Claude. Your messages are sent to our chat service and to Anthropic to generate answers. The conversation is kept in your browser tab, not stored by us. We log which features of the chat are used, without the text of your messages.</p>
<p>If you choose to contact the team through the chat, the form collects your name, email address and, optionally, your organization, role and message. We use these only to reply to your enquiry. A copy of the chat is shared with the team only if you tick the box to include it.</p>` : ''}` })}`,
  },
  {
    path: '/accessibility/',
    title: 'Accessibility Statement | Ascend Aegis Corporation',
    crumb: 'Accessibility Statement',
    description: 'Ascend Aegis aims for WCAG 2.2 Level AA conformance on www.aaegis-ai.com.',
    updated: U,
    body: () => `
${hero({ eyebrow: 'Legal', title: 'Accessibility Statement', lead: 'Ascend Aegis Corporation aims for this website to conform to the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA.' })}
${section({ body: `<div class="prose"><p>The site supports keyboard navigation, a skip link to the main content, visible focus indicators, labelled landmarks, and text alternatives for logos and icons.</p><p>If you meet a barrier on this site, write to <a href="mailto:${ORG.email}?subject=Accessibility%20feedback">${ORG.email}</a> and we will respond.</p></div>` })}`,
  },
];
