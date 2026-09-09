# Roofing depth audit: market roofing pages vs. a single-market competitor

**Audit only. No files other than this one were changed.** Measured 2026-09-08 against the `dist/`
built 2026-09-02 17:23 (same minute as commit `5e1a7a2`, round 72; nothing under `src/` has changed
since). Competitor figures for swordroof.com/services/roofing/ are the ones given in the brief; the
competitor site was not re-fetched for this pass. Earlier SWORD comparisons live in DECISIONS §42
and §44 and NAME-ANALYSIS.md; nothing here contradicts them.

## The answer

**Yes, the page exists, and no, it is not yet at the competitor's depth.** `/cincinnati/roofing/`
is built, indexable, self-canonical, carries the right title, H1 and description, renders the
Cincinnati phone and Milford address from `markets.js`, names 12 neighbourhoods in prose and 28 in
the served-areas block, and runs to 1,757 body words with 11 FAQ questions and FAQ schema. That is
the skeleton of a competitive page and it is the right page to fight on. The gap is not a missing
page; it is what is on it. Only **662 of those 1,757 words (38%) are unique to Cincinnati**; the
rest is the same process, how-it-works, trust and FAQ copy that the national page and the other two
markets carry. "Cincinnati" appears **9 times** in the body against the competitor's ~35, and in
**2 of 11 H2s** against their 7 of 7. **No reviews render** (the review pull has not landed and the
hub template does not even request the sample carousel). **No certification prose** exists; GAF,
James Hardie and Owens Corning are badge images with alt text and nothing else. **No photograph**
of any kind is on the page. The **instant-quote CTA leads to a noindex stub** that sends the visitor
back to the free-estimate form. And the body copy links to storm damage and the estimate flow but
**never to siding or gutters**. So: a copy-tuning and data-input job on an existing page, not a
build. Detail and the recommendation follow.

One thing found on the way that is not about depth: **the `dist/` on disk was built with
`COLDSTREAM_FIXTURES=1`.** Seventeen Columbus pages, including `/columbus/roofing/`, carry review
cards captioned "FIXTURE — Not A Real Reviewer". That build fails `npm run verify` by design and
must not be handed off. Columbus figures below include those 92 fixture words; Cincinnati and
St. Louis are unaffected because the fixture file only populates Columbus.

---

## 1. Does the page exist?

Every roofing-related page in the build, with its robots state. Body words are `<main>` text
excluding nav, the hero estimate form, the mobile action bar and aria-hidden marquee duplicates.

| URL | Robots | Body words | H1 |
|---|---|---|---|
| `/roofing/` | index | 1,612 | Roof replacement, repair, and storm restoration |
| `/roofing/replacement/` | index | 1,237 | Roof replacement, taken back to the boards |
| `/roofing/repair/` | index | 1,200 | Roof repair, traced to where the water gets in |
| `/storm-damage/` | index | 1,186 | Storm damage inspection, documentation, and repair |
| **`/cincinnati/roofing/`** | **index** | **1,730** | **Your trusted roofing company in Cincinnati** |
| `/cincinnati/roofing/roof-replacement/` | index | 1,253 | Roof Replacement in Cincinnati |
| `/cincinnati/roofing/roof-repair/` | index | 1,247 | Roof Repair in Cincinnati |
| `/cincinnati/roofing/insurance-storm-damage/` | index | 1,148 | Your trusted storm damage and insurance claims partner in Cincinnati |
| `/cincinnati/roofing/flat-roofing/` | index | 1,076 | Flat Roofing in Cincinnati |
| `/cincinnati/roofing/wind-damage/` | index | 1,038 | Wind Damage Roof Repair in Cincinnati |
| `/cincinnati/commercial-roofing/` | index | 861 | Commercial Roofing in Cincinnati |
| `/columbus/roofing/` | index | 1,748 | Roof replacement, repair, and storm work across Columbus |
| `/columbus/roofing/roof-replacement/` | index | 1,289 | Roof Replacement in Columbus |
| `/columbus/roofing/roof-repair/` | index | 1,275 | Roof Repair in Columbus |
| `/columbus/roofing/insurance-storm-damage/` | index | 1,214 | Storm Damage and Insurance Claims in Columbus |
| `/columbus/roofing/flat-roofing/` | index | 1,109 | Flat Roofing in Columbus |
| `/columbus/roofing/wind-damage/` | index | 1,106 | Wind Damage Roof Repair in Columbus |
| `/st-louis/roofing/` | index | 1,672 | Roof replacement, repair, and hail restoration in Greater St. Louis |
| `/st-louis/roofing/roof-replacement/` | index | 1,238 | Roof Replacement in St. Louis |
| `/st-louis/roofing/roof-repair/` | index | 1,217 | Roof Repair in St. Louis |
| `/st-louis/roofing/insurance-storm-damage/` | index | 1,163 | Storm Damage and Insurance Claims in St. Louis |
| `/st-louis/roofing/flat-roofing/` | index | 1,070 | Flat Roofing in St. Louis |
| `/st-louis/roofing/wind-damage/` | index | 1,073 | Wind Damage Roof Repair in St. Louis |
| `/instant-roof-quote/` | **noindex** | 146 | Instant roof quote |

(The two body-word figures for the same page in this report differ by up to ~30 words because
this table's extractor also drops `<form>` and `<nav>` subtrees; section 2 keeps the served-areas
chip navs because they are content.)

The only noindex page is `/instant-roof-quote/`, and it is noindex **by design, waiting on the
Roofle embed**. No embed code is in the repo (`RooffulTab.astro` has said so since round 1; the
page header repeats it). Until it lands the page is a plain "the tool is on its way" notice whose
CTA points at `/free-estimate/`.

A market roofing page therefore exists for all three markets. Nothing needs a planned URL.

## 2. Depth comparison

### Summary table

| | `/roofing/` | `/cincinnati/roofing/` | `/columbus/roofing/` | `/st-louis/roofing/` | SWORD (brief) |
|---|---|---|---|---|---|
| Body words | 1,602 | 1,757 | 1,774 * | 1,702 | 1,400–1,600 |
| Editorial words (boilerplate bands removed) | 1,509 | 1,488 | 1,514 * | 1,402 | |
| **Unique-to-page words** (sentences on no other roofing page, city-normalised) | 850 (53%) | **662 (38%)** | 676 (38%) * | 741 (44%) | ~all |
| Title / chars | Roofing Contractors \| Coldstream Exteriors / 42 | Roofing Contractors in Cincinnati, OH \| Coldstream Exteriors / 60 | Roofing Contractors in Columbus, OH \| Coldstream Exteriors / 58 | Roofing Contractors in St. Louis, MO \| Coldstream Exteriors / 59 | city in title |
| Description chars | 135 | 150 | 146 | 135 | city in desc |
| H2 count | 11 | 11 | 12 * | 11 | 7 |
| H3 count | 25 | 21 | 18 | 19 | |
| FAQ questions | 10 | 11 (1 local + 10 shared) | 11 | 11 | |
| FAQPage schema | yes | yes | yes | yes | |
| Internal links out of body (excl. served-area chips) | 9 | 12 | 10 | 10 | heavy |
| Served-area chip links | 0 | 23 (+5 plain text) | 26 | 27 | neighbourhoods on sibling page |
| Content photographs | 0 (4 "pending" tiles) | **0** | 0 | 0 | yes, city in alt |
| Reviews rendered on page | no | **no** | fixtures only * | no | ~40 |

\* Columbus includes a 92-word fixture review band that should not exist in a clean build.

"Boilerplate bands" = the WhyTrust trio, the CTA band, the pricing-calculator pending card and the
served-areas block. The process scrub, how-it-works steps and FAQ are counted as editorial even
though they are shared, because a reader experiences them as the page's copy. The unique-word row
is the honest depth number: sentence-level match after normalising city and region names, so a
sentence that differs only by "Cincinnati" → "Columbus" counts as shared.

### Descriptions verbatim

- `/roofing/` (135): "Roof replacement, repair and storm damage work — free inspections, a written
  quote first, and industry-leading warranties on every job."
- `/cincinnati/roofing/` (150): "Roof replacement, repair and storm work in Cincinnati and across
  Southwest Ohio — no payments until completion. Free inspection first: (513) 258-0450."
- `/columbus/roofing/` (146): "Roof replacement, repair and storm work in Columbus and across
  Central Ohio — no payments until completion. Free inspection first: (614) 812-0811."
- `/st-louis/roofing/` (135): "Roof replacement, repair and storm work across Greater St. Louis — no
  payments until completion. Free inspection first: (314) 380-8111."

### Section inventory, per page

Word counts are per top-level section of `<main>`. H2 verbatim, H3s in brackets.

**`/roofing/`** (1,602 words)

| Words | H2 | H3s |
|---|---|---|
| 74 | Get Your Free Estimate (hero; H1 + sub + bullets, form excluded) | |
| 56 | What a roofing job covers | (no cards; removed on owner instruction 2026-09-02) |
| 76 | Roofs we've replaced | four "pending" tiles, no photos |
| 123 | Find the roofing service you need | Roof Replacement · Roof Repair · Storm Damage Repair · Hail Damage · Wind Damage · Insurance Claim Assistance · Commercial & Multi-Family |
| 477 | What separates a roof that lasts from one that doesn't | Material is matched to the roof, not the other way round · Ventilation is half the lifespan · Flashing is replaced, not caulked over · The decking decides on tear-off day · Repair or replace — how the call actually gets made · What a replacement includes · How the job runs |
| 161 | How a roof actually goes on. | Tear-off · Underlayment · Shingles · Ridge cap |
| 97 | How a roofing job runs | Free inspection · Written scope and quote · Tear-off and installation · Clean-up and final review |
| 65 | Straightforward from quote to cleanup | Honest, upfront pricing · One project manager, start to finish · Backed by industry-leading warranties |
| 36 | Materials from manufacturers who stand behind them | (partner logo strip) |
| 441 | Common questions | 10 questions |
| 31 | Ready for a free, no-pressure estimate? | |

**`/cincinnati/roofing/`** (1,757 words)

| Words | H2 | H3s |
|---|---|---|
| 75 | Get Your Free Estimate (hero) | |
| 246 | Roofing services in Cincinnati | Roof Replacement · Roof Repair · Storm and Insurance Claims · Commercial and Multi-Family |
| 295 | What separates a roof that lasts from one that doesn't | Freeze-thaw is the quiet one · Spring hail and wind, documented before they are argued about · Humid summers cook from underneath |
| 46 | What does this usually cost? | (calculator pending rates; instant-quote CTA) |
| 161 | How a roof actually goes on. | Tear-off · Underlayment · Shingles · Ridge cap |
| 128 | Roofing pages for Cincinnati | five sub-page cards |
| 97 | How a roofing job runs | Free inspection · Written scope and quote · Tear-off and installation · Clean-up and final review |
| 65 | Straightforward from quote to cleanup | Honest, upfront pricing · One project manager, start to finish · Backed by industry-leading warranties |
| 135 | Roofing across Southwest Ohio | Cincinnati East · Cincinnati West · Also serving |
| 515 | Common questions | 11 questions |
| 31 | Ready for a free, no-pressure estimate? | |

**`/columbus/roofing/`** (1,774 words incl. fixtures)

| Words | H2 | H3s |
|---|---|---|
| 76 | Get Your Free Estimate (hero) | |
| 221 | Roofing services in Columbus | Roof Replacement · Roof Repair · Storm and Insurance Claims |
| 258 | What separates a roof that lasts from one that doesn't | Straight-line wind is the signature risk · Freeze-thaw and the ice-dam line · Hail season sets the granule clock |
| 46 | What does this usually cost? | |
| 161 | How a roof actually goes on. | Tear-off · Underlayment · Shingles · Ridge cap |
| 128 | Roofing pages for Columbus | |
| 97 | How a roofing job runs | (same four) |
| 65 | Straightforward from quote to cleanup | (same three) |
| 125 | Roofing across Central Ohio | Central Ohio |
| 97 | Proven. Trusted. Backed by Your Neighbors. | **FIXTURE reviews, not real** |
| 510 | Common questions | 11 questions |
| 31 | Ready for a free, no-pressure estimate? | |

**`/st-louis/roofing/`** (1,702 words)

| Words | H2 | H3s |
|---|---|---|
| 75 | Get Your Free Estimate (hero) | |
| 223 | Roofing services in St. Louis | Roof Replacement · Roof Repair · Storm and Insurance Claims |
| 233 | What separates a roof that lasts from one that doesn't | Hail is the headline here · Storm season is also insurance season · Heat load and the freeze on either side of it |
| 46 | What does this usually cost? | |
| 161 | How a roof actually goes on. | Tear-off · Underlayment · Shingles · Ridge cap |
| 133 | Roofing pages for St. Louis | |
| 97 | How a roofing job runs | (same four) |
| 65 | Straightforward from quote to cleanup | (same three) |
| 167 | Roofing across Greater St. Louis | South County and South City · West County and North County |
| 510 | Common questions | 11 questions |
| 31 | Ready for a free, no-pressure estimate? | |

### FAQ questions

Shared on all four pages (10): Do I need a full replacement or a repair? · How long does a roof
replacement take? · Do you work with insurance companies on storm damage claims? · How quickly can
you get out after a storm? · What roofing materials do you install? (St. Louis answer omits metal) ·
What does a new roof cost? · What do I need to do before the crew arrives? · Can you replace a roof
in winter? · Do you tear off the old roof or lay over it? · How long should a roof last here?

Per market, one extra, generated from `MARKET_CONTEXT`: "What should I expect from a roof in
{City}?" Its answer is the market's `weather` sentence, which is **the same sentence the
"Roofing services in {City}" intro already opens with**, so the one local FAQ on each page
repeats copy from higher on the same page.

### Internal links out of the body

`/roofing/`: hero and CTA band → `/free-estimate/`; service grid → `/roofing/replacement/`,
`/roofing/repair/`, `/storm-damage/` (four cards), `/cincinnati/commercial-roofing/`. Nine links,
five distinct targets. Nothing to any market roofing page (the metro listing was removed
2026-08-26 on owner instruction; routing is left to the utility-bar selector).

`/cincinnati/roofing/`: hero and CTA band → `/cincinnati/free-estimate/`; detail cards →
`/cincinnati/roofing/roof-replacement/`, `/roofing/roof-repair/`, `/roofing/insurance-storm-damage/`,
`/cincinnati/commercial-roofing/`; sub-page cards → the same three plus `/roofing/flat-roofing/` and
`/roofing/wind-damage/`; pricing card → `/instant-roof-quote/?market=cincinnati`; served-areas →
17 chips to `/cincinnati/locations/east/`, 6 to `/cincinnati/locations/west/`, 5 plain-text towns
(Anderson Township, Cold Spring, Hyde Park, Mt. Lookout, Oakley have no location page). Twelve
body links plus 23 chips; ten distinct internal targets. **Not linked from the body: `/cincinnati/siding/`,
`/cincinnati/gutters/`, `/cincinnati/windows/`, `/storm-damage/`, `/cincinnati/`.** Those exist only
in the header nav and footer.

Columbus and St. Louis follow the same shape minus the commercial card (Columbus's commercial card
is absent because its service list does not include it in the build; St. Louis by ruling). Columbus's
26 chips all go to the single `/columbus/locations/` page.

## 3. Local signal on the market pages

| | Cincinnati | Columbus | St. Louis | SWORD |
|---|---|---|---|---|
| City name in body | **9** (7 in prose) | 7 | 18 (12 in prose) | ~35 |
| City in title / description / H1 | yes / yes / yes | yes / yes / yes | yes / yes / yes | yes / yes / yes |
| H2s carrying the city | 2 of 11 | 2 of 12 | 3 of 11 | 7 of 7 |
| Neighbourhoods named **in prose** | 12: Anderson Township, Blue Ash, Hyde Park, Kenwood, Landen, Loveland, Madeira, Mason, Milford, Pleasant Ridge, Silverton, West Chester (plus Hamilton, Clermont, Butler, Warren as counties and Northern Kentucky) | 11: Bexley, Clintonville, Dublin, Gahanna, German Village, Hilliard, Lewis Center, New Albany, Upper Arlington, Westerville, Worthington | 8: Affton, Chesterfield, Kirkwood, Mehlville, Oakville, The Hill, Tower Grove, Webster Groves (plus Ballwin, Florissant, O'Fallon, which are not in `servedAreas`) | on sibling page |
| Neighbourhoods in served-areas block | 28 | 26 | 27 | |
| Phone from `markets.js` | (513) 258-0450 in hero, served-areas, CTA band | (614) 812-0811 | (314) 380-8111 | |
| Address from `markets.js` | 1308 US-50 Suite 100, Milford, OH 45150 in the served-areas map figure | 5825 Fieldcrest Dr, Galloway | 3636 S Geyer Rd #100 | |
| City in image alt | none (no content images) | none | none | yes |

Where the city mentions are: hero eyebrow "Roofing in Cincinnati", H1, "Roofing services in
Cincinnati", the sub-cards heading, "Cincinnati East" / "Cincinnati West" group labels, the local
FAQ question, and once in the served-areas lede. The three depth blocks (295 words, the best copy on
the page) name Anderson Township, Loveland, Mason, West Chester, Milford, Hyde Park and Blue Ash but
**never say "Cincinnati"**; they say "Ohio Valley" and "the metro".

**Schema.** The page's `@graph` holds WebSite, WebPage, Organization, BreadcrumbList and a `Service`
node. The Service's `provider` is a `RoofingContractor` reference (`@id`
`/cincinnati/#business`, name only, no address or phone). The full LocalBusiness node with the
PostalAddress, telephone, GBP `sameAs`/`hasMap`, `areaServed` and offer catalog lives on
`/cincinnati/` only. That is this repo's deliberate design (one address per market, written once;
the address gate in `verify-build` enforces it) and `verify-build` accepts the reference because it
carries a name as well as an `@id`. It is **correct by the repo's own rule, but it is thinner than
the competitor**: a crawler reading only this page gets no NAP in structured data. `areaServed` on
the Service lists Cincinnati (with its Wikidata `sameAs`) and all 27 served towns. FAQPage schema is
emitted as a **second** `ld+json` block by `FAQ.astro`, outside the `@graph`; the gate unwraps both
shapes so it passes, but it is not literally "one `@graph` per page".

## 4. What is missing versus the competitor structure

**Reviews block with actual review content.** Absent on Cincinnati and St. Louis. `TESTIMONIALS`
is empty for every market, `src/data/generated/reviews.json` does not exist (the GBP pull has not
run), and `[market]/[service].astro` calls `<Reviews>` without the `placeholders` prop, so not even
the labelled sample carousel the owner asked for on 2026-08-27 renders here (the home page gets it;
the hubs do not). The only review signal on the page is four rating badges (Google, Yelp, Angi,
HomeAdvisor) as images with no figures, plus the BBB A+ badge, which is the one sourced claim.
Columbus shows two review cards only because the build ran with fixtures on; they are captioned as
fixtures. Against ~40 real reviews embedded on the competitor's page this is the single largest
gap, and it is a data gap, not a copy gap.

**Manufacturer certification section.** None. The market roofing template does not include
`PartnerStrip` at all (the national `/roofing/` has it, 36 words of intro and eight logos). On
`/cincinnati/roofing/` the words "GAF", "James Hardie", "Owens Corning" and "certif" each occur
exactly once in the whole document, all inside badge `alt` attributes: "GAF GoldElite Commercial
Contractor", "James Hardie Elite Preferred Contractor Alliance", "Owens Corning Preferred
Contractor". Nothing explains what any programme is or what it enables (extended warranties,
trained crews). "LEAP" appears nowhere in the repo. "Malarkey" is a `marketOnly` partner entry
flagged unconfirmed and shown on no page. Two blockers on writing this section, both already
recorded: the GAF tier has three conflicting sources (CLAUDE.md, DECISIONS round 71), and the
Columbus "Leaf Preferred" and St. Louis Malarkey programmes are unconfirmed. The James Hardie Elite
Preferred tier is confirmed with official artwork (round 71), so a Hardie paragraph could be written
today; it just belongs on the siding hub more than the roofing one.

**Instant-quote CTA and the Roofle embed.** The CTA is present ("Get an instant roof quote →" under
the pricing card) and leads to `/instant-roof-quote/?market=cincinnati`. That page is a noindex stub
with a `#roofful-mount` div containing a paragraph and a button back to `/free-estimate/`. No embed
script or iframe is in the repo. The right-edge `RooffulTab` renders on every market page but is
inert by design (`data-needs="roofful-embed"`), labelled "Free Estimate", and links to
`/cincinnati/free-estimate/`. The pricing calculator itself renders "Calculator pending rates"
because `PRICING` in `data/leads.js` is null. So the instant-quote path on the page is a promise
that resolves to the ordinary form. Still a stub.

**Cross-links from inside the prose.** Storm damage: yes, three ways (detail card, sub-page card,
wind-damage card), all to the market's own storm sub-page. Free inspection / estimate: yes, hero and
CTA band. **Siding: no. Gutters: no.** Nothing in the body text of any market roofing page links to
that market's siding or gutters hub, and the copy never mentions either trade except in the trust
card's "one team for the whole exterior". The competitor's heavy inter-service linking has no
counterpart here beyond the header and footer.

**Photographs.** Zero content images on the page. The process scrub's poster has empty alt; the
only other images are the eight badges. The national page shows four "pending" tiles for "Roofs
we've replaced"; the market page has no showcase slot at all. Blocked on the Contractors Cloud
consent pull, as recorded.

## 5. Content source check

`src/data/live-copy/` holds, for the roofing hubs:

| File | Live source pages | Words |
|---|---|---|
| `cincinnati-roofing.json` | `/cincinnati/residential-roofing/` (716), `/cincinnati/roof-types/` (1,239) | 1,955 |
| `columbus-roofing.json` | `/columbus/residential-roofing/` (853), `/columbus/roof-types/` (1,154) | 2,007 |
| `st-louis-roofing.json` | `/st-louis/residential-roofing/` (799), `/st-louis/roof-types/` (1,666) | 2,465 |

And targeted at the sub-pages rather than the hub: Cincinnati roof-repair 6,509 words (five live
pages), roof-replacement 4,371, insurance-storm-damage 4,871, commercial 5,334; comparable figures
for the other two markets.

**How much has been ported: effectively none, verbatim.** Only 1 of the Cincinnati hub copy's
2,011 six-word shingles appears on the built `/cincinnati/roofing/` (1.1% at three-word shingles,
which is background noise like "free roof inspection"). The built page was written from
`MARKET_CONTEXT` and `MARKET_ROOFING_DEPTH`, not from the live copy. Same for Columbus and St. Louis.

**Is it market-specific?** Mostly not. Comparing the three live `residential-roofing` pages with
city and state names normalised:

| Pair | Jaccard (6-word shingles) | Share of A's shingles found in B |
|---|---|---|
| Cincinnati vs St. Louis | 0.52 | 72% |
| Cincinnati vs Columbus | 0.38 | 60% |
| Columbus vs St. Louis | 0.40 | 54% |

So between half and three-quarters of each live hub is the same skeleton with the city swapped,
which is exactly the pattern the rebuild removed. The `roof-types` pages overlap less with each other
(0.07–0.10) but are generic material explainers (asphalt, metal, flat) with the city inserted;
Cincinnati's mentions the city 22 times in 1,239 words and its only local terms are "hail" twice,
"wind" twice and "ice dam" once. Those were already folded into the hub as sections by decision.

**What is genuinely local in the live Cincinnati copy** and worth harvesting rather than porting:
the "around 42 inches of rain" figure, Hamilton County, the "Hyde Park and Anderson to West Chester
and Loveland" neighbourhood run, the Northern Kentucky reference, and the freeze-thaw / ice-dam /
humidity framing. Most of that is already on the built page in better words. The live copy also
leans on "25+ years" and "thousands of installs", both of which are gated or disputed
(`claims.js`; the founding-year conflict in CLAUDE.md). Its density of "Cincinnati", 27 times in
716 words, is one mention every 26 words, which is the stuffing the voice spec would reject.

**Verdict:** the live hub copy is the second kind. Do not port it as-is. Its usable residue is a
handful of specifics that fit inside the existing depth blocks.

## 6. Duplicate-content check

Six-word shingles over body text, city and region names normalised so a pure city-swap scores as
identical.

| Pair | Jaccard | Shared / A | Shared / B |
|---|---|---|---|
| `/roofing/` vs `/cincinnati/roofing/` | 0.32 | 51% | 46% |
| `/roofing/` vs `/columbus/roofing/` | 0.31 | 51% | 45% |
| `/roofing/` vs `/st-louis/roofing/` | 0.32 | 50% | 47% |
| `/cincinnati/roofing/` vs `/columbus/roofing/` | **0.49** | 66% | 65% |
| `/cincinnati/roofing/` vs `/st-louis/roofing/` | **0.49** | 64% | 67% |
| `/columbus/roofing/` vs `/st-louis/roofing/` | 0.48 | 63% | 66% |

For reference, DECISIONS records the siding hubs at 71% cross-market overlap before their rewrite
and the storm/Hardie/vinyl sub-pages at ~30% after round 38. The roofing hubs sit at roughly
two-thirds shared, which is where siding was before it was fixed.

**Sections that appear near-verbatim (≥80% of shingles) on more than one page:**

Across all four roofing pages:
- "How a roof actually goes on." process scrub, 161 words, identical.
- "How a roofing job runs", 97 words, identical.
- "Straightforward from quote to cleanup", 65 words, identical (also on every other service page).
- "Common questions": the 10 shared answers, ~440 words, identical (St. Louis differs in one
  answer, the materials one, by omitting metal). **This is the largest single block of duplication
  on the page, and it is the same finding the siding audit made; siding got `replaceFaq` per market,
  roofing has not.**
- "Ready for a free, no-pressure estimate?" CTA band, 31 words.

Across the three market pages only:
- The three ServiceDetail cards (Roof Replacement, Roof Repair, Storm and Insurance Claims), ~75
  words, identical.
- "What does this usually cost?" pending card, 46 words.
- "Roofing pages for {City}" sub-page cards, 128 words, region-swapped.

What is **not** duplicated, i.e. the copy carrying each page: the hero sub and eyebrow, the
"Roofing services in {City}" intro (from `MARKET_CONTEXT`), the three `MARKET_ROOFING_DEPTH` blocks,
the served-areas group blurbs, and the one local FAQ. On Cincinnati that is the 662 unique words.
The national page's depth block (477 words, seven H3s on material, ventilation, flashing, decking,
repair-vs-replace, what a replacement includes) is **not** on the market pages; the market pages
carry their own three-block weather version instead. That split is sound and should stay.

## Recommendation

**Copy-tune the existing `/cincinnati/roofing/`. Do not build a new page.** The URL, the title,
the H1, the description, the NAP, the neighbourhood list, the FAQ schema and the Service schema
are all right, and it is the target of the live site's roofing redirects. A second Cincinnati
roofing page would compete with it, which is the failure this repo exists to end.

What closes the gap is in two piles.

**Copy, doable now, on this page's data files:**
1. Replace the shared 10-question FAQ with a Cincinnati set (`replaceFaq`, as siding did), and
   stop the one local FAQ from repeating the intro sentence. That alone moves ~440 words from
   shared to unique and takes the cross-market overlap down toward the siding hubs' post-rewrite
   figure.
2. Put "Cincinnati" into the depth-block H3s and the process H2 where it reads as a sentence, and
   into the depth copy where it currently says "the metro". Target the competitor's density in
   headings (their 7 of 7) without the stuffing in their body (their 1-in-26).
3. Add prose cross-links to `/cincinnati/siding/` and `/cincinnati/gutters/` (the trust card
   already claims "one team for the whole exterior" and links to nothing) and to `/storm-damage/`.
4. A James Hardie Elite Preferred paragraph can be written now because that tier is confirmed;
   the GAF paragraph waits on the tier being settled, and it is the one that matters on a roofing
   page. A certification section with only Hardie on it would be odd here, so this is really
   blocked on GAF.
5. Harvest the two or three genuinely local facts from the live copy (rainfall, counties, the
   Kentucky note) into the existing blocks. Do not port the rest.

**Data, blocked on inputs already on the not-done list:**
- Real reviews (GBP pull). Until then, pass `placeholders` to the hub's `<Reviews>` if the owner's
  2026-08-27 sample-carousel decision is meant to cover the hubs too; today it covers the home page
  only, so the hubs show nothing.
- Roofle embed, which un-stubs the instant-quote CTA and lifts `/instant-roof-quote/` from noindex.
- Consented job photos (Contractors Cloud), which give the page its first image and its first
  city-bearing alt text.
- Calculator rates (`data/leads.js`).
- The GAF tier.

And before anything is measured again or handed off: **rebuild `dist/` without
`COLDSTREAM_FIXTURES`** and run `npm run verify`. The current output would fail the FIXTURE gate.

---

### Method

Built HTML parsed with `parse5`. "Body" = `<main>` minus nav elements, the hero estimate form,
the mobile action bar and `aria-hidden` marquee duplicates. Word = a run of letters or digits.
City counts are exact-string matches on the market's `name`. Similarity = Jaccard over 6-word
shingles of lower-cased, punctuation-stripped text after replacing each market's city, region and
office-town names with a placeholder token. Unique words = words in body sentences (four words or
longer) whose normalised form appears on none of the other three roofing pages. Scripts are in the
session scratchpad and were not added to the repo.
