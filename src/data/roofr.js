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

// ── 2026-11-06: LIVE. The vendor is ROOFLE (Roof Quote Pro), not Roofr — the owner's existing
// account, the same embed the production WordPress site runs on coldstreamexteriors.com/instant-
// roof-quote/. Wired because the staging button opened a "tool pending" stub whose only action
// was "Get my free estimate", so "instant quote" read as the free-estimate form. The script
// renders the widget where its tag sits, so RoofrEmbed puts the tag INSIDE the mount.
export const ROOFR = {
  embed: { kind: "script", src: "https://app.roofle.com/roof-quote-pro-embedded-widget.js?id=M42wFzu2F_tnYygVkXk6I", attrs: { async: true } },
  marketParam: "market",
  leadDestination: "Roofle dashboard (vendor-side); site forms post to /thank-you/ (static) until CC_ENDPOINTS land",
  financingInWidget: null,     // set true/false once the widget has been seen; true means STOP
};

export const roofrLive = () => Boolean(ROOFR.embed);

// D2, OWNER DECISION 2026-10-23: the second roofing button opens the instant-quote tool and reads
// "Get an instant roof quote". This deliberately overrides the fallback above for the CTA only:
// the button points at /instant-roof-quote/ even while `embed` is null, because the production
// build (Rambow, WordPress + Bricks) carries the owner's existing Roofle account and wires it at
// launch. The page itself still follows `embed` — noindex, out of the sitemap, and the per-market
// 301s unchanged — until the embed is in this repo. Set false to restore the written-quote fallback.
export const ROOFLE_CTA = true;
const ctaToTool = () => roofrLive() || ROOFLE_CTA;

/** The instant-quote page, with the market preselected. Only meaningful when live. */
export const instantQuoteHref = (market) =>
  `/instant-roof-quote/${market?.slug ? `?${ROOFR.marketParam}=${market.slug}` : ""}`;

/**
 * Where a "get your number" CTA sends people TODAY. Live: the widget page. Blocked: the estimate
 * flow, which is the honest version of the same promise — a real number from someone who has
 * looked at the roof.
 */
export const quoteHref = (market) => (ctaToTool() ? instantQuoteHref(market) : estimateHref(market));

/** CTA wording follows the same switch, so no page can promise what the config cannot deliver. */
export const quoteLabel = () => (ctaToTool() ? "Get an instant roof quote →" : "Get a written roof quote →");
export const quoteLine = () => (roofrLive()
  ? "get your exact good, better and best quote in about a minute"
  : ROOFLE_CTA
    ? "get an instant roof quote online, then a free inspection confirms the written number"
    : "get your exact good, better and best quote in writing after a free inspection");
export const quoteNote = () => (roofrLive()
  ? "Good, better and best, in about a minute."
  : ROOFLE_CTA
    ? "A free inspection confirms the written number."
    : "Free inspection first. The written quote holds unless the scope changes.");

/** Named on every build until the embed lands. */
export const ROOFR_PENDING = roofrLive() ? [] : [
  ["roofr.embed", "the Roofr instant-quote embed (script tag or iframe URL) — every instant-quote CTA falls back to the free-estimate flow until then"],
];
