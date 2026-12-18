# samori.net destination keyword map, 18 Dec 2026

Branch `seo/samori-net-keyword-map-2026-12-18`, from `main` at `ce4e86c`. Not merged, not deployed. `karibucongo/` is untouched.

25 destination guides have a new title, H1, meta description, opening paragraph and section headings. Nothing changed on Muanda (PROTECTED), Conkouati (HOLD) or the four hotel guides.

## Findings

| Finding | Status |
|---|---|
| Repo and live site agree: all 27 destination pages were byte-identical on 18 Dec | Confirmed |
| All 31 mapped, held or protected URLs have their own canonical, no `noindex` and a sitemap entry (54 URLs in total) | Confirmed |
| London, Dubai and Doha hotel guides already have "Where to Stay in …" as title and H1 | Confirmed; proposed change dropped. Kenya kept as is, as the map says |
| `public/hotels/` is in the brief's scope but does not exist; hotel guides come from `src/lib/hotel-guides.ts` | Confirmed |
| London, Dubai, Doha and Kenya destination titles were last changed on 1 Dec, so this is their second change in under three weeks | Confirmed. It will blur the 1 Dec before/after comparison |
| Titles no longer overlap with karibucongo.com's "… Travel Guide" titles | Confirmed for titles. The unedited body copy is still largely shared (94–98% for 15 guides, measured 8 Dec) |
| Singapore not indexed | Taken from the brief, not re-checked. URL unchanged |
| Rankings and keyword volumes | Taken from the brief, not re-checked |
| Whether the new titles match searches better than the old ones | Inferred from the keyword map; only Search Console can show it |
| The brief lists "best time to visit" for Marrakech and Cairo, but also says not to target "best time" phrases in Group 3 | **Resolved by the owner, 18 Dec:** both pages get a short "Best Time to Visit" section as a supporting phrase. Titles and H1s stay on "where to stay", and karibucongo.com is unchanged |

## What changed on each page

- **Opening paragraph:** a two-sentence direct answer. London, Dubai, Doha and Kenya already had one, now reworded.
- **Planning section** (best time, how many days, stopover): added to 15 guides, using only facts already on that page. Marrakech and Cairo also have a short "Best Time to Visit" section, so 16 guides have new planning content.
- **Headings:** matched to the main query and to the supporting phrases the page covers.
- **Share tags and schema:** `og:`/`twitter:` titles and descriptions, and the Article JSON-LD headline, description and any `dateModified`, updated where they already existed. No new schema added.
- **Maldives route heading:** said "7-Day Route" but the route ends on Day 8, so it now reads "7 Nights, 8 Days".

## Before and after

### Group 1

| URL | Field | Before (live, 18 Dec 2026) | After |
|---|---|---|---|
| /destinations/paris/ | Title | Paris Travel Guide — Icons, Neighborhoods & Day Trips \| Samori World | Things to Do in Paris: 5-Day Itinerary & Day Trips \| Samori World |
|  | H1 | Paris | Things to Do in Paris |
|  | Description | Everything you need to plan a Paris trip — where to stay, what to see, day trips to Versailles, and a simple route to follow. | Things to do in Paris: the Louvre, Notre-Dame, Montmartre and Versailles, when to visit, how many days you need and a simple 5-day itinerary. |
| /destinations/rome/ | Title | Rome Travel Guide — Ruins, Piazzas & Pasta \| Samori World | Things to Do in Rome: Sights & 4-Day Itinerary \| Samori World |
|  | H1 | Rome | Things to Do in Rome |
|  | Description | Plan a trip to Rome: where to stay, the Vatican, Colosseum and Trevi Fountain, rooftop dining, getting there via Fiumicino and a 4-day route. | Things to do in Rome: the Colosseum, Vatican Museums, Pantheon and Trevi Fountain, when to visit, how many days you need and a 4-day itinerary. |
| /destinations/barcelona/ | Title | Barcelona Travel Guide — Gaudí, Tapas & Old Town \| Samori World | Things to Do in Barcelona & 4-Day Itinerary \| Samori World |
|  | H1 | Barcelona | Things to Do in Barcelona |
|  | Description | Everything you need to plan a trip to Barcelona: Gaudí's Sagrada Família, the Gothic Quarter, La Boqueria, where to stay, and a sample itinerary. | Things to do in Barcelona: Sagrada Família, Park Güell, the Gothic Quarter and La Boqueria, when to visit, how many days to stay and a 4-day itinerary. |
| /destinations/new-york/ | Title | New York Travel Guide — Skyline, Museums & Broadway \| Samori World | Things to Do in New York: Sights, Food & Broadway \| Samori World |
|  | H1 | New York | Things to Do in New York |
|  | Description | Plan your New York trip: where to stay in Midtown, the sights worth the line, Central Park, Broadway, and how to get in and out of JFK without the stress. | Things to do in New York: Top of the Rock, Central Park, the Statue of Liberty, the Met and Broadway, plus where to stay, where to eat and JFK tips. |
| /destinations/tokyo/ | Title | Tokyo Travel Guide — What to See & Where to Stay \| Samori World | Things to Do in Tokyo: Sights, Gardens & Food \| Samori World |
|  | H1 | Tokyo | Things to Do in Tokyo |
|  | Description | Tokyo travel guide: where to stay, what to see, and where to eat. Senso-ji, Shibuya, Ginza, Shinjuku and the best gardens and hotels. | Things to do in Tokyo: Senso-ji, Shibuya Crossing, Akihabara, Ginza and Shinjuku, when to see the cherry blossom, and where to stay and eat. |
| /destinations/los-angeles/ | Title | Los Angeles Travel Guide — Hollywood & Where to Stay \| Samori World | Things to Do in Los Angeles & Where to Stay \| Samori World |
|  | H1 | Los Angeles | Things to Do in Los Angeles |
|  | Description | Los Angeles travel guide: where to stay, what to see and where to eat, from Hollywood and Griffith Observatory to the Getty. | Things to do in Los Angeles: Hollywood, Griffith Observatory, the Getty Center and Venice Beach, plus where to stay, from Beverly Hills to downtown. |
| /destinations/london/ | Title | London Travel Guide — What to See & Where to Stay \| Samori World | Things to Do in London: Landmarks, Food & Hotels \| Samori World |
|  | H1 | London Travel Guide | Things to Do in London |
|  | Description | London travel guide: where to stay, what to see, and where to eat. Royal history, riverside icons, and a hotel scene built for a splurge. | Things to do in London: Westminster, the Tower of London, the British Museum, Borough Market and the Thames, plus hotels and where to eat. |
| /destinations/manchester/ | Title | Manchester Travel Guide — Football, Museums & Music \| Samori World | Things to Do in Manchester & 3-Day Itinerary \| Samori World |
|  | H1 | Manchester | Things to Do in Manchester |
|  | Description | Plan a Manchester trip: football, museums and live music, best time to visit, flights into MAN, and how long to stay. Search flights and hotels. | Things to do in Manchester: Old Trafford and the Etihad, John Rylands Library, free museums, where to stay and eat, and a simple 3-day itinerary. |

### Group 2

| URL | Field | Before (live, 18 Dec 2026) | After |
|---|---|---|---|
| /destinations/istanbul/ | Title | Istanbul Travel Guide — Domes, Bazaars & the Bosphorus \| Samori World | Things to Do in Istanbul & 4-Day Itinerary \| Samori World |
|  | H1 | Istanbul | Things to Do in Istanbul |
|  | Description | Everything you need to plan a trip to Istanbul: Hagia Sophia, the Blue Mosque, the Grand Bazaar, a Bosphorus ferry, and a sample itinerary. | Things to do in Istanbul: Hagia Sophia, the Grand Bazaar and the Bosphorus, when to visit, how many days you need, stopover tips and a 4-day itinerary. |
| /destinations/dubai/ | Title | Dubai Travel Guide — What to See, Where to Stay & Itinerary \| Samori World | Things to Do in Dubai & 4-Day Itinerary \| Samori World |
|  | H1 | Dubai Travel Guide | Things to Do in Dubai |
|  | Description | Plan a trip to Dubai: the best time to go, the Burj Khalifa and Palm Jumeirah, where to stay, a desert day out and a simple 4-day route. | Things to do in Dubai: the Burj Khalifa, Palm Jumeirah, the Museum of the Future and the desert, when to visit, stopover tips and a 4-day itinerary. |
| /destinations/doha/ | Title | Doha Travel Guide — What to See, Where to Stay & Itinerary \| Samori World | Things to Do in Doha: Stopover or 4-Day Trip \| Samori World |
|  | H1 | Doha Travel Guide | Things to Do in Doha |
|  | Description | Plan a trip to Doha: the best time to go, where to stay between West Bay and The Pearl, the souqs, museums and desert safaris, and a simple 4-day route. | Things to do in Doha on a stopover or a 4-day trip: Souq Waqif, the Museum of Islamic Art, Katara and the desert, when to visit and how long to stay. |
| /destinations/abu-dhabi/ | Title | Abu Dhabi Travel Guide — Culture, Yas Island & Desert \| Samori World | Things to Do in Abu Dhabi & 5-Day Itinerary \| Samori World |
|  | H1 | Abu Dhabi | Things to Do in Abu Dhabi |
|  | Description | Everything you need to plan a trip to Abu Dhabi: where to stay, the mosque and museums, Yas Island's parks, a desert safari, and a sample itinerary. | Things to do in Abu Dhabi: Sheikh Zayed Grand Mosque, the Louvre, Yas Island and the desert, when to visit, stopover tips and a 5-day itinerary. |
| /destinations/singapore/ | Title | Singapore Travel Guide — Gardens, Hawkers & the Bay \| Samori World | Things to Do in Singapore & 3-Day Itinerary \| Samori World |
|  | H1 | Singapore | Things to Do in Singapore |
|  | Description | Everything you need to plan a trip to Singapore: Marina Bay Sands, Gardens by the Bay, hawker centres, the southern islands, and a sample itinerary. | Things to do in Singapore: Gardens by the Bay, Marina Bay, Chinatown and the hawker centres, when to visit, how many days to stay and a 3-day itinerary. |
| /destinations/kuala-lumpur/ | Title | Kuala Lumpur Travel Guide: Skyline, Food & Shopping \| Samori World | Things to Do in Kuala Lumpur & 4-Day Itinerary \| Samori World |
|  | H1 | Kuala Lumpur | Things to Do in Kuala Lumpur |
|  | Description | Plan a Kuala Lumpur trip: best time to go, skyline, street food and shopping, flights into KUL, and how many days to stay. Search flights and hotels. | Things to do in Kuala Lumpur: the Petronas Towers, KLCC Park, Jalan Alor and Central Market, when to visit, how many days to stay and a 4-day itinerary. |
| /destinations/maldives/ | Title | Maldives Travel Guide — Atolls, Reefs & Overwater Stays \| Samori World | Best Time to Visit the Maldives & Where to Stay \| Samori World |
|  | H1 | Maldives | Best Time to Visit the Maldives and Where to Stay |
|  | Description | Everything you need to plan a trip to the Maldives: snorkelling, sandbanks, where to stay, how to get to the islands, and a sample itinerary. | The best time to visit the Maldives is November to April. How long to stay, resort or guesthouse, things to do, transfers and a simple 8-day itinerary. |

### Group 3

| URL | Field | Before (live, 18 Dec 2026) | After |
|---|---|---|---|
| /destinations/marrakech/ | Title | Marrakech Travel Guide — Palaces & Souks \| Samori World | Where to Stay in Marrakech: Medina Riads or Gueliz \| Samori World |
|  | H1 | Marrakech | Where to Stay in Marrakech |
|  | Description | Marrakech travel guide: where to stay, Bahia Palace, Jardin Majorelle, Jemaa el-Fnaa, rooftop dining and a simple 4-day route. | Where to stay in Marrakech: a riad in the medina near the souks and palaces, or a calmer hotel in Gueliz, plus a simple 4-day route and how to fly in. |
| /destinations/cairo/ | Title | Cairo Travel Guide — Pyramids, Museums & Old Cairo \| Samori World | Where to Stay in Cairo: Nile, Airport or New Cairo \| Samori World |
|  | H1 | Cairo | Where to Stay in Cairo |
|  | Description | Everything you need to plan a trip to Cairo: the Pyramids of Giza, the Grand Egyptian Museum, the Citadel, where to stay, and a sample itinerary. | Where to stay in Cairo: Garden City on the Nile for sightseeing, or Heliopolis, New Cairo and the airport for easy arrivals, plus a 5-day route. |
| /destinations/mauritius/ | Title | Mauritius Travel Guide — Beaches, Waterfalls & Le Morne \| Samori World | Where to Stay in Mauritius: North, West or South \| Samori World |
|  | H1 | Mauritius | Where to Stay in Mauritius |
|  | Description | Plan a Mauritius trip: beaches, waterfalls and Le Morne, best time to go, flights into MRU, and how long to stay. Search flights and hotels. | Where to stay in Mauritius: west coast resorts for calm water and sunsets, the north for nightlife, the south for quiet, plus a simple 7-day route. |
| /destinations/seychelles/ | Title | Seychelles Travel Guide — Beaches, Rainforest & Islands \| Samori World | Where to Stay in Seychelles: Mahé & the Islands \| Samori World |
|  | H1 | Seychelles | Where to Stay in Seychelles |
|  | Description | Everything you need to plan a trip to Seychelles: Anse Lazio, Anse Source d'Argent, Vallée de Mai, where to stay, and a sample itinerary. | Where to stay in Seychelles: Mahé and Praslin for choice and lower prices, La Digue or a private island for quiet, plus a simple island-hopping route. |
| /destinations/johannesburg/ | Title | Johannesburg Travel Guide — History, Soweto & Safari \| Samori World | Where to Stay in Johannesburg & 4-Day Route \| Samori World |
|  | H1 | Johannesburg | Where to Stay in Johannesburg |
|  | Description | Everything you need to plan a trip to Johannesburg: the Apartheid Museum, Soweto, Sandton, safari parks on the city’s doorstep, and a sample itinerary. | Where to stay in Johannesburg: why Sandton suits a first visit, other hotel types to consider, how many days you need and a simple 4-day route. |
| /destinations/kenya/ | Title | Kenya Travel Guide — What to See, Where to Stay & Itinerary \| Samori World | Kenya Itinerary: 8 Days of Safari & Coast \| Samori World |
|  | H1 | Kenya Travel Guide | Kenya Itinerary: Safari and Coast in 8 Days |
|  | Description | Plan your Kenya trip: best time to go, safari and coast highlights, Nairobi tips, flights into NBO or MBA, and how long to stay. Search flights and hotels. | A simple 8-day Kenya itinerary: two days in Nairobi, two in Amboseli, a flight to Mombasa, then Diani or Watamu, with parks, flights and bases explained. |
| /destinations/kinshasa/ | Title | Kinshasa Travel Guide — Flights, Hotels & Things to Do \| Samori World | Kinshasa Hotels & Airport Arrival Guide \| Samori World |
|  | H1 | Kinshasa | Kinshasa Hotels and Airport Guide |
|  | Description | Everything you need to plan a trip to Kinshasa: where to stay, what to see, and how to get there — no stock photography, just the real thing. | Kinshasa hotels by area, from the riverside to the business district, and what to expect on arrival at N’Djili International Airport (FIH). |
| /destinations/pointe-noire/ | Title | Pointe-Noire Travel Guide — Hotels & Sights \| Samori World | Pointe-Noire Hotels & Airport Arrival Guide \| Samori World |
|  | H1 | Pointe-Noire | Pointe-Noire Hotels and Airport Guide |
|  | Description | Everything you need to plan a trip to Pointe-Noire: where to stay, where to eat, what to see, and how to get there by air or from Brazzaville. | Pointe-Noire hotels, from Avenue Charles de Gaulle to the beachfront, and how to get into the city from Agostinho Neto International Airport (PNR). |
| /destinations/brazzaville/ | Title | Brazzaville Travel Guide: Flights, Hotels & Activities \| Samori World | Brazzaville Hotels: City, River or Airport \| Samori World |
|  | H1 | Brazzaville | Brazzaville Hotels |
|  | Description | Plan a trip to Brazzaville: where to stay, what to see and how to get there — riverside terraces, Basilique Sainte-Anne and Lesio-Louna gorilla day trips. | Brazzaville hotels by location: Radisson Blu in the city centre, Kempinski on the river and Pefaco Maya Maya opposite the airport, plus how to arrive. |
| /destinations/zanzibar/ | Title | Zanzibar Travel Guide — Beaches, Stone Town & Islands \| Samori World | Where to Stay in Zanzibar: North, East, Stone Town \| Samori World |
|  | H1 | Zanzibar | Where to Stay in Zanzibar |
|  | Description | Zanzibar travel guide: Stone Town, Nungwi, Kendwa and Paje beaches, where to stay, boat trips, best time to go and how to fly in via Dubai, Doha or Nairobi. | Where to stay in Zanzibar: Nungwi and Kendwa for swimming, Paje and the east coast for quiet and kitesurfing, or Stone Town, plus a 7-day itinerary. |

## Content gaps

The map's phrase implies these sections, but the page has no facts to write them from. No title promises them.

| Page | Missing |
|---|---|
| New York | Itinerary, how many days, best time to visit |
| London | Itinerary, how many days, best time to visit |
| Los Angeles | Itinerary, best time to visit; the four hotels have a name and area only |
| Tokyo | Itinerary, how many days; timing covers gardens and blossom only |
| Maldives | Month-by-month weather. The page gives November to April, a thin answer for its main query |
| Johannesburg | No named hotels, and Sandton is the only area described |
| Kinshasa, Pointe-Noire, Brazzaville | Hotels have a name and location only; no descriptions |
| Doha | "Itinerary" is not in the map, so its 4-day route heading avoids the word |

## Internal links

| From | To |
|---|---|
| Istanbul, Dubai, Doha, Abu Dhabi, Singapore | Each links to the other four from its stopover paragraph (20 links) |
| Singapore and Kuala Lumpur | Each other (2 links) |
| London, Dubai, Doha, Kenya | Their where-to-stay guides (already there, kept) |
| The four where-to-stay guides | Their destination guides (already there, kept) |

Other guides have no samori.net hotel guide to link to; they keep their links to `/hotels/`.

## Canonical and technical report

- Canonicals: 31 of 31 point to their own URL, unchanged.
- Sitemap: 54 URLs, the same set as live.
- JSON-LD: every block on the 31 pages parses.
- Links: no dead internal links on the destination guides; external and affiliate links are identical to live.
- Consent: script tags are identical to live (JSON-LD aside). With no consent given, a browser test of the 25 pages loaded only Google Fonts and the Tailwind CDN, as before. The widgets after clicking Accept were not tested.
- Layout: checked at 390 px and 1280 px; no hero overflow and no sideways scroll.
- `npm test`: 20 of 20 pass. Production build passes.

## Found but not changed

1. **19 guides have a Kiwi.com affiliate link without `rel="sponsored"`** (Abidjan and Abuja included, which redirect).
2. **The Maldives share and schema image is a 404**, and its filename is a Seychelles beach (`anse-source-dargent.jpg`).
3. **Five images are on the live server but not in git:** three on New York, two on Kuala Lumpur. Deploys don't delete them, but a local preview shows them broken.
4. **The Seychelles route** has the same mismatch as the Maldives one: "7-Day Route", ending on Day 8.

## Local preview

```
git checkout seo/samori-net-keyword-map-2026-12-18
npm ci
NEXT_PUBLIC_SITE_URL=https://www.samori.net npm run build
python3 -m http.server 4173 -d out
```

Then open `http://localhost:4173/destinations/paris/`.

## Rollback

- Before merging: close the PR.
- After merging: `git revert -m 1 <merge commit>`, rebuild and run `./deploy.sh`. The deploy script also keeps server backups.
- One page only: `git checkout ce4e86c -- public/destinations/<city>/index.html`, then rebuild and deploy.

## 30/60/90-day plan

Counted from 18 Dec 2026; move the dates if the deploy is later. Compare each page with the 28 days before the deploy, UK and US separately.

| When | What |
|---|---|
| Deploy day | Request indexing for Group 1, then Singapore and the rest of Group 2, about 10 a day. Save a Search Console export as the baseline |
| 17 Jan 2027 (30 days) | Check that Google shows the new titles and that Singapore is indexed. Fill the New York and London gaps from sourced facts |
| 16 Feb 2027 (60 days) | Compare impressions and queries per page. Fill the Los Angeles, Tokyo and Maldives gaps. Review the karibucongo.com copies, Zanzibar last |
| 18 Mar 2027 (90 days) | Compare the latest 28 days with the baseline. Put back the old title on any page that clearly lost queries it used to appear for |

Volumes in the keyword map are provider estimates, not traffic forecasts, and no gain is claimed here.
