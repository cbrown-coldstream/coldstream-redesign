// CREDENTIAL badges for the hero row.
//
// ── REVIEW LOGOS RESTORED 2026-08-19, REVERSING THE TRIM BELOW ──────────────────────────────
//
// The 08-18 trim described in the next block was REVERSED on instruction: Google, Yelp and Angi
// are back in the row alongside the accreditations, and BBB is unblocked. The reasoning that
// removed them is left below rather than deleted, because a reversal is only readable next to what
// it reversed.
//
// ⚠ ONE THING TO KNOW ABOUT THE THREE REVIEW ASSETS. All three depict FIVE FILLED STARS. That is a
// rating claim made in artwork, and no rating is sourced yet — TESTIMONIALS is empty, every entry
// in REVIEW_PROFILES is null, and the market reviews pages are noindex "no sourced reviews yet".
// verify-build's unsourced-claim scan reads TEXT and cannot see inside a PNG, so this is NOT a
// gate the build can hold for you. `npm run reviews:pull` fills in the real Google figures; if a
// pulled rating comes back below 5.0, these three assets and the row disagree with it.
//
// ── CREDENTIALS ONLY, AND PER MARKET (team call, 2026-08-18) — REVERSED, SEE ABOVE ───────────
//
// The row used to mix two different kinds of thing: accreditations we hold (GAF, James Hardie,
// BBB, HomeAdvisor) and review-platform logos (Google, Yelp, Angi). They argue differently — a
// certification says a manufacturer trained and vetted us, a platform logo says people can leave
// us reviews there — and a row that mixes them reads as neither. The platform logos came out; the
// reviews section says what the profiles actually hold, with real numbers.
//
// WHICH CREDENTIALS SHOW IS NOW A PER-MARKET DATA FIELD. `markets.js` carries a `credentials`
// array of keys; this file carries the artwork for each. Manufacturer programmes genuinely differ
// by market — Leaf Preferred is Columbus-only and Malarkey is St. Louis-only, both unconfirmed and
// therefore ABSENT — so adding one later is a key in one array, not a change here or in the
// component.
//
// SELF-HOSTED. Files live in /public/badges/ — the live WordPress uploads are never hotlinked.
// Each carries its native dimensions so an explicit width/height can be emitted and CLS stays
// at zero; the row normalises by HEIGHT in CSS, because a 640x640 square beside a 920x313
// wordmark looks wrong at equal widths.
//
// ALT TEXT IS REAL. The live site ships every one of these with alt="", which tells a screen
// reader nothing and wastes the accreditation signal.
//
// ── THE WHOLE SET WAS RESUPPLIED 2026-08-14 ─────────────────────────────────────────────────
//
// All seven badges now come from artwork supplied directly, replacing the WordPress media-library
// uploads this row was first built from. Two things that were wrong before are fixed by the swap
// rather than by code:
//
//   · OWENS CORNING IS GONE ENTIRELY (team call, 2026-08-18): we do not run that line. The badge,
//     the partner-strip entry, the MANUFACTURERS row and both artwork files were removed rather
//     than commented out — a credential we do not hold is worse than a missing one.
//   · The png and webp of each badge are now the same image at the same dimensions. They were not:
//     james-hardie-elite shipped a 1024x853 webp beside a 592x488 png, so the declared size was
//     right for one format and wrong for the other.
//
// The old uploads are deleted rather than kept alongside. Two files for one badge is how a row
// ends up half-updated, which is exactly the state this replaced.
//
// ── THE GAF TIER, RESOLVED ──────────────────────────────────────────────────────────────────
//
// This file used to withhold the tier: three artefacts disagreed (site-plan said "GoldElite", the
// old asset filename said "Commercial Roofers", the brief said "Certified"), and misstating a
// manufacturer certification is a compliance problem rather than a copy nit, so alt said only
// "GAF".
//
// That position had stopped making sense. The artwork ITSELF reads "GAF GoldElite™ Commercial
// Contractor" and always did — the tier was already on screen for every sighted visitor, and
// withholding it from alt text only meant a screen reader got less than the image said.
//
// The supplied asset is GAF-issued artwork naming the tier, and it agrees with site-plan and with
// the old filename's "Commercial". That is the strongest source available and it is now the one
// used. If GAF's contractor portal ever disagrees, the portal wins and this line changes with it.
//
// ONE THING STILL PENDING, DELIBERATELY:
//
//   `href` is null on every review badge. Linking a review profile to a guessed URL is worse than
//   not linking it. Fill these in and they become links automatically.
//
// BBB REMAINS TEXT-ONLY. No image asset exists — BBB's seal programme requires their hosted,
// linked seal, so it has to come from the accreditation account. The slot renders a labelled
// placeholder rather than a fabricated seal.

import { CLAIMS } from "./claims.js";

export const BADGES = [
  {
    key: "homeadvisor",
    alt: "HomeAdvisor Top Rated",
    file: "/badges/homeadvisor-top-rated.webp",
    fallback: "/badges/homeadvisor-top-rated.png",
    w: 580, h: 666,
    href: null,            // PENDING — HomeAdvisor profile URL
    source: "supplied artwork, 2026-08-14",
  },
  {
    key: "google",
    // FEWER PIXELS THAN THE FILE IT REPLACED (184x189 against 450x228) AND STILL THE RIGHT SWAP.
    // The row caps by height, so what matters is how much of the frame is logo rather than the raw
    // count: the old upload carried a wide margin of empty white, this one is cropped to the mark,
    // and at the same cap it reads larger. It is also the smallest asset in the row, so it is the
    // one that limits how far the height cap can go — see .badge img in base.css.
    alt: "Google Reviews",
    file: "/badges/google-five-star.webp",
    fallback: "/badges/google-five-star.png",
    w: 184, h: 189,
    href: null,            // PENDING — Google Business Profile review URL
    source: "supplied artwork, 2026-08-14",
  },
  {
    key: "yelp",
    alt: "Yelp Reviews",
    file: "/badges/yelp-five-star.webp",
    fallback: "/badges/yelp-five-star.png",
    w: 451, h: 334,
    href: null,            // PENDING — Yelp profile URL
    source: "supplied artwork, 2026-08-14",
  },
  {
    key: "angi",
    alt: "Angi Reviews",
    file: "/badges/angi-five-star.webp",
    fallback: "/badges/angi-five-star.png",
    w: 310, h: 221,
    href: null,            // PENDING — Angi profile URL
    source: "supplied artwork, 2026-08-14",
  },
  {
    // ── RESTORED 2026-08-19, REVERSING THE 08-18 REMOVAL ────────────────────────────────────
    // Taken out on the team call as "a line we do not run" — a credential we do not hold is worse
    // than a missing one — and put back on instruction. Artwork recovered from git (94a1981^);
    // it was deleted rather than kept, so `public/` could not supply it.
    //
    // ⚠ "PREFERRED CONTRACTOR" IS A SPECIFIC TIER, and it is the wording the supplied artwork
    // carries. Owens Corning runs Preferred and Platinum; the two are not interchangeable and a
    // misstated manufacturer certification is a compliance problem rather than a copy nit — the
    // same reasoning that kept the GAF tier withheld until the artwork itself settled it. This
    // says exactly what the asset says and claims nothing beyond it.
    key: "owens-corning",
    alt: "Owens Corning Preferred Contractor",
    file: "/badges/owens-corning-preferred.webp",
    fallback: "/badges/owens-corning-preferred.png",
    w: 798, h: 248,
    href: null,
    source: "supplied artwork, 2026-08-14 — restored from git 2026-08-19",
  },
  {
    // THE OFFICIAL ELITE PREFERRED BADGE (owner instruction 2026-09-02: find it and use it).
    // GENUINE James Hardie artwork — gold plate, "ELITE PREFERRED™ / CONTRACTOR ALLIANCE" —
    // from the Contractor Alliance program era; the AI-generated recreation offered four times
    // was declined for good and this is the real thing it was imitating.
    //
    // ⚠ KNOWN TIER-NAMING CONFLICT, RECORDED THE DAY IT WAS FOUND. jameshardie.com/alliance
    // (fetched 2026-09-02) runs tiers Select / Preferred / ELITE, and its current Elite badge
    // is pixel-identical to the "Alliance Elite" shield Coldstream itself supplied 2026-08-14
    // (still in /badges/, unreferenced). "Elite Preferred" is the RETIRED program's top tier.
    // The owner holds an Elite Preferred certificate and instructed this badge; if the current
    // portal shows the Alliance Elite shield instead, the supplied artwork goes back in this
    // slot and the site copy reverts with it. One question to the JH rep settles it.
    key: "james-hardie",
    alt: "James Hardie Elite Preferred Contractor Alliance",
    // .jpg, not .png: the artwork is an opaque rectangular plate, and the first copy (an 8-bit
    // paletted 2021 WordPress upload) dithered the gold gradient into visible grain. This is the
    // same official artwork from a clean 16-bit source, re-encoded q90 — 62KB against the clean
    // source's 680KB, with no dither. Owner called the grain (2026-09-02); this is the fix.
    file: "/badges/james-hardie-elite-preferred.jpg",
    w: 600, h: 235,
    href: null,
    source: "https://dabella.us/wp-content/uploads/2023/10/elite-preferred.png — official badge as displayed by an Elite Preferred member (clean encode); same artwork first sourced from m-mcorp.com",
  },
  {
    // ST. LOUIS ONLY (Greg Morse, owner, 2026-11-04: replace OC Preferred and GAF Commercial with
    // these two). Official Malarkey artwork, the same file Malarkey's contractor finder shows on
    // Coldstream Exteriors LLC's own listing, so the tier is confirmed by the manufacturer.
    key: "malarkey-certified-pro",
    alt: "Malarkey Roofing Products Certified Pro Contractor",
    file: "/badges/malarkey-certified-pro.webp",
    fallback: "/badges/malarkey-certified-pro.png",
    w: 600, h: 600,
    href: null,
    source: "https://www.malarkeyroofing.com/app/uploads/2025/08/certified-pro-contractor-badge-malarkey.png — shown on Coldstream's listing at malarkeyroofing.com/homeowners/find-a-contractor/?zip=63127 (checked 2026-11-04)",
  },
  {
    // The owner asked for "CertainTeed Master Craftsman Certified". The official badge reads
    // "Master Craftsman Roofing Contractor — Credentialed", so the alt says what the artwork says.
    // ⚠ Owner-stated: no public CertainTeed profile for Coldstream was found on 2026-11-04.
    key: "certainteed-master-craftsman",
    alt: "CertainTeed Master Craftsman Roofing Contractor",
    file: "/badges/certainteed-master-craftsman.webp",
    fallback: "/badges/certainteed-master-craftsman.png",
    w: 600, h: 600,
    href: null,
    source: "https://certainteed.widen.net/content/4shutbcqhg/web/MasterCraftsman%20Badges_Outlined_production_MC%20Roofing%20Contractor.png — from certainteed.com/master-craftsman-roofing-contractor",
  },
  {
    key: "gaf",
    // Tier stated, from the artwork. See "THE GAF TIER, RESOLVED" above before changing this.
    alt: "GAF GoldElite Commercial Contractor",
    file: "/badges/gaf-goldelite-commercial.webp",
    fallback: "/badges/gaf-goldelite-commercial.png",
    w: 738, h: 210,
    href: null,
    source: "supplied artwork, 2026-08-14",
  },
  {
    key: "bbb",
    // ── ACCREDITATION AND A+ GRADE BOTH CONFIRMED 2026-08-19 ────────────────────────────────
    //
    // ALT AND LABEL ARE COMPUTED IN BadgeRow, not fixed here, because they depend on the grade in
    // claims.js rather than on anything in this file. "BBB Accredited Business" and "BBB A+
    // Accredited Business" are TWO DIFFERENT CLAIMS — the second adds a grade BBB assigns and can
    // revise — and both were confirmed, so the badge prints the grade. Clear CLAIMS.bbb.rating and
    // the wording drops back to the status alone with no change here.
    //
    // ── THE REAL SEAL, 2026-08-21 ────────────────────────────────────────────────────────────
    // BBB's OWN artwork, served from m.bbb.org and the same asset their profile page uses, rather
    // than anything recreated. It is the "NoRating" seal, so the mark says ACCREDITED BUSINESS and
    // prints no grade — the A+ is carried in the alt text, and more usefully the badge now LINKS TO
    // THE ACCREDITATION RECORD, which is the strongest form this claim can take: a reader can check
    // it instead of taking our word for it.
    //
    // The href resolves from CLAIMS.bbb.profileUrl rather than sitting here, because the URL is the
    // evidence for the claim and evidence belongs with the claim. See BadgeRow's hrefFor.
    // ── CRAIG'S SEAL, 2026-08-25, GATED ON CLAIMS.bbbLogo ────────────────────────────────────
    // When bbbLogo is set the row renders the owner-supplied artwork (an AI recreation — the
    // concern is on record in claims.js and DECISIONS; the owner overrode it). Clear bbbLogo and
    // the row falls back to BBB's own hosted seal below, which never leaves the repo.
    alt: null,
    file: CLAIMS.bbbLogo ? CLAIMS.bbbLogo.replace(/\.png$/, ".webp") : "/badges/bbb-accredited-seal.svg",
    fallback: CLAIMS.bbbLogo ?? undefined,
    w: CLAIMS.bbbLogo ? 473 : 962, h: CLAIMS.bbbLogo ? 600 : 369,
    href: null,             // resolved from CLAIMS.bbb.profileUrl — see BadgeRow
    source: CLAIMS.bbbLogo
      ? "owner-supplied artwork 2026-08-25 (brand/logos/bbb-a-plus.png) — see claims.js bbbLogo"
      : "https://m.bbb.org/brand/seals/Accredited_Business_Seal_NoRating_RGB.svg — BBB's own seal artwork",
  },
];

// The manufacturer/product strip further down the page is a DIFFERENT row and stays distinct
// from the accreditation badges above.
export const MANUFACTURERS = [
  "James Hardie", "James Hardie Elite", "ProVia", "Royal",
  "Norandex", "CertainTeed", "WinCore", "Owens Corning",
];
