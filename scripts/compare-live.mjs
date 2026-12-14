// COMPARE THE LIVE SITE WITH THIS BUILD. Run after a build: node scripts/compare-live.mjs
//
// Why: Rambow rebuilt coldstreamexteriors.com in WordPress + Bricks from this repo's structure
// (live Nov 4). Since then WordPress has been edited directly (Greg's St. Louis requests, Rank Math
// titles, Bryan's own fixes). Before cutover the static build has to say what the live site says,
// or the move silently reverts those edits. This reads every URL in the live sitemap, finds the
// same path in dist/, and reports differences in title, description, H1, headings, schema types
// and body sentences that exist live but not here.
//
// IT IS A READ. Sequential, with a delay: it is a production site with customers on it.
// Writes reports/live-compare.json and reports/live-compare.md. Nothing in src/ is touched.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const outDir = join(root, "reports");
const SITE = "https://coldstreamexteriors.com";
const UA = "coldstream-site-compare/1.0";

const ent = (s) =>
  s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ")
    .replace(/&rsquo;|&lsquo;/g, "'").replace(/&rdquo;|&ldquo;/g, '"').replace(/&ndash;/g, "–").replace(/&mdash;/g, "—");
const norm = (s) => ent(s || "").replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
const strip = (s) => norm(s.replace(/<[^>]+>/g, " "));

function extract(html) {
  const title = norm((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]);
  // Match the attribute's own quote: descriptions contain apostrophes.
  const metaDesc = html.match(/<meta[^>]+name=["']description["'][^>]*content=(["'])([\s\S]*?)\1/i) ||
    html.match(/<meta[^>]+content=(["'])([\s\S]*?)\1[^>]*name=["']description["']/i);
  const desc = norm(metaDesc ? metaDesc[2] : "");
  const canonical = (html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1] || "";
  const robots = (html.match(/<meta[^>]+name=["']robots["'][^>]*content=["']([^"']*)["']/i) || [])[1] || "";
  const body = html.replace(/<head[\s\S]*?<\/head>/i, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ");
  const h1 = [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1])).filter(Boolean);
  const headings = [...body.matchAll(/<h([2-3])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => strip(m[2])).filter(Boolean);
  const blocks = [...body.matchAll(/<(p|li|h[1-6]|blockquote|td)[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map((m) => strip(m[2])).filter((t) => t.split(" ").length >= 6);
  const types = new Set();
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const walk = (o) => {
        if (Array.isArray(o)) return o.forEach(walk);
        if (o && typeof o === "object") {
          if (o["@type"]) [].concat(o["@type"]).forEach((t) => types.add(t));
          Object.values(o).forEach(walk);
        }
      };
      walk(JSON.parse(m[1]));
    } catch {}
  }
  const text = strip(body.replace(/<\/(p|li|h[1-6]|div|td|blockquote|span|a|button)>/gi, " . "));
  const words = text.split(" ").length;
  // Sentences, not DOM blocks: Bricks and Astro wrap the same copy in different elements.
  const sentences = text.split(/(?<=[.!?])\s+|\s\.\s/).map((t) => t.replace(/^[.\s]+|[\s.]+$/g, "").trim())
    .filter((t) => t.split(" ").length >= 6);
  return { title, desc, canonical, robots, h1, headings, blocks, sentences, text, schema: [...types].sort(), words };
}

const key = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();

async function get(url) {
  const r = await fetch(url, { headers: { "user-agent": UA }, redirect: "manual" });
  return { status: r.status, location: r.headers.get("location"), text: r.status === 200 ? await r.text() : "" };
}

const index = await (await fetch(`${SITE}/page-sitemap.xml`, { headers: { "user-agent": UA } })).text();
const urls = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !/\.(jpe?g|png|webp|gif)$/i.test(u));
console.log(`${urls.length} live URLs`);

const redirects = existsSync(join(dist, "_redirects")) ? readFileSync(join(dist, "_redirects"), "utf8") : "";
const rows = [];
for (const url of urls) {
  const path = new URL(url).pathname.replace(/\/?$/, "/");
  const file = join(dist, path, "index.html");
  const row = { path };
  const live = await get(url);
  row.liveStatus = live.status;
  if (live.status !== 200) { rows.push(row); continue; }
  const L = extract(live.text);
  if (!existsSync(file)) {
    const rule = redirects.split("\n").find((l) => l.split(/\s+/)[0] === path || l.split(/\s+/)[0] === path.replace(/\/$/, ""));
    row.ours = rule ? `redirect → ${rule.split(/\s+/)[1]}` : "MISSING";
    row.live = { title: L.title, h1: L.h1, words: L.words };
    rows.push(row);
    await new Promise((r) => setTimeout(r, 250));
    continue;
  }
  const O = extract(readFileSync(file, "utf8"));
  const diff = {};
  if (L.title !== O.title) diff.title = { live: L.title, ours: O.title };
  if (L.desc !== O.desc) diff.desc = { live: L.desc, ours: O.desc };
  if (L.h1.join(" | ") !== O.h1.join(" | ")) diff.h1 = { live: L.h1, ours: O.h1 };
  const oh = new Set(O.headings.map(key));
  const lh = new Set(L.headings.map(key));
  const hLiveOnly = L.headings.filter((h) => !oh.has(key(h)));
  const hOursOnly = O.headings.filter((h) => !lh.has(key(h)));
  if (hLiveOnly.length || hOursOnly.length) diff.headings = { liveOnly: hLiveOnly, oursOnly: hOursOnly };
  const oursAll = key(O.text);
  const liveOnlyText = [...new Set(L.sentences.filter((b) => !oursAll.includes(key(b))))];
  if (liveOnlyText.length) diff.liveOnlyText = liveOnlyText;
  const sL = L.schema.join(","), sO = O.schema.join(",");
  if (sL !== sO) diff.schema = { live: L.schema, ours: O.schema };
  if (/noindex/i.test(L.robots) !== /noindex/i.test(O.robots)) diff.robots = { live: L.robots, ours: O.robots };
  row.words = { live: L.words, ours: O.words };
  row.diff = diff;
  rows.push(row);
  await new Promise((r) => setTimeout(r, 250));
}

// Text that appears on most live pages is chrome Bricks puts in the body (CTA bands, badges),
// not page copy. Drop it from the per-page lists by frequency, the same rule pull-live-copy uses.
const freq = new Map();
for (const r of rows) for (const t of r.diff?.liveOnlyText || []) freq.set(key(t), (freq.get(key(t)) || 0) + 1);
const pages = rows.filter((r) => r.diff).length;
const chrome = [...freq].filter(([, n]) => n > Math.max(3, pages * 0.2)).map(([k]) => k);
for (const r of rows) {
  if (!r.diff?.liveOnlyText) continue;
  r.diff.liveOnlyText = r.diff.liveOnlyText.filter((t) => !chrome.includes(key(t)));
  if (!r.diff.liveOnlyText.length) delete r.diff.liveOnlyText;
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "live-compare.json"), JSON.stringify({ at: new Date().toISOString(), chromeDropped: chrome.length, rows }, null, 2));

const md = [`# Live vs build — ${new Date().toISOString().slice(0, 10)}`, "", `${urls.length} live URLs. Repeated live-only text dropped as chrome: ${chrome.length} blocks.`, ""];
const missing = rows.filter((r) => r.ours === "MISSING");
const redirected = rows.filter((r) => r.ours?.startsWith("redirect"));
const bad = rows.filter((r) => r.liveStatus && r.liveStatus !== 200);
md.push(`## Missing here (${missing.length})`, ...missing.map((r) => `- ${r.path} — live: ${r.live.title}`), "");
md.push(`## Live page, redirect here (${redirected.length})`, ...redirected.map((r) => `- ${r.path} ${r.ours}`), "");
md.push(`## Live sitemap URL not 200 (${bad.length})`, ...bad.map((r) => `- ${r.path} ${r.liveStatus}`), "");
const counts = { title: 0, desc: 0, h1: 0, headings: 0, liveOnlyText: 0, schema: 0, robots: 0 };
for (const r of rows) for (const k of Object.keys(r.diff || {})) counts[k]++;
md.push("## Differences by field", ...Object.entries(counts).map(([k, n]) => `- ${k}: ${n} pages`), "");
md.push("## Per page");
for (const r of rows.filter((r) => r.diff && Object.keys(r.diff).length)) {
  md.push(`### ${r.path}  (words live ${r.words.live} / ours ${r.words.ours})`);
  const d = r.diff;
  if (d.title) md.push(`- title — live: ${d.title.live}`, `  ours: ${d.title.ours}`);
  if (d.desc) md.push(`- desc — live: ${d.desc.live}`, `  ours: ${d.desc.ours}`);
  if (d.h1) md.push(`- h1 — live: ${d.h1.live.join(" | ")}`, `  ours: ${d.h1.ours.join(" | ")}`);
  if (d.headings?.liveOnly.length) md.push(`- headings only live: ${d.headings.liveOnly.join(" · ")}`);
  if (d.headings?.oursOnly.length) md.push(`- headings only ours: ${d.headings.oursOnly.join(" · ")}`);
  if (d.schema) md.push(`- schema — live: ${d.schema.live.join(",")}`, `  ours: ${d.schema.ours.join(",")}`);
  if (d.robots) md.push(`- robots — live: ${d.robots.live} / ours: ${d.robots.ours}`);
  if (d.liveOnlyText) md.push(`- text only live (${d.liveOnlyText.length}):`, ...d.liveOnlyText.map((t) => `  - ${t}`));
  md.push("");
}
writeFileSync(join(outDir, "live-compare.md"), md.join("\n"));
console.log(md.slice(0, 40).join("\n"));
