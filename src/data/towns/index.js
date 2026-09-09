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
