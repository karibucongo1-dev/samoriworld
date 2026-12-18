# karibucongo.com destination keyword map, 18 Dec 2026

Branch `seo/karibucongo-keyword-map-2026-12-18`, from `main` at `1b7cb66` (PR #31 merged). Scope: `karibucongo/site/` only. Nothing is merged, pushed to main or deployed; `deploy-karibucongo.sh` was not run; no samori.net file was touched. Volumes in the brief are provider estimates, not traffic. No gains are claimed: only Search Console can show them.

## 1. Findings

| # | Finding | Status |
|---|---|---|
| 1 | The branch starts from merged `main` (`1b7cb66`). samori.net's Marrakech, Cairo, Mauritius, Seychelles, Johannesburg and Zanzibar titles now lead on "Where to Stay", so the karibucongo.com "Things to Do" titles do not duplicate them. Marrakech was identical to samori.net before; it no longer is. | Confirmed (repo) |
| 2 | Live titles could not be fetched: the sandbox cannot reach karibucongo.com. Before/after below compares against the repo copy, which is the last pull of the live site (`last-sync.sha256`). Re-compare titles on the live site before deploy. | UNRESOLVED |
| 3 | Titles already contain the main query on Kinshasa, Brazzaville, Lubumbashi, Abidjan, Abuja, the Discover Congo hub and the Congo River page, so their title changes were dropped (rule: compare with live, drop if it matches). Only descriptions or headings changed there. | Confirmed (repo) |
| 4 | /destinations/kenya/ has its canonical set to https://www.samori.net/destinations/kenya/. It is therefore not in the sitemap, and samori.net's own Kenya page is titled "Kenya Itinerary". Editing karibucongo.com's Kenya page cannot make it the ranking page while the canonical points away. **Not edited. Owner decision needed.** | Confirmed (repo) |
| 5 | Mauritius seasons: the official Mauritius tourism site lists the cyclone season as 1 November to 15 May, wettest months February-March, driest October, coolest July-August. Added to the Mauritius page with the source and check date. | Confirmed against mauritius.com, 18 Dec 2026 |
| 6 | Best-time statements for Seychelles, Johannesburg, Zanzibar, Abidjan and Abuja repeat each page's own quick-facts panel or existing text. No primary source (tourism board or weather service) was found for the new wording, so no extra seasonal claims were added. | UNRESOLVED (primary source) |
| 7 | Kinshasa-Brazzaville ferry (new section on /destinations/brazzaville/): GOV.UK Republic of Congo safety page says the river border crossing can close without warning, and the ferry stops in late afternoon, does not run on Sunday and may be cancelled in bad weather. GOV.UK entry-requirements page says a visa is needed for the Republic of Congo. Page metadata shows updated 26 Nov 2026; read via a stored copy dated 7 Dec 2026. | Confirmed (GOV.UK) |
| 8 | Existing, unchanged entry-rule claims were not re-verified: Marrakech (visa-free up to 90 days), Cairo (30-day visa on arrival, about US$30), Mauritius and Seychelles (free visa on arrival), Zanzibar and Johannesburg entry text. They pre-date this branch. | UNRESOLVED (pre-existing) |
| 9 | Kundelungu National Park: the page describes road access and ICCN management, but tourist access and permits were not verified with the park authority. Page left unchanged. | UNRESOLVED |
| 10 | Garamba, Conkouati-Douli, Congo Basin and Bombo-Lumene already have the main query in the title and H1; no change made. Bombo-Lumene volume is unmeasured (unknown, not zero). | Confirmed (repo) |
| 11 | Zanzibar title keeps "Stone Town" and "Beaches" because the page ranks 59 for "stone town zanzibar beach". It drops "Islands" and "Travel Guide" from the old title. Watch Search Console for that query. | Inferred (risk) |
| 12 | Seychelles guide says "7-Day Route" but the route runs Days 1-8; the heading now says 8-Day. | Confirmed (repo) |
| 13 | Zanzibar has no Article JSON-LD (only Breadcrumb); none was added. | Confirmed (repo) |
| 14 | All 13 edited pages: one title, one H1, self-referencing canonical, no `noindex`, JSON-LD parses. `npm test`: 20 of 20 pass, including the karibucongo consent tests. Consent-gated widgets and affiliate links were not edited. | Confirmed (run) |

## 2. Before and after (title, H1, description)

Every title keeps the " | Karibu Congo" suffix. og/twitter tags and Article JSON-LD headline/description were updated to match where they exist. `—` means unchanged.

| URL | Field | Before | After |
|---|---|---|---|
| /destinations/abidjan/ | Title | Abidjan Travel Guide: Lagoons, Beaches & Skyline \| Karibu Congo | — (matches main query) |
| /destinations/abidjan/ | Description | Everything you need to plan a trip to Abidjan: the Plateau skyline, Grand-Bassam beach, Banco National Park, great food, and a sample 4-day itinerary. | Things to do in Abidjan: the Plateau skyline, Grand-Bassam beach, Banco National Park, where to stay and eat, and a 4-day itinerary. |
| /destinations/abuja/ | Title | Abuja Travel Guide: Zuma Rock, Jabi Lake & Capital \| Karibu Congo | — (matches main query) |
| /destinations/abuja/ | Description | Everything you need to plan a trip to Abuja: Zuma Rock, Jabi Lake, art galleries, great food, and a sample 4-day itinerary. | Things to do in Abuja: Zuma Rock, Jabi Lake, Usuma Dam, art galleries and restaurants, where to stay in Maitama and Wuse, and a 4-day itinerary. |
| /destinations/brazzaville/ | Title | Brazzaville Travel Guide, Republic of Congo \| Karibu Congo | — (matches main query) |
| /destinations/brazzaville/ | Description | Brazzaville travel guide: where to stay, what to see and how to get around, from riverside terraces and Basilique Sainte-Anne to Lesio-Louna gorilla day trips. | Brazzaville travel guide for the Republic of Congo: things to do, where to stay, Basilique Sainte-Anne, Lesio-Louna gorilla day trips and the ferry from Kinshasa. |
| /destinations/cairo/ | Title | Cairo Travel Guide — Pyramids & Museums \| Karibu Congo | Things to Do in Cairo: Pyramids & 5-Day Itinerary \| Karibu Congo |
| /destinations/cairo/ | H1 | Cairo | Things to Do in Cairo |
| /destinations/cairo/ | Description | Everything you need to plan a trip to Cairo: the Pyramids of Giza, the Grand Egyptian Museum, the Citadel, where to stay, and a sample itinerary. | Things to do in Cairo: the Giza pyramids, the Grand Egyptian Museum, the Citadel and Khan el-Khalili, with a 5-day itinerary and tips on getting around. |
| /destinations/johannesburg/ | Title | Johannesburg Travel Guide — History & Soweto \| Karibu Congo | Things to Do in Johannesburg & Safari Day Trips \| Karibu Congo |
| /destinations/johannesburg/ | H1 | Johannesburg | Things to Do in Johannesburg |
| /destinations/johannesburg/ | Description | Everything you need to plan a trip to Johannesburg: the Apartheid Museum, Soweto, Sandton, safari parks on the city’s doorstep, and a sample itinerary. | Things to do in Johannesburg: the Apartheid Museum, Soweto, Cradle of Humankind and big-cat game drives near the city, with a 4-day route. |
| /destinations/kinshasa/ | Title | Kinshasa Travel Guide, DRC \| Karibu Congo | — (matches main query) |
| /destinations/kinshasa/ | Description | Kinshasa travel guide for the Democratic Republic of Congo (DRC): what to see, day trips, safety, entry rules, getting in from N'Djili and crossing to Brazzaville. | Kinshasa tourism guide for the Democratic Republic of Congo (DRC): things to do, day trips, safety, entry rules, getting in from N'Djili and crossing to Brazzaville. |
| /destinations/lubumbashi/ | Title | Lubumbashi Travel Guide, DRC \| Karibu Congo | — (matches main query) |
| /destinations/lubumbashi/ | Description | Lubumbashi travel guide: where to stay, where to eat, what to see, and how to get there by air or by road from southern Africa. | Lubumbashi travel guide for the DRC: hotels near Lake Kipopo, where to eat, what to see and how to get there by air or by road from southern Africa. |
| /destinations/marrakech/ | Title | Marrakech Travel Guide — Palaces & Souks \| Karibu Congo | Things to Do in Marrakech: 4-Day Itinerary & Guide \| Karibu Congo |
| /destinations/marrakech/ | H1 | Marrakech | Things to Do in Marrakech |
| /destinations/marrakech/ | Description | Plan a trip to Marrakech: where to stay, Bahia Palace, Jardin Majorelle, Jemaa el-Fnaa, rooftop dining, getting there via Menara Airport and a 4-day route. | Things to do in Marrakech: Bahia Palace, Jardin Majorelle, Jemaa el-Fnaa and the Agafay desert, plus a 4-day itinerary and travel tips. |
| /destinations/mauritius/ | Title | Mauritius Travel Guide — Beaches & Waterfalls \| Karibu Congo | Best Time to Visit Mauritius & Things to Do \| Karibu Congo |
| /destinations/mauritius/ | H1 | Mauritius | Best Time to Visit Mauritius and Things to Do |
| /destinations/mauritius/ | Description | Plan a trip to Mauritius: where to stay on each coast, the best beaches, Chamarel’s coloured earths and waterfalls, and a sample itinerary. | Best time to visit Mauritius, plus things to do from Chamarel to Île aux Cerfs, a 7-day itinerary and a travel guide to the coasts. |
| /destinations/seychelles/ | Title | Seychelles Travel Guide — Beaches \| Karibu Congo | Best Time to Visit Seychelles & Things to Do \| Karibu Congo |
| /destinations/seychelles/ | H1 | Seychelles | Best Time to Visit Seychelles and Things to Do |
| /destinations/seychelles/ | Description | Everything you need to plan a trip to Seychelles: Anse Lazio, Anse Source d'Argent, Vallée de Mai, where to stay, and a sample itinerary. | Best time to visit Seychelles, plus things to do on Mahé, Praslin and La Digue, the best beaches and an 8-day itinerary. |
| /destinations/zanzibar/ | Title | Zanzibar Travel Guide — Beaches, Stone Town & Islands \| Karibu Congo | Things to Do in Zanzibar: Stone Town & Beaches \| Karibu Congo |
| /destinations/zanzibar/ | H1 | Zanzibar | Things to Do in Zanzibar |
| /destinations/zanzibar/ | Description | Zanzibar travel guide: Stone Town, Nungwi, Kendwa and Paje beaches, where to stay, boat trips, best time to go and how to fly in via Dubai, Doha or Nairobi. | Things to do in Zanzibar: Stone Town, Nungwi, Kendwa and Paje beaches, boat trips to sandbanks and Prison Island, where to stay and the best time to go. |
| /discover-congo/congo-river/ | Title | Congo River: Facts, Depth and Where to See It \| Karibu Congo | — (matches main query) |
| /discover-congo/ | Title | Visit Congo: DRC & Republic of Congo Travel Guides \| Karibu Congo | — (matches main query) |
| /discover-congo/ | Description | Visit Congo with guides to both countries: Kinshasa, Muanda and Garamba in the DRC, and Brazzaville, Pointe-Noire and Odzala-Kokoua in the Republic of Congo. | Plan Congo travel with guides to both countries: DRC travel to Kinshasa, Muanda and Garamba, and Republic of Congo travel to Brazzaville, Pointe-Noire and Odzala-Kokoua. |

Headings changed (H2): Marrakech "Where to Go" to "Top Things to Do in Marrakech" and "A Simple 4-Day Route" to "Marrakech Itinerary: A Simple 4-Day Route"; Cairo "What to See in Cairo" and "A Simple 5-Day Route" prefixed with "Things to Do in Cairo:" / "Cairo Itinerary:"; Mauritius route heading prefixed "Mauritius Itinerary:"; Seychelles "Seychelles Beaches & Rainforest" and "Seychelles Itinerary: A Simple 8-Day Route"; Johannesburg "Johannesburg Safari & Day Trips" and "Things to Do in Johannesburg: History & Soweto"; Zanzibar "Zanzibar Beaches: North vs East"; Kinshasa "Things to Do in Kinshasa: Day Trips"; Brazzaville "Things to Do in Brazzaville"; Lubumbashi "Lubumbashi Hotels: Where to Stay"; Abidjan "Abidjan Hotels: Where to Stay" and "Things to Do in Abidjan: A Simple 4-Day Route"; Abuja "Abuja Hotels: Where to Stay", "Zuma Rock, Lakes & Dams" and "Things to Do in Abuja: A Simple 4-Day Route"; Congo River "Inga Falls and Congo River rapids on video".

New content: a two-sentence answer paragraph under the hero on Marrakech, Cairo, Mauritius, Seychelles, Johannesburg, Zanzibar, Abidjan and Abuja (facts taken from each page); "Best Time to Visit Mauritius" section; "Kinshasa to Brazzaville Ferry" section. No fares, prices or ratings were added.

## 3. Internal-link report

No links were removed. Inbound links from other pages are unchanged. Added: one outbound link from the Brazzaville ferry section to the Kinshasa guide. External links added: mauritius.com (Mauritius), GOV.UK twice (Brazzaville). Pages with thin inbound linking worth a follow-up: Seychelles (1 inbound), Congo Basin (2), Bombo-Lumene (3), Garamba (3), Congo River (3).

| URL | Inbound before | After |
|---|---|---|
| /destinations/kinshasa/ | 16 | 16 |
| /destinations/brazzaville/ | 16 | 16 |
| /destinations/lubumbashi/ | 8 | 8 |
| /destinations/abidjan/ | 5 | 5 |
| /destinations/abuja/ | 4 | 4 |
| /destinations/kundelungu-national-park/ | 5 | 5 |
| /discover-congo/ | 9 | 9 |
| /discover-congo/congo-river/ | 3 | 3 |
| /discover-congo/congo-basin/ | 2 | 2 |
| /discover-congo/garamba/ | 3 | 3 |
| /discover-congo/conkouati/ | 7 | 7 |
| /discover-congo/bombo-lumene/ | 3 | 3 |
| /destinations/marrakech/ | 4 | 4 |
| /destinations/cairo/ | 4 | 4 |
| /destinations/mauritius/ | 4 | 4 |
| /destinations/seychelles/ | 1 | 1 |
| /destinations/johannesburg/ | 5 | 5 |
| /destinations/kenya/ | 6 | 6 |
| /destinations/zanzibar/ | 5 | 5 |

## 4. Canonical report

All 13 edited pages keep exactly one self-referencing, trailing-slash canonical. Not self-canonical: Kenya, Dubai, Istanbul, Abu Dhabi, Doha, London and Manchester all point to samori.net, which is why `sitemap.xml` (52 URLs) omits them. That is consistent, and the sitemap was not changed.

## 5. International pages: audit only (no edits)

"Overlap" is the share of this page's 8-word phrases that also appear on the samori.net page (after samori.net's 18 Dec PR #31). Verdict: copied 85% or more, similar 60-84%, different under 60%. Inbound counts exclude `index.html-bak`.

| Page | Live title / H1 | Canonical | In sitemap | Inbound | samori.net title | Overlap | Verdict |
|---|---|---|---|---|---|---|---|
| /destinations/paris/ | Paris Travel Guide — Icons & Neighborhoods \| Karibu Congo / Paris | karibucongo.com/destinations/paris/ | yes | 5 | Things to Do in Paris: 5-Day Itinerary & Day Trips \| Samori World | 90% | copied |
| /destinations/rome/ | Rome Travel Guide — Ruins, Piazzas & Pasta \| Karibu Congo / Rome | karibucongo.com/destinations/rome/ | yes | 6 | Things to Do in Rome: Sights & 4-Day Itinerary \| Samori World | 90% | copied |
| /destinations/new-york/ | New York Travel Guide — Skyline & Museums \| Karibu Congo / New York | karibucongo.com/destinations/new-york/ | yes | 3 | Things to Do in New York: Sights, Food & Broadway \| Samori World | 85% | copied |
| /destinations/barcelona/ | Barcelona Travel Guide — Gaudí & Tapas \| Karibu Congo / Barcelona | karibucongo.com/destinations/barcelona/ | yes | 5 | Things to Do in Barcelona & 4-Day Itinerary \| Samori World | 88% | copied |
| /destinations/singapore/ | Singapore Travel Guide — Gardens & Hawkers \| Karibu Congo / Singapore | karibucongo.com/destinations/singapore/ | yes | 5 | Things to Do in Singapore & 3-Day Itinerary \| Samori World | 89% | copied |
| /destinations/kuala-lumpur/ | Kuala Lumpur Travel Guide — Skyline, Street Food & Shopping / Kuala Lumpur | karibucongo.com/destinations/kuala-lumpur/ | yes | 5 | Things to Do in Kuala Lumpur & 4-Day Itinerary \| Samori World | 88% | copied |
| /destinations/tokyo/ | Tokyo Destination Guide \| Karibu Congo / Tokyo | karibucongo.com/destinations/tokyo/ | yes | 5 | Things to Do in Tokyo: Sights, Gardens & Food \| Samori World | 85% | copied |
| /destinations/los-angeles/ | Los Angeles Destination Guide \| Karibu Congo / Los Angeles | karibucongo.com/destinations/los-angeles/ | yes | 2 | Things to Do in Los Angeles & Where to Stay \| Samori World | 88% | copied |
| /destinations/maldives/ | Maldives Travel Guide — Atolls & Reefs \| Karibu Congo / Maldives | karibucongo.com/destinations/maldives/ | yes | 4 | Best Time to Visit the Maldives & Where to Stay \| Samori World | 86% | copied |
| /destinations/dubai/ | Dubai Travel Guide — Towers & the Palm \| Karibu Congo / Dubai | samori.net/destinations/dubai/ | no | 5 | Things to Do in Dubai & 4-Day Itinerary \| Samori World | 82% | similar |
| /destinations/istanbul/ | Istanbul Travel Guide — Domes, Bazaars & the Bosphorus / Istanbul | samori.net/destinations/istanbul/ | no | 5 | Things to Do in Istanbul & 4-Day Itinerary \| Samori World | 90% | copied |
| /destinations/abu-dhabi/ | Abu Dhabi Travel Guide — Culture & Yas Island \| Karibu Congo / Abu Dhabi | samori.net/destinations/abu-dhabi/ | no | 4 | Things to Do in Abu Dhabi & 5-Day Itinerary \| Samori World | 87% | copied |
| /destinations/doha/ | Doha Travel Guide — Souqs, Skyline & Desert \| Karibu Congo / Doha | samori.net/destinations/doha/ | no | 23 | Things to Do in Doha: Stopover or 4-Day Trip \| Samori World | 66% | similar |
| /destinations/london/ | London Destination Guide \| Karibu Congo / London | samori.net/destinations/london/ | no | 4 | Things to Do in London: Landmarks, Food & Hotels \| Samori World | 87% | copied |
| /destinations/manchester/ | Manchester Travel Guide — Football & Museums \| Karibu Congo / Manchester | samori.net/destinations/manchester/ | no | 2 | Things to Do in Manchester & 3-Day Itinerary \| Samori World | 87% | copied |

Hotel guides (karibucongo.com copies): 

| Page | Title / H1 | Canonical | In sitemap | Inbound |
|---|---|---|---|---|
| /hotels/where-to-stay-in-kinshasa/ | Hotels in Kinshasa: Where to Stay by Area \| Karibu Congo / Where to Stay in Kinshasa | self | yes | 3 |
| /hotels/where-to-stay-in-abu-dhabi/ | Where to Stay in Abu Dhabi \| Karibu Congo / Where to Stay in Abu Dhabi | self | yes | 2 |
| /hotels/where-to-stay-in-kuala-lumpur/ | Where to Stay in Kuala Lumpur \| Karibu Congo / Where to Stay in Kuala Lumpur | self | yes | 2 |
| /hotels/where-to-stay-in-mauritius/ | Where to Stay in Mauritius \| Karibu Congo / Where to Stay in Mauritius | self | yes | 2 |
| /hotels/where-to-stay-in-new-york/ | Where to Stay in New York \| Karibu Congo / Where to Stay in New York | self | yes | 2 |
| /hotels/where-to-stay-in-paris/ | Where to Stay in Paris \| Karibu Congo / Where to Stay in Paris | self | yes | 2 |
| /hotels/where-to-stay-in-seychelles/ | Where to Stay in Seychelles \| Karibu Congo / Where to Stay in Seychelles | self | yes | 2 |
| /hotels/where-to-stay-in-singapore/ | Where to Stay in Singapore \| Karibu Congo / Where to Stay in Singapore | self | yes | 2 |
| /hotels/where-to-stay-in-doha/ | Where to Stay in Doha \| Karibu Congo / Where to Stay in Doha | self | yes | 1 |
| /hotels/where-to-stay-in-abidjan/ | Where to Stay in Abidjan \| Karibu Congo / Where to Stay in Abidjan | self | yes | 1 |

Samori.net has its own hotel guides only for Dubai, Kenya, London and Doha; its "Where to Stay in Doha" guide and this site's Doha guide share a title, and their body text was not compared (inferred similar). Each hotel guide here is linked from only one or two pages (Doha and Abidjan: one).

### Reading the audit

- Every destination page is a copy of its samori.net guide (85-90% shared phrases), apart from Doha (66%) and Dubai (82%). Search Console showed 1-6 impressions each for 17 Sep-16 Dec 2026, so there is no ranking signal to protect.
- Tokyo, Los Angeles and London here still carry the older "Destination Guide" titles.
- The six pages that canonicalise to samori.net cannot rank on karibucongo.com as they stand. A traveller angle only works if the canonical is changed to self **and** the body text is rewritten, otherwise it creates a duplicate-content conflict (see the Google duplicate-URLs guide in the brief).

### Proposed traveller-angle titles and H1s (text only, not applied)

Aimed at Congolese and African travellers. Each line needs facts checked first: visa rules against the UAE, Turkish, UK or Schengen official sites, and any airline route (for example Air Congo to Paris or Brussels) on the airline's own site. None of these is verified.

| Page | Proposed title | Proposed H1 | Note |
|---|---|---|---|
| /destinations/paris/ | Paris for Travellers from the Congos: Arrival, Areas & Hotels | Paris: Arrival Guide for Travellers from the Congos | Add a section on hotels near Gare du Nord (110 UK / 40 US monthly). |
| /destinations/rome/ | Rome for Travellers from Africa: Arrival, Areas & Day Plan | Rome: Arrival Guide for Travellers from Africa |  |
| /destinations/new-york/ | New York for Travellers from Africa: Arrival, JFK & Areas | New York: Arrival Guide for Travellers from Africa |  |
| /destinations/barcelona/ | Barcelona for Travellers from Africa: Arrival & Areas | Barcelona: Arrival Guide for Travellers from Africa |  |
| /destinations/singapore/ | Singapore Layover Guide for Travellers from Africa | Singapore Layover Guide | Keep wording distinct from samori.net. |
| /destinations/kuala-lumpur/ | Kuala Lumpur Layover Guide for Travellers from Africa | Kuala Lumpur Layover Guide |  |
| /destinations/tokyo/ | Tokyo for Travellers from Africa: Arrival & Areas | Tokyo: Arrival Guide for Travellers from Africa |  |
| /destinations/los-angeles/ | Los Angeles for Travellers from Africa: Arrival & Areas | Los Angeles: Arrival Guide for Travellers from Africa |  |
| /destinations/maldives/ | Maldives for Travellers from Africa: Getting There & Islands | Maldives: Getting There from Africa |  |
| /destinations/dubai/ | Dubai Visa and Layover Guide for Travellers from Africa | Dubai Visa and Layover Guide | Measured: dubai visa (South Africa 1,000; Nigeria 390), dubai visa for nigerians (Nigeria 590). Visa facts must come from the UAE authorities. |
| /destinations/istanbul/ | Istanbul Transit Guide for Travellers from Africa | Istanbul Transit Guide | Verify entry rules on the Turkish official site. |
| /destinations/abu-dhabi/ | Abu Dhabi Layover Guide for Travellers from Africa | Abu Dhabi Layover Guide |  |
| /destinations/doha/ | Doha Layover Guide for Travellers from Africa | Doha Layover Guide | Measured: doha layover (260 UK / 320 US). samori.net uses "stopover"; keep "layover" here. |
| /destinations/london/ | London for Travellers from the Congos: Arrival & Areas | London: Arrival Guide for Travellers from the Congos |  |
| /destinations/manchester/ | Manchester for Travellers from Africa: Arrival & Areas | Manchester: Arrival Guide for Travellers from Africa |  |

Hotel guides: keep "Where to Stay in X" titles; add traveller-angle sections only after the destination pages are settled. Candidate only, no page exists: **Brussels** (where to stay in brussels, 390 UK / 590 US; Belgium not measured). Owner decision.

### Should the missing pages be added to the sitemap?

No, not as they are. Dubai, Istanbul, Abu Dhabi, Doha, London and Manchester (and Kenya) canonicalise to samori.net, and a sitemap should list only canonical URLs. If you decide any of them should live on karibucongo.com, change its canonical to self, rewrite the text so it differs from samori.net, then add it to the sitemap in the same change. Recheck on 7 Jan 2027 with Search Console data.

## 6. Local preview

```
cd karibucongo/site && python3 -m http.server 8080
```
Open http://localhost:8080/destinations/marrakech/ (also cairo, mauritius, seychelles, johannesburg, zanzibar, abidjan, abuja, brazzaville, kinshasa, lubumbashi, /discover-congo/ and /discover-congo/congo-river/). Widgets and the cookie banner load only after Accept, as before.

## 7. Rollback

- Before merge: close the PR; `main` is unchanged.
- After merge, before deploy: `git revert <merge commit>`.
- After deploy: follow DEPLOY.md (restore the server backup the deploy script takes; the previous one was `/home/samopsep/deploy-backups/public_html-20261218-143448.tar.gz`, which predates this change only for samori.net), or revert and redeploy. The deploy compares the server with `last-sync.sha256` first; run `scripts/pull-karibucongo.sh` if it reports an `EDITED` file.
- Originals of every edited file are in git history at `1b7cb66`.

## 8. Plan

**30 days (to ~18 Jan 2027):** owner reviews the PR; re-compare titles on the live site; deploy only on approval. Request indexing for Marrakech, Cairo, Mauritius, Seychelles, Johannesburg, Zanzibar. 7 Jan: Search Console check of the international pages; decide the Kenya and six-page canonical questions. Check "stone town zanzibar beach" for any drop. 16 Jan: Congo River and Congo Basin check.

**60 days (to ~18 Feb):** 6 Feb canonical review of duplicate city pages. If the owner wants traveller pages on karibucongo.com, rewrite one (Doha or Dubai first), set a self canonical, add to the sitemap. Find primary sources for seasonal statements and entry rules on the pages marked UNRESOLVED. Add inbound links to Seychelles and Congo Basin.

**90 days (to ~8 Mar):** 90-day comparison for the mapped URLs in Search Console (impressions, clicks, average position per query). Decide Brussels. Verify Kundelungu tourist access with the park authority before adding any access text.

## Evidence and limits

DataForSEO Labs (UK, US, Nigeria, South Africa; Belgium and France not measured), 18 Dec 2026; Search Console URL-prefix property for karibucongo.com: 20 clicks, 2,650 impressions, 17 Sep-16 Dec 2026. Missing data means unknown, not zero. Sources read for this branch: mauritius.com weather page (18 Dec 2026); GOV.UK Republic of Congo safety and security and entry requirements pages (stored copy dated 7 Dec 2026).
