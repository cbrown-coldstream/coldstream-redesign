// TOWN PAGES — one page per served town, per market. /{market}/locations/{town}/
//
// ── THIS REVERSES A FOUNDING RULE, ON THE OWNER'S INSTRUCTION (2026-09-09) ────────────────────
//
// The consolidation removed 100+ neighbourhood pages because they were one skeleton with the
// town name swapped, and the audit found them competing with each other and ranking for nothing.
// The rule that replaced them was "a page that cannot say something only it could say should not
// be a page". Location pages were then gated on job proof from Contractors Cloud.
//
// The owner reviewed swordroof.com, which runs 66 clickable town pages, and decided (2026-09-09,
// after the case against was put twice — see DECISIONS §81) that every served town gets its own
// indexable page, now, ahead of the job pull. That decision is recorded, not relitigated here.
//
// WHAT KEEPS THIS FROM BEING THE OLD SITE AGAIN. Three things, all enforced:
//
//   1. THE COPY IS WRITTEN PER TOWN, NOT TEMPLATED. Each entry in ./cincinnati.js, ./columbus.js
//      and ./st-louis.js says what that town's housing, terrain, canopy and county do to a roof.
//      No sentence is shared between entries; scripts/check-similarity.mjs measures it.
//   2. NO CLAIM RIDES ON IT. The entries carry no job counts, no years, no ratings, no prices —
//      the same gates as every other page. `confirmed: false` on every entry means the build
//      reports the copy as a GM-review draft, exactly as `townsConfirmed` does for the area split.
//   3. NO ADDRESS, NO LocalBusiness. Same rule as the area pages: the schema is a Service whose
//      provider is an @id reference to the market's one business node.
//
// The town set is `markets.js` servedAreas — the towns the data already says crews work in —
// not the 118 hoods the old site had. Old /{market}/service-area/{hood}/ URLs that match a town
// now 301 to it (build-redirects); the rest keep their market-landing 301.
//
// When the Contractors Cloud pull lands, jobs filed to a town render on that town's page through
// the same `showableJobs` consent gate the area pages use. Nothing here changes that day.
import { TOWNS as CINCINNATI } from "./cincinnati.js";
import { TOWNS as COLUMBUS } from "./columbus.js";
import { TOWNS as ST_LOUIS } from "./st-louis.js";

export const TOWNS_BY_MARKET = {
  cincinnati: CINCINNATI,
  columbus: COLUMBUS,
  "st-louis": ST_LOUIS,
};

/** The slug a served-town NAME maps to. One rule, used by the pages and the redirect generator. */
export const slugify = (name) =>
  name.toLowerCase().replace(/\./g, "").replace(/'/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** [{ market, town }] for every town page, in market order then data order. */
export const allTowns = () =>
  Object.entries(TOWNS_BY_MARKET).flatMap(([market, list]) => list.map((town) => ({ market, town })));

export const townBySlug = (market, slug) => (TOWNS_BY_MARKET[market] ?? []).find((t) => t.slug === slug) ?? null;

/** The town entry for a served-town NAME, or null when no entry exists for it. */
export const townByName = (market, name) => (TOWNS_BY_MARKET[market] ?? []).find((t) => t.name === name) ?? null;

/** The town page for a served-town name, or null. Null renders as plain text, never as a dead link. */
export const townHref = (market, name) => {
  const t = townByName(market, name);
  return t ? `/${market}/locations/${t.slug}/` : null;
};

/** Every entry still waiting on GM confirmation — reported by the build on every run. */
export const TOWNS_UNCONFIRMED = allTowns().filter(({ town }) => !town.confirmed).map(({ market, town }) => `${market}/${town.slug}`);

/**
 * EVERY OFFERING, IN THE TOWN'S OWN WORDS (2026-09-15). The template has always carried the
 * four-service grid, so every town page did technically mention siding, windows and gutters —
 * in a card label, below the fold, in the same words on all 81 pages. The written copy, which is
 * the only thing that makes a town page a page, was roof-led: 46 of the 81 entries never said
 * "siding", "window" or "gutter" once in their intro, watch-list or FAQ. A homeowner in one of
 * those towns looking for siding read a roofing page. This is the gate that keeps it fixed: each
 * homeowner service the market offers must appear in the town's OWN copy, not only in the grid.
 * The vocabulary per service is deliberately loose (a town that talks about fiber cement is
 * talking about siding) — the point is that the town said it, not which word it used.
 */
const SERVICE_WORDS = {
  roofing: /\broof|shingle/i,
  siding: /siding|vinyl|hardie|fiber cement|clapboard|stucco/i,
  windows: /window|glazing|sash/i,
  gutters: /gutter|downspout/i,
};
const ownCopy = (t) => [...(t.intro ?? []), ...(t.watch ?? []).map((w) => `${w.h} ${w.p}`), ...(t.faq ?? []).map((q) => `${q.q} ${q.a}`)].join(" ");

/** "market/slug: copy never mentions X" for every homeowner service a market offers that a town's copy omits. */
export const townServiceGaps = (markets) => {
  const out = [];
  for (const [slug, m] of Object.entries(markets)) {
    const offered = (m.services ?? []).filter((k) => SERVICE_WORDS[k]);
    for (const t of TOWNS_BY_MARKET[slug] ?? []) {
      const text = ownCopy(t);
      const missing = offered.filter((k) => !SERVICE_WORDS[k].test(text));
      if (missing.length) out.push(`${slug}/${t.slug}: copy never mentions ${missing.join(", ")}`);
    }
  }
  return out;
};

/**
 * Integrity: every served town has an entry, every entry is a served town, and slugs match the one
 * slugify rule (so a redirect generated from the name lands on the page generated from the slug).
 */
export const townIssues = (markets) => {
  const out = [];
  for (const [slug, m] of Object.entries(markets)) {
    const entries = TOWNS_BY_MARKET[slug] ?? [];
    const names = new Set(entries.map((t) => t.name));
    for (const t of m.servedAreas ?? []) if (!names.has(t)) out.push(`${slug}: served town "${t}" has no entry in towns/${slug}.js`);
    for (const t of entries) {
      if (!(m.servedAreas ?? []).includes(t.name)) out.push(`${slug}: towns/${slug}.js entry "${t.name}" is not in servedAreas`);
      if (t.slug !== slugify(t.name)) out.push(`${slug}: "${t.name}" slug is "${t.slug}", slugify gives "${slugify(t.name)}"`);
    }
    const seen = new Set();
    for (const t of entries) { if (seen.has(t.slug)) out.push(`${slug}: duplicate slug "${t.slug}"`); seen.add(t.slug); }
  }
  return out;
};
