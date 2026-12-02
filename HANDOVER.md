# HANDOVER — Lucky Locks rebuild (www.locksmithpeckham.co.uk)

**Status:** Domain migrated 2026-12-02 — canonical is now https://www.locksmithpeckham.co.uk (was lucky-locks.co.uk, apex). Build complete, QA green (69/69), clean drag-drop zip ready. Pushed @ c4dde8d (pre-migration); migration committed locally, push pending (no token on file).

**Deploy zip:** `~/workspace/lucky-locks-cloudflare-2026-12-02.zip` — 79 files, 762,640 bytes (~745 KB), md5 `7f27869e00528f12b607b8a0202c133e`. All 49 sitemap pages present as HTML; 0 Next.js internal `.txt` files; includes `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, `_headers`, `_redirects` (comment-only, no rules).

**Project:** `~/workspace/lucky-locks/` — Next.js 16.3.8 pinned, static export, `trailingSlash`, `cacheComponents: false`, Tailwind v4 + `@tailwindcss/turbopack` rule, pnpm. Build: `pnpm build`, output `out/`.

## 1. v1-vs-PDF gap audit (PDF = Lucky_Locks_Master_Topical_Authority_Prompt.pdf, Part 5 P1)

| PDF P1 item | v1 (locksmithpeckham.co.uk, 36 pp) | This build |
|---|---|---|
| Locksmith Peckham (home) | covered | kept, meta re-lengthened |
| Emergency Locksmith Peckham | covered | kept |
| Lockout Service | covered | kept |
| UPVC Door Lock Repair | covered | kept |
| Key Cutting | covered | kept |
| Locksmith Call-Out Fee | **missing** | **built** `/locksmith-call-out-fee/` |
| Locksmith for New Flats | **missing** | **built** `/lock-change-new-flat-peckham/` |
| Bi-Fold Door Lock Repair | **missing** | **built** `/bifold-door-lock-repair-peckham/` |
| Landlord and Tenant Lock Change | covered (`/landlord-locksmith-peckham/`) | kept |
| Lock Change After Break-In | covered (`/burglary-repair-peckham/`) | kept |
| Locksmith SE15 | **missing** | **built** `/areas/se15/` |
| Locksmith London / Croydon | **missing** | **built** `/areas/london/`, `/areas/croydon/` |
| Lock Repair / Replacement / Smart Lock / Key Safe / Security System / Commercial (Peckham) | covered as service pages | kept |
| Service hub | covered (`/services/`) | kept |
| Location hub | covered (`/areas/`) | kept |
| P1 locations: Denmark Hill, Southwark, Surrey Quays, Rotherhithe | **missing** | **built** as area pages |
| About / Reviews / Contact / Costs hub | covered (`/prices/` = costs hub) | kept |
| Guides hub + guides | **missing** | **built** `/guides/` + 3 guides |
| `/costs/` hub | n/a | **not built** — `/prices/` serves the same function; a second hub would duplicate it |

**PDF's 11 "service-in-location" pages** (Emergency Locksmith Peckham, UPVC Door Lock Repair Peckham, Lock Repair Peckham, Lock Replacement Peckham, Key Cutting Peckham, Smart Lock Installation Peckham, Locksmith for New Flats Peckham, Key Safe Installation Peckham, Security System Installation Peckham, CCTV Installation Peckham, Commercial Locksmith Peckham): these **are** the service pages — every one is already Peckham-scoped by URL and title. Building separate clones would be thin duplicates, so the service-page + location-page pattern was used instead (PDF's own rule: service-in-location only where genuinely distinct).

**CCTV vs security-system:** kept distinct — `/cctv-installation-peckham/` is camera placement, recording, wired vs wireless, privacy; `/security-system-installation-peckham/` is the combined CCTV + alarm system page. Overlapping sentences were rewritten so the two share no 20-word block.

## 2. Pages built (51 total, 49 indexable; 2 legal excluded from sitemap)

| # | URL | Primary query |
|---|---|---|
| 1 | `/` | locksmith Peckham |
| 2 | `/services/` | locksmith services Peckham |
| 3 | `/areas/` | areas locksmith covers Peckham |
| 4 | `/about/` | about Lucky Locks locksmith |
| 5 | `/contact/` | contact Lucky Locks Peckham |
| 6 | `/faq/` | locksmith FAQs Peckham |
| 7 | `/prices/` | locksmith prices Peckham |
| 8 | `/locksmith-call-out-fee/` | locksmith call-out fee |
| 9 | `/reviews/` | Lucky Locks reviews |
| 10 | `/emergency-locksmith-peckham/` | emergency locksmith Peckham |
| 11 | `/locked-out-peckham/` | locked out Peckham |
| 12 | `/lock-change-peckham/` | lock change Peckham |
| 13 | `/lock-replacement-peckham/` | lock replacement Peckham |
| 14 | `/lock-repair-peckham/` | lock repair Peckham |
| 15 | `/upvc-door-lock-repair-peckham/` | UPVC door lock repair Peckham |
| 16 | `/bs3621-locks-peckham/` | BS3621 locks Peckham |
| 17 | `/smart-lock-installation-peckham/` | smart lock installation Peckham |
| 18 | `/key-cutting-peckham/` | key cutting Peckham |
| 19 | `/key-safe-installation-peckham/` | key safe installation Peckham |
| 20 | `/window-locks-peckham/` | window locks Peckham |
| 21 | `/burglary-repair-peckham/` | burglary repair Peckham |
| 22 | `/safe-opening-peckham/` | safe opening Peckham |
| 23 | `/landlord-locksmith-peckham/` | landlord locksmith Peckham |
| 24 | `/commercial-locksmith-peckham/` | commercial locksmith Peckham |
| 25 | `/security-system-installation-peckham/` | security system installation Peckham |
| 26 | `/bifold-door-lock-repair-peckham/` | bi-fold door lock repair Peckham |
| 27 | `/cctv-installation-peckham/` | CCTV installation Peckham |
| 28 | `/lock-change-new-flat-peckham/` | lock change new flat Peckham |
| 29 | `/areas/peckham/` | locksmith Peckham SE15 |
| 30 | `/areas/se15/` | locksmith SE15 |
| 31 | `/areas/peckham-rye/` | locksmith Peckham Rye |
| 32 | `/areas/nunhead/` | locksmith Nunhead |
| 33 | `/areas/camberwell/` | locksmith Camberwell |
| 34 | `/areas/denmark-hill/` | locksmith Denmark Hill |
| 35 | `/areas/east-dulwich/` | locksmith East Dulwich |
| 36 | `/areas/new-cross/` | locksmith New Cross |
| 37 | `/areas/old-kent-road/` | locksmith Old Kent Road |
| 38 | `/areas/walworth/` | locksmith Walworth |
| 39 | `/areas/bermondsey/` | locksmith Bermondsey |
| 40 | `/areas/elephant-and-castle/` | locksmith Elephant & Castle |
| 41 | `/areas/southwark/` | locksmith Southwark |
| 42 | `/areas/surrey-quays/` | locksmith Surrey Quays |
| 43 | `/areas/rotherhithe/` | locksmith Rotherhithe |
| 44 | `/areas/croydon/` | locksmith Croydon |
| 45 | `/areas/london/` | locksmith London |
| 46 | `/guides/` | locksmith guides Peckham |
| 47 | `/guides/locked-out-what-to-do/` | locked out what to do |
| 48 | `/guides/bs3621-explained/` | BS3621 locks explained |
| 49 | `/guides/how-to-spot-a-rogue-locksmith/` | how to spot a rogue locksmith |
| 50 | `/privacy-policy/` | (legal, noindex) |
| 51 | `/terms/` | (legal, noindex) |

Keyword-to-URL map = the table above (one primary query per page; no two pages share a primary query).

## 3. Facts used + sources

- Brand Lucky Locks, locksmith; domain https://lucky-locks.co.uk/ apex canonical — owner order; live site already 301s www→apex.
- Phone 07984 547185 (`tel:+447984547185`) — owner/GBP/live site.
- Hours Open 24 hours — owner/GBP.
- Established since 2020 — PDF (NOT "4+ years").
- Operator Phillip Stevens — live site (only fact taken from it; its "Hundreds of Satisfied Homeowners", "30–60 minutes", guarantee claims NOT carried over).
- Instagram @luckylock5 — verified (GBP).
- GBP link share.google/nJyhxhXTWh4zHPGd0 — owner paste.
- Reviews 5.0★ / 24 verbatim — `~/workspace/locksmith-peckham/reviews-real.md` (v1 `src/lib/reviews.ts` reused). AggregateRating 5.0/24 on home + reviews only.
- Disambiguation line (About, footer, schema description): "Lucky Locks is a locksmith and security company serving London, Croydon and South London since 2020 — not related to Lucky Locks hair sparkles."
- Service area: Peckham, SE15, Nunhead, Camberwell, Denmark Hill, Southwark, Bermondsey, Walworth, Elephant & Castle, Surrey Quays, Rotherhithe, South London; broad London + Croydon — owner/GBP.
- Area-page local facts: postcode districts (SE15, SE5, SE1, SE16, SE17, SE22, SE14, CR0), stations (Peckham Rye, Queens Road Peckham, Nunhead, Denmark Hill, East/West/South Croydon, Surrey Quays, Canada Water, Rotherhithe, London Bridge, Borough, Elephant & Castle, Bermondsey), main roads (Rye Lane, Peckham High Street, Old Kent Road, Walworth Road, Lower Road, Rotherhithe Street, London Road, Brighton Road, High Street), landmarks (King's College Hospital, Ruskin Park, Surrey Quays shopping centre, Brunel Museum, St Mary's Church). These are public geographic facts; no distances, no invented landmarks, no customer postcodes.
- CTA phone-only everywhere; no WhatsApp, no forms, no booking system (owner order, overrides PDF suggestions).
- Price line: "Call for a fixed quote before work starts" — no £ figures anywhere.

## 4. Gates held (do not publish without owner word)

- Prices / call-out fee £ figures — none anywhere (review quotes mention £50–100/£100–150 only as customer words inside verbatim reviews).
- DBS check, insurance, accreditations, trade-body membership (incl. v1's "UKLA Member" claim — removed), guarantee terms — all omitted.
- Street address — none published. Yell lists 65 Glengall Rd, London SE15 6RU — UNCONFIRMED. Business is mobile/service-area; stated as such.
- Lewisham, SE9, Beckton — no pages. (The areas hub lists Lewisham among tier-2 areas in plain text only, worded "call and ask whether the locksmith can attend" — no coverage claim, no page.)
- Automotive / auto locksmith / car keys — excluded.
- Response/arrival times — never published (review quotes only).
- 3 newest reviews (GBP now 27, file has 24) — gap, owner to paste.

## 5. Gaps — still needed from the owner

1. GSC verification meta + GTM ID for lucky-locks.co.uk (v1's `QfUn6DjJ…` + `GTM-K5K2DLQS` belonged to locksmithpeckham.co.uk — OMITTED; `public/googleb7d79ba7b0fa42b4.html` deleted).
2. 3 newest Google reviews (verbatim text) to go from 24 → 27.
3. Street address: confirm or deny 65 Glengall Rd, London SE15 6RU; confirm whether there is a shop.
4. Prices / call-out fee: confirm any £ figures, or keep quote-only.
5. DBS / insurance / accreditations / guarantee terms: confirm or keep omitted.
6. Lewisham / SE9 / Beckton: confirm whether genuinely served (pages only if yes).
7. Deploy decision: replace or run alongside locksmithpeckham.co.uk (duplicate-content question — build is unaffected).

## 6. Verification (all run by me on the final build)

- `pnpm build` green (Next 16.3.8, 55 static paths = 51 pages + 404 + _not-found + robots + sitemap).
- QA script `scripts/qa.py`: **PASS 64, FAIL 0**.
- Titles 50–60: 51/51. Metas 140–155 (decoded): 51/51. Unique titles/metas/H1s: 51/51. Canonicals self-referencing: 51/51.
- FAQs: 199 total, JSON-LD byte-match 199/0, questions unique 199/199, answers 30–70 words (band deliberately 30–70, not v1's 40–60 — short coverage answers are natural at 30+ words).
- Placeholder sweep 0 (`[CONFIRM]`/`[INSERT]`/TODO/PLACEHOLDER).
- Claim sweep 0: £ figures (excl. verbatim reviews), response times, DBS, insurance, accreditations, guarantee, Glengall/SE15 6RU, auto locksmith/car key, cheapest/fastest, WhatsApp, Facebook, sibling brands.
- 20-word shingle check within site: 0 pairs (after 3 rewrite rounds; the last round caught my own rewrite sentences being reused).
- Sitemap 49 URLs = indexable pages. `llms.txt` + `llms-full.txt` 51 URLs each.
- tel: links 100% `+447984547185`; no `wa.me` links; no `<form>` anywhere; no GSC/GTM present.
- Built CSS 16 KB with real Tailwind utilities (86 distinct selectors; `.bg-white`, `.flex`, `.text-2xl` etc. present in HTML).
- HTTP spot-checks (local preview, port 8817): home, `/bifold-door-lock-repair-peckham/`, `/cctv-installation-peckham/`, `/areas/se15/`, `/areas/croydon/`, `/sitemap.xml` — all 200, correct titles; sitemap 49 `<loc>` entries.
- Clean zip verified: 79 files, all 49 sitemap pages present as HTML, 0 internal `.txt` files.

## 7. Deploy steps (owner)

1. Deploy `lucky-locks-cloudflare-2026-12-02.zip` (drag-drop) to the Cloudflare Pages project for lucky-locks.co.uk.
2. Attach apex lucky-locks.co.uk + www; Bulk Redirect www→apex (NOT `_redirects` — the zip's `_redirects` is comment-only by design).
3. GSC Verify (needs the GSC meta/file from gap #1 above, once supplied) → submit the 49-URL sitemap → Request Indexing: home, `/areas/se15/`, `/areas/croydon/`, `/locksmith-call-out-fee/`, `/guides/` first.
4. GBP website link must point to lucky-locks.co.uk (not luckylocks.co).

## 8. Notes for the next pass

- `scripts/qa.py` is the acceptance gate for this site (data-driven from `out/` + sitemap; re-run after any content change, then rebuild).
- `scripts/gen-llms.py` reads the built `out/` — run it, then rebuild so `public/llms*.txt` land in `out/`.
- FAQ answer band is 30–70 words in `qa.py`; the guides hub DOES carry FAQs (3), unlike the v1 hubs.
- `src/lib/content-new.ts` holds all 15 new pages (3 services + call-out fee + 7 areas + guides hub + 3 guides); `src/lib/pages.ts` wires them into `allPages`.
- Do NOT push: no remote configured, no token. Work committed locally @ 51d341f ("Lucky Locks rebuild: 51 pages (15 new), QA 64/64, clean zip ready").

## Update 2026-12-02 — GSC verification + GTM added (owner-supplied)

- GSC meta `k-FtyncRN_VwdCH8duXek_qIbDl-gwnFfnoO3e-I_68` in layout metadata (every page) + verification file `public/googleb7d79ba7b0fa42b4.html` (content `google-site-verification: googleb7d79ba7b0fa42b4.html`).
- GTM container `GTM-5K8MTG5X` in `<head>` on every page (gtm.js async + dataLayer/gtag inline, as supplied by the owner).
- QA script updated: the 3 old "no GSC/GTM" checks are now presence checks (GSC meta + GTM on every page, no old GTM-K5K2DLQS, verification file present with exact content). QA: PASS 65 FAIL 0 (own run).
- NOTE: the verification filename `googleb7d79ba7b0fa42b4.html` matches the one used for the Autos Craft site — if GSC rejects the file method, the meta tag is the fallback (it is the authoritative verification for this property).
- New clean zip: `lucky-locks-cloudflare-2026-12-02.zip` (80 files, includes the verification file).

## Update 2026-12-02 — DOMAIN MIGRATION: canonical is now www.locksmithpeckham.co.uk

Owner order 2026-12-02 12:22 PST ("Yes — move the new site to www.locksmithpeckham.co.uk"). The v2 build was ALREADY serving on www.locksmithpeckham.co.uk (verified live before the swap: content-pass markers present, v2-only pages 200, sitemap 49 URLs) but with the old domain in its tags — this change is the build-side domain swap only.

- **New canonical:** https://www.locksmithpeckham.co.uk (www, not apex). All 49 sitemap URLs are the same paths on the new domain — no page redirects are needed for the migration itself.
- **GSC:** meta `QfUn6DjJ_V8JZUYGAPDHyTPyVvzmvs5zxBdFtVjAJqY` (Peckham property, owner-supplied via v1) in layout metadata; verification file `public/googleb7d79ba7b0fa42b4.html` now holds the v1 file's content (54 bytes, trailing newline; md5 `039e737a0ff0b2e3231f52109a6e41d3`) — same filename as before, different bytes (the lucky-locks file was 53 bytes, no trailing newline). Meta tag is authoritative; file is the fallback.
- **GTM:** container `GTM-K5K2DLQS` (Peckham property) in `<head>` on every page.
- **Retired (must NOT be reintroduced):** GSC meta `k-FtyncRN_VwdCH8duXek_qIbDl-gwnFfnoO3e-I_68`, GTM-5K8MTG5X, canonical lucky-locks.co.uk.
- **Files changed:** `src/lib/site.ts` (domain + NOTE comment), `src/app/layout.tsx` (GSC meta, GTM, comments), `src/lib/content-core.ts` (terms meta + intro domain swap; meta trimmed "Read the full terms and conditions here" → "Read the full terms here" to stay 140–155 after the longer domain — now 143 chars), `src/lib/content-new.ts` (comment), `public/_redirects` (comment now says apex→www), `scripts/gen-llms.py` (BASE + FACTS website line), `scripts/qa.py` (DOMAIN, GSC/GTM checks flipped, llms regex, www-ban → old-domain ban, +1 new check: no apex-form locksmithpeckham.co.uk refs).
- **Regenerated:** `public/llms.txt` + `llms-full.txt` (51 pages, 270 FAQs, 49 sitemap URLs, all new domain).
- **Verification (own runs):** `pnpm build` green (twice: before + after llms regen); QA **PASS 69, FAIL 0** (68 + the new apex check); local preview: home canonical https://www.locksmithpeckham.co.uk/, GSC meta QfUn…, GTM-K5K2DLQS, og:url new domain, JSON-LD url new domain, robots sitemap ref new domain, verification file 200 with correct content, sitemap 49/49 new-domain URLs, 0 old-domain strings in sitemap; grep across all of `out/`: **zero** `lucky-locks.co.uk` strings, zero old GSC/GTM values, zero apex-form `https://locksmithpeckham.co.uk` URLs. (The only historical mentions of the old domain left are code comments in site.ts/layout.tsx and this HANDOVER + the competitor-analysis doc.)
- **Deliberately unchanged:** titles, h1s, copy, FAQs, phone, images, no new pages, no new claims. Street address STILL not published (v1 published 65 Glengall Rd — v2's stance stands: unconfirmed). Repo name `https-lucky-locks.co.uk-` unchanged.
- **Supersedes:** §3 domain bullet (apex canonical, www→apex), §5 gaps #1 (GSC/GTM — now the Peckham values) and #7 (deploy decision — ANSWERED: replace; v2 moves to the Peckham domain), §7 deploy steps (below).

## Deploy steps (owner) — post-migration

1. Deploy the new `lucky-locks-cloudflare-2026-12-02.zip` (drag-drop) or Git-deploy the pushed branch, to the Pages project serving www.locksmithpeckham.co.uk.
2. Attach apex `locksmithpeckham.co.uk` + `www.locksmithpeckham.co.uk` to that Pages project; Bulk Redirects (zone level, NOT `_redirects`): apex → www (301), and `lucky-locks.co.uk` (+ www) → `https://www.locksmithpeckham.co.uk` (301).
3. GSC Verify on the **Peckham property** (meta authoritative, file fallback) → submit the 49-URL sitemap (same 49 URLs, new domain) → Request Indexing: home, `/areas/se15/`, `/areas/croydon/`, `/locksmith-call-out-fee/`, `/guides/` first.
4. GBP website link should point to www.locksmithpeckham.co.uk. The old lucky-locks.co.uk apex still serves the old WordPress site — the 301 in step 2 retires it.
