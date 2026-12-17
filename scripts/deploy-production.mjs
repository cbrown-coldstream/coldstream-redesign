#!/usr/bin/env node
// Deploy dist/ to PRODUCTION (coldstreamexteriors.com) through the Netlify API. See DEPLOY.md.
//
//   node scripts/deploy-production.mjs            dry run: compare dist/ with what is live, change nothing
//   node scripts/deploy-production.mjs --draft    upload dist/ as a draft deploy (not live), print its preview URL
//   node scripts/deploy-production.mjs --publish <deployId>   make that draft the live site
//   node scripts/deploy-production.mjs --rollback <deployId>  same call, named for clarity: restore an older deploy
//
// Why the API and not `netlify deploy`: this folder's netlify.toml is the STAGING config and sends a
// noindex header; the CLI would apply it. And the live deploy carries its OWN config as a file,
// /netlify.toml (the redirects and headers resolved by the first CLI deploy). So this script never
// uploads dist/ wholesale: it starts from the LIVE file list, swaps in files that changed, adds new
// pages, and keeps every live file it doesn't replace (including /netlify.toml). Build-only files
// that would change server behaviour (_redirects, _headers, robots-staging.txt) are never sent.
// Token: NETLIFY_AUTH_TOKEN, else the Netlify CLI's saved login. It is never printed.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

const SITE = "6da51bd8-106a-4e8e-8cf3-cae636d41d18"; // Netlify site "coldstream-exteriors" = coldstreamexteriors.com
const API = "https://api.netlify.com/api/v1";
const DIST = path.resolve("dist");

function token() {
  if (process.env.NETLIFY_AUTH_TOKEN) return process.env.NETLIFY_AUTH_TOKEN;
  const p = path.join(os.homedir(), "Library/Preferences/netlify/config.json");
  const c = JSON.parse(fs.readFileSync(p, "utf8"));
  const u = c.users?.[c.userId];
  if (!u?.auth?.token) throw new Error("No Netlify login. Run `netlify login` or set NETLIFY_AUTH_TOKEN.");
  return u.auth.token;
}
const T = token();
// curl, not fetch: some networks here re-sign TLS and Node rejects the certificate; curl uses the system store.
function call(method, url, { json, file } = {}) {
  const args = ["-sS", "-X", method, "-H", `Authorization: Bearer ${T}`, "-w", "\n%{http_code}"];
  if (json) args.push("-H", "Content-Type: application/json", "--data-binary", JSON.stringify(json));
  if (file) args.push("-H", "Content-Type: application/octet-stream", "--data-binary", "@" + file);
  const out = execFileSync("curl", [...args, url], { maxBuffer: 64 << 20 }).toString();
  const i = out.lastIndexOf("\n"), code = +out.slice(i + 1), body = out.slice(0, i);
  if (code >= 300) throw new Error(`${method} ${url.replace(API, "")} → ${code} ${body.slice(0, 300)}`);
  return body ? JSON.parse(body) : null;
}

function walk(dir, out = {}) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, out);
    else out["/" + path.relative(DIST, f).split(path.sep).join("/")] = crypto.createHash("sha1").update(fs.readFileSync(f)).digest("hex");
  }
  return out;
}

const [cmd, arg] = process.argv.slice(2);

if (cmd === "--publish" || cmd === "--rollback") {
  if (!arg) throw new Error("Give the deploy id.");
  const d = call("POST", `${API}/sites/${SITE}/deploys/${arg}/restore`);
  console.log(`Live now: deploy ${d.id} (${d.state}). Check https://coldstreamexteriors.com and keep the previous id for rollback.`);
  process.exit(0);
}

if (!fs.existsSync(path.join(DIST, "index.html"))) throw new Error("No dist/. Run: COLDSTREAM_FIXTURES=0 npm run build && npm run verify");
const local = walk(DIST);
const site = call("GET", `${API}/sites/${SITE}`);
const liveId = site.published_deploy?.id;
const live = {}, livePaths = {};
for (let page = 1; ; page++) {
  const rows = call("GET", `${API}/deploys/${liveId}/files?page=${page}&per_page=100`);
  for (const r of rows) { live[r.id.toLowerCase()] = r.sha; livePaths[r.id] = r.sha; }
  if (rows.length < 100) break;
}
const lc = Object.fromEntries(Object.entries(local).map(([k, v]) => [k.toLowerCase(), v]));
const added = Object.keys(lc).filter((k) => !(k in live));
const removed = Object.keys(live).filter((k) => !(k in lc)); // kept on deploy, listed for information
const changed = Object.keys(lc).filter((k) => k in live && live[k] !== lc[k]);
console.log(`Live deploy ${liveId}: ${Object.keys(live).length} files. dist/: ${Object.keys(local).length} files.`);
console.log(`New ${added.length}, changed ${changed.length}, live-only (kept) ${removed.length}.`);
console.log("Never sent: _redirects, _headers, robots-staging.txt, netlify.toml (live keeps its own config).");
console.log("Note: Netlify rewrites pages that contain a form, so those pages always show as changed.");
for (const [label, list] of [["new", added], ["live-only, kept", removed], ["changed", changed]])
  if (list.length) console.log(`\n${label}:\n  ` + list.slice(0, 60).join("\n  ") + (list.length > 60 ? `\n  … ${list.length - 60} more` : ""));

if (cmd !== "--draft") { console.log("\nDry run. Nothing was uploaded. Add --draft to upload a draft deploy."); process.exit(0); }

const SKIP = new Set(["/_redirects", "/_headers", "/robots-staging.txt", "/netlify.toml"]);
const manifest = { ...livePaths };                       // every live file, unchanged
// The API lists live paths in lower case; dist/ keeps the real case (some photo files have capitals),
// so a dist file replaces its lower-cased live entry under its real name.
for (const [p, sha] of Object.entries(local)) {
  if (SKIP.has(p.toLowerCase())) continue;
  if (p !== p.toLowerCase()) delete manifest[p.toLowerCase()];
  manifest[p] = sha;
}
const d = call("POST", `${API}/sites/${SITE}/deploys`, { json: { files: manifest, draft: true, title: "deploy-production.mjs" } });
const need = new Set(d.required || []);
let n = 0;
for (const [p, sha] of Object.entries(local)) {
  if (!need.has(sha) || SKIP.has(p.toLowerCase())) continue;
  need.delete(sha);
  call("PUT", `${API}/deploys/${d.id}/files${p.split("/").map(encodeURIComponent).join("/")}`, { file: path.join(DIST, p) });
  n++;
}
console.log(`\nDraft deploy ${d.id}: uploaded ${n} new files.`);
console.log(`Preview: ${d.deploy_ssl_url || d.ssl_url}  (previews always carry a noindex header; the real domain does not)`);
console.log(`To make it live:   node scripts/deploy-production.mjs --publish ${d.id}`);
console.log(`To undo after that: node scripts/deploy-production.mjs --rollback ${liveId}`);
