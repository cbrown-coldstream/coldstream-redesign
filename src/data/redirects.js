// THE 301 MAP.
//
// site-plan: "Every retired URL gets mapped to its canonical hub first — not after the pages
// come down." With 299 pages folding, this is the difference between a rebuild and a reset: a
// 301 passes the ranking value the old URL earned to the new one, and a 404 throws it away.
//
// THIS FILE IS RULES, NOT A LIST OF 299 LINES. The live URL structure is systematic —
// /{market}/{category}/{service}/ and /{market}/service-area/{hood}/{service}/ — so the map is
// expressed as the rules that generated the sprawl in reverse. scripts/build-redirects.mjs turns
// them into a Netlify _redirects file and an Apache fragment for Rambo, and checks them against
// the live URL export when one is available.
//
// ── WHAT THIS MAP CANNOT DO YET ──────────────────────────────────────────────────────────────
//
//   1. NO LIVE URL EXPORT EXISTS IN THIS REPO. The rules below cover the patterns the audit
//      documented, but "cover every one of the 299" is a claim that needs the actual list to
//      verify. Drop the live sitemap at site/data/live-urls.txt (one URL per line) and the
//      generator will report every URL no rule matches. Until then, coverage is unproven.
//
//   2. WINDOWS IS UNDECIDED. 25 pages sit in "review", and the plan is explicit that the call
//      needs Rambo's page-level ranking data first. Folding bay/bow/slider/picture windows into
//      one hub before that data arrives could retire a page that is quietly earning. They are
//      listed in UNDECIDED below and DELIBERATELY EMIT NO RULE — they keep 200ing until someone
//      decides. A missing redirect is recoverable; a wrong one costs the ranking twice.
//
//   3. RESOLVED, THEN RE-SCOPED TWICE. Round 6 made commercial a hub in all three markets; the
//      2026-08-25 brief scoped St. Louis out; the owner scoped Columbus out on 2026-08-27 —
//      commercial is CINCINNATI-ONLY now. The per-market fallback machinery below is why each of
//      those was a data change and not a rule change: where the hub exists the slug resolves to
//      itself, everywhere else it falls back per SLUG_MAP.

/**
 * Live service-slug variants → the one canonical slug per service.
 *
 * "Six slugs for one service. Pick one canonical spelling and redirect the rest — the single
 * cheapest fix in the plan." Everything on the left is a real slug from the audit; everything on
 * the right is a page that exists in this build.
 */
import { roofrLive } from "./roofr.js";

export const SLUG_MAP = {
  // Roofing. THREE OF THESE NOW LAND ON THEIR OWN PAGE rather than folding into the hub —
  // build order round 6 restored roof-replacement, roof-repair and insurance-storm-damage as
  // nested pages, which is what the fold table asked for all along ("Collapse to
  // roofing/roof-replacement/ and roofing/roof-repair/"). A value containing a slash is a nested
  // target; the generator resolves it the same way.
  "residential-roofing": "roofing",
  "roofing-services": "roofing",
  "roof-types": "roofing",              // material choices ARE sections — the plan is explicit
  "roof-replacement": "roofing/roof-replacement",
  "roof-repair": "roofing/roof-repair",
  "roof-repair-maintenance": "roofing/roof-repair",
  "roof-leak-repair": "roofing/roof-repair",
  "emergency-roof-repair": "roofing/roof-repair",
  "storm-damage": "roofing/insurance-storm-damage",
  "storm-damage-repair": "roofing/insurance-storm-damage",
  "hail-damage": "roofing/insurance-storm-damage",
  "wind-damage": "roofing/insurance-storm-damage",
  "insurance-claims": "roofing/insurance-storm-damage",
  // Commercial — see caveat 3. This entry is the FALLBACK for a market with no commercial hub
  // (St. Louis and, since 2026-08-27, Columbus). Where the hub exists the generator resolves the
  // slug to itself and this line does not apply, so the same map serves both without a special case.
  "commercial-roofing": "roofing",
  // Siding. "Keep the hub, James Hardie and vinyl" — so three of these are pages, not folds.
  "siding-installation-replacement": "siding",
  "siding-replacement": "siding/siding-replacement",
  "siding-installation": "siding/siding-replacement",
  "james-hardie": "siding/james-hardie-siding",
  "fiber-cement-siding": "siding/james-hardie-siding",
  "vinyl-siding": "siding/vinyl-siding",
  // Gutters — five spellings. downspouts and gutter-replacement surfaced in the 2026-08-25 live
  // sitemap diff: the live site was RESTRUCTURED (Nov 2025) into /{market}/gutters/{sub}/ nesting
  // after the audit this map was written against, so the new shapes matched nothing. The fold
  // decision was already recorded for their siblings; these join it.
  "seamless-gutters": "gutters",
  "gutter-guards": "gutters",
  "gutter-installation": "gutters",
  "gutter-replacement": "gutters",
  "downspouts": "gutters",
  // Siding repair and soffit/fascia — same diff, same reasoning. Both fold into the replacement
  // page, whose depth copy already carries the trim/soffit/fascia and repair-vs-replace content.
  "siding-repair": "siding/siding-replacement",
  "soffit-fascia-services": "siding/siding-replacement",
  // GARAGE DOORS HAS NO PAGE IN THE INVENTORY. It is a real St. Louis service and it is on the
  // live site, so these do not 404 — they land on the St. Louis market page, where the service is
  // described as a section. Flagged in DECISIONS.md as the one inventory/live-site conflict.
  "garage-doors": "",
  "garage-door-installation": "",
  "garage-doors-installation-replacement": "",
  // Windows — the 25 live window-type pages, folded into the hub (owner, 2026-09-22). Both the
  // original spellings and the Nov-2025 restructure's spellings, since both were in the sitemap.
  "windows-replacement": "windows", "replacement-windows": "windows", "window-installation": "windows",
  "bay-windows": "windows", "bow-windows": "windows", "slider-windows": "windows", "picture-windows": "windows",
  "double-hung-windows": "windows", "casement-windows": "windows", "energy-efficient-windows": "windows",
  "window-replacement": "windows", "window-installations": "windows", "vinyl-windows": "windows",
  "energy-efficient-window": "windows", "bay-bow-windows": "windows", "provia-windows": "windows",
  // Rambow's missing-redirects CSV (emailed 2026-09-24): old slugs the live site used at
  // /{market}/{slug}/ and /{market}/roofing/{slug}/ that no rule covered. wind-damage-repair goes
  // to the dedicated wind-damage page rather than the storm page the CSV suggested — the page
  // exists now, and MARKET_FORMS already sent /{m}/roofing/wind-damage-repair/ there.
  "wind-damage-repair": "roofing/wind-damage",
  "hail-damage-repair": "roofing/insurance-storm-damage",
  "insurance-claim-assistance": "roofing/insurance-storm-damage",
  "roof-installation": "roofing/roof-replacement",
  "residential-roof-installation": "roofing/roof-replacement",
  "asphalt-roofing": "roofing",
  "hoa-and-community-roofing": "roofing",
  // Not "reviews": those pages are noindex until the GBP pull, and the gate refuses a 301 into
  // a noindex page. The market landing carries the review badges meanwhile.
  "testimonials": "",
};

/**
 * Windows. NO RULES EMITTED — this is the open decision, not an oversight.
 *
 * Bay, bow, slider and picture windows may each earn their own search. The plan says decide
 * against ranking data before folding, so these stay live and unredirected until that data says
 * otherwise. The generator prints them on every run so they cannot be forgotten.
 */
export const UNDECIDED = {
  // DECIDED 2026-09-22 (owner): the windows set folds into each market's windows hub. The 16
  // slugs moved into SLUG_MAP below, so the generator emits its standard shapes for them. The
  // export stays so the coverage report keeps its bucket; an empty list means nothing is held.
  reason: "none — the windows set was folded into the windows hubs on 2026-09-22.",
  slugs: [],
};

/**
 * The sixteen duplicate utility pages → one canonical each.
 *
 * Four free-estimate, four instant-roof-quote, four thank-you. The plan allows "one of each — or
 * one per market"; this build ships one of each, nationally, because a market-scoped conversion
 * page would need market-scoped copy to justify existing and would otherwise be four near-
 * identical pages — the pattern the whole consolidation removes.
 *
 * INSTANT-ROOF-QUOTE FOLDS RATHER THAN SURVIVING. There is no instant-quote widget or vendor
 * behind it, and a page promising an instant quote that cannot give one is a broken promise.
 * All four go to the free-estimate page, which does the same job honestly.
 */
export const UTILITY = {
  // PER-MARKET free-estimate pages now EXIST, so only the root-level duplicates fold. The
  // generator skips a market-scoped rule wherever that market has the page — see build-redirects.
  "free-estimate": "/free-estimate/",
  // INSTANT-QUOTE TARGET FOLLOWS data/roofr.js (Rambow SEO review, 2026-09-09). Blocked: the
  // four live URLs fold into /free-estimate/ exactly as before. Live: build-redirects sends the
  // root URL to /instant-roof-quote/ and each market's URL there with ?market= preselected — the
  // gates would otherwise refuse a 301 into a page that is noindex for want of its widget.
  "instant-roof-quote": roofrLive() ? "/instant-roof-quote/" : "/free-estimate/",
  "instant-quote": roofrLive() ? "/instant-roof-quote/" : "/free-estimate/",
  "thank-you": "/thank-you/",
  "thanks": "/thank-you/",
};

/**
 * Hand-mapped one-offs — URLs that break the pattern and have to be named individually.
 */
export const EXACT = {
  // Breaks the nested pattern and is not a service we offer. Its hub above it is the market.
  "/columbus/service-area/dublin-concrete-services/": "/columbus/",
  // Per-market About pages EXIST now (build order round 6 restored them), so nothing folds here.
  // The company story stays on /about-us/; the market pages carry what is genuinely per-market.
  // St. Louis location slugs are north/south, matching the Page System, so both are real pages
  // now and neither redirects. Columbus has one metro page instead of a split.
  "/columbus/locations/north/": "/columbus/locations/",
  "/columbus/locations/south/": "/columbus/locations/",
  "/columbus/locations/east/": "/columbus/locations/",
  "/columbus/locations/west/": "/columbus/locations/",
  // Garage doors: the service is described on the St. Louis landing page.
  "/st-louis/garage-doors/": "/st-louis/",
  // COMMERCIAL WENT CINCINNATI-ONLY 2026-08-27 (owner). The national hub stops building — only
  // one market runs the line — so its URL gets a rule rather than a 404: commercial buyers go to
  // the one commercial page. /columbus/commercial-roofing/ needs NO row here: the moment the page
  // stopped being canonical, the generator's SLUG_MAP fallback took the URL to /columbus/roofing/,
  // the same treatment St. Louis's commercial URLs have always had. (A row here too would emit two
  // rules for one URL — caught on the first build.)
  "/commercial-roofing/": "/cincinnati/commercial-roofing/",
  // Round 92 (2026-09-22): the one root-level town URL the owner mapped to the SERVICE hub rather
  // than the town page. Exact, so it wins over the town's /{town}/:service/ placeholder.
  "/west-chester/windows/": "/cincinnati/windows/",
  // Rambow's missing-redirects CSV (2026-09-24): root-level WordPress pages with no page here.
  "/contact-us/": "/free-estimate/",
  "/home-page-form/": "/free-estimate/",
  // NOT /sms-privacy-policy/ or /sms-terms-conditions/ (also on that CSV). /privacy-policy/ and
  // /terms/ are noindex until counsel reads them, which the gate refuses as a 301 target, and SMS
  // carrier registration (A2P 10DLC) usually needs those two pages reachable as they are. They
  // stay on WordPress at cutover — no rule, nothing here claims their paths.
  "/how-often-to-replace-windows/": "/windows/",
  "/window-parts/": "/windows/",
  "/asphalt-shingle-roofing-advantages-and-disadvantages/": "/roofing/",
  // A town published under the market root without /locations/. The town page, as the compact
  // form does for /mason/ itself.
  "/cincinnati/mason/": "/cincinnati/locations/mason/",
  // TOWNS RETIRED 2026-11-04 (Greg Morse, owner: "Please remove: Berkeley, Concord, Green Park,
  // and Murphy"). Each town page was live and indexed.
  // They land on the market page: the area pages that held them are noindex here (awaiting
  // content), and the gate refuses a 301 to a noindex page.
  "/st-louis/locations/berkeley/": "/st-louis/",
  "/st-louis/locations/concord/": "/st-louis/",
  "/st-louis/locations/green-park/": "/st-louis/",
  "/st-louis/locations/murphy/": "/st-louis/",
};

/**
 * THE BLOG — DECIDED 2026-12-15 (round 114). Every row folds into the closest live page.
 *
 * This block used to say the posts would stay on WordPress and no rule would be guessed. That
 * plan did not survive contact with the live site: the WordPress + Bricks rebuild that went live
 * in early November 2026 carried the pages over and not the posts. On 2026-12-15 every /blog/
 * URL on coldstreamexteriors.com answered 404 and the REST API reported 0 published posts. There
 * is nothing left on WordPress for the old disposition to keep, so leaving these PENDING would
 * ship 404s at cutover.
 *
 * Targets were chosen by topic and market: a market-specific post folds into that market's
 * service page, a general post into the national hub, a storm or insurance post into
 * /storm-damage/. The concrete posts have no service to land on (Coldstream does not do concrete),
 * so they are the only rows that go to the homepage. The list covers every /blog/ URL in
 * data/live-urls.txt plus every /blog/ URL Search Console reported in its 16 months, old slugs
 * and category archives included. The note on each row is that URL's own Search Console total.
 *
 * /blog/ itself has no row: this build serves a real page there (the index, noindex until posts
 * exist), and a rule may not start from a real page. On WordPress, where /blog/ is a 404, it
 * gets its own rule to the homepage in the Redirection plugin.
 *
 * Folding is not the end state for the best of them. A post that earned real search demand
 * comes back as a page when someone owns the content; DECISIONS §114 lists which.
 */
export const BLOG = {
  status: "DECIDED",
  count: 66,
  reason: "The posts no longer exist on WordPress; each URL folds into the closest live page.",
  disposition: "Every old blog URL 301s to the closest service, market or storm page.",
  /** [{ path, decision: "PENDING" | "keep" | "fold" | "kill", target?, note? }] */
  rows: [
    { path: "/blog/10-benefits-of-replacing-your-windows-in-st-louis-missouri/", decision: "fold", target: "/st-louis/windows/", note: "116 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/10-steps-for-conducting-a-roof-hail-damage-inspection-in-cincinnati-ohio/", decision: "fold", target: "/cincinnati/roofing/insurance-storm-damage/", note: "3533 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/asphalt-shingle-roofing-advantages-and-disadvantages/", decision: "fold", target: "/roofing/", note: "5022 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/best-types-of-roof-materials-for-cincinnati-ohio/", decision: "fold", target: "/cincinnati/roofing/roof-replacement/", note: "5223 impressions, 5 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/can-vinyl-house-siding-be-painted-in-cincinnati-ohio/", decision: "fold", target: "/cincinnati/siding/vinyl-siding/", note: "430 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/category/blog/", decision: "fold", target: "/", note: "15 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/category/cincinnati/", decision: "fold", target: "/cincinnati/", note: "2 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/category/gutters/", decision: "fold", target: "/gutters/", note: "21 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/category/roofing/", decision: "fold", target: "/roofing/", note: "40 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/category/siding/", decision: "fold", target: "/siding/", note: "80 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/category/st-louis/", decision: "fold", target: "/st-louis/", note: "10 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/category/windows/", decision: "fold", target: "/windows/", note: "4 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/cincinnati-asphalt-roof-cost-calculator/", decision: "fold", target: "/cincinnati/roofing/roof-replacement/", note: "104 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/concrete-history/", decision: "fold", target: "/", note: "12796 impressions, 11 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/concrete-walkway-designs-and-ideas-that-will-inspire-you/", decision: "fold", target: "/", note: "13147 impressions, 35 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/concrete-walkway-designs-and-ilyen-your-home-2026/", decision: "fold", target: "/", note: "1 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/cost-to-replace-asphalt-shingle-roof-columbus-oh/", decision: "fold", target: "/columbus/roofing/roof-replacement/", note: "73 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/diy-window-installation-dangers/", decision: "fold", target: "/windows/", note: "297 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/drip-edge-on-a-roof/", decision: "fold", target: "/roofing/", note: "1557 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/exploring-the-importance-of-drip-edges-on-roofs/", decision: "fold", target: "/roofing/", note: "449 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/hail-damage-to-roof-shingles-in-columbus-ohio/", decision: "fold", target: "/columbus/roofing/insurance-storm-damage/", note: "4421 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/house-color-bigger/", decision: "fold", target: "/siding/", note: "12823 impressions, 62 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-does-heat-affect-your-roof/", decision: "fold", target: "/roofing/", note: "334 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-long-does-it-take-a-concrete-driveway-to-cure/", decision: "fold", target: "/", note: "10115 impressions, 11 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-much-do-gutters-cost-in-cincinnati/", decision: "fold", target: "/cincinnati/gutters/", note: "17131 impressions, 22 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-much-do-seamless-gutters-cost-in-cincinnati-ohio/", decision: "fold", target: "/cincinnati/gutters/", note: "116 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-much-does-a-new-roof-cost-in-ohio/", decision: "fold", target: "/cincinnati/roofing/roof-replacement/", note: "791 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-much-does-a-new-roof-cost-in-st-louis-missouri/", decision: "fold", target: "/st-louis/roofing/roof-replacement/", note: "1212 impressions, 2 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-often-to-replace-roofs/", decision: "fold", target: "/roofing/", note: "9060 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-often-to-replace-windows/", decision: "fold", target: "/windows/", note: "1217 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-to-choose-a-professional-roofing-contractor/", decision: "fold", target: "/roofing/", note: "252 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-to-choose-from-vinyl-house-siding-colors-in-st-louis-missouri/", decision: "fold", target: "/st-louis/siding/vinyl-siding/", note: "1241 impressions, 6 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-to-find-a-good-concrete-contractor-9-insider-tips/", decision: "fold", target: "/", note: "76 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/how-to-make-a-temporary-emergency-roof-repair/", decision: "fold", target: "/storm-damage/", note: "13380 impressions, 3 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/identifying-and-addressing-hail-damage-to-roof-shingles-in-columbus-ohio-a-homeowners-guide/", decision: "fold", target: "/columbus/roofing/insurance-storm-damage/", note: "261 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/new-roof-cost-ohio/", decision: "fold", target: "/cincinnati/roofing/roof-replacement/", note: "23391 impressions, 4 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/new-roof-cost-st-louis/", decision: "fold", target: "/st-louis/roofing/roof-replacement/", note: "30449 impressions, 17 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/preparing-for-the-installation-of-new-windows/", decision: "fold", target: "/windows/", note: "106 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/roof-leak-repair-in-st-louis-county-essential-information-for-homeowners/", decision: "fold", target: "/st-louis/roofing/roof-repair/", note: "446 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/roof-leak-repair-in-st-louis-essential-information-for-homeowners/", decision: "fold", target: "/st-louis/roofing/roof-repair/", note: "199 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/roof-leaking-what-to-do/", decision: "fold", target: "/storm-damage/", note: "2762 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/roof-repair-vs-replacement/", decision: "fold", target: "/roofing/", note: "7751 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/roofing-company-things-to-know/", decision: "fold", target: "/roofing/", note: "587 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/selecting-your-cincinnati-roofing-contractor/", decision: "fold", target: "/cincinnati/roofing/", note: "8204 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/signs-of-roof-damage/", decision: "fold", target: "/storm-damage/", note: "7442 impressions, 2 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/steps-to-finding-roof-leaks/", decision: "fold", target: "/roofing/", note: "28746 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/storm-damage-repair-checklist/", decision: "fold", target: "/storm-damage/", note: "2280 impressions, 4 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/the-pros-and-cons-of-metal-roofing/", decision: "fold", target: "/roofing/", note: "23867 impressions, 3 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/the-role-of-water-and-ice-barriers-in-roofing/", decision: "fold", target: "/roofing/", note: "274 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/tips-for-cleaning-your-gutters-in-cincinati-ohio/", decision: "fold", target: "/cincinnati/gutters/", note: "1119 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/tips-for-cleaning-your-gutters-in-cincinnati-ohio/", decision: "fold", target: "/cincinnati/gutters/", note: "55 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/what-are-asphalt-shingles/", decision: "fold", target: "/roofing/", note: "9657 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/what-are-the-main-types-of-windows/", decision: "fold", target: "/windows/", note: "23451 impressions, 2 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/what-do-you-do-if-your-roof-is-leaking/", decision: "fold", target: "/storm-damage/", note: "0 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/what-is-ice-and-water-shield/", decision: "fold", target: "/roofing/", note: "8933 impressions, 14 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/what-is-stamped-concrete/", decision: "fold", target: "/", note: "1424 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/what-is-the-average-cost-for-gutters-in-st-louis/", decision: "fold", target: "/st-louis/gutters/", note: "7410 impressions, 7 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/what-is-the-average-cost-for-new-gutters-in-st-louis-missouri/", decision: "fold", target: "/st-louis/gutters/", note: "917 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/what-type-of-gutter-is-best-for-your-home/", decision: "fold", target: "/gutters/", note: "6159 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/which-roof-color-makes-a-house-look-bigger/", decision: "fold", target: "/siding/", note: "656 impressions, 18 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/which-type-of-roof-is-best-for-st-louis-missouri-weather/", decision: "fold", target: "/st-louis/roofing/roof-replacement/", note: "2405 impressions, 4 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/will-insurance-replace-my-roof/", decision: "fold", target: "/storm-damage/", note: "14867 impressions, 4 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/will-your-insurance-cover-your-roof-repair-or-replacement/", decision: "fold", target: "/storm-damage/", note: "4456 impressions, 2 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/wind-damage-roof-repair-tips-for-cincinnati-oh/", decision: "fold", target: "/cincinnati/roofing/wind-damage/", note: "8748 impressions, 1 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/wind-damage-roof-repair-tips-for-homes-in-cincinnati-oh/", decision: "fold", target: "/cincinnati/roofing/wind-damage/", note: "293 impressions, 0 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
    { path: "/blog/window-parts/", decision: "fold", target: "/windows/", note: "8027 impressions, 2 clicks (Search Console, 2025-08-15 to 2026-12-13)" },
  ],
};

/**
 * Killed outright — 410 Gone, not 301.
 *
 * "Deleted outright. No redirect needed — nothing links to them and nothing ranks for them."
 * A 410 tells Google the page is intentionally gone and drops it faster than a 404 does.
 * Redirecting junk into a real page instead would pass junk signals onto that page.
 */
export const KILL = [
  "/sample-page/",
  // WordPress trash slugs Google still holds (Rambow CSV, 2026-09-24). Gone, not moved.
  "/wildwood__trashed/roofing/",
  "/wildwood__trashed/windows/",
];

/**
 * Pages in this build that a redirect is allowed to point at.
 * The generator refuses to emit a rule whose target is not in here — a 301 to a 404 is worse
 * than the 404 it replaced, because it hides the mistake.
 */
export const validTargets = (markets, servicesFor, subservices = {}, locations = {}, towns = {}) => {
  const t = new Set(["/", "/free-estimate/", "/thank-you/", "/about-us/", "/financing/",
                     "/blog/", "/privacy-policy/", "/terms/", "/instant-roof-quote/",
                     // The national service hubs are real indexable pages; a root-level old post
                     // about one service lands on its hub (Rambow CSV, 2026-09-24).
                     "/roofing/", "/siding/", "/windows/", "/gutters/", "/service-areas/",
                     // The national storm page (template 3D), a real page; the blog storm and
                     // insurance posts fold into it (round 114).
                     "/storm-damage/"]);
  for (const [slug, m] of Object.entries(markets)) {
    t.add(`/${slug}/`);
    t.add(`/${slug}/about/`);
    t.add(`/${slug}/free-estimate/`);
    t.add(`/${slug}/reviews/`);
    t.add(`/${slug}/gallery/`);
    for (const s of servicesFor(m)) {
      t.add(`/${slug}/${s.key}/`);
      for (const sub of Object.keys(subservices[s.key] ?? {})) t.add(`/${slug}/${s.key}/${sub}/`);
    }
    const loc = locations[slug] ?? {};
    if (loc.metro || loc.hub) t.add(`/${slug}/locations/`);
    for (const key of Object.keys(loc.areas ?? {})) t.add(`/${slug}/locations/${key}/`);
    // Town pages (2026-09-09, DECISIONS §81) — a page per served town.
    for (const town of towns[slug] ?? []) t.add(`/${slug}/locations/${town.slug}/`);
  }
  return t;
};

/**
 * OLD NEIGHBOURHOOD SLUGS THAT ARE NOT THE TOWN'S OWN SLUG. The live site named some towns two
 * ways (/mason/ and /mason-township/); both should land on the one town page. Anything not
 * listed here and not a served town keeps the market-landing catch-all, because a page that does
 * not exist cannot be a target.
 */
export const TOWN_ALIASES = {
  cincinnati: {
    "mason-township": "mason",
    "west-chester-township": "west-chester",
    // Round 92 (2026-09-22): the township/mount/and variants the old site could have used.
    "anderson": "anderson-township",
    "colerain-township": "colerain",
    "goshen-township": "goshen",
    "ross-township": "ross",
    "mount-lookout": "mt-lookout",
  },
  columbus: {},
  "st-louis": {
    "town-country": "town-and-country",
    // Added with the towns themselves, 2026-11-04 — these were UNSERVED_TOWN_ROOTS until then.
    "saint-charles": "st-charles",
    "o-fallon": "ofallon",
  },
};

/**
 * ROOT-LEVEL OLD URLS (round 92, 2026-09-22). Rambow's audit found ~119 old URLs with no rule,
 * and the pattern behind them is that the old site also published town pages AT THE ROOT —
 * /mason/, /fairfield/, /west-chester/windows/, /fenton-roofing/ — while every rule here covered
 * only the /{market}/… trees. The generator derives the root forms from the town data, so a
 * town added to src/data/towns/ gets its root rules on the next build.
 *
 * THE COMPACT FORM, by owner decision: /{town}/ and every /{town}/{anything}/ land on the TOWN
 * PAGE, not the service hub — one placeholder rule per town instead of ~30 explicit ones, which
 * keeps the Apache fragment Rambow has to paste at a size a person can read. The four hyphen
 * forms (/{town}-roofing/ …) land on the town page too.
 */
export const ROOT_TOWN_HUBS = ["roofing", "siding", "windows", "gutters"];

/** Old root-level forms that are per market rather than per town. */
export const MARKET_FORMS = [
  ["/{m}/flat-roofing/", "/{m}/roofing/flat-roofing/"],
  ["/{m}/roofing/free-estimate/", "/{m}/free-estimate/"],
];

/**
 * Root-level town URLs for places the old site published but the new site does not serve. No
 * town page can be a target, so these land on the market. Northern Kentucky → Cincinnati;
 * St. Charles County and North County → St. Louis.
 */
export const UNSERVED_TOWN_ROOTS = {
  florence: "cincinnati", covington: "cincinnati",
  florissant: "st-louis",
  // st-charles, saint-charles, ofallon, o-fallon, wildwood and wentzville LEFT this list
  // 2026-11-04: they are served towns now, so the compact town form sends them to their pages.
  // The four towns retired the same day take their place here.
  berkeley: "st-louis", concord: "st-louis", "green-park": "st-louis", murphy: "st-louis",
};
