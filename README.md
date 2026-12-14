# Ascend Aegis website (aaegis-ai.com)

A static, multi-page rebuild of aaegis-ai.com, made for Generative Engine Optimization (GEO) and hosted on **Azure Static Web Apps**.

- One crawlable URL per topic (26 pages), not one long scrolling page.
- Plain HTML generated at build time, so every crawler and AI assistant sees the full content without running JavaScript.
- Per-page `<title>`, meta description, canonical URL, Open Graph tags and schema.org JSON-LD (Organization, WebSite, WebPage, BreadcrumbList, FAQPage, SoftwareApplication, WebApplication, NewsArticle, Article, DefinedTermSet).
- `sitemap.xml`, `robots.txt` (AI crawlers explicitly allowed), `llms.txt`, `llms-full.txt` and a news RSS feed are generated on every build.
- The official Aegis logo (`static/assets/brand/aegis-logo-official.svg`) is the source for every logo, favicon and icon on the site.

## Run locally

Node 20 or newer, no dependencies.

```bash
npm run build      # writes ./dist
npm run serve      # builds, then serves http://localhost:8080
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/site.mjs` | Domain, contact details, top navigation, footer links |
| `src/layout.mjs` | Page shell (header, footer, `<head>`), reusable blocks and structured data |
| `src/pages/*.mjs` | Page content. Each file exports one page or a list of pages |
| `src/pages/news.mjs` | News posts. Add a new entry at the top of `NEWS` to publish |
| `src/pages/resources.mjs` | Guides and glossary |
| `static/` | Copied as-is: CSS, fonts, logos, favicon, `staticwebapp.config.json` |
| `build.mjs` | Generates the pages plus sitemap, robots, llms.txt, RSS, manifest |
| `scripts/make-images.cjs` | Re-renders PNG icons and the social image from the SVG logo |

## The Sleep Tool demo

The demo stays on its own subdomain, `https://sleep.aaegis-ai.com`. The site links to it through the warm-up page at `https://demo.aaegis-ai.com` (which shows a "servers warming up" notice while the scale-to-zero app starts, then forwards) from the header ("Try the demo"), the `/demo/` page, product pages and CTAs. It is linked rather than embedded because the demo sends `X-Frame-Options: DENY` and `frame-ancestors 'none'`, which block iframes, and keeping uploads on a separate origin keeps the upload service isolated from the marketing site.

## Deploying to Azure

1. In the Azure portal, create a **Static Web App** (Free or Standard plan). For **Deployment details** choose **Other** (this repo already has its workflow).
2. Open the new app, choose **Manage deployment token**, and copy the token.
3. In GitHub, go to **Settings → Secrets and variables → Actions → New repository secret**, name it `AZURE_STATIC_WEB_APPS_API_TOKEN` and paste the token.
4. Push to `main` (or re-run the workflow). `.github/workflows/azure-static-web-apps.yml` builds the site and deploys `dist/`. Pull requests get their own preview URL.
5. Custom domain: in the Static Web App, open **Custom domains** and add `www.aaegis-ai.com` (CNAME to the app's `*.azurestaticapps.net` host) and `aaegis-ai.com` (the apex needs an ALIAS/ANAME record or Azure DNS). Azure issues the TLS certificates. Do this only when you are ready to move traffic off the current host.
6. Optional: set a repository variable `SITE_URL` if the canonical domain is not `https://www.aaegis-ai.com`.

Until the secret exists, the workflow still builds the site on every push but skips the deploy step.
