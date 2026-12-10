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
 * THE BLOG. Every live blog URL gets a row here, and every row stays PENDING until it has a
 * decision behind it.
 *
 * /blog/ is in the plan's page system and is not built: there is no content, no owner and no
 * publishing cadence. That makes the posts under it the one part of the migration where a wrong
 * call is expensive in both directions — folding a post that carries backlinks throws away the
 * only off-site authority this domain has earned, and keeping a post nobody reads carries a thin
 * page into the new site that the whole consolidation exists to remove.
 *
 * So no blog URL gets a rule from a guess. Each one needs its own traffic and backlink numbers,
 * and until those arrive the honest state is a named row with no rule, which is what PENDING is.
 * A row's `decision` becomes "keep", "fold" (with a target) or "kill", and only then does the
 * generator emit anything for it.
 *
 * THE LIST IS EMPTY BECAUSE THE LIVE URL EXPORT DOES NOT EXIST IN THIS REPO. That is a gap, not a
 * finding that there are no blog posts — verify-build.mjs fails on it deliberately rather than
 * letting an empty list read as "handled". Drop the export at site/data/live-urls.txt and every
 * /blog/ path in it that has no row here will be named.
 */
export const BLOG = {
  status: "PENDING",
  /** Live post count, per the build order. The URLs themselves need the live export. */
  count: 48,
  reason: "Needs per-post traffic and backlink data before any post is folded, kept or killed.",
  disposition: "Posts stay on WordPress for now. /blog/ is built as an index with nothing in it.",
  /** [{ path, decision: "PENDING" | "keep" | "fold" | "kill", target?, note? }] */
  rows: [],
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
                     "/roofing/", "/siding/", "/windows/", "/gutters/", "/service-areas/"]);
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
