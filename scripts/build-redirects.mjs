// Generates the 301 map in both formats the migration might need, from the rules in
// src/data/redirects.js:
//
//   site/public/_redirects          Netlify, if we host it ourselves
//   site/redirects/htaccess.txt     Apache RewriteRule fragment, to hand to Rambo
//
// Run: npm run redirects  (also runs as part of npm run build)
//
// TWO SAFETY PROPERTIES, both deliberate:
//
//   · NO RULE MAY POINT AT A PAGE THIS BUILD DOES NOT PRODUCE. A 301 into a 404 loses the
//     ranking value exactly like a 404 does, but looks handled. Targets are checked against the
//     real page list and the script exits non-zero if one is wrong.
//
//   · NOTHING FOLDS SILENTLY. Given a live URL export at site/data/live-urls.txt, every URL no
//     rule matches is printed. Without that file the script says so rather than implying the
//     299 are covered.
import { writeFileSync, mkdirSync, readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { MARKETS, servicesFor } from "../src/data/markets.js";
import { SLUG_MAP, UNDECIDED, UTILITY, EXACT, KILL, BLOG, TOWN_ALIASES, validTargets, ROOT_TOWN_HUBS, MARKET_FORMS, UNSERVED_TOWN_ROOTS } from "../src/data/redirects.js";
import { SUBSERVICES } from "../src/data/subservices.js";
import { LOCATIONS } from "../src/data/locations.js";
import { TOWNS_BY_MARKET } from "../src/data/towns/index.js";
import { roofrLive } from "../src/data/roofr.js";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const TARGETS = validTargets(MARKETS, servicesFor, SUBSERVICES, LOCATIONS, TOWNS_BY_MARKET);

/** [from, to, status] */
const rules = [];
const seen = new Set();
const skipped = [];
// Live URLs the BUILD ITSELF serves at the same path, which TARGETS (redirect targets) does not
// know about — /sitemap/ is the internal review board, a 200 and noindex.
const SERVED_BY_BUILD = new Set(["/sitemap/"]);
const add = (from, to, status = 301) => {
  // A page redirecting to itself is an infinite loop, not a redirect. It happens naturally here
  // because the surviving canonical shares its slug with the duplicates it absorbs.
  if (from === to) return;
  // NO RULE MAY START FROM A REAL PAGE (round 92, 2026-09-22). Netlify's unforced rules lose to a
  // real file, which is why this went unnoticed: the Apache fragment has no such mercy, and the
  // three /{market}/roofing/wind-damage/ pages had been quietly redirected to the storm page
  // since the day they were built. Anything skipped here is printed, never silent.
  const literal = !from.includes("*") && !from.includes(":");
  if (literal && (TARGETS.has(from) || SERVED_BY_BUILD.has(from))) { skipped.push([from, to, "source is a real page"]); return; }
  if (seen.has(from)) { skipped.push([from, to, "duplicate source"]); return; }
  seen.add(from);
  const plain = to.replace(/:\w+/g, "");
  // A target may carry a query string (the Roofr page takes ?market=); the page is the path.
  if (status !== 410 && !to.includes(":") && !TARGETS.has(to.split("?")[0])) {
    console.error(`  ✗ rule target does not exist: ${from} -> ${to}`);
    process.exitCode = 1;
  }
  rules.push([from, to, status, plain]);
};

// 1. Junk — 410 Gone, before anything else could match it.
for (const p of KILL) add(p, "/404.html", 410);

// 1b. Old blog posts (round 114). Only rows with a decision emit anything; PENDING stays silent
//     and is reported below. Before the hand-mapped one-offs so a post's own row always wins.
for (const r of BLOG.rows) {
  if (r.decision === "fold") add(r.path, r.target);
  else if (r.decision === "kill") add(r.path, "/404.html", 410);
}

// 2. Hand-mapped one-offs.
for (const [from, to] of Object.entries(EXACT)) add(from, to);

// 3. Utility page duplicates. The live site carries these at the root and under each market.
//
//    A MARKET-SCOPED RULE IS SKIPPED WHERE THAT MARKET NOW HAS THE PAGE. /{market}/free-estimate/
//    is a real page again, so folding it into the national one would redirect a page that exists.
for (const [slug, to] of Object.entries(UTILITY)) {
  add(`/${slug}/`, to);
  for (const m of Object.keys(MARKETS)) {
    if (TARGETS.has(`/${m}/${slug}/`)) continue;
    // The market's instant-quote URL preselects that office on the Roofr page — only once the
    // page is live; blocked, it folds to the estimate flow like the rest.
    if (/instant/.test(slug) && roofrLive()) { add(`/${m}/${slug}/`, `${to}?market=${m}`); continue; }
    add(`/${m}/${slug}/`, to);
  }
  // WordPress numbers its duplicates: /free-estimate-2/, /thank-you-3/ …
  add(`/${slug}-*`, to);
}

// 4. Neighbourhood pages — the 250. /{market}/service-area/{hood}/{service}/ folds into the
//    service hub above it; anything else under service-area folds to the market landing.
for (const [m, market] of Object.entries(MARKETS)) {
  const canonical = new Set(servicesFor(market).map((s) => s.key));
  const services = new Set([...canonical, ...Object.keys(SLUG_MAP)]);
  for (const s of services) {
    // A slug that is CANONICAL in this market always resolves to itself, never to what it folds
    // into elsewhere. A mapped value may be nested ("roofing/roof-repair") or empty (the market
    // page itself, for a service with no page in the inventory).
    const to = canonical.has(s) ? s : (SLUG_MAP[s] ?? s);
    if (UNDECIDED.slugs.includes(s)) continue; // windows — no rule until the data says so
    const target = to === "" ? `/${m}/` : `/${m}/${to}/`;
    if (!TARGETS.has(target)) continue;        // service this market does not offer
    add(`/${m}/service-area/:hood/${s}/`, target);
  }
  // THE BARE HOOD PAGE LANDS ON ITS TOWN PAGE (2026-09-09, DECISIONS §81). The live site had 118
  // /{market}/service-area/{hood}/ pages; where the hood is a served town it now has a page of
  // its own again, and the 301 hands the old URL's history to it instead of to the market
  // landing. One segment, exact slug, so it cannot swallow the per-service rules above it.
  for (const town of TOWNS_BY_MARKET[m] ?? []) add(`/${m}/service-area/${town.slug}/`, `/${m}/locations/${town.slug}/`);
  for (const [alias, slug] of Object.entries(TOWN_ALIASES[m] ?? {})) add(`/${m}/service-area/${alias}/`, `/${m}/locations/${slug}/`);
  add(`/${m}/service-area/*`, `/${m}/`);      // catch-all, after the service-specific rules
}

// 5. Service slug standardisation. Both the page itself and anything nested under it.
for (const [m, market] of Object.entries(MARKETS)) {
  const canonical = new Set(servicesFor(market).map((s) => s.key));
  for (const [variant, to] of Object.entries(SLUG_MAP)) {
    const target = to === "" ? `/${m}/` : `/${m}/${to}/`;
    // THE NOV-2025 LIVE SHAPE: variants now ALSO live nested under their hub
    // (/{m}/gutters/gutter-guards/), which the flat rules below never matched — the 2026-08-25
    // sitemap diff found 26 such URLs heading for 404 at cutover. One derived rule per variant
    // covers the shape; the self-redirect guard in add() drops the ones that are real pages.
    const hub = to.split("/")[0];
    if (hub && TARGETS.has(target)) add(`/${m}/${hub}/${variant}/`, target);
    if (canonical.has(variant)) {
      // The variant IS a page in this market — it serves itself, and must not be redirected.
      // Its old sub-pages still have to land somewhere, though: /{market}/commercial-roofing/
      // was a category with services beneath it on the live site, and folding those into the
      // hub is the whole point of the hub. One segment, not a splat, so the rule cannot match
      // the hub itself and send it to itself.
      add(`/${m}/${variant}/:sub/`, `/${m}/${variant}/`);
      continue;
    }
    if (!TARGETS.has(target)) continue;
    add(`/${m}/${variant}/`, target);
    add(`/${m}/${variant}/*`, target);
  }
}

// 6. ROOT-LEVEL OLD URLS (round 92, 2026-09-22) — see ROOT_TOWN_HUBS in redirects.js.
//    a. Per-market forms.
for (const m of Object.keys(MARKETS)) for (const [from, to] of MARKET_FORMS) add(from.replace("{m}", m), to.replace("{m}", m));
//    b. Places the old site published at the root that the new site does not serve.
for (const [name, m] of Object.entries(UNSERVED_TOWN_ROOTS)) {
  add(`/${name}/`, `/${m}/`);
  for (const h of ROOT_TOWN_HUBS) { add(`/${name}/${h}/`, `/${m}/${h}/`); add(`/${name}-${h}/`, `/${m}/${h}/`); }
}
//    c. Every served town and its aliases — the compact form: the town page takes everything.
for (const [m, towns] of Object.entries(TOWNS_BY_MARKET)) {
  const names = [...towns.map((t) => [t.slug, t.slug]), ...Object.entries(TOWN_ALIASES[m] ?? {})];
  for (const [name, slug] of names) {
    const page = `/${m}/locations/${slug}/`;
    if (!TARGETS.has(page)) continue;
    add(`/${name}/`, page);
    add(`/${name}/:service/`, page);
    for (const h of ROOT_TOWN_HUBS) add(`/${name}-${h}/`, page);
  }
}

// ── output ───────────────────────────────────────────────────────────────────────────────────
const netlify = [
  "# Generated by scripts/build-redirects.mjs — do not edit by hand.",
  "# Source of truth: src/data/redirects.js",
  "#",
  "# Order matters: Netlify takes the FIRST matching rule, so the 410s and the exact maps come",
  "# before the patterns, and each market's service-area catch-all comes after its per-service",
  "# rules.",
  "#",
  "# No rule carries the ! force flag, deliberately. Unforced, a redirect fires only when no real",
  "# file matches the path — so the pages this build produces always serve themselves and only",
  "# retired URLs are redirected.",
  "",
  ...rules.map(([f, t, s]) => `${f}  ${t}  ${s}`),
  "",
].join("\n");

const apache = [
  "# Generated by scripts/build-redirects.mjs — do not edit by hand.",
  "# Apache fragment for the current WordPress host. Place ABOVE the WordPress rewrite block,",
  "# otherwise WordPress answers first and none of these fire.",
  "",
  "<IfModule mod_rewrite.c>",
  "RewriteEngine On",
  ...rules.flatMap(([f, t, s]) => {
    const from = "^" + f.replace(/\*$/, "(.*)$").replace(/:(\w+)/g, "([^/]+)").replace(/^\//, "/?");
    if (s === 410) return [`RewriteRule ${from} - [G,L]`];
    return [`RewriteRule ${from} ${t} [R=301,L]`];
  }),
  "</IfModule>",
  "",
].join("\n");

writeFileSync(resolve(root, "public/_redirects"), netlify);
mkdirSync(resolve(root, "redirects"), { recursive: true });
writeFileSync(resolve(root, "redirects/htaccess.txt"), apache);

// Redirection-plugin CSV (WordPress), the same rules for the Bricks path — written here so the
// kit's copy can never lag the map. Patterns become anchored regexes, exact rules stay literal.
const csv = [
  "source,target,regex,http_code",
  ...rules.filter(([, , st]) => st === 301).map(([f, t]) => {
    const isPattern = f.includes(":") || f.includes("*");
    const src = isPattern ? "^" + f.replace(/:[a-z]+/g, "[^/]+").replace(/\*/g, ".*") + "$" : f;
    return `"${src}","${t}",${isPattern ? 1 : 0},301`;
  }),
  "",
].join("\n");
writeFileSync(resolve(root, "redirects/redirection.csv"), csv);

// ── coverage report ──────────────────────────────────────────────────────────────────────────
const toRegex = (p) =>
  new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/:\w+/g, "[^/]+").replace(/\*/g, ".*") + "$");
const matchers = rules.map(([f]) => toRegex(f));

console.log(`\n  → ${rules.length} redirect rules written`);
console.log("    public/_redirects (Netlify) · redirects/htaccess.txt (Apache, for Rambo) · redirects/redirection.csv (Redirection plugin)");
if (skipped.length) {
  console.log(`  ⚠ ${skipped.length} rules SKIPPED — each would have started from a real page or repeated a source:`);
  for (const [f, t, why] of skipped) console.log(`    · ${f} -> ${t}  (${why})`);
}
if (UNDECIDED.slugs.length) {
  console.log(`  ⚠ WINDOWS DELIBERATELY UNMAPPED — ${UNDECIDED.reason}`);
  console.log(`    ${UNDECIDED.slugs.join(", ")}`);
}

const inventory = resolve(root, "data/live-urls.txt");
if (!existsSync(inventory)) {
  console.log("\n  ⚠ NO LIVE URL EXPORT — coverage of the 299 folding pages is UNVERIFIED.");
  console.log("    Drop the live sitemap at site/data/live-urls.txt (one path per line) and");
  console.log("    re-run to get a list of every URL no rule matches.\n");
} else {
  const paths = readFileSync(inventory, "utf8").split("\n")
    .map((l) => l.trim()).filter(Boolean)
    .map((l) => l.replace(/^https?:\/\/[^/]+/, ""));
  const unmatched = paths.filter((p) => !matchers.some((r) => r.test(p)) && !TARGETS.has(p));
  // Unmatched is not one bucket. Two absences are DECISIONS with names on them — the blog block
  // (PENDING until the per-post traffic export) and the windows set (UNDECIDED until ranking
  // data) — and the build should report them as such. Anything else is a hole, and fails.
  const isWindows = (p) => UNDECIDED.slugs.some((s) => p.endsWith(`/${s}/`));
  // Live URLs the BUILD ITSELF serves at the same path, which TARGETS (redirect targets) does
  // not know about. /sitemap/ is the one case: the live HTML sitemap's URL now serves the
  // internal review board — a 200, noindex, so no rule is needed and none is legal (self-loop).
  const pendingBlog = unmatched.filter((p) => p.startsWith("/blog/"));
  const pendingWin = unmatched.filter((p) => !p.startsWith("/blog/") && isWindows(p));
  const holes = unmatched.filter((p) => !p.startsWith("/blog/") && !isWindows(p) && !SERVED_BY_BUILD.has(p));
  console.log(`\n  → ${paths.length} live URLs checked, ${paths.length - unmatched.length} matched`);
  if (pendingBlog.length) console.log(`    · ${pendingBlog.length} blog URLs — PENDING by decision (see BLOG in redirects.js)`);
  if (pendingWin.length) console.log(`    · ${pendingWin.length} windows URLs — UNDECIDED by decision (awaiting ranking data)`);
  if (holes.length) {
    console.log(`  ⚠ ${holes.length} LIVE URLs MATCH NO RULE AND NO DECISION — they would 404 on migration:`);
    for (const u of holes) console.log(`    · ${u}`);
    process.exitCode = 1;
  }
  console.log("");
}
