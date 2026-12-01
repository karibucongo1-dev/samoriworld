# samori.net keyword implementation ("Prompt B"), 1 Dec 2026

Branch `seo/samori-net-keyword-audit-2026-12`, created from `main` at `648ac12`. Nothing has been deployed or pushed. No deploy script was run, and `karibucongo/`, `samori-co-uk/` and all config and key files are untouched.

Inputs: `docs/samori-net-keyword-audit-recommendations-2026-11-29.pdf` (the audit), `seo-audit/samori-gsc/` (Search Console export, last 16 months, git-ignored), the built site in `out/`, and the 28 Nov 2026 live snapshot on branch `samori-net-live-snapshot` (commit `d3216e7`).

## 1. What changed (4 commits)

| Commit | Change |
|---|---|
| `eb804ec` | **Consent fix.** `/destinations/abidjan/` and `/destinations/abuja/` loaded the Travelpayouts `tpembd.com` widget with a live `src`, so it ran before consent and `npm test` failed on `main`. Both now use `<script type="text/plain" data-consent-src="…">`. `consent.js` activates these after Accept whatever its `data-load` list says (it sets `async` itself), and `public/.htaccess` already allows `tpembd.com` in `script-src`, `connect-src` and `frame-src`. Every other `public/**/index.html` that mentions tpembd was checked: 27 pages, all gated. |
| `c7b9bdb` | **Destination guides: Dubai, Doha, Kenya, London** (audit priority clusters 1 and 2). New titles follow the audit pattern; "& Itinerary" appears only where the page has a day-by-day route (Dubai and Doha 4-day, Kenya 8-day), so London's title leaves it out. H1 is now "[Place] Travel Guide". Each page gets a two-sentence direct answer built from facts already on it (best time, suggested stay, areas) with a link to the matching where-to-stay guide, plus BreadcrumbList and Article JSON-LD, escaped the same way as `serializeJsonLd()`. Kiwi.com affiliate links get `rel="nofollow sponsored noopener"`. New descriptions for Dubai and Doha; Doha's had line breaks inside the attribute. |
| `eaafadb` | **Where-to-stay guides: Dubai, London, Doha, Kenya** (priority cluster 1). Optional `metaTitle`, `directAnswer`, `destinationGuide` and `updated` fields in `src/lib/hotel-guides.ts`; the template in `src/app/(guides)/hotels/[slug]/page.tsx` renders the answer and a link to the destination guide under the hero, and emits BreadcrumbList, Article and FAQPage JSON-LD (the FAQs are visible on the page) through `JsonLd`. Titles: "Where to Stay in [Place] — Best Areas & Hotels"; the H1 stays "Where to Stay in [Place]", so the hub and the hotel guide keep separate intents. Area CTA links (KKday/Klook via Travelpayouts) now have `rel="sponsored nofollow noopener"`. Guides without the new fields render exactly as before. |
| (this file) | Report. |

### Before and after

| URL | Title before → after | H1 before → after |
|---|---|---|
| /destinations/dubai/ | Dubai Travel Guide — Towers, the Palm & the Desert → **Dubai Travel Guide — What to See, Where to Stay & Itinerary** | Dubai → **Dubai Travel Guide** |
| /destinations/doha/ | Doha Travel Guide — Souqs, Skyline & Desert → **Doha Travel Guide — What to See, Where to Stay & Itinerary** | Doha → **Doha Travel Guide** |
| /destinations/kenya/ | Kenya Travel Guide — Safari, Coast & Nairobi → **Kenya Travel Guide — What to See, Where to Stay & Itinerary** | Kenya → **Kenya Travel Guide** |
| /destinations/london/ | London Destination Guide → **London Travel Guide — What to See & Where to Stay** | London → **London Travel Guide** |
| /hotels/where-to-stay-in-dubai/ | Where to Stay in Dubai → **Where to Stay in Dubai — Best Areas & Hotels** | unchanged |
| /hotels/where-to-stay-in-london/ | Where to Stay in London → **Where to Stay in London — Best Areas & Hotels** | unchanged |
| /hotels/where-to-stay-in-doha/ | Where to Stay in Doha → **Where to Stay in Doha — Best Areas & Hotels** | unchanged |
| /hotels/where-to-stay-in-kenya/ | Where to Stay in Kenya → **Where to Stay in Kenya — Best Areas & Hotels** | unchanged |

All titles keep " | Samori World". Every changed page keeps its self-referencing, trailing-slash canonical on `https://www.samori.net/`.

Why these eight pages: the audit names "where to stay" (Dubai, London, Doha, Kenya and their city hubs) as priority 1. Search Console shows small but non-zero impressions for several of them (Doha 12 at position 8.6, London 11 at 9.0, Dubai 9 at 20.8, Kenya 6 at 39.8, Kenya hotel guide 3 at 89.7). Larger numbers sit on pages that are report-only here (Muanda 104, Kinshasa 37, Pointe-Noire 27) or not in git (Samsonite pages, 11–15 each). The totals are too small to measure precisely, so read changes as direction only.

Not changed, deliberately: the Doha city guide shows its booking widget in the hero, above the facts grid, which breaks the writer rule "static table above any widget". Fixing it means moving the widget, a layout change the audit doesn't ask for. Recommended as a follow-up.

## 2. Report-only

### Muanda (`/destinations/muanda/`)

Current: title "Muanda Travel Guide — Hotels & Sights", H1 "Muanda", self-canonical, 478 words. It is samori.net's best page in Search Console (104 impressions, average position 13.8; the query "muanda" alone has 63 impressions at 14.1). Its opening line and 86% of its 8-word phrases also appear on karibucongo.com's Muanda guide, which is now twice as long.

What I would change, after the 30-day check and not before:
- Rewrite the opening paragraph, which is currently word for word the same as Karibu Congo's, so the page has its own introduction; keep the title, which is working.
- Change the H1 to "Muanda Travel Guide" and add a two-sentence direct answer saying it is in the DRC's Kongo Central province.
- Add a short "More detail" link to `https://www.karibucongo.com/destinations/muanda/`.
- Do **not** canonicalise it to Karibu Congo or redirect it while it earns impressions. Revisit at 60 days.

### Product pages in `public/`

| Page | Current title / H1 | Recommendation |
|---|---|---|
| /bagsmart/ | "BAGSMART Hanging Toiletry Bag — Everything in its place" / "Unpack once. Find everything." | H1 should name the product ("BAGSMART Hanging Toiletry Bag"); add " \| Samori World"; add Product JSON-LD with visible specs only. |
| /bagsmart-2pcs/ | "BAGSMART Clear Toiletry Bags, 2 Pack — No unpacking at security" / "Through security. Without unpacking." | Same: product-name H1, site suffix, Product JSON-LD. |
| /stover/ | "Stover Convertible Garment Duffel Bag - Samori World" | 4 of 9 affiliate links lack `sponsored`; fix the `rel`. Title fine. |
| /stover-women/ | "Stover Women's Garment Duffel Bag: Size & Features \| Samori" | 3 of 9 affiliate links lack `sponsored`; suffix should be "Samori World". |
| /luhxe/ | "Luhxe Convertible Travel Bag — One bag. Two trips ahead." / "Pack for the trip. Not around it." | Product-name H1; "carry-on sized" needs qualifying by airline (audit guardrail). |
| /lycamobile/ | "Lyca Mobile — Stay Connected on the Go" | The page is a US prepaid SIM offer priced in $; keep it out of UK targeting until the offer changes (audit). Title could say "Lyca Mobile US Prepaid SIM". |

## 3. Samsonite and other live-only product pages (awaiting approval)

Facts, checked 1 Dec 2026: each URL fetched over HTTPS and compared with the 28 Nov snapshot in git (`d3216e7`, branch `samori-net-live-snapshot`). All seven live pages are byte-for-byte identical to the snapshot.

| URL | HTTP | Canonical | Robots | In sitemap | In llms.txt | GSC (16 months) |
|---|---|---|---|---|---|---|
| /luggage/ | 200 | self | none (indexable) | no | yes | not in export |
| /samsonite-neopulse-spinner/ | 200 | self | none | no | yes | 14 impressions, pos 7.6 |
| /samsonite-litebox/ | 200 | self | none | no | yes | not in export |
| /samsonite-scure-spinner/ | 200 | self | none | no | yes | 11, pos 8.8 |
| /samsonite-base-boost-spinner/ | 200 | self | none | no | yes | 15, pos 9.1 |
| /patagonia/ | 200 | self | none | no | yes | 4, pos 6.0 |
| /belkin-travelbag/ | 200 | self | none | no | yes | 1, pos 9.0 |

Other observations: six pages load `consent.js` (`data-load="ga"`) and none loads GA, emrld.ltd or tpembd before consent. `/belkin-travelbag/` has no `consent.js`, but it loads no trackers either. Four pages each have one Amazon link without `sponsored` (Neopulse, S'Cure, Base Boost, Patagonia). Each page's images are inside its own folder.

`scripts/pull-samori-net.sh` exists and is read-only on the server, but it needs your SSH password: this environment has no key or agent, so I did not run it. The snapshot above came from git instead.

**Recommendation:** they should be in the sitemap. They are indexable, self-canonical, already listed in `llms.txt` and already earning impressions. Make `main` match the live site by adding them to `public/`, so the existing sitemap code picks them up. No `sitemap.ts` change is needed.

Exact change (not applied):

```
git checkout d3216e7 -- samori-net/live/luggage samori-net/live/samsonite-neopulse-spinner \
  samori-net/live/samsonite-litebox samori-net/live/samsonite-scure-spinner \
  samori-net/live/samsonite-base-boost-spinner samori-net/live/patagonia samori-net/live/belkin-travelbag
for p in luggage samsonite-neopulse-spinner samsonite-litebox samsonite-scure-spinner \
         samsonite-base-boost-spinner patagonia belkin-travelbag; do
  git mv "samori-net/live/$p" "public/$p"
done
npm test && NEXT_PUBLIC_SITE_URL=https://www.samori.net npm run build
grep -c '<loc>' out/sitemap.xml   # expect 47 + 7 = 54
```

`handMadeRoutes()` in `src/app/sitemap.ts` lists every `public/**/index.html` that isn't `noindex` and whose canonical is its own URL, so all seven would appear automatically. The deploy then uploads identical files (it is additive and compares checksums, so nothing changes on the server). In the same change I would add `rel="sponsored"` to the four Amazon links, and later decide whether `/belkin-travelbag/` should load `consent.js` like the others.

The alternative is listing the seven URLs in `nextRoutes`. I don't recommend it: `nextRoutes` is meant for Next.js pages, and the build wouldn't produce the files.

## 4. Cross-site duplication (samori.net vs karibucongo.com, read-only)

Shared 8-word phrases = share of each page's body text that also appears on the other site's page.

| Topic | Titles | H1 | Opening paragraph | Meta description | Shared body text (samori / karibu) | Owner | What the other site should do |
|---|---|---|---|---|---|---|---|
| Conkouati-Douli | near-identical ("Conkouati-Douli National Park Guide") | identical | identical | 83% word overlap | 94% / 95% | **Karibu Congo** | samori.net: rewrite as a short summary linking to Karibu Congo, or set `rel=canonical` to `https://www.karibucongo.com/discover-congo/conkouati/` (2 impressions only, low risk) |
| Brazzaville | different | identical ("Brazzaville") | identical | 70% | 89% / 86% | **Karibu Congo** | samori.net: canonical to Karibu Congo or rewrite with a different angle; Karibu Congo should be expanded next (it wasn't in the November run) |
| Pointe-Noire | different | similar | 85% (Karibu Congo now says "Republic of Congo") | 18% | 87% / 52% | **Karibu Congo** (deeper since 30 Nov) | samori.net: rewrite the opening and add a link to Karibu Congo; fix its description, which says "how to get there by air or from Pointe-Noire" (should be Brazzaville); it has 27 impressions, so rewrite rather than canonicalise |
| Kinshasa | different | similar | identical | 14% | 71% / 32% | **Karibu Congo** | samori.net: rewrite the opening, H1 "Kinshasa Travel Guide", link to Karibu Congo for safety, entry and the river crossing; keep the URL (37 impressions) |
| Muanda | different | similar | identical | 48% | 86% / 43% | **Karibu Congo** for depth | samori.net: see section 2 (unique intro plus link; no canonical while it earns 104 impressions) |
| Abidjan | identical apart from the brand | identical | identical | identical | 100% / 79% | **Karibu Congo** (samori.net already canonicalises to it) | Fine as is; consistent with the audit. Optionally redirect later |
| Abuja | identical apart from the brand | identical | identical | identical | 100% / 97% | **Karibu Congo** (samori.net already canonicalises to it) | Fine as is |

Also found: `public/destinations/pointe-noire/images/samori-net/destinations/pointe-noire/index.html` is a stray nested copy of the Pointe-Noire page. It is live (HTTP 200) with its canonical pointing to `/destinations/pointe-noire/`, and the sitemap correctly leaves it out. Recommend deleting it in a later cleanup, and on the server, since deploys never delete.

None of the samori.net Congo pages was changed in this run.

## 5. Tests

Final run, after the last commit:
- `npm test`: **12 tests, 12 pass, 0 fail** (on `main` before this branch: 11 pass, 1 fail, the consent test).
- `NEXT_PUBLIC_SITE_URL=https://www.samori.net npm run build`: **succeeds** ("Compiled successfully"); `out/index.html` canonical is `https://www.samori.net/`.
- The built sitemap has 47 URLs (unchanged count; no page added or removed).
- Headless Chromium against `out/` at 390 px with external requests blocked: all 8 edited pages plus Abidjan and Abuja return 200, show the new text, and load no `tpembd.com` script before consent. The only page errors are `tailwind is not defined` on the Tailwind-CDN pages, which comes from blocking the CDN and appears on unedited pages too.
- Metadata check: one title, one H1 and one canonical per edited page; JSON-LD present (2 blocks on the city guides, 3 on the hotel guides); no affiliate link without `sponsored` on the 8 edited pages.

## 6. Re-check dates (after you deploy)

Use Search Console Pages and Queries, compared with the 16-month export in `seo-audit/samori-gsc/`.

| When | Date (if deployed 1–2 Dec) | Check |
|---|---|---|
| Deploy day | — | URL Inspection → Request indexing for the 8 URLs; confirm the live titles and H1s; confirm the Google-selected canonical is the page itself. Decide on the Samsonite change (section 3). |
| 30 days | 31 Dec 2026 | Impressions and position for /destinations/doha/, /london/, /dubai/, /kenya/ and the four hotel guides; whether "where to stay in …" queries land on the hotel guide and "… travel guide" on the city guide (no swapping). Muanda baseline unchanged? Then apply the Muanda recommendation. |
| 60 days | 30 Jan 2027 | CTR on the 8 pages; FAQ or breadcrumb rich results in Search Console's Enhancements; the Samsonite pages in the sitemap report (if approved). Decide on the Congo canonicals and rewrites (section 4). |
| 90 days | 1 Mar 2027 | Keep, refine or roll back each change against the baseline; next batch from the audit (Istanbul, Rome, Paris hubs; luggage cluster). |

No ranking or traffic gains are claimed; the numbers are small and only observed data will count.
