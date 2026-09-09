// ROOFR INSTANT QUOTE — the vendor config, and the one place that decides whether the site
// promises an instant quote or a written one.
//
// ── STATUS: BLOCKED. NOTHING FROM ROOFR IS IN THIS REPO (checked 2026-09-09). ────────────────
//
// No embed script, no iframe URL, no API key, no account id — not in src/, not in .env.example,
// not in netlify.toml. The tab component has said so since round 1 (RooffulTab.astro), the
// instant-quote page was built ahead of its embed on 2026-08-24, and the Rambow SEO review
// (2026-09-09) asked for the embed to be wired "and report that it's blocked" if absent. It is.
//
// THE RULE THIS FILE ENFORCES: a button that says "instant quote" and opens nothing is a broken
// promise, and every ruling on this site since redirects.js folded the four live instant-quote
// URLs has said the same. So the promise follows the config:
//
//   ROOFR.embed === null   →  `quoteHref` is the free-estimate flow, the CTA reads "written
//                             quote", /instant-roof-quote/ stays noindex and unlinked, and the
//                             live per-market URLs keep their 301 to /free-estimate/.
//   ROOFR.embed set        →  `quoteHref` is /instant-roof-quote/?market=…, the CTA reads
//                             "instant quote", the page leaves noindex and enters the sitemap,
//                             and build-redirects repoints /{market}/instant-roof-quote/ at it
//                             with the market preselected. One data edit, no template change.
//
// ── WHAT TO PUT HERE WHEN ROOFR SUPPLIES IT ──────────────────────────────────────────────────
//
// Roofr's instant estimator ships as a script tag with a data attribute or as an iframe URL. Fill
// ONE of the two shapes:
//
//   embed: { kind: "script", src: "https://…/widget.js", attrs: { "data-roofr-id": "…" } }
//   embed: { kind: "iframe", src: "https://…/estimate?company=…", height: 720 }
//
// `marketParam` is the query-string key the embed reads for office routing, if Roofr supports
// per-office routing at all; if it does not, leads route inside Roofr's own dashboard and the
// ?market= we pass is only for our records. `leadDestination` is documentary: the estimate form
// posts to the static /thank-you/ flow (EstimateForm.astro, method=post action=/thank-you/) and
// the per-market Contractors Cloud endpoints in data/leads.js are null, so today "the same
// destination as the estimate form" is the static thank-you page. Roofr leads land in Roofr.
//
// ⚠ FINANCING. If the widget surfaces APR, monthly payments or "$0 down", STOP and flag it:
// Regulation Z needs lender-supplied terms and verbatim disclosure, and nothing on this site
// prints a financing figure without them (see offers.js regZViolation, claims.js financing).
import { estimateHref } from "./markets.js";

export const ROOFR = {
  embed: null,                 // ⚠ BLOCKED — see above
  marketParam: "market",
  leadDestination: "Roofr dashboard (vendor-side); site forms post to /thank-you/ (static) until CC_ENDPOINTS land",
  financingInWidget: null,     // set true/false once the widget has been seen; true means STOP
};

export const roofrLive = () => Boolean(ROOFR.embed);

/** The instant-quote page, with the market preselected. Only meaningful when live. */
export const instantQuoteHref = (market) =>
  `/instant-roof-quote/${market?.slug ? `?${ROOFR.marketParam}=${market.slug}` : ""}`;

/**
 * Where a "get your number" CTA sends people TODAY. Live: the widget page. Blocked: the estimate
 * flow, which is the honest version of the same promise — a real number from someone who has
 * looked at the roof.
 */
export const quoteHref = (market) => (roofrLive() ? instantQuoteHref(market) : estimateHref(market));

/** CTA wording follows the same switch, so no page can promise what the config cannot deliver. */
export const quoteLabel = () => (roofrLive() ? "Get your instant roof quote →" : "Get a written roof quote →");
export const quoteLine = () => (roofrLive()
  ? "get your exact good, better and best quote in about a minute"
  : "get your exact good, better and best quote in writing after a free inspection");

/** Named on every build until the embed lands. */
export const ROOFR_PENDING = roofrLive() ? [] : [
  ["roofr.embed", "the Roofr instant-quote embed (script tag or iframe URL) — every instant-quote CTA falls back to the free-estimate flow until then"],
];
