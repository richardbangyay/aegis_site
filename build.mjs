// Static site generator for aaegis-ai.com. No dependencies: `node build.mjs` writes ./dist.
import { readdir, mkdir, writeFile, cp, rm, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { render, hero, section, abs } from './src/layout.mjs';
import { SITE_URL, ORG, DEMO_URL, NAV } from './src/site.mjs';
import { rss, NEWS } from './src/pages/news.mjs';
import { GUIDES } from './src/pages/resources.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(join(root, 'static'), out, { recursive: true });

// Cache-busting: version CSS/JS URLs by content hash so browsers never mix new HTML with an old stylesheet.
const hashOf = async (f) => createHash('sha256').update(await readFile(join(root, 'static', f))).digest('hex').slice(0, 10);
process.env.ASSET_CSS_VER = await hashOf('css/site.css');
process.env.ASSET_JS_VER = await hashOf('js/ga.js');

// Collect pages from src/pages/*.mjs (each default export is a page or an array of pages).
const pages = [];
for (const f of (await readdir(join(root, 'src/pages'))).filter((f) => f.endsWith('.mjs')).sort()) {
  const mod = await import(pathToFileURL(join(root, 'src/pages', f)));
  pages.push(...[mod.default].flat());
}
pages.sort((a, b) => (a.path === '/' ? -1 : b.path === '/' ? 1 : a.path.localeCompare(b.path)));

const seen = new Set();
for (const p of pages) {
  if (seen.has(p.path)) throw new Error(`Duplicate path ${p.path}`);
  seen.add(p.path);
  if (!p.title || !p.description) throw new Error(`Missing title/description on ${p.path}`);
  if (p.description.length > 300) console.warn(`! long description (${p.description.length}) on ${p.path}`);
  p.body = typeof p.body === 'function' ? p.body() : p.body;
  const dir = join(out, p.path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), render(p));
}

// 404 page
await writeFile(
  join(out, '404.html'),
  render({
    path: '/404.html',
    title: 'Page not found | Ascend Aegis',
    crumb: 'Page not found',
    description: 'The page you were looking for could not be found.',
    noindex: true,
    updated: '2026-12-12',
    body:
      hero({
        eyebrow: '404',
        title: 'Page not found',
        lead: 'The page may have moved when the site was reorganised into one page per topic.',
        actions: [['Go to the home page', '/'], ['Browse resources', '/resources/', 'ghost']],
      }) +
      section({
        title: 'Popular pages',
        body: `<ul class="plain-links">${[['Aegis Sleep Scoring Tool', '/sleep-tool/'], ['Sleep Scoring Tool demo', '/demo/'], ['AegisIQ Agentic SOC', '/soc/'], ['News', '/news/'], ['Contact', '/contact/']].map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>`,
      }),
  })
);

// sitemap.xml
const priority = (p) => (p === '/' ? '1.0' : p.split('/').length <= 3 ? '0.8' : '0.6');
await writeFile(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => !p.noindex)
  .map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${p.updated}</lastmod><priority>${priority(p.path)}</priority></url>`)
  .join('\n')}
</urlset>
`
);

// robots.txt: allow everything, including AI crawlers, and point to the sitemap.
await writeFile(
  join(out, 'robots.txt'),
  `# Ascend Aegis welcomes search engines and AI assistants.
User-agent: *
Allow: /

# AI crawlers (explicitly allowed for Generative Engine Optimization)
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: Bingbot
User-agent: CCBot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
);

// llms.txt (https://llmstxt.org): a curated, markdown map of the site for language models.
const link = (p) => `[${p.crumb || p.title}](${abs(p.path)})`;
const byPath = Object.fromEntries(pages.map((p) => [p.path, p]));
const line = (path, note) => `- [${byPath[path].crumb || byPath[path].title}](${abs(path)}): ${note || byPath[path].description}`;
await writeFile(
  join(out, 'llms.txt'),
  `# Ascend Aegis

> ${ORG.summary}

Key facts:
- Legal name: ${ORG.name}. Headquarters: ${ORG.address.street}, ${ORG.address.city}, ${ORG.address.region}, Canada ${ORG.address.postalCode}.
- Principle: AI agents do the first pass; a qualified person approves every decision; every step is kept in an audit trail.
- Aegis Sleep Scoring Tool: scores overnight sleep studies (polysomnography) under AASM rules and drafts a report for physician sign-off. In clinical validation with Canadian sleep centres; 4,000 patient files ingested for training. Health Canada MDEL in progress; FDA 510(k) pre-submission scheduled. Not currently offered for independent commercial diagnostic use.
- Aegis Sleep Scoring Tool demo: ${DEMO_URL} (access code required; public or de-identified EDF/EDF+ data only; not for diagnosis). Clinical partner: ${ORG.partner.name}
- AegisIQ Agentic SOC: security operations centre run by AI agents; running in the Aegis lab; early access open to security teams.
- Contact: ${ORG.email} (general), ${ORG.technicalEmail} (technical, security, validation).

## Products
${line('/sleep-tool/')}
${line('/our-solution/')}
${line('/clinical-validation/')}
${line('/for-clinics/')}
${line('/demo/')}
${line('/soc/')}

## Company
${line('/about/')}
${line('/how-it-works/')}
${line('/architecture/')}
${line('/security-compliance/')}
${line('/vision/')}
${line('/investors/')}
${line('/contact/')}
${line('/faq/')}

## News
${NEWS.map((a) => `- [${a.title}](${abs(a.path)}): ${a.description}`).join('\n')}

## Resources
${GUIDES.map((a) => `- [${a.title}](${abs(a.path)}): ${a.description}`).join('\n')}
${line('/resources/glossary/')}

## Optional
- [Full site text](${SITE_URL}/llms-full.txt): every page of this site as plain text.
- [Sitemap](${SITE_URL}/sitemap.xml)
`
);

// llms-full.txt: the text of every page, for assistants that want everything in one fetch.
const toText = (html) =>
  html
    .replace(/<(script|style|svg|nav|header|footer)[\s\S]*?<\/\1>/gi, '')
    .replace(/<h([1-4])[^>]*>/gi, (_, n) => '\n\n' + '#'.repeat(+n) + ' ')
    .replace(/<\/(h[1-4])>/gi, '\n')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<(dt)[^>]*>/gi, '\n- ')
    .replace(/<\/dt>/gi, ': ')
    .replace(/<(p|div|section|tr|summary|aside)[^>]*>/gi, '\n')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, h, t) => `${t} (${h.startsWith('/') ? SITE_URL + h : h})`)
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n /g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
await writeFile(
  join(out, 'llms-full.txt'),
  `# Ascend Aegis: full site text\n\n> ${ORG.summary}\n\n` +
    pages.map((p) => `---\n\nURL: ${abs(p.path)}\nTitle: ${p.title}\nDescription: ${p.description}\n\n${toText(p.body)}`).join('\n\n') +
    '\n'
);

// RSS feed for news
await mkdir(join(out, 'news'), { recursive: true });
await writeFile(join(out, 'news', 'feed.xml'), rss());

// Web app manifest
await writeFile(
  join(out, 'site.webmanifest'),
  JSON.stringify(
    {
      name: 'Ascend Aegis',
      short_name: 'Aegis',
      start_url: '/',
      display: 'browser',
      background_color: '#ffffff',
      theme_color: '#0a2254',
      icons: [
        { src: '/assets/brand/aegis-icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/assets/brand/aegis-icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/assets/brand/aegis-mark.svg', sizes: 'any', type: 'image/svg+xml' },
      ],
    },
    null,
    2
  )
);

console.log(`Built ${pages.length} pages into dist/ for ${SITE_URL}`);
