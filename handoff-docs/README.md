# Coldstream Exteriors: website handoff for Rambow SEO

**Package date:** October 26, 2026 · **From:** Craig Brown (craig@coldstreamsolar.com)
**Preview (the reference build):** https://coldstream-exteriors-staging.netlify.app

This package has everything needed to rebuild coldstreamexteriors.com in **WordPress + Bricks**
and take it live. That is the plan as of October 1, following Bryan's recommendation: one
WordPress install holds the whole site, so the blog stays at `/blog/` with its rankings intact,
forms and tracking go through WordPress, and the team can edit pages without a redeploy.

The preview site is the spec. Every page's copy, SEO fields and schema in `bricks-kit/` were
extracted from those exact pages, so the kit and the preview cannot disagree. The finished
static build is in `website/` as well. That is where the photos, logos and badges come from, and
it could still be served as-is if the plan ever changes back.

This package replaces the October 23 one. Please discard it. The changes are the rest of the
answers to your 58 launch questions; see "What changed since the October 23 package" below. The
preview link was last deployed October 22, so it does NOT show this round. `website/` in this zip is current.

---

## ⚠ Three things to settle before launch

1. **Lead forms need a destination.** Build the estimate form in Gravity Forms (or Bricks
   forms) with the fields the reference uses: name, email, phone, location, service, details,
   plus a hidden `market` (cincinnati / columbus / st-louis, set from the page). Route each
   lead to its market's office by `market`, and redirect every submission to **`/thank-you/`**,
   which is where the conversion fires. Craig confirms the three office inboxes. The Contractors
   Cloud hookup can follow after launch.
2. **Tracking.** The live site runs everything through GTM container **`GTM-NWP5JCD5`**. Add it
   site-wide, confirm GA4 is inside it, and add the lead conversion on `/thank-you/`. Also carry
   over any PostcardMania snippet and Search Console verification from the current install.
3. **The blog stays exactly where it is.** `/blog/` and every post URL are untouched. Only
   pages are rebuilt. `bricks-kit/` has no blog sheets on purpose.

---

## What's in the zip

| Folder | What it is | Who needs it |
|---|---|---|
| `README.html` / `.md` | This file. The `.html` opens formatted in a browser | Everyone |
| `docs/BRICKS-BUILD-GUIDE.md` | How to build it in Bricks: global setup, 14 templates, behaviour, SEO rules | The build |
| `docs/DESIGN-SYSTEM.md` | Colors, type, spacing, components | The build |
| `docs/CUTOVER-CHECKLIST.md` | The launch, step by step, with URLs to spot-check afterwards | Whoever does the cutover |
| `docs/PAGES.md` | Every page on the site, with its status (indexable or noindex) | Reference |
| `bricks-kit/content/` | One sheet per page: SEO fields, copy in page order, JSON-LD. Start at `content/index.html` | The build |
| `bricks-kit/design/` | Design tokens as CSS and JSON, plus the copy voice rules | The build |
| `bricks-kit/seo/meta-all-pages.csv` | Title, description and index/noindex for every page. Each page canonicals to its own URL | The build |
| `redirects/redirection.csv` | ~1,380 301/410 rules in the Redirection plugin's import format | Cutover |
| `redirects/htaccess-301s.txt` | The same rules for `.htaccess`, if you'd rather. Paste above `# BEGIN WordPress` | Cutover (alternative) |
| `redirects/missing-redirects-resolved.csv` | Your 119-URL "missing redirects" list, row by row, with where each now lands | Your review |
| `website/` | The finished reference build. Pull images, logos, badges, favicons and `robots.txt` / `llms.txt` from here | The build |

Left out on purpose: the blog folder (see above), Netlify's `_redirects`, the staging robots
file (it disallows everything), internal review pages, and template screenshots. The preview
site is current and screenshots go stale the day after they are taken.

---

## The site in general

### What it is

A rebuild of coldstreamexteriors.com, a roofing and exteriors contractor in three metros:
**Cincinnati** (office in Milford, OH), **Columbus** (Galloway, OH) and **St. Louis** (Sunset
Hills, MO). The old WordPress site had 443 URLs, and most of them were the same page repeated:
100+ neighborhood pages built from one template with synonyms swapped, four free-estimate pages,
four thank-you pages, six window pages saying the same thing. Thin duplicates compete with each
other and none of them wins.

The rebuild consolidates that into **160 pages, 146 of them indexable**. Every retired URL
301s to the page that absorbed its content, so no ranking history is thrown away.

### How it is organised

- **Home** (`/`) and **national service hubs**: `/roofing/`, `/siding/`, `/windows/`,
  `/gutters/`, `/storm-damage/`, with sub-services beneath (roof replacement, roof repair,
  James Hardie, vinyl, stone veneer…).
- **Three market sites**: `/cincinnati/`, `/columbus/`, `/st-louis/`. Each has its own landing
  page, service hubs, sub-services, about page, free-estimate page and locations. The copy is
  written per market, not find-and-replaced.
- **81 town pages**: `/{market}/locations/{town}/`. The owner's decision, to compete with a
  local competitor's town pages. Each one is written for that town alone (housing stock, permit
  office, weather exposure), and a similarity check keeps them from turning into the old
  templated pages.
- **Conversion and utility**: `/free-estimate/` (plus one per market), `/thank-you/`,
  `/financing/`, `/about-us/`, `/service-areas/` (with a Google map), `/privacy-policy/`,
  `/terms/`, and an HTML `/sitemap/`.
- **Commercial roofing** is Cincinnati-only (`/cincinnati/commercial-roofing/`). Garage doors is
  a St. Louis line, described on the St. Louis landing page. It has no page of its own.

### Phone numbers

One source of truth; no template hard-codes a number.
Cincinnati **(513) 258-0450** · Columbus **(614) 812-0811** · St. Louis **(314) 380-8111** ·
National **(844) 426-8222**.

### SEO: what's built in

- Every page self-canonicals. Every URL ends in a trailing slash. `sitemap.xml` lists only
  the 146 indexable pages.
- Titles ≤ 60 characters and descriptions ≤ 160, all unique across indexable pages.
- One JSON-LD `@graph` per page (Organization, LocalBusiness per market office, Service,
  BreadcrumbList, FAQPage where there are FAQs). Every reference resolves on the same page.
- `<lastmod>` and `dateModified` come from real content edits, not the build date.
- `robots.txt` allows everything, including the AI crawlers, by name and on purpose.
  `llms.txt` gives AI assistants a clean map of the site.
- **14 pages are `noindex` on purpose**, because they are waiting on real data and a thin page
  that ranks does more harm than one that waits: the three gallery pages and three reviews
  pages (waiting on job photos and the Google review pull), `/financing/`, `/privacy-policy/`
  and `/terms/` (waiting on terms and counsel), `/instant-roof-quote/` (waiting on the Roofr
  embed), plus `/thank-you/`, `/sitemap/`, the 404 page, and the empty `/blog/` index (which
  WordPress replaces).

### Content rules the site follows

- **Nothing unsourced ships.** No star ratings, review counts, pricing, promotions or years in
  business unless the owner has signed off on a source. The old site's "$11,000–$14,000",
  "400+ five-star reviews" and "25+ years" are deliberately absent.
- **Three claims are always true and appear everywhere:** licensed and insured · free,
  no-obligation inspections · 25-year workmanship warranty. It is 25-year, not "lifetime".
- No superlatives and no absolute "guarantee" language.

### Google reviews

The reference build shows real Google reviews, **per market**:

| Pages | Reviews shown | Rating line |
|---|---|---|
| `/cincinnati/…` | Cincinnati office only | 4.9 · 261 reviews |
| `/columbus/…` | Columbus office only | 5.0 · 55 reviews |
| `/st-louis/…` | St. Louis office only | 4.9 · 226 reviews |
| Home, `/about-us/`, `/free-estimate/`, `/financing/` | All three offices, mixed | 4.9 · 542 reviews (combined) |

(Figures as of October 2, 2026.) In Bricks, use your Google reviews plugin with one source per
office, so the reviews and ratings stay live rather than going stale. The Google place IDs are:

- Cincinnati (Milford): `ChIJ3w7fczqpQYgRsnyuc5zh9u4`
- Columbus (Galloway): `ChIJpd-Lmp2ROIgRb3SgLyNG3Hc`
- St. Louis: `ChIJo2VtiJW12IcRVxyjr7GQBCw`

The review text in the content sheets is a snapshot for reference, so please don't paste it in
as static copy. Card design on the preview: reviewer photo, name and date, stars, the review cut
off at five lines, and "Read on Google". Under the carousel there's a "See all reviews on
Google" link to that office's profile.

### Manufacturer badges

The site shows James Hardie **Elite Preferred**, GAF **GoldElite Commercial**, Owens Corning
**Preferred Contractor** and BBB **A+**, each from supplied artwork. One open question: James
Hardie's current program names its top tier "Alliance Elite", and "Elite Preferred" is the
retired program's name. Ben Davis (COO) confirmed on October 20 that Cincinnati and Columbus are
Elite Preferred, so the badge stays for those two. St. Louis does not show it.

---

## What changed since the October 23 package

- **Wording settled with the owner:** the warranty is the **Premier warranty** (no term given).
  Licensing stays "Ohio, Kentucky and Missouri". Elite Preferred stays on Cincinnati and Columbus. The
  social profiles are Facebook and Instagram.
- **D3:** the long dashes are rewritten site-wide (about 500 sentences). The only ones left are
  inside verbatim Google reviews. Every sentence is in `bricks-kit/` as it should read.
- **E17:** each city's About page has its own "how a job runs" steps and its own FAQ.
- **E18:** town headlines read "Roofing and Exteriors in [town]".
- **B3 / B4:** the "Photo pending" team block is hidden on the Columbus and St. Louis home pages.
- **C2 / C3:** financing says financing is available, with no lender, rate or apply link, and
  "being finalized" is gone.
- **C4:** the About page says more than 11,000 homeowners. Founding year and crew size are still out.
- **D2:** the second roofing button reads "Get an instant roof quote" and opens `/instant-roof-quote/`.
  Please connect it to our existing Roofle account (D1).
- **D5:** the "talk to a past customer" FAQ is gone.
- **Duplicate-content check:** we compared every page with every other. The four area pages
  (`/cincinnati/locations/east/` and `/west/`, `/st-louis/locations/north/` and `/south/`) were
  about 90% identical, so they are now **noindex** and out of the sitemap until they have job
  photos. Please set them noindex in WordPress too. The 81 town pages and everything else
  measure 46% or less.

- **E6:** the wind damage maintenance FAQ ("Do you offer maintenance for high-wind areas?") is
  rewritten on all three wind damage pages.

**Still open:** the Roofle embed (D1), team photos for Galloway and St. Louis.

## What changed since the October 2 package: your 58 questions

Every change below is in `website/` and `bricks-kit/`. Codes match your question list.

**Photos**
- **B2:** the home page placeholder video and the "watch the tour" button are gone. The hero is a
  still photo of a finished roof on a brick colonial in Wildwood, MO
  (`/photos/gallery/st-louis/wildwood-roofing-01-1600x1200.jpg`, cropped to the house with
  `object-position: center 88%`). A photo hero gets a lighter wash than the plain navy hero:
  dark under the copy, thinning past the form (`--cs-web-hero-scrim-photo`, still AA).
- **B5:** both "Project photo pending" cards are off the James Hardie pages.
- **B6:** "Recent work" shows only where a town has real job photos (10 town pages). It is gone
  from the other 71 town pages and all 4 area pages.
- **B7–B9:** a photo's city prints only on its own city's pages and the national pages. Cincinnati
  and St. Louis pages show the Columbus Hardie photos with no city. Columbus pages no longer show
  "Cincinnati" under the live-site siding photo.
- **B1:** all three "Our Work" galleries now carry 26 real jobs (39 photos), laid out as a catalog.
- **B11:** Jon's founder photo stays as is.

**Facts and claims**
- **C1:** calculators and the "Calculator pending rates" box are hidden until rates are supplied.
- **C7 / D6:** St. Louis About now has "Who runs St. Louis" with Greg Morse.
- **C8:** from Ben Davis (COO). Cincinnati and Columbus are James Hardie Elite Preferred; St.
  Louis has no Hardie accreditation. The Hardie badge and every Elite Preferred mention are off
  all St. Louis pages, and the national siding card names the two offices that hold it.

- **D16:** each office's BBB badge links to its own BBB profile: Milford on Cincinnati pages,
  Galloway on Columbus pages, St. Louis on St. Louis pages. All three are in the schema `sameAs`.

**Legal (A1 / A2)**
- `/privacy-policy/` and `/terms/` now carry the current site's own text word for word: the SMS
  Privacy Policy (effective 5/27/25) and the SMS Terms & Conditions. Both were published at
  `/sms-privacy-policy/` and `/sms-terms-conditions/` and now return 404 on the live site, so the
  text was recovered from the Wayback Machine. They cover the SMS program only.

**Links, layout, wording**
- **D8 / D9:** the reviews FAQs about reviews "not being here yet" and the "why isn't there a page
  for my neighborhood" FAQ are gone.
- **D10 / D11:** thank-you and financing links go to `/roofing/repair/`, `/storm-damage/` and
  `/siding/james-hardie-siding/`.
- **D12:** breadcrumbs use the short name ("About us", "Thank you", also "Financing" and the 404).
- **D13 / D14:** the sibling cards run 3 + 2, and three local-conditions blocks run as three columns.
- **E1, E5, E7, E8, E9, E10, E12, E13, E15:** fixed as answered. E7: St. Louis reads "Storm Damage
  Repair in St. Louis, from Inspection to Insurance Claim". E9: "Why property owners choose us"
  and "Feedback from customers" (no headings were supplied, so please adjust if you had some).
- **E14:** "cheap" is on our banned-word list, so the card reads "the step rushed quotes skip".
- **E2, E3, E4, E11:** drafted for you to review or replace. The siding pages have their own
  housing and weather text, and windows has a line under the headline.

**Still open on our side:** Roofle access (D1, we will send it separately), team photos for
Galloway and St. Louis (B3/B4), and Jon's answers on financing,
founding year and crew size, the warranty wording, social profiles, the gutters "same day" line,
the second roofing button, and the reference lists (C2–C5, C10, C11, D2, D5). We will send those as
they land.

## What changed between September 25 and October 2

- **The plan is WordPress + Bricks again**, so the build kit, the Bricks guide, the design
  system and the Redirection-plugin CSV are back in the zip. The three launch items above are
  rewritten for WordPress, with the GTM container and the `/thank-you/` conversion filled in.
- **Real Google reviews are in.** Each market's pages show that office's own reviews and
  rating, and national pages mix all three. See "Google reviews" below for how to carry this
  into Bricks.
- No copy or redirect changes otherwise. The pages and rules are the September 25 set.

## What changed between August 28 and September 25

**Pages and structure**
- **81 town pages added** (`/{market}/locations/{town}/`), each with its own copy, local FAQs,
  the full list of services and links to neighboring towns.
- **Flat roofing and wind damage pages** added in every market
  (`/{market}/roofing/flat-roofing/`, `/{market}/roofing/wind-damage/`).
- **Per-market reviews pages** rewritten to point at each office's real Google profile.
- **Pricing calculator and instant-quote page** built but empty. Every rate and price range is
  null until the owner supplies figures from closed jobs, and `/instant-roof-quote/` stays
  noindex until Roofr supplies the embed.

**Redirects**: **464 → ~1,380 rules**
- Old **root-level town URLs** (`/mason/`, `/fairfield/windows/`, `/fenton-roofing/`…) now
  land on that town's page. Towns with no page (Florence, Covington, St. Charles, Florissant,
  O'Fallon, Wildwood, Wentzville) land on their market.
- **Your missing-redirects list is closed.** Of the 119 rows: 99 now land on a live page, the
  two `wildwood__trashed` URLs return 410, and 15 are `/wp-content/` files WordPress keeps
  serving. Three are left alone on purpose:
  - `/sms-privacy-policy/` and `/sms-terms-conditions/`: SMS carrier registration usually needs
    these live as they are, so they stay on WordPress.
  - `/concrete-history/`: your suggested target is a blog URL, and the blog stays on WordPress.
  `redirects/missing-redirects-resolved.csv` shows every row.
- Where we differ from your suggested targets: old town URLs go to the **town page** rather
  than the market page (owner's decision). `wind-damage-repair` goes to the new **wind-damage
  page** rather than storm damage. `testimonials` goes to the market page, because the reviews
  pages are noindex for now.
- **The 25 old window-type URLs** (bay, bow, slider, picture…) now fold into each market's
  windows page. The last package held them back.
- A bug fixed: a rule was redirecting the three wind-damage pages to the storm page on Apache.
  No rule can start from a real page any more.

**Copy and design** (owner review rounds, Sept 1–25)
- Plain-English pass. The vinyl page now leads with "Beautiful, low-maintenance vinyl siding
  built to last" instead of installation jargon. Siding, windows and fiber cement lines were
  rewritten the same way.
- "Served from our Milford office"-style wording removed site-wide (it read as though a town
  were covered from somewhere else). The off-list prompt is now "Don't see your neighborhood?".
- Owner copy on the What We Do cards, the six trust cards, process steps and the hero lines.
  Market heroes lead with the offer.
- Real Coldstream photos on every What We Do card, a "Roofs we've replaced" strip, siding
  strips, and a team photo on the home page and the Cincinnati page.
- Lead form back to one step: name, email, phone, location, service, details.
- Visible "being checked by our office" notes removed from the town pages. The homepage
  Instagram placeholder is removed until the account is connected.

---

## Previewing locally

The preview URL above is the easiest reference. To open `website/` itself, don't
double-click the HTML files. They reference their stylesheets the way a web server
serves them, so they open unstyled from a folder. Either use the preview URL above (the same
build as `website/`), or run `python3 -m http.server` inside `website/` and open
http://localhost:8000.

The preview is `noindex` and blocks crawlers on purpose, so it cannot compete with the live
site. The production `robots.txt` inside `website/` is the permissive one.

## Questions

Craig Brown, craig@coldstreamsolar.com.
