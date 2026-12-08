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

### Karibu Congo YouTube
- **Kafumbu Falls** (WCKnKKt-DmA, the only video whose title or description mentions Kafumbu): new description saved 8 Dec 03:04 and checked on the public page.
- **Spelling rule (from you):** local spelling first, colonial or paper spelling once at most, only where it helps search. Ngandajika, not Gandajika; Muanda, not Moanda. Apply to all videos and pages.
- **Spelling check (8 Dec 04:20):** checked all 56 titles and descriptions plus the 6 French descriptions for colonial names (Moanda, Gandajika, Léopoldville, Élisabethville, Stanleyville, Coquilhatville, Jadotville, Bakwanga, Luluabourg, Thysville, Bas-Congo, Zaïre and others). No fixes needed. The only hit is Kafumbu Falls' one deliberate mention: "close to Ngandajika (Gandajika on official maps)".
- **Language clean-up (8 Dec):** all 56 videos now have a video language. 49 are English only and 7 are English + French.
  - **Wrong languages removed.** These were YouTube's automatic subtitles: Zulu, Japanese, Arabic, German, Portuguese, Russian and Punjabi.
  - **Dub drafts deleted.** No auto dubs are left. "Allow automatic dubbing" is off in channel settings.
  - **French kept on 7 videos.** Their titles are now English and their descriptions stay French: Kinshasa top 12, Inga Falls, Tembo Falls, Liboke, RN4 Kisangani–Bunia, DR Congo in Houston and Hilton Brazzaville. Hilton had no French title before, so its French title just repeats the English one.
  - **English (United Kingdom) set on 17 videos** that had no language. "Make this the default for my channel" was left unticked.

- **Home tab (8 Dec 04:45):** the Hilton Brazzaville Short (lELuKTC331Y) is now the featured video for returning subscribers; Kinshasa top 12 stays as the trailer for non-subscribers. "For You" can't be set to show a chosen video: YouTube only lets you pick content types and how recent. New public playlist "Brazzaville and Republic of Congo" (Hilton Brazzaville, Odzala-Kokoua, Welcome To Brazzaville) added as a Home row, second after Kinshasa Travel Guide.

### shop.samori.net (start of session)
- **"Blocked by robots.txt" (6):** all Shopify system URLs. Nothing to do.
- **/collections/bags:** new SEO title and intro saved and checked live. Indexing request hit the daily quota.

## Scheduled
- **8 Dec 2026, 10:12 London:** request indexing for 9 URLs (updated 02:31): samori.net Singapore, /destinations/, Tokyo, Los Angeles, Johannesburg; karibucongo.com /destinations/, Brazzaville, Lubumbashi; shop.samori.co.uk Logitech MK270. Runs on samori-lab15, so the desktop app must be open. It lists anything still pending.
- **13 Dec 2026, 10:07:** Inga Falls 7-day check.
- **15 Dec 2026, 10:19:** Search Console video indexing check (read only). Covers the Videos report, sitemap status and URL Inspection on both /destinations/ hubs, for karibucongo.com and samori.net.
- **1 Jan 2027, 09:31:** monthly Search Console check.
- **5 Jan 2027, 10:07:** Karibu Congo 28-day check.

## Google indexing requests still to do (daily quota)
About 10 a day per property. shop.samori.net counts under the samori.net property. Stop at the first "Quota exceeded" and carry on the next day.

samori.net (items marked 10:12 are in this morning's scheduled task):
- [ ] /destinations/ (new hub) (10:12)
- [ ] /destinations/tokyo/ (10:12)
- [ ] /destinations/los-angeles/ (10:12)
- [ ] /destinations/johannesburg/ (10:12)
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

karibucongo.com (https://www.karibucongo.com/), all 3 in the 10:12 task:
- [ ] /destinations/
- [ ] /destinations/brazzaville/
- [ ] /destinations/lubumbashi/

shop.samori.co.uk: Logitech MK270 (already in the 10:12 scheduled task).

## Waiting on you
1. **Commit the notes:** put this file and `indexing-remaining-2026-12-08.md` in `docs/` in the Codespace and commit them.
2. ~~Switch Chrome to the Karibu Congo channel.~~ Done 8 Dec, 03:00.
3. **Shop Product schema "offers" error** (Osmo 7, Mic Mini 2S): remove the Product schema from the theme, or leave it. I recommend not adding a price, because none is shown on the page.
4. Optional: remove the Tracfone to Galaxy A37 redirect (and maybe Apple cable to Anker). Google may treat a redirect to an unrelated product as a soft 404.
5. Optional: a samori.co.uk Logitech MK270 guide (who it suits; MK270 vs MK295 and MK540), linked from the shop listing, if the request doesn't get it indexed.
6. ~~Turn off automatic dubbing~~ Done 8 Dec: the channel setting is off and all dub drafts are deleted. If YouTube adds new drafts to a future upload, check the iPhone app's own setting.
7. ~~Liboke video: confirm the two guessed facts.~~ Done 8 Dec 04:23 (QVt1h8yas64). New title "How to cook Liboke in Kinshasa | Poka fish steamed in banana leaves" (English and French). The new descriptions in both languages say it is poka, not the usual ngolo (catfish), filmed in the Kinkole area of Kinshasa. Old title for rollback: "How to cook Liboke | Fresh river fish steamed in Banana leaves".
8. Kinshasa hotel guide: tell me what needs fixing (source `src/lib/hotel-guides.ts`; change goes branch, build, PR).
9. ~~15 luxury hotels video: each hotel's timestamp, for chapters.~~ Done 8 Dec 04:28 (wrdUcxPV5fg). 17 chapters, timed from the auto captions, replace the plain list in the description: intro, hotels 15 to 2, "Coming soon" at 21:03, Hilton at 21:40. #9 is Kertel Suites (the captions misheard it as "Kempinski"; there is no Kempinski in Kinshasa, only in Brazzaville). Both "Kempinski" mentions in the English subtitles corrected to "Kertel" and published 8 Dec 04:50.
10. Tech Shorts on the travel channel (Belkin UltraCharge, Belkin Boostcharge, Stover duffel): leave them, or list them for re-uploading to Samori Systems.
11. Play the Inga Falls captions to check them.
12. Ad campaign decision.
13. Post an Inga Falls Short.
14. Optional: Home tab playlist order, and the Arsenal Short's Portuguese subtitle row.
15. Check the TikTok (@samoriworld) Search Console property yourself.

## I'll do next
- The Google indexing requests above, as soon as the quota allows.
- ~~Check language settings and translations~~ Done 8 Dec: all 56 videos checked.
- ~~Schedule the Search Console VideoObject indexing check~~ Scheduled for 15 Dec, 10:19.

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
