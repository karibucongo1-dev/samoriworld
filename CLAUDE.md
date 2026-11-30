# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## What this repo holds

Three websites. Each is a static site deployed over rsync/SSH to Namecheap shared hosting (premium354):

| Site | Source | Output | Deploy |
|---|---|---|---|
| samori.net (travel) | repo root: Next.js App Router in `src/` + hand-made pages in `public/` | `out/` | `./deploy.sh` |
| karibucongo.com (Congo travel) | `karibucongo/site/`: the **live built site** (HTML/JS/images), not source | itself | `./deploy-karibucongo.sh` |
| samori.co.uk (UK tech reviews) | **live files exist only in `public_html` on the host**; `scripts/pull-samori-co-uk.sh` copies them into `samori-co-uk-live/` (read-only on the server) | n/a | none safe yet (see below) |

`samori-co-uk/` is an **unused Next.js scaffold**, not the source of samori.co.uk. Never run `samori-co-uk/deploy_tech.sh`: it deploys the scaffold with `rsync --delete` and would wipe the live site. `seo-audit/` (`FINDINGS.md`, `PHASE2.md`, `urls.csv`) and `samori-co-uk/samori-phase3-pull-live-site-prompt.md` hold the current samori.co.uk SEO work and the owner's corrections to it.

`DEPLOY.md` is the deploy runbook (security checks, smoke tests, rollback, known issues). Read it before you deploy or change `.htaccess`.

## Commands (repo root / samori.net)

```
npm ci
npm run dev
npm run build        # static export to out/ (next.config.js: output 'export', trailingSlash, unoptimized images)
npm test             # node --test with --experimental-strip-types on tests/*.test.ts
node --experimental-strip-types --test tests/json-ld.test.ts   # one test file
node --experimental-strip-types --test --test-name-pattern='sitemap' tests/*.test.ts   # one test by name
python3 scripts/compare-live.py   # compare out/ with the live site, route by route (read-only)
```

`npm run lint` calls `next lint`, which Next 16 removed, so it fails. No ESLint config exists yet.

Tests import `.ts` files using the `.ts` extension (`allowImportingTsExtensions`), so test-imported modules in `src/lib` must stay free of syntax that Node's type stripping can't handle (enums, namespaces, parameter properties).

## samori.net architecture

- **Two page sources merged into one export.** Next.js routes in `src/app/` sit next to hand-written static HTML in `public/` (most destination guides in `public/destinations/<city>/index.html`, plus `things-to-do/`, `privacy/` and product pages such as `bagsmart/`, `luhxe/`, `lycamobile/`, `stover/`). Edit the `public/` pages as plain HTML. The React `/destinations/` index page (`src/app/(site)/destinations/page.tsx`) has to list every static destination by hand; a missing card drops it from the site.
- **Route groups.** `src/app/(site)/` holds the main pages, wrapped by `AppHeader`/`SiteFooter`. `src/app/(guides)/` holds the Bali blog post and `hotels/[slug]`, which turns each entry of `src/lib/hotel-guides.ts` into `/hotels/where-to-stay-in-<key>/`.
- **Sitemap** (`src/app/sitemap.ts`) combines the `nextRoutes` list, the hotel guides for the current site, and every `public/**/index.html` that isn't `noindex`. When you add a Next.js page, also add it to `nextRoutes`. Tests check this list.
- **Multi-site template.** `src/lib/site-config.ts` reads `NEXT_PUBLIC_SITE_URL` to set `SITE_URL`, `SITE_ID` (`samori-net` | `karibucongo`) and `SITE_NAME`. Hotel guides carry a `site` field. Never hardcode a domain in a page: build URLs with `absoluteUrl()` or relative canonicals plus `metadataBase`. `deploy.sh` builds with `NEXT_PUBLIC_SITE_URL=https://www.samori.net` and aborts if `out/index.html` has a different canonical.
- **Consent gating (important).** `public/consent.js` is the single consent manager. It loads GA, Metricool and Travelpayouts (emrld.ltd) only after the visitor clicks Accept.
  - Static pages: `<script src="/consent.js" data-load="ga,metricool,travelpayouts" defer>`. A booking widget goes in as `<script type="text/plain" data-consent-src="https://tpembd.com/...">`, never as a live `src`. A test fails if any `public/**/index.html` loads `tpembd.com`/`tp.media` directly.
  - React: the root layout includes `ConsentLoader`. Widgets use `whenConsentGranted()` / `requestConsentScripts()` from `src/lib/consent.ts`. Travelpayouts embeds go through `TravelpayoutsWidget`/`TravelpayoutsEmbed`. Never put a raw `<script>` in a Server Component.
  - New external hosts must also be allowed in the CSP in `public/.htaccess`.
- **JSON-LD** goes through `src/components/JsonLd.tsx` / `serializeJsonLd()` in `src/lib/json-ld.ts`, which escapes `<`, `>` and `&`.
- `public/.htaccess` holds the live security headers (HSTS, CSP report-only, GET/HEAD only, no indexes), redirects and caching. Deploys overwrite the server copy, so copy any hand edit from the server into it first.

## karibucongo.com workflow

Edit the files in `karibucongo/site/` directly. Its old Next.js source on the server is stale, so don't regenerate the site from `src/`. `karibucongo/last-sync.sha256` is a checksum manifest of the live server. `deploy-karibucongo.sh` refuses to run if a live file was `EDITED` since the last sync; run `scripts/pull-karibucongo.sh`, commit, then redo the change. Commit the updated manifest after every pull or deploy. The hotel box is `karibucongo/site/hotel-search.js`, loaded as `/hotel-search.js?v=N`; bump `v` in the pages when it changes.

## Deploy invariants

- Deploys are **additive** (no `rsync --delete`), because the live sites have files the build doesn't produce. Keep them that way. The one script that uses `--delete`, `samori-co-uk/deploy_tech.sh`, must not be run.
- The deploy scripts ask for an interactive `[y/N]` confirmation and need SSH credentials the user types themselves. Don't run them unless the user asks.
- After a deploy, `main` should match the live site.

## Content conventions

Writer rules live in `.claude/travel-writer.md` (samori.net) and `.claude/tech-writer.md` (samori.co.uk):
- open each page with a 2-sentence direct answer
- put a pre-rendered static comparison table above any widget or affiliate CTA
- give every page a self-referencing canonical with a trailing slash
- mark affiliate links `rel="nofollow sponsored"`
- add Schema.org JSON-LD

Use UK English throughout; samori.co.uk prices are in £.

Where those files and the code disagree, the code wins. For example, the travel rules say `src/app/blog/[slug]`, but the only post is at `src/app/(guides)/blog/bali-budget-guide/page.tsx`. The tech rules also refer to a `destinations.ts` that doesn't exist.

`docs/` holds handover notes and audits, such as `docs/2026-10-19-seo-consent-handover.md` with its list of open items.
