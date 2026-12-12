import { SITE_URL, DEMO_URL, GA_ID, ORG, NAV, FOOTER } from './site.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = (s = '') => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const abs = (p) => (p.startsWith('http') ? p : SITE_URL + p);

/* ------------------------------------------------------------------ */
/* Reusable content blocks                                             */
/* ------------------------------------------------------------------ */

export function hero({ eyebrow, title, lead, actions = [], aside = '' }) {
  return `
<section class="hero">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="wrap hero-inner${aside ? ' has-aside' : ''}">
    <div>
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
      <h1>${title}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
      ${actions.length ? `<div class="actions">${actions.map(([l, h, k = 'primary']) => button([l, h, k === 'primary' ? 'light' : 'accent'])).join('')}</div>` : ''}
    </div>
    ${aside ? `<div class="glass">${aside}</div>` : ''}
  </div>
</section>`;
}

export function button([label, href, kind = 'primary']) {
  const ext = /^https?:/.test(href) && !href.startsWith(SITE_URL);
  return `<a class="btn btn-${kind}" href="${esc(href)}"${ext ? ' rel="noopener"' : ''}>${label}</a>`;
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
<aside class="notice" aria-label="Intended use">
  <h2 class="h4">Intended use</h2>
  <p>The Aegis Sleep Tool is not currently offered for independent commercial diagnostic use. It is limited to validation, pilot evaluation and investigational research while Health Canada MDEL and FDA requirements are completed.</p>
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

export const demoCta = () =>
  cta({
    eyebrow: 'Demo',
    title: 'Try the Aegis Sleep Tool demo',
    text: 'Upload a public or de-identified overnight PSG and see how the Aegis agent scores it under the AASM Manual v3. Access codes are reviewed by the Aegis team.',
    actions: [
      ['Open the demo', DEMO_URL, 'primary'],
      ['About the demo', '/demo/', 'ghost'],
    ],
  });

export const contactCta = (subject = 'Enquiry about Aegis') =>
  cta({
    title: 'Talk to Aegis',
    eyebrow: 'Contact',
    text: 'Sleep clinics, security teams, investors and collaborators can write to us directly.',
    note: `<span>General: <a href="mailto:${ORG.email}">${ORG.email}</a></span><span>Technical, security and validation: <a href="mailto:${ORG.technicalEmail}">${ORG.technicalEmail}</a></span>`,
    actions: [
      ['Email us', `mailto:${ORG.email}?subject=${encodeURIComponent(subject)}`, 'primary'],
      ['Contact page', '/contact/', 'ghost'],
    ],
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
  const isActive = (item) =>
    item.href === path || (item.children || []).some((c) => c.href === path) || (item.href !== '/' && path.startsWith(item.href) && !item.children);
  const desktop = NAV.map((item) => {
    const cur = isActive(item);
    if (!item.children) {
      return `<li><a href="${item.href}"${cur ? ' aria-current="page"' : ''}>${item.label}</a></li>`;
    }
    return `<li class="has-menu"><a href="${item.href}"${cur ? ' class="is-active"' : ''} aria-haspopup="true">${item.label}<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></a>
      <ul class="menu">${item.children
        .map((c) => `<li><a href="${c.href}"${c.href === path ? ' aria-current="page"' : ''}><strong>${c.label}</strong><span>${c.note}</span></a></li>`)
        .join('')}</ul></li>`;
  }).join('');
  const mobile = NAV.map((item) =>
    item.children
      ? `<li><span class="m-group">${item.label}</span><ul>${item.children.map((c) => `<li><a href="${c.href}">${c.label}</a></li>`).join('')}</ul></li>`
      : `<li><a href="${item.href}">${item.label}</a></li>`
  ).join('');
  return `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="Ascend Aegis home"><img src="/assets/brand/aegis-lockup.svg" alt="AEGIS" width="113" height="28"></a>
    <nav class="nav" aria-label="Main">
      <ul class="nav-list">${desktop}</ul>
    </nav>
    <div class="header-actions">
      <a class="btn btn-ghost btn-sm" href="/contact/">Talk to us</a>
      <a class="btn btn-primary btn-sm" href="/demo/">Try the demo</a>
    </div>
    <details class="mobile-nav">
      <summary aria-label="Open menu"><span></span><span></span><span></span></summary>
      <nav aria-label="Mobile"><ul>${mobile}<li><a class="btn btn-primary" href="/demo/">Try the demo</a></li><li><a href="/contact/">Talk to us</a></li></ul></nav>
    </details>
  </div>
</header>`;
}

function breadcrumbs(crumbs) {
  return `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${crumbs
    .map(([n, p], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="${p}">${n}</a></li>`))
    .join('')}</ol></nav>`;
}

function footer() {
  const a = ORG.address;
  return `
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <img src="/assets/brand/aegis-lockup-white.svg" alt="AEGIS" width="129" height="32" loading="lazy">
      <p>${ORG.tagline}. Aegis builds agentic AI for high-stakes work, starting with sleep medicine and security operations.</p>
      <address>
        <strong>${ORG.name}</strong><br>
        ${a.street}<br>${a.city}, ${a.region}, Canada ${a.postalCode}<br>
        <a href="mailto:${ORG.email}">${ORG.email}</a>
      </address>
    </div>
    ${FOOTER.map(
      (col) => `<nav aria-label="${col.heading}"><h2>${col.heading}</h2><ul>${col.links.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></nav>`
    ).join('')}
  </div>
  <div class="wrap footer-base">
    <p>Copyright © ${new Date().getFullYear()} ${ORG.name}. All rights reserved.</p>
    <p>The Aegis Sleep Tool is limited to validation, pilot evaluation and investigational research. It is not a licensed medical device.</p>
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
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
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
<main id="main">
${page.path === '/' ? '' : breadcrumbs(crumbs)}
${page.body}
</main>
${footer()}
</body>
</html>
`;
}
