import { esc, abs } from './layout.mjs';
import { SITE_URL } from './site.mjs';

const fmt = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const formatDate = fmt;

// Turns an article definition into a page with Article/NewsArticle schema.
export function articlePage(a, { kind, parent, parentLabel, related = [] }) {
  const url = abs(a.path);
  return {
    path: a.path,
    title: `${a.title} | Ascend Aegis`,
    crumb: a.short || a.title,
    breadcrumbs: [[parentLabel, parent]],
    description: a.description,
    updated: a.updated || a.date,
    published: a.date,
    ogType: 'article',
    faqs: a.faqs,
    schema: [
      {
        '@type': kind,
        '@id': `${url}#article`,
        headline: a.title,
        description: a.description,
        datePublished: a.date,
        dateModified: a.updated || a.date,
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: { '@id': `${url}#webpage` },
        image: `${SITE_URL}/assets/og-image.png`,
        inLanguage: 'en-CA',
        ...(a.keywords && { keywords: a.keywords.join(', ') }),
        ...(a.about && { about: a.about }),
      },
    ],
    body: () => `
<article class="article">
  <header class="hero article-head">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="wrap hero-inner">
    <p class="eyebrow">${a.kicker || parentLabel}</p>
    <h1>${a.title}</h1>
    <p class="lead">${a.description}</p>
    <p class="byline">By Ascend Aegis · <time datetime="${a.date}">${fmt(a.date)}</time>${a.updated && a.updated !== a.date ? ` · Updated <time datetime="${a.updated}">${fmt(a.updated)}</time>` : ''}</p>
    </div>
  </header>
  ${a.summary ? `<div class="wrap"><aside class="tldr" aria-label="Key points"><h2 class="h4">Key points</h2><ul>${a.summary.map((s) => `<li>${s}</li>`).join('')}</ul></aside></div>` : ''}
  <div class="wrap"><div class="prose">${a.content}</div></div>
  ${a.faqs ? `<div class="wrap"><div class="prose"><h2>Questions</h2>${a.faqs.map(([q, ans]) => `<h3>${q}</h3><p>${ans}</p>`).join('')}</div></div>` : ''}
  ${related.length ? `<nav class="wrap related" aria-label="Related"><h2 class="h4">Related</h2><ul>${related.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></nav>` : ''}
</article>`,
  };
}

export function articleList(items, base) {
  return `<ul class="article-list">${items
    .map(
      (a) => `<li><article>
  <p class="meta"><time datetime="${a.date}">${fmt(a.date)}</time>${a.tag ? ` · ${esc(a.tag)}` : ''}</p>
  <h3><a href="${a.path}">${a.title}</a></h3>
  <p>${a.description}</p>
</article></li>`
    )
    .join('')}</ul>`;
}
