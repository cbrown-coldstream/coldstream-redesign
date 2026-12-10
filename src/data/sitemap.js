// THE INDEXABLE URL LIST — one computation, used by the sitemap and checked by the build.
//
// A sitemap that lists a noindex page sends Google two contradictory instructions about the same
// URL, and Search Console reports it as an error. With fourteen of this site's pages currently
// noindexed by design, the sitemap cannot be a hand-kept list — it has to be derived from the
// same gates the templates use, so a page becomes crawlable in exactly one step: source the
// thing it was missing.
import { MARKETS, MARKET_LIST, NATIONAL, servicesFor, offers } from "./markets.js";
import { SERVICE_CONTENT } from "./services.js";
import { publishedLocations, hasJobProof, marketsWithGallery, marketsWithPhotos, metroLocations, indexLocations } from "./locations.js";
import { allTowns } from "./towns/index.js";
import { roofrLive } from "./roofr.js";
import { marketsWithReviews, marketsWithSourcedReviews } from "./claims.js";
import { SUBSERVICES } from "./subservices.js";
import { nationalSubservicePaths } from "./national-subservices.js";
import { GLOBAL_PENDING } from "./pages/global.js";
import { lastModified } from "./seo.js";

const SITE = "https://coldstreamexteriors.com";

/** Global pages that are always noindex regardless of sourcing — see each page for why. */
const ALWAYS_NOINDEX = ["/thank-you/", "/404.html"];

/** Every URL this build produces, with the reason it is or is not indexable. */
export const urls = () => {
  const out = [
    { path: "/", index: true, priority: "1.0" },
    { path: "/free-estimate/", index: true, priority: "0.9" },
    // Indexed 2026-08-26 — the owner-bylined team content ported from the live site is the
    // sourced company story the noindex was waiting for. See about-us.astro's header.
    { path: "/about-us/", index: true, priority: "0.6" },
    // The national service pages the header links to, and the one page that answers "do you cover
    // my town". Added in round 12 — before it, four nav items pointed at `/#services` and there
    // was no service-areas page at all.
    { path: "/service-areas/", index: true, priority: "0.7" },
    // /sitemap/ IS AN INTERNAL REVIEW BOARD, NOT A PUBLIC SITEMAP. It briefly was one; it now
    // carries per-page checkboxes, statuses and the team's notes about what still needs rewriting.
    // A checklist of unfinished work with internal commentary on it is not something to hand a
    // crawler, so it is noindex and absent from sitemap.xml. See the page's own header.
    { path: "/sitemap/", index: false, why: "internal team review board — never for publication" },
    // Same rule the template's getStaticPaths uses: a service gets a national page when more than
    // one market runs it. Deriving it here from anything else is how a built page ends up missing
    // from the sitemap, which is exactly what happened the first time.
    ...servicesFor(NATIONAL)
      .filter((s) => MARKET_LIST.filter((m) => offers(m, s.key)).length > 1)
      .map((s) => ({ path: `/${s.key}/`, index: true, priority: "0.8" })),
    // Round 35. The national sub-service pages behind the Roofing and Siding dropdowns, derived
    // from the same export the template's getStaticPaths uses — for exactly the reason stated
    // above, that a second hand-kept list is how a built page ends up missing from the sitemap.
    ...nationalSubservicePaths()
      .map(({ hub, sub }) => ({ path: `/${hub}/${sub}/`, index: true, priority: "0.7" })),
    // Storm damage is a standalone page rather than a service line — no market lists it in
    // `services`, so nothing above derives it and it is named here. See pages/storm-damage.astro.
    { path: "/storm-damage/", index: true, priority: "0.8" },
  ];

  // Build order round 6: every page in the inventory is built and, unless it is genuinely empty,
  // indexable. Service hubs and sub-services all carry copy written for their market, which also
  // matters because they are the targets of most of the 301 map — a redirect into a noindex page
  // hands over the old URL's ranking value and then tells Google not to index the page holding it.
  for (const [slug, m] of Object.entries(MARKETS)) {
    out.push({ path: `/${slug}/`, index: true, priority: "0.9" });
    out.push({ path: `/${slug}/about/`, index: true, priority: "0.6" });
    out.push({ path: `/${slug}/free-estimate/`, index: true, priority: "0.8" });
    for (const s of servicesFor(m)) {
      out.push({ path: `/${slug}/${s.key}/`, index: true, priority: "0.8" });
      for (const sub of Object.keys(SUBSERVICES[s.key] ?? {}))
        out.push({ path: `/${slug}/${s.key}/${sub}/`, index: true, priority: "0.7" });
    }
  }

  // Location, gallery and reviews pages all exist only where real proof does — job photos for the
  // first two, sourced GBP reviews for the third. There is no thin version of any of them, so
  // every one that builds is indexable, and the sitemap has to ask the same three gates the
  // templates ask rather than keeping its own list beside them.
  //
  // AREA PAGES ARE THE EXCEPTION (round 101, 2026-10-26). Their one unique section was recent
  // work, and B6 hid it while an area has no jobs. What was left measured 91% the same as its
  // sibling (Cincinnati East vs West, 89% St. Louis North vs South): a town list and one blurb
  // inside the market's shared sections. They stay built, as breadcrumb parents of the town
  // pages, and index again the day an area has a showable job. No redirect points at them.
  for (const { market, key, area } of publishedLocations()) {
    out.push({ path: `/${market}/locations/${key}/`, index: hasJobProof(area), priority: "0.7" });
  }
  for (const { market } of indexLocations()) {
    out.push({ path: `/${market}/locations/`, index: true, priority: "0.7" });
  }
  // TOWN PAGES ARE INDEXABLE BY DECISION (owner, 2026-09-09, DECISIONS §81) — written per-town
  // copy, flagged for GM confirmation, ahead of the job pull. Below the area pages in priority:
  // a town page is one town's answer, an area page is the index of them.
  for (const { market, town } of allTowns()) {
    out.push({ path: `/${market}/locations/${town.slug}/`, index: true, priority: "0.6" });
  }
  // Gallery and reviews are BUILT for every market and indexable only once they have something on
  // them. An empty gallery or a reviews page with no reviews has nothing for a crawler.
  const withPhotos = new Set(marketsWithPhotos());
  for (const market of marketsWithGallery()) {
    out.push({ path: `/${market}/gallery/`, index: withPhotos.has(market), priority: "0.7",
               why: withPhotos.has(market) ? null : "no job photos yet" });
  }
  const withReviews = new Set(marketsWithSourcedReviews());
  for (const market of marketsWithReviews()) {
    out.push({ path: `/${market}/reviews/`, index: withReviews.has(market), priority: "0.7",
               why: withReviews.has(market) ? null : "no sourced reviews yet" });
  }
  out.push({ path: "/blog/", index: false, why: "index built, no posts migrated yet" });
  // The Roofr page indexes itself the day the embed lands (data/roofr.js); until then it is in
  // GLOBAL_PENDING below, noindex, and every quote CTA points at the estimate flow instead.
  if (roofrLive()) out.push({ path: "/instant-roof-quote/", index: true, priority: "0.7" });

  for (const g of GLOBAL_PENDING) out.push({ path: g.path, index: false, why: g.needs });
  for (const p of ALWAYS_NOINDEX) out.push({ path: p, index: false, why: "never indexed by design" });

  return out;
};

export const INDEXABLE = () => urls().filter((u) => u.index);
export const NOINDEXED = () => urls().filter((u) => !u.index);

/**
 * <lastmod>, ADDED IN ROUND 44 AFTER BEING REFUSED IN TWO EARLIER ONES.
 *
 * The refusals were right at the time and the reason is worth keeping: stamping the build date on
 * all 61 URLs tells a crawler that every page changed every time anyone ran `npm run build`, and
 * Google uses lastmod only while it stays accurate — a field that is wrong on 60 of 61 URLs
 * teaches it to disbelieve the one that was right.
 *
 * The date now comes from GIT, per page, from the content sources that page is built out of. See
 * scripts/build-lastmod.mjs for exactly what is counted and what is deliberately not.
 *
 * NO DATE MEANS NO ELEMENT. A page whose date cannot be established — no git, or a file with no
 * commits yet — simply omits it, which is a legal sitemap and an honest one.
 */
export const sitemapXml = () =>
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  INDEXABLE()
    .map((u) => {
      const mod = lastModified(u.path);
      return `  <url>\n    <loc>${SITE}${u.path}</loc>\n` +
             (mod ? `    <lastmod>${mod}</lastmod>\n` : "") +
             `    <priority>${u.priority ?? "0.5"}</priority>\n  </url>\n`;
    })
    .join("") +
  `</urlset>\n`;
