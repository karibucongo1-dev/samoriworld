# Destinations hubs: samori.net and karibucongo.com (8 Dec 2026)

Branch `seo/destinations-hubs`, from `main` at 1562a9c. Implements the days 1–30 block of the
"Destinations keyword audit — samori.net and karibucongo.com" doc (8 Dec 2026). Nothing is deployed.

## Findings re-checked against the repo

| Finding from the audit | Status |
| --- | --- |
| samori.net hub links 16 of 27 indexable guides | Confirmed: 16 cards hand-written in `src/app/(site)/destinations/page.tsx` |
| 11 guides with no hub card | Confirmed: tokyo, barcelona, marrakech, cairo, johannesburg, los-angeles, maldives, zanzibar, muanda, pointe-noire, conkouati |
| Tokyo and Los Angeles titles say "Destination Guide" | Confirmed |
| Karibu Congo hub shows 24 global cities beside 9 Congo cards | Confirmed: 33 cards |
| 15 Karibu Congo global pages are self-canonical copies | Confirmed: 94–98% of each page's text matches the samori.net page (6-word shingles) |
| New: samori.net Johannesburg guide has no `images/` folder | All 25 images 404 on the live site; fixed in this branch |
| New: Karibu Congo has Zongo Falls, Lola ya Bonobo and Bombo-Lumene pages with no hub card | Added |

## Commits

1. `a034a14` Restore Johannesburg guide images (25 files copied from the Karibu Congo copy).
2. `5202059` samori.net hub: cards from `src/lib/destination-cards.ts`, all 27 guides, 6 region groups,
   new title/description/H1/intro, ItemList JSON-LD, where-to-stay links from `hotel-guides.ts`,
   new test `tests/destination-cards.test.ts`.
3. `08ca0e0` Tokyo and Los Angeles titles.
4. `4e4e9b3` samori.net Congo pages link to the Karibu Congo guide.
5. `a740d42` Karibu Congo hub: Congo-only, grouped by country.
6. `8828dc8` Brazzaville and Lubumbashi titles (Karibu Congo).
7. `0b06d5a` Karibu Congo hub: CSS class fix.
8. `674bc09` Karibu Congo hub reworked after the owner's correction (8 Dec): Karibu Congo covers the two
   Congos and Africa, so all destinations stay on the hub, with the Congo groups first. Replaces the
   Congo-only layout of step 5.

## Before and after

| Page | Field | Before | After |
| --- | --- | --- | --- |
| samori.net /destinations/ | title | Destination Guides \| Samori World | City Travel Guides: London, Istanbul, Tokyo & More \| Samori World |
| | description | Browse every Samori World destination guide for Africa and beyond — flights, stays, things to do, and more, all in one place. | Travel guides from London, Istanbul and Tokyo to Dubai, Marrakech and Zanzibar: what to see, where to stay and how to plan each trip. |
| | H1 | Destination Guides | City and Island Travel Guides |
| | cards | 16 | 27, in 6 region groups |
| samori.net /destinations/tokyo/ | title | Tokyo Destination Guide | Tokyo Travel Guide — What to See & Where to Stay |
| samori.net /destinations/los-angeles/ | title | Los Angeles Destination Guide | Los Angeles Travel Guide — Hollywood & Where to Stay |
| karibucongo.com /destinations/ | title | Destinations \| Karibu Congo | Congo & Africa Travel Guides: Kinshasa, Zanzibar & More \| Karibu Congo |
| | description | Flights, neighborhoods, things to do… one guide per destination. | Guides to Kinshasa, Brazzaville, Pointe-Noire and the Congo's national parks, plus Kenya, Zanzibar, Johannesburg, Marrakech and more across Africa. |
| | H1 | Destination Guides | Congo and Africa Destination Guides |
| | cards | 33, one grid | 36 in 5 groups: DRC (8), Republic of the Congo (4), Across Africa (7), Indian Ocean islands (3), Further afield (14) |
| | cards | 33 (9 Congo, 24 global) | 12 Congo (8 DRC, 4 Republic of the Congo) + one link to samori.net |
| karibucongo.com /destinations/brazzaville/ | title | Brazzaville Destination Guide | Brazzaville Travel Guide, Republic of Congo |
| karibucongo.com /destinations/lubumbashi/ | title | Lubumbashi Destination Guide | Lubumbashi Travel Guide, DRC |

The audit doc suggested "Los Angeles Travel Guide — Beaches, Hills & Museums". The page has no
beaches section, so the title names what it does cover (Hollywood, where to stay).

## Checks

- `npm test`: pass (includes the 3 new hub tests).
- `NEXT_PUBLIC_SITE_URL=https://www.samori.net npm run build`: pass. `out/sitemap.xml` still has 54 URLs.
- `out/destinations/index.html`: 27 guide links, ItemList JSON-LD, 4 where-to-stay links (London, Doha, Dubai, Kenya).
- Headless render of both hubs: no broken images on samori.net. On Karibu Congo 6 cards use absolute
  karibucongo.com image URLs (unchanged from the original page); each file exists in `karibucongo/site/`, the
  sandbox just could not reach the live host. 36 cards, no 4xx responses.
- Karibu Congo client navigation: the home page loads the Next.js runtime, but clicking Destinations on the
  live site does a full page load, so the hand-edited HTML is what visitors see (the stale `index.txt` is
  not used). Checked on 8 Dec 2026.
- JSON-LD on the two retitled samori.net pages parses.

## Not changed (report only)

Canonicals of the 15 Karibu Congo global copies (all self-canonical, 94–98% text match with samori.net):
zanzibar, johannesburg, singapore, kuala-lumpur, new-york, seychelles, maldives, mauritius, paris, rome,
los-angeles, tokyo, marrakech, cairo, barcelona. Plan: canonical to samori.net for 14 of them in days 31–60;
Zanzibar last, after per-page Search Console data (Karibu Congo copy: 160 impressions, samori.net: 6).

samori.net Congo pages compared with Karibu Congo (share of the samori.net page's 6-word shingles found on
the Karibu Congo page): Kinshasa 75%, Brazzaville 86%, Pointe-Noire 86%, Muanda 85%, Conkouati 92%. The
Karibu Congo pages are longer for Kinshasa, Pointe-Noire and Muanda. No canonical change yet.

Abidjan and Abuja stay on the Karibu Congo hub under Across Africa; their samori.net URLs still redirect.

## Deploy notes

- samori.net: `./deploy.sh`. Expect DIFFERENT: the hub, the two retitled pages, the five Congo pages, plus
  25 new Johannesburg images. Sitemap count unchanged.
- karibucongo.com: `./deploy-karibucongo.sh` for `destinations/index.html`, `destinations/brazzaville/index.html`,
  `destinations/lubumbashi/index.html`. Pull first if the script reports EDITED drift; commit the manifest after.
- After deploy: Search Console URL Inspection > Request indexing for both hubs.

## Rollback

`git revert` the commits above, rebuild and deploy. Server backups are written by the deploy scripts.

## Re-check dates

8 Jan 2027 (30 days), 6 Feb 2027 (60 days), 8 Mar 2027 (90 days): hub impressions, impressions on the 11
newly linked guides, global city queries on samori.net, Congo queries on Karibu Congo.
