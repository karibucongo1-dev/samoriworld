# karibucongo.com keyword implementation, 30 Nov 2026

Branch `seo/keyword-audit-2026-11`. Scope: `karibucongo/site/` only. Nothing has been deployed, pushed or committed, and no pull or deploy script was run. `kc-flights-config.php`, `hotel-search.js`, `kc-stays-widget.js`, `kc-area-agoda.js` and `kc-cache/` were not opened or changed, and `hotel-search.js` stays at `?v=3`.

Baseline (recorded before any edit): `seo-audit/baseline-karibucongo-before.md`.
Crossing guide outline (not published): `docs/drafts/2026-11-30-kinshasa-brazzaville-crossing-outline.md`.

## 1. Findings

| # | Finding | Status | Action |
|---|---|---|---|
| 1 | Pointe-Noire title was "Pointe-Noire Destination Guide", H1 "Pointe-Noire". | Confirmed | Retitled, H1 changed |
| 2 | Muanda copy said the park was "768 km²" and "the DRC's only marine park". The Ramsar Sites Information Service page for site 788 lists the name "Parc national des Mangroves", national legal designation "national park", area 66,000 ha (660 km²), designated 18 January 1996. The Ramsar information sheet for site 788 says the reserve was created by Ministerial Decree 044/CM/ECN/92 of 2 May 1992. | Confirmed against rsis.ramsar.org/ris/788 and rsis.ramsar.org/RISapp/files/RISrep/CD788RISformer.pdf, both found via web search (direct fetches of the RSIS page returned 502) | Named "Mangroves National Park" in the description, answer, heading and body of /destinations/muanda/ and both alias copies; "also called the Mangroves Marine Park" once (the information sheet records the earlier name "Parc Marin"); "created in 1992, listed as a Ramsar wetland of international importance in 1996" and 66,000 ha, each with both Ramsar citations; "only marine park" removed; "Muanda Marine Reserve" dropped (no source beyond Wikipedia) |
| 3 | Muanda is in Kongo Central, DRC (also spelled Moanda); a separate Moanda exists in Gabon (manganese town, Haut-Ogooué). | Confirmed (Wikipedia for both towns; Kongo Central is the DRC's only province with a coast) | "Which Muanda?" note added |
| 4 | UNESCO World Heritage Committee Decision 45 COM 8B.1 (2023, extended 45th session): "Inscribes the Forest Massif of Odzala-Kokoua, Congo on the World Heritage List, on the basis of criteria (ix) and (x)". | Confirmed: read directly on whc.unesco.org/en/decisions/8073 (HTTP 200) on 30 Nov 2026 | Added on the page as "UNESCO World Heritage listing", quoting the decision; the description uses the same phrase |
| 5 | Odzala: protected 1935, biosphere reserve 1977, park decree 2001, African Parks since 2010 under a 25-year agreement, Lossi added 2020. | Confirmed via African Parks pages in search results; direct fetch 403 | Added |
| 6 | Odzala charter days, camp prices, park fees, open months. | Unresolved | Marked unresolved on the page |
| 7 | Ferry facts, verbatim. GOV.UK DRC safety and security (Transport risks > River travel): "The ferry service between Kinshasa and Brazzaville stops running in the late afternoon and there is no service on Sundays." and, for rivers and lakes generally, "Boats and ferries on the rivers and lakes are poorly maintained and often overloaded." GOV.UK Republic of Congo safety and security (Transport risks > Boat travel): "The river border crossing between Brazzaville and Kinshasa can close without warning." and "The ferry stops running in late afternoon, does not run on Sunday and may be cancelled when there is bad weather. Check before travelling." | Confirmed (both pages read 30 Nov 2026; neither shows an "updated" date) | Worded as "GOV.UK reports…" with "(checked November 2026)" on the Kinshasa guide (table row and paragraph), the Pointe-Noire onward table and the hotel guide (HTML and RSC payloads); the boats sentence now says it applies to the DRC's rivers and lakes generally; the Republic of Congo GOV.UK page added to the Kinshasa sources |
| 8 | The hotel guide said "a 20-minute ferry … doable as a day trip". | Unsourced | Replaced with GOV.UK facts |
| 9 | The FCDO advises against all but essential travel to N'djili and Kimbanseke south of the main airport road, and to part of Kasa-Vubu. | Confirmed (GOV.UK DRC regional risks) | Added to Kinshasa and Muanda |
| 10 | Kongo Central does not appear in the FCDO's DRC advise-against list. | Confirmed (absence on GOV.UK regional risks, 30 Nov 2026) | Stated with the date checked |
| 11 | Loango slave port: on the Republic of Congo's UNESCO Tentative List since 2008, not inscribed; Diosso was the Loango kingdom's capital, with the Musée Mâ-Loango. | Confirmed via search-index entries for the UNESCO record; direct fetch 403 | Added, worded as tentative |
| 12 | The Kinshasa page said it was "the only place in the world where two capital cities look directly at each other". | Not supportable | Reworded |
| 13 | The Kinshasa page gave the airport transfer as "~40 min"; the page itself says the airport is 25 km out. | Unsourced | Stat changed to "~25 km" |
| 14 | Zongo Falls travel time was inconsistent: "roughly 3 hours" (Kinshasa guide), "roughly 4-hour drive" (hotel guide), "3 to 6 hours" and "130 to 135 km" (Zongo Falls guide). Owner direction, 30 Nov 2026: "about 130 km; roughly 3 to 4 hours each way depending on traffic and the rough final stretch". | Owner-confirmed | Applied to the hotel guide (HTML and RSC payloads) and to all 5 places on the Zongo Falls guide (facts strip, plan table, route line, stats, FAQ and its FAQPage JSON-LD); "3 to 6 hours" and "130 to 135 km" removed. Then applied to the Kinshasa guide and its /discover-congo/kinshasa/ copy (HTML plus each page's three RSC .txt files). A site-wide grep for "3 hours" within 300 characters of "Zongo" returns no matches |
| 15 | Muanda: the Banana port (DP World / Mota-Engil), turtle conservation and the MNB flights claims are old copy, not re-verified this run. | Inferred | Left as is |
| 16 | **Consent:** every karibucongo.com page (68 of 68) loads `emrld.ltd/NTUxNzE3.js` (Travelpayouts) in `<head>` with no consent check. `consent.js` gates a different id (`NTUxMTY5`). | Confirmed | **Not changed** (site-wide affiliate attribution change; needs your decision) |
| 17 | `/flights/` shows "Popular Routes" with fares ("New York → Bali from $412" etc.) that have no source or date. | Confirmed | Not changed; recommend removal |
| 18 | `/flights/` providers: the deep links go to Aviasales and Kiwi.com (global metasearch); the site's own fare widget already queries FIH and BZV on the Kinshasa and Brazzaville pages. Whether the config allow-list includes FIH/BZV was not checked, because the config file is off-limits. | Inferred | Title **not** changed (see 7) |
| 19 | `/destinations/index.html-bak` is in the repo (and so on the server); it differs from `index.html` (528 vs 578 words). | Confirmed | Report only |
| 20 | Istanbul, Kenya, London (and Doha, Dubai, Manchester) on karibucongo.com canonicalise to samori.net, which is why they are not in the sitemap. That is consistent. | Confirmed | Report only |
| 21 | Duplicate pairs `/discover-congo/{pointe-noire,kinshasa,muanda}/` and the stray `/discover-congo/destinations/muanda/` canonicalise to the `/destinations/` pages; three `/discover-congo/` copies still link to each other. | Confirmed | Head tags synced; body left; 301s recommended |
| 22 | `npm test` fails 1 of 12 tests: samori.net `public/destinations/abidjan/` and `abuja/` load `tpembd.com` directly (added in `933e875`). | Confirmed, pre-existing, samori.net | Not changed (out of scope) |
| 23 | Search Console (10 Aug–27 Nov): Muanda 279 impressions at average position 10.3; Pointe-Noire 214 at 37.3; homepage 147 impressions and 13 clicks. No "visit congo" queries in the export. | Confirmed (small numbers, direction only) | Measurement baseline |

## 2. Keyword-to-URL map (UK monthly estimates; close variants overlap and are not summed)

| URL | Primary | Supporting |
|---|---|---|
| /discover-congo/ | visit congo (70; Google Ads gives "visit drc" and "visit the congo" the same figure, so treat it as one cluster) | congo travel (170), congo tourism (90), republic of congo travel (10) |
| /destinations/pointe-noire/ | pointe-noire congo (1,000) | pointe noire beaches, diosso gorge, loango |
| /destinations/muanda/ | muanda (140) | moanda drc, muanda beach, mangroves marine park |
| /discover-congo/odzala-kokoua/ | odzala kokoua national park (170) | odzala gorillas, odzala camps |
| /destinations/kinshasa/ | kinshasa travel guide (10) | visit kinshasa (10), kinshasa drc |
| /hotels/where-to-stay-in-kinshasa/ | hotels in kinshasa (260) | where to stay in kinshasa, gombe hotels |
| /flights/ | flights to kinshasa (260) — proposed only | london to kinshasa flights (260), flights to brazzaville (50) |
| /discover-congo/garamba/, /lola-ya-bonobo/, /zongo-falls/, /conkouati/, /destinations/kundelungu-national-park/ | unchanged (90 / 30 / 50 / 10 / 10) | — |
| /destinations/brazzaville/, /destinations/lubumbashi/ | semantic targets, untested | — |

City, hotel and flight intent stay on separate URLs. The Kinshasa city guide now points to the hotel guide for area choice instead of repeating it.

## 3. Before/after: titles, H1s, descriptions

| URL | Title before → after | H1 before → after | Description after |
|---|---|---|---|
| /destinations/pointe-noire/ | Pointe-Noire Destination Guide → **Pointe-Noire Travel Guide, Republic of Congo** | Pointe-Noire → **Pointe-Noire Travel Guide** | Pointe-Noire travel guide for the Republic of Congo (Congo-Brazzaville): Côte Sauvage beaches, Diosso Gorge, the Loango coast, where to stay and how to travel on. |
| /destinations/muanda/ | Muanda Destination Guide → **Muanda Travel Guide: DRC Beaches & Mangroves** | Muanda → **Muanda Travel Guide** | Muanda travel guide for the DRC's Atlantic coast in Kongo Central: beaches, Mangroves National Park, sea turtles, where to stay and flights from Kinshasa. |
| /discover-congo/odzala-kokoua/ | unchanged | unchanged | Odzala-Kokoua National Park, Republic of Congo: gorillas, forest elephants, bai clearings, camps, UNESCO World Heritage listing and how to get there from Brazzaville. |
| /destinations/kinshasa/ | Kinshasa Destination Guide → **Kinshasa Travel Guide, DRC** | Kinshasa → **Kinshasa Travel Guide** | Kinshasa travel guide for the Democratic Republic of Congo (DRC): what to see, day trips, safety, entry rules, getting in from N'Djili and crossing to Brazzaville. |
| /hotels/where-to-stay-in-kinshasa/ | Where to Stay in Kinshasa → **Hotels in Kinshasa: Where to Stay by Area** | unchanged (Where to Stay in Kinshasa) | Hotels in Kinshasa, DRC, compared by area: Gombe for first visits and business, La Cité for culture, nightlife and lower prices, plus day trips and FAQs. |
| /discover-congo/ | Discover Congo: Destinations, Cities & Places → **Visit Congo: DRC & Republic of Congo Travel Guides** | Cities, rivers & amazing places → **Visit Congo: cities, rivers and parks** | Visit Congo with guides to both countries: Kinshasa, Muanda and Garamba in the DRC, and Brazzaville, Pointe-Noire and Odzala-Kokoua in the Republic of Congo. |
| / and /flights/ | unchanged (proposals in section 7) | unchanged | unchanged |

Every title keeps the " | Karibu Congo" suffix. og:title, twitter:title and the JSON-LD headline were updated to match. JSON-LD Article blocks gained `dateModified` and an `about` place that names the country.

## 4. What changed on each page

- **Pointe-Noire:** two-sentence answer stating Republic of Congo vs DRC; an "at a glance" table placed above the booking widgets (writer rule); a "Diosso and the Loango coast" section; a "Planning onward" table (Brazzaville, Conkouati, Odzala, Kinshasa, Muanda) with country and trade-off columns; safety, entry and health notes with dated GOV.UK and UNESCO sources; a link to Conkouati; country-labelled related links. Overlap with the samori.net copy fell from 82% to 53% of 8-word phrases.
- **Muanda:** answer paragraph, a "Which Muanda?" note (DRC vs Gabon's Moanda vs the Republic of Congo), an at-a-glance table, the Ramsar correction (park named "Mangroves National Park" throughout, 66,000 ha cited to Ramsar site 788, the same fix on both alias copies), a "Before you go" section (DRC visa, FCDO areas, departure tax, rainy-season roads, unverified seasonality flagged), sources. Overlap fell from 97% to 45%. The URL, images, hotels and things-to-do content are unchanged.
- **Odzala-Kokoua:** answer paragraph, key-facts table (country, size, protection history, UNESCO 2023, management), a charter-vs-road table, an unresolved line; the two existing sources are kept and UNESCO and GOV.UK added.
- **Kinshasa:** answer paragraph, a DRC vs Republic of Congo note, an at-a-glance table (entry, FCDO areas near N'Djili, ferry), a "Crossing to Brazzaville" section with only GOV.UK facts, an "On to the coast" link to Muanda, and a link to the hotel guide. Overlap fell from 78% to 35%.
- **Hotel guide (Kinshasa):** title and description; first sentence now names the DRC; the unsourced ferry claim replaced; Zongo Falls line now "about 130 km from the city, roughly 3 to 4 hours each way depending on traffic and the rough final stretch". The page is React-hydrated, so the same text swaps were made in `index.html` and its three RSC payload files (`index.txt`, `__next._full.txt`, `__next.hotels.$d$slug.__PAGE__.txt`). A headless-Chromium test confirmed no hydration errors and that the new text survives hydration. The page structure is unchanged; adding a link to the city guide needs a payload edit and is left as a recommendation.
- **Visit Congo hub:** "Visit Congo" title, H1 and opening answer; a "two Congos compared" table; every card labelled DRC or Republic of Congo instead of "Available now"; a CollectionPage JSON-LD block.
- **Zongo Falls** (`/discover-congo/zongo-falls/`): body-only fix so the trip order is Zongo Falls first, Kisantu Botanical Garden on the way back. The "From Kinshasa" route line said "via Kasangulu and the Inkisi and Kisantu area, then a rough track to the falls"; it now reads "via Kasangulu and the Inkisi area, then a rough track to the falls. Go straight to the falls first and save the Kisantu Botanical Garden for the drive back." The "Stop at Kisantu on the way back" section already had the right order. No other Kinshasa page mentions Kisantu (Kinshasa guide, hotel guide, Discover Congo index and the /discover-congo/kinshasa/ copy all checked). Distances and drive times on this page were also changed to "about 130 km; roughly 3 to 4 hours each way, depending on traffic and the rough final stretch" (finding 14). Title, H1 and description unchanged; the baseline row was added to `seo-audit/baseline-karibucongo-before.md`.
- **Duplicates** (`/discover-congo/pointe-noire/`, `/kinshasa/`, `/muanda/`, `/discover-congo/destinations/muanda/`): only the head tags were synced to the canonical page.

New styling uses one scoped `<style id="kc-guide-extra">` per page (`kc-` classes), because the precompiled `tw-guides.css` lacks the table and list utilities.

## 5. Internal links and canonicals

Pages linking to each target (excluding the `-bak` file):

| Target | Before | After | Added from |
|---|---|---|---|
| /destinations/muanda/ | 2 | 4 | Pointe-Noire, Kinshasa (plus the Kinshasa and hub tables) |
| /destinations/pointe-noire/ | 11 | 12 | Odzala |
| /hotels/where-to-stay-in-kinshasa/ | 2 | 3 | Muanda (Kinshasa already linked; a second in-text link added) |
| /discover-congo/conkouati/ | 5 | 6 | Pointe-Noire |
| /destinations/kinshasa/, /destinations/brazzaville/, /discover-congo/odzala-kokoua/, /discover-congo/ | 14 / 14 / 18 / 8 | unchanged count | country labels added to the link text |

No links were removed. Related-link text now names the country, e.g. "Kinshasa Travel Guide (DRC)" and "Brazzaville Guide (Republic of Congo)".

Canonicals: every edited page keeps exactly one self-referencing, trailing-slash canonical on `https://www.karibucongo.com/`. The four duplicate copies still canonicalise to their `/destinations/` page. No page was added, deleted or redirected; `sitemap.xml` is unchanged and lists no canonicalised duplicate.

Cross-domain duplicates with samori.net (all self-canonical on both sites):

| Page | Shared 8-word phrases before (kc / samori) | Karibu Congo after |
|---|---|---|
| Pointe-Noire | 82% / 87% | 53% |
| Muanda | 97% / 95% | 45% |
| Kinshasa | 78% / 88% | 35% |
| Brazzaville | 86% / 90% | not edited |
| Conkouati | 95% / 95% | not edited |

Recommendations for samori.net (not applied): leave `/destinations/muanda/` alone, as it earns impressions. For the others, trim the samori.net copies to short summaries that link to the Karibu Congo guide, or rewrite them with a different angle; next priorities on Karibu Congo are Brazzaville and Conkouati.

## 6. Tests and preview

- Structure check of all 10 changed HTML pages: one `<title>`, one H1, one canonical, and every JSON-LD block parses. Booking widgets stay `type="text/plain" data-consent-src`; no page loads `tpembd.com`/`tp.media` directly.
- Headless Chromium at 390 px, external requests blocked: no page errors on edited pages. The `tailwind is not defined` errors on the duplicate copies come from the blocked CDN and happen on the original too. The 3 px (Pointe-Noire, Kinshasa) and 18 px (hotel guide) horizontal overflow is identical on the original pages.
- `npm test`: 11 pass, 1 fail. The failure is pre-existing (samori.net Abidjan and Abuja, finding 22).
- Preview: `python3 -m http.server 8080 -d karibucongo/site`, then open `/destinations/pointe-noire/`, `/destinations/muanda/`, `/discover-congo/odzala-kokoua/`, `/destinations/kinshasa/`, `/hotels/where-to-stay-in-kinshasa/` and `/discover-congo/`.
- Diff: `git diff -- karibucongo/site` (20 files).

## 7. Proposals awaiting your approval (not applied)

**Homepage.** It currently leads with the flight search box, then "This Week's Best Finds" (Doha, Paris, an eSIM deal), then a single Congo card (Kinshasa) under "Where To Next?". The global guides it links come from the `kc-related.js` "Popular guides" block (Abidjan, Doha, Odzala). Proposed, keeping every global link:
- Title: `Visit Congo: Travel Guides to the DRC and Republic of Congo | Karibu Congo`.
- H1: `Visit Congo: the heart of Africa` (keeps the current hero line in spirit).
- Hero subtitle: `City guides, national parks and the Atlantic coast in the Democratic Republic of Congo and the Republic of Congo, plus flights and hotels.`
- "Where To Next?": four Congo cards (Kinshasa, Pointe-Noire, Muanda, Odzala-Kokoua) before the global ones. The Zanzibar and Seychelles cards stay in place.

The homepage is React-hydrated, so the text swaps can be made the same way as on the hotel guide (tested pattern). New cards need an edit to the RSC payload structure or a `kc-related.js`-style injection, which needs more testing.

**/flights/.** Keep the title until you confirm the fare widget's allow-list includes FIH and BZV. Then: `Flights to Kinshasa, Brazzaville and Worldwide | Karibu Congo`, with a static "Flights to Congo" table (airports FIH, BZV, PNR, FBM, MNB, and which of our guides covers each), no fares. Remove the unsourced "Popular Routes" prices.

**Consent (finding 16).** Move the head `emrld.ltd` loader behind `consent.js`. This affects affiliate attribution site-wide, so it needs your decision and its own test.

**Duplicates (finding 21).** 301 the four `/discover-congo/` copies to their `/destinations/` pages in `.htaccess`, and remove `destinations/index.html-bak` from the server.

## 8. Rollback

Before commit: `git checkout -- karibucongo/site` (and delete `docs/drafts/…`, this report and the baseline if unwanted).
After commit: `git revert <commit>`.
If already deployed: revert, then re-run `./deploy-karibucongo.sh`. The deploy is additive, so it overwrites these 20 files with the reverted versions:

```
destinations/kinshasa/__next._full.txt
destinations/kinshasa/__next.destinations.kinshasa.__PAGE__.txt
destinations/kinshasa/index.html
destinations/kinshasa/index.txt
destinations/muanda/index.html
destinations/pointe-noire/index.html
discover-congo/destinations/muanda/index.html
discover-congo/index.html
discover-congo/kinshasa/__next._full.txt
discover-congo/kinshasa/__next.destinations.kinshasa.__PAGE__.txt
discover-congo/kinshasa/index.html
discover-congo/kinshasa/index.txt
discover-congo/muanda/index.html
discover-congo/odzala-kokoua/index.html
discover-congo/pointe-noire/index.html
discover-congo/zongo-falls/index.html
hotels/where-to-stay-in-kinshasa/__next._full.txt
hotels/where-to-stay-in-kinshasa/__next.hotels.$d$slug.__PAGE__.txt
hotels/where-to-stay-in-kinshasa/index.html
hotels/where-to-stay-in-kinshasa/index.txt
```

After any deploy, run `scripts/pull-karibucongo.sh` and commit the updated `last-sync.sha256`.

## 9. 30/60/90-day measurement plan (Search Console, Pages and Queries; compare with 10 Aug–27 Nov 2026)

Totals are small (1,190 impressions in the baseline window), so read changes as direction, not proof. Do not claim ranking gains or reindexing without seeing them in Search Console.

| Day | Check |
|---|---|
| 0 (deploy) | URL Inspection → Request indexing for the 6 edited URLs; confirm the live HTML shows the new title and H1; confirm the Google-selected canonical is the self URL. |
| 30 | Impressions and average position for /destinations/muanda/ (base 279, pos 10.3) and /destinations/pointe-noire/ (base 214, pos 37.3); whether "pointe noire congo" and "muanda" queries still map to the intended URL; any impressions for "visit congo", "congo travel", "hotels in kinshasa". |
| 60 | CTR on Muanda and Pointe-Noire against base (1.1% and 0.5%); Odzala impressions (base 15) and the "odzala kokoua national park" query; whether any discover-congo duplicate shows up in Pages (it should not). Decide on the homepage and /flights/ proposals. |
| 90 | Re-run the keyword check (DataForSEO ranks for the pointe-noire family were 19/59/65 on 14 Nov); compare /discover-congo/ and /destinations/kinshasa/ impressions; choose the next pages (Brazzaville, Conkouati) based on what moved. |

## Sources (all accessed 30 Nov 2026)

- GOV.UK Republic of Congo: [entry requirements](https://www.gov.uk/foreign-travel-advice/congo/entry-requirements), [safety and security](https://www.gov.uk/foreign-travel-advice/congo/safety-and-security), [regional risks](https://www.gov.uk/foreign-travel-advice/congo/regional-risks)
- GOV.UK DRC: [entry requirements](https://www.gov.uk/foreign-travel-advice/democratic-republic-of-the-congo/entry-requirements), [safety and security](https://www.gov.uk/foreign-travel-advice/democratic-republic-of-the-congo/safety-and-security), [regional risks](https://www.gov.uk/foreign-travel-advice/democratic-republic-of-the-congo/regional-risks)
- [UNESCO World Heritage Committee Decision 45 COM 8B.1: Forest Massif of Odzala-Kokoua](https://whc.unesco.org/en/decisions/8073) (read directly; the list page whc.unesco.org/en/list/692 refused automated fetches)
- [UNESCO Tentative List 5373: Loango slave port](https://whc.unesco.org/en/tentativelists/5373/) (search index; direct fetch blocked)
- [Ramsar RIS 788: Parc national des Mangroves](https://rsis.ramsar.org/ris/788) and [Ramsar information sheet, site 788](https://rsis.ramsar.org/RISapp/files/RISrep/CD788RISformer.pdf) (found via web search; direct fetch of the RSIS page returned 502)
- African Parks: [Odzala-Kokoua](https://www.africanparks.org/the-parks/odzala-kokoua) (search index; direct fetch blocked)
- Wikipedia: [Moanda, DRC](https://en.wikipedia.org/wiki/Moanda,_Democratic_Republic_of_the_Congo), [Moanda, Gabon](https://en.wikipedia.org/wiki/Moanda,_Gabon)
- Keyword volumes: Google Ads search volume via DataForSEO, United Kingdom, English, Nov 2025–Oct 2026
