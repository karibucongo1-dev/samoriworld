# Samori and Karibu Congo remaining tasks, 8 Dec 2026 (02:30)

Combines the 7 Dec evening list with tonight's destinations work. Items done tonight are marked.

## Done tonight (8 Dec, 00:00–02:30)

### Destinations hubs (samori.net and karibucongo.com)
- **Audit:** Claude Doc "Destinations keyword audit — samori.net and karibucongo.com". Karibu Congo section corrected after your note: the hub keeps every destination, Congo first.
- **samori.net /destinations/:** all 27 guides now linked (11 were missing), grouped by region. New title "City Travel Guides: London, Istanbul, Tokyo & More", new H1, intro and ItemList JSON-LD. "Where to stay" links to the London, Doha, Dubai and Kenya hotel guides.
- **samori.net guides:** Tokyo and Los Angeles retitled "Travel Guide". The 5 Congo pages link to their Karibu Congo guides. Johannesburg images restored (they were 404 live).
- **karibucongo.com /destinations/:** 36 cards in 5 groups: DRC, Republic of the Congo, Across Africa, Indian Ocean islands, Further afield. New title "Congo & Africa Travel Guides: Kinshasa, Zanzibar & More", new H1 and description. Brazzaville and Lubumbashi titles now name the country.
- **Shipped:** branch seo/destinations-hubs (10 commits), merged, deployed to both sites, checked live. Manifest commit 6e24f48 pushed. Report in `docs/2026-12-08-destinations-hubs.md`.
- **Bing:** URL Submission accepted all 17 URLs (14 samori.net, 3 karibucongo.com). This also confirms karibucongo.com is verified in Bing Webmaster Tools (old item 13 is done).

### shop.samori.net (start of session)
- **"Blocked by robots.txt" (6):** all Shopify system URLs. Nothing to do.
- **/collections/bags:** new SEO title and intro saved and checked live. Indexing request hit the daily quota.

## Scheduled
- **8 Dec 2026, 10:12 London:** request indexing for samori.net/destinations/singapore/ and shop.samori.co.uk/products/logitech-mk270-wireless-keyboard-mouse-combo. Runs on samori-lab15, so the desktop app must be open.
- **13 Dec 2026, 10:07:** Inga Falls 7-day check.
- **1 Jan 2027, 09:31:** monthly Search Console check.
- **5 Jan 2027, 10:07:** Karibu Congo 28-day check.

## Google indexing requests still to do (daily quota)
About 10 a day per property. shop.samori.net counts under the samori.net property. Stop at the first "Quota exceeded" and carry on the next day.

samori.net (sc-domain:samori.net), the scheduled Singapore request included:
- [ ] /destinations/ (new hub)
- [ ] /destinations/tokyo/
- [ ] /destinations/los-angeles/
- [ ] /destinations/johannesburg/
- [ ] /destinations/zanzibar/
- [ ] /destinations/marrakech/
- [ ] /destinations/barcelona/
- [ ] /destinations/cairo/
- [ ] /destinations/maldives/
- [ ] /destinations/kinshasa/
- [ ] /destinations/muanda/
- [ ] /destinations/pointe-noire/
- [ ] /destinations/conkouati/
- [ ] /destinations/brazzaville/
- [ ] shop.samori.net/collections/bags

karibucongo.com (https://www.karibucongo.com/):
- [ ] /destinations/
- [ ] /destinations/brazzaville/
- [ ] /destinations/lubumbashi/

shop.samori.co.uk: Logitech MK270 (already in the 10:12 scheduled task).

## Waiting on you
1. **Commit the notes:** put this file and `indexing-remaining-2026-12-08.md` in `docs/` in the Codespace and commit them.
2. **Switch Chrome to the Karibu Congo channel.** YouTube Studio opens as Samori Systems. Profile picture → Switch account → Karibu Congo, then tell me.
3. **Shop Product schema "offers" error** (Osmo 7, Mic Mini 2S): remove the Product schema from the theme, or leave it. I recommend not adding a price, because none is shown on the page.
4. Optional: remove the Tracfone to Galaxy A37 redirect (and maybe Apple cable to Anker). Google may treat a redirect to an unrelated product as a soft 404.
5. Optional: a samori.co.uk Logitech MK270 guide (who it suits; MK270 vs MK295 and MK540), linked from the shop listing, if the request doesn't get it indexed.
6. Turn off automatic dubbing in the YouTube Studio iPhone app. Draft dubs are on new uploads (Aqua Splash Short) and on Inga Falls, Tembo Falls and Kinshasa top 12. None are live.
7. Liboke video: confirm the two guessed facts.
8. Kinshasa hotel guide: tell me what needs fixing (source `src/lib/hotel-guides.ts`; change goes branch, build, PR).
9. 15 luxury hotels video: each hotel's timestamp, for chapters.
10. Tech Shorts on the travel channel (Belkin UltraCharge, Belkin Boostcharge, Stover duffel): leave them, or list them for re-uploading to Samori Systems.
11. Play the Inga Falls captions to check them.
12. Ad campaign decision.
13. Post an Inga Falls Short.
14. Optional: Home tab playlist order, and the Arsenal Short's Portuguese subtitle row.
15. Check the TikTok (@samoriworld) Search Console property yourself.

## I'll do next
- The Google indexing requests above, as soon as the quota allows.
- Once Chrome is on Karibu Congo: find which videos mention Kafumbu and show you the description edits before saving. Line to use:
  > Kafumbu Falls – near the town of Kafumbu, close to Ngandajika (Gandajika), Lomami province, DR Congo.
- Check language settings and translations on the 40 videos not yet checked (13 of 53 done).
- Schedule the Search Console VideoObject indexing check for 13 to 20 Dec.

## In about a week
- Check that the requested pages are indexed and that the redirect counts are falling (samori.co.uk, shop, samori.net).

## Days 31–60 (from about 7 Jan 2027)
- Canonical review of the 15 Karibu Congo global city copies (94–98% the same text as samori.net). Pull per-page Search Console data first. Zanzibar goes last: the Karibu Congo copy has 160 impressions against 6 on samori.net.

## Re-checks
- **7 Jan 2027 (30 days):** impressions for both /destinations/ hubs, the 11 newly linked guides, and city queries on samori.net (none before). Bing Search Performance too.
- **6 Feb 2027 (60 days):** canonical review starts.
- **8 Mar 2027 (90 days):** latest complete 28 days against the 28 days before 8 Dec 2026.

## Parked until 2027
- Mining video yearly update (Chemaf, Manono lithium, DRC gold refinery, KoBold; source still needed for the $24 trillion line).
- Kinshasa hotels list refresh (Radisson Blu, Hilton Garden Inn, Embassy Suites, Galerie du Fleuve, a Marriott).
