// Static site generator for aaegis-ai.com. No dependencies: `node build.mjs` writes ./dist.
import { readdir, mkdir, writeFile, cp, rm, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { render, hero, section, abs } from './src/layout.mjs';
import { SITE_URL, ORG, DEMO_URL, NAV, CHAT_ORIGIN } from './src/site.mjs';
import { rss, NEWS } from './src/pages/news.mjs';
import { GUIDES } from './src/pages/resources.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(join(root, 'static'), out, { recursive: true });

// Chat widget: allow its host in the Content Security Policy (script, API calls, logo) only when it is turned on.
if (CHAT_ORIGIN) {
  const swaFile = join(out, 'staticwebapp.config.json');
  const swa = JSON.parse(await readFile(swaFile, 'utf8'));
  const h = swa.globalHeaders;
  h['content-security-policy'] = h['content-security-policy']
    .split(';')
    .map((d) => (/^\s*(script-src|connect-src|img-src)\s/.test(d) ? `${d.trimEnd()} ${CHAT_ORIGIN}` : d))
    .join(';');
  await writeFile(swaFile, JSON.stringify(swa, null, 2) + '\n');
  console.log(`Chat widget on: ${CHAT_ORIGIN} added to the CSP`);
}

// Cache-busting: version CSS/JS URLs by content hash so browsers never mix new HTML with an old stylesheet.
const hashOf = async (f) => createHash('sha256').update(await readFile(join(root, 'static', f))).digest('hex').slice(0, 10);
process.env.ASSET_CSS_VER = await hashOf('css/site.css');
process.env.ASSET_JS_VER = await hashOf('js/ga.js');
process.env.ASSET_SITEJS_VER = await hashOf('js/site.js');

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
        lead: 'The page may have moved when the site was reorganised.',
        actions: [['Go to the home page', '/'], ['Explore Products', '/products/', 'ghost']],
      }) +
      section({
        title: 'Popular pages',
        body: `<ul class="plain-links">${[['Aegis Sleep Scoring Tool', '/products/sleep-scoring/'], ['AegisIQ Agentic SOC', '/products/aegisiq/'], ['Security & Regulatory Roadmap', '/security/'], ['News', '/news/'], ['Resources', '/resources/']].map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>`,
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

// llms.txt (https://llmstxt.org), following the blueprint's drop-in version.
await writeFile(
  join(out, 'llms.txt'),
  `# Ascend Aegis Corporation

> Ascend Aegis Corporation builds verifiable agentic AI systems for high-stakes overnight operations: clinical sleep diagnostics and continuous cybersecurity operations. Agents investigate and draft; qualified humans approve every final record.

## Products
- [Aegis Sleep Scoring Tool](${abs('/products/sleep-scoring/')}): An AASM-compliant agentic polysomnography (PSG) scoring platform in clinical validation with MedSleep Inc. Live demo: ${DEMO_URL}
- [AegisIQ Agentic SOC](${abs('/products/aegisiq/')}): An Agentic Security Operations Centre with RBAC-bound AI agents, configurable human-in-the-loop gates and immutable audit trails, running in a live lab on simulated, labeled telemetry. Site: https://aegisiq.ca/ Lab: https://lab.aegisiq.ca/login

## Architecture
Both products follow one 5-step human-in-the-loop architecture: Watch -> Investigate -> Draft -> Approve -> Record.

## Security & Regulatory Roadmap
- [Security & Compliance](${abs('/security/')}): Dual-track roadmap covering ISO 13485, IEC 62304, FDA 510(k) and Health Canada Class II for the Sleep Scoring Tool, and SOC 2, ISO/IEC 27001, ISO/IEC 42001 and AI red teaming for AegisIQ.

## News & Resources
- [News](${abs('/news/')}): Official corporate, clinical, and product releases.
${NEWS.map((a) => `  - [${a.title}](${abs(a.path)})`).join('\n')}
- [Resources](${abs('/resources/')}): Blogs, operational use cases, AASM/SOC guides and technical docs.
${GUIDES.map((a) => `  - [${a.title}](${abs(a.path)}): ${a.description}`).join('\n')}
  - [Glossary](${abs('/resources/glossary/')})

## Contact
- Investors, Partnerships & Press: ${ORG.email}
- Technical, Demos & Security Documentation: ${ORG.technicalEmail}

## Optional
- [Full site text](${SITE_URL}/llms-full.txt)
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
    pages.filter((p) => !p.noindex).map((p) => `---\n\nURL: ${abs(p.path)}\nTitle: ${p.title}\nDescription: ${p.description}\n\n${toText(p.body)}`).join('\n\n') +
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
