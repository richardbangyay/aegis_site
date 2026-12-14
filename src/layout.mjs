import { SITE_URL, DEMO_URL, LAB_URL, AEGISIQ_URL, GA_ID, ORG, NAV, FOOTER, CHAT_WIDGET_URL } from './site.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = (s = '') => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const abs = (p) => (p.startsWith('http') ? p : SITE_URL + p);

/* ------------------------------------------------------------------ */
/* Reusable content blocks                                             */
/* ------------------------------------------------------------------ */

export function hero({ eyebrow, title, lead, actions = [], aside = '', logo = '', pill = '' }) {
  return `
<section class="hero">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="wrap hero-inner${aside ? ' has-aside' : ''}">
    <div>
      ${logo ? `<div class="hero-logo">${logo}</div>` : ''}
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
      ${pill ? `<p class="status-pill"><span class="dot" aria-hidden="true"></span>${pill}</p>` : ''}
      <h1>${title}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
      ${actions.length ? `<div class="actions">${actions.map(([l, h, k = 'primary', ev]) => button([l, h, k === 'primary' ? 'light' : 'outline-light', ev])).join('')}</div>` : ''}
    </div>
    ${aside ? `<div class="glass">${aside}</div>` : ''}
  </div>
</section>`;
}

export const isExt = (href) => /^https?:/.test(href) && !href.startsWith(SITE_URL);
const evAttr = (ev) => (ev ? ` data-meta-event="${ev}"` : '');

// External links get a visible ↗ and rel="noopener"; `ev` adds a Meta event hook (see static/js/site.js).
export function link(label, href, ev, cls = '') {
  const ext = isExt(href);
  return `<a${cls ? ` class="${cls}"` : ''} href="${esc(href)}"${ext ? ' rel="noopener"' : ''}${evAttr(ev)}>${label}${ext ? ' <span aria-hidden="true">↗</span>' : ''}</a>`;
}

export function button([label, href, kind = 'primary', ev]) {
  return link(label, href, ev, `btn btn-${kind}`);
}

export const LOGOS = {
  aegis: (alt = 'Aegis Sleep Scoring Tool emblem', h = 44) =>
    `<img src="/assets/brand/aegis-logo.svg" alt="${alt}" height="${h}" width="${h}" class="logo-img">`,
  // Official AegisIQ stacked logo (static/assets/brand/aegisiq-logo.svg), cropped to its artwork, 452x322.
  aegisiq: (alt = 'AegisIQ Agentic SOC logo', h = 44) =>
    `<img src="/assets/brand/aegisiq-logo.svg" alt="${alt}" height="${h}" width="${Math.round(h * 452 / 322)}" class="logo-img logo-img-wide">`,
  // MedSleep wordmark, vectorized from medsleep.com's 300px PNG (static/assets/brand/medsleep-logo.svg), 400x111.
  medsleep: (alt = 'MedSleep Inc.', h = 36) =>
    `<img src="/assets/brand/medsleep-logo.svg" alt="${alt}" height="${h}" width="${Math.round(h * 400 / 111)}" class="partner-logo-img">`,
};

// Clinical partner (ORG.partner) as an external link that opens in a new tab.
export function partnerLink(inner, cls = '') {
  return `<a${cls ? ` class="${cls}"` : ''} href="https://medsleep.com" target="_blank" rel="noopener">${inner}</a>`;
}

export function section({ id, eyebrow, title, intro, body = '', tone = '' }) {
  return `
<section class="section${tone ? ' section-' + tone : ''}"${id ? ` id="${id}"` : ''}>
  <div class="wrap">
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
    ${title ? `<h2>${title}</h2>` : ''}
    ${intro ? `<p class="intro">${intro}</p>` : ''}
    ${body}
  </div>
</section>`;
}

export function cards(items, cols = 3) {
  return `<div class="cards cols-${cols}">${items
    .map(
      (c) => `
  <article class="card${c.tone ? ' card-' + c.tone : ''}">
    ${c.kicker ? `<p class="kicker">${c.kicker}</p>` : ''}
    <h3>${c.href ? `<a href="${c.href}">${c.title}</a>` : c.title}</h3>
    ${c.meta ? `<p class="meta">${c.meta}</p>` : ''}
    ${c.text ? `<p>${c.text}</p>` : ''}
    ${c.list ? `<ul>${c.list.map((l) => `<li>${l}</li>`).join('')}</ul>` : ''}
    ${c.cta ? `<p class="card-cta"><a href="${c.href}">${c.cta} <span aria-hidden="true">→</span></a></p>` : ''}
  </article>`
    )
    .join('')}</div>`;
}

export function steps(items) {
  return `<ol class="steps">${items
    .map(
      (s, i) => `
  <li>
    <span class="step-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
    <div><h3>${s.title}</h3><p>${s.text}</p>${s.extra || ''}</div>
  </li>`
    )
    .join('')}</ol>`;
}

export function statusTable(rows) {
  return `<table class="status"><thead><tr><th scope="col">Item</th><th scope="col">Detail</th><th scope="col">Status</th></tr></thead><tbody>${rows
    .map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td><span class="pill">${c}</span></td></tr>`)
    .join('')}</tbody></table>`;
}

export function faqSection(faqs, title = 'Common questions', eyebrow = 'Questions') {
  return section({
    id: 'faq',
    eyebrow,
    title,
    body: `<div class="faq">${faqs
      .map(([q, a]) => `<details><summary><h3>${q}</h3></summary><div class="answer"><p>${a}</p></div></details>`)
      .join('')}</div>`,
  });
}

export const intendedUse = () => `
<aside class="notice" role="note" aria-label="Intended use notice">
  <p><strong>Intended Use Notice:</strong> The Aegis Sleep Scoring Tool is currently undergoing clinical validation and is restricted to pilot evaluation and investigational use. It is not yet cleared by Health Canada or the U.S. FDA for standalone clinical diagnosis.</p>
</aside>`;

export function cta({ title, text, actions, note = '', eyebrow = '' }) {
  return `
<section class="cta">
  <div class="wrap">
    <div class="cta-card">
      <div class="cta-copy">
        ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
        <h2>${title}</h2>
        <p>${text}</p>
        ${note ? `<p class="cta-note">${note}</p>` : ''}
      </div>
      <div class="actions">${actions.map(button).join('')}</div>
    </div>
  </div>
</section>`;
}

export const contactCta = (subject = 'Ascend Aegis inquiry') =>
  cta({
    title: 'Talk to Ascend Aegis',
    eyebrow: 'Contact',
    text: 'Investors, clinical partners, security teams and press can reach the right team directly.',
    note: `<span>General &amp; Investors: <a href="mailto:${ORG.email}" data-meta-event="Lead_InvestorInquiry">${ORG.email}</a></span><span>Technical &amp; Security: <a href="mailto:${ORG.technicalEmail}" data-meta-event="Lead_TechnicalInquiry">${ORG.technicalEmail}</a></span>`,
    actions: [['Email us', `mailto:${ORG.email}?subject=${encodeURIComponent(subject)}`, 'primary', 'Lead_InvestorInquiry']],
  });

export const prose = (html) => `<div class="wrap"><div class="prose">${html}</div></div>`;

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */

const orgNode = () => ({
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: ORG.name,
  alternateName: [ORG.shortName, 'Aegis'],
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/assets/brand/aegis-logo-512.png`,
    width: 512,
    height: 512,
  },
  description: ORG.summary,
  slogan: ORG.tagline,
  email: ORG.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: ORG.address.street,
    addressLocality: ORG.address.city,
    addressRegion: ORG.address.region,
    postalCode: ORG.address.postalCode,
    addressCountry: ORG.address.country,
  },
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'customer support', email: ORG.email, areaServed: ['CA', 'US'], availableLanguage: 'en' },
    { '@type': 'ContactPoint', contactType: 'technical support', email: ORG.technicalEmail, availableLanguage: 'en' },
  ],
  knowsAbout: [
    'Agentic AI',
    'Generative AI',
    'Polysomnography scoring',
    'AASM sleep scoring rules',
    'Sleep medicine',
    'Security operations centre (SOC)',
    'Threat hunting',
    'Edge computing',
    'Mesh networking',
  ],
});

export function graph(page) {
  const url = abs(page.path);
  const crumbs = [['Home', '/'], ...(page.breadcrumbs || []), ...(page.path === '/' ? [] : [[page.crumb || page.navTitle || page.h1 || page.title, page.path]])];
  const nodes = [
    orgNode(),
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Ascend Aegis',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-CA',
    },
    {
      '@type': page.type || 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: page.about ? page.about.map((id) => ({ '@id': id })) : { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-CA',
      dateModified: page.updated,
      ...(page.path !== '/' && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}/assets/og-image.png` },
    },
  ];
  if (page.path !== '/') {
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name: stripTags(name), item: abs(p) })),
    });
  }
  if (page.faqs?.length) {
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      isPartOf: { '@id': `${url}#webpage` },
      mainEntity: page.faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: stripTags(q),
        acceptedAnswer: { '@type': 'Answer', text: stripTags(a) },
      })),
    });
  }
  nodes.push(...(page.schema || []));
  return { crumbs, json: JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c') };
}

/* ------------------------------------------------------------------ */
/* Page shell                                                          */
/* ------------------------------------------------------------------ */

function header(path) {
  const cur = (item) => path === item.href || path.startsWith(item.href);
  const items = NAV.map((item) => `<li><a href="${item.href}"${cur(item) ? ' aria-current="page"' : ''}>${item.label}</a></li>`).join('');
  return `
<a class="skip" href="#main-content">Skip to main content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="Ascend Aegis Corporation — Home"><img src="/assets/brand/aegis-lockup.svg" alt="" width="113" height="28"></a>
    <nav class="nav" aria-label="Primary">
      <ul class="nav-list">${items}</ul>
    </nav>
    <div class="header-actions">
      <button type="button" class="btn btn-primary btn-sm" data-open-contact aria-haspopup="dialog" aria-controls="contact-drawer">Talk to Us</button>
    </div>
    <details class="mobile-nav">
      <summary aria-label="Open menu"><span></span><span></span><span></span></summary>
      <nav aria-label="Primary (mobile)"><ul>${items}<li><button type="button" class="btn btn-primary" data-open-contact aria-haspopup="dialog" aria-controls="contact-drawer">Talk to Us</button></li></ul></nav>
    </details>
  </div>
</header>`;
}

function contactDrawer() {
  return `
<dialog class="drawer" id="contact-drawer" aria-labelledby="contact-title">
  <div class="drawer-inner">
    <button type="button" class="drawer-close" data-close-contact aria-label="Close">×</button>
    <h2 id="contact-title">Connect with Ascend Aegis</h2>
    <p class="drawer-sub">Select the right team for a direct response.</p>
    <div class="drawer-path">
      <p class="kicker">Pre-Seed Investors &amp; Partnerships</p>
      <h3>Investors, Clinical Partners &amp; Press</h3>
      <p>For pre-seed diligence, data room access, clinic partnerships, or media inquiries.</p>
      <a class="btn btn-primary" href="mailto:${ORG.email}" data-meta-event="Lead_InvestorInquiry">${ORG.email}</a>
    </div>
    <div class="drawer-path">
      <p class="kicker">Product Demos &amp; Security Diligence</p>
      <h3>Technical, Demo &amp; TPRM Inquiries</h3>
      <p>For Sleep Scoring demo access, AegisIQ live lab walkthroughs, or security documentation.</p>
      <a class="btn btn-primary" href="mailto:${ORG.technicalEmail}" data-meta-event="Lead_TechnicalInquiry">${ORG.technicalEmail}</a>
    </div>
  </div>
</dialog>`;
}

function breadcrumbs(crumbs) {
  return `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${crumbs
    .map(([n, p], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="${p}">${n}</a></li>`))
    .join('')}</ol></nav>`;
}

function footer() {
  return `
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a href="/" aria-label="Ascend Aegis Corporation — Home"><img src="/assets/brand/aegis-lockup-white.svg" alt="" width="129" height="32" loading="lazy"></a>
      <p><strong>${ORG.name}</strong><br>${ORG.blurb}</p>
      <p>${ORG.address.city}, ${ORG.address.region}, Canada</p>
    </div>
    ${FOOTER.map(
      (col) => `<nav aria-label="${col.heading}"><h2>${col.heading}</h2><ul>${col.links.map(([l, h, ev]) => `<li>${link(l, h, ev)}</li>`).join('')}</ul></nav>`
    ).join('')}
    <div><h2>Direct Contact</h2><ul>
      <li><span class="f-label">General &amp; Investors</span><a href="mailto:${ORG.email}" data-meta-event="Lead_InvestorInquiry">${ORG.email}</a></li>
      <li><span class="f-label">Technical &amp; Security</span><a href="mailto:${ORG.technicalEmail}" data-meta-event="Lead_TechnicalInquiry">${ORG.technicalEmail}</a></li>
    </ul></div>
  </div>
  <div class="wrap footer-base">
    <p>© 2026–2027 ${ORG.name}. All rights reserved. · <a href="/privacy/">Privacy Policy</a> · <a href="/accessibility/">Accessibility Statement</a></p>
    <p class="reg-notice"><strong>Regulatory Notice:</strong> The Aegis Sleep Scoring Tool is currently in clinical validation and intended for investigational and pilot evaluation use only. AegisIQ lab environments run production detection logic and AI agents on simulated, explicitly labeled telemetry.</p>
  </div>
</footer>`;
}

export function render(page) {
  const { crumbs, json } = graph(page);
  const url = abs(page.path);
  const title = page.path === '/' ? page.title : `${page.title}`;
  const ga = GA_ID
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script src="/js/ga.js?v=${process.env.ASSET_JS_VER || '1'}" data-ga="${GA_ID}"></script>`
    : '';
  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
<meta name="theme-color" content="#0f1830">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="Ascend Aegis">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.ogDescription || page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_CA">
<meta name="twitter:card" content="summary_large_image">
${page.published ? `<meta property="article:published_time" content="${page.published}">` : ''}
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/brand/aegis-mark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="text/plain" title="LLM summary" href="/llms.txt">
<link rel="alternate" type="application/rss+xml" title="Aegis news" href="/news/feed.xml">
<link rel="preload" href="/assets/fonts/geist-latin-wght.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css?v=${process.env.ASSET_CSS_VER || '1'}">
<script type="application/ld+json">${json}</script>
${ga}
</head>
<body>
${header(page.path)}
<main id="main-content" tabindex="-1"${page.metaView ? ` data-meta-view="${page.metaView}"` : ''}>
${page.path === '/' ? '' : breadcrumbs(crumbs)}
${page.body}
</main>
${footer()}
${CHAT_WIDGET_URL ? `<script src="${esc(CHAT_WIDGET_URL)}" data-brand="aegis" defer></script>` : ''}
${contactDrawer()}
<script src="/js/site.js?v=${process.env.ASSET_SITEJS_VER || '1'}" defer></script>
</body>
</html>
`;
}
