# Coldstream Exteriors: website handoff for Rambow SEO

**Package date:** September 25, 2026 · **From:** Craig Brown (craig@coldstreamsolar.com)
**Preview (the reference build):** https://coldstream-exteriors-staging.netlify.app

This package has everything needed to take the rebuilt coldstreamexteriors.com live. You can
serve the finished static files as they are, or rebuild in WordPress + Bricks from the kit. The
previous package was dated August 28. Everything in this one replaces it, so please discard the
old zips.

---

## ⚠ Three things to settle before launch

1. **The lead forms do not deliver leads yet.** Every estimate form posts to `/thank-you/` and
   stops there. Nothing emails, stores or forwards the submission. The site was built to hand
   each market's leads to its own Contractors Cloud intake endpoint, but the endpoints were never
   supplied: the CC account holds five companies and which one is which market is still
   unconfirmed. **Before cutover, the forms need a destination.** That can be the three CC
   endpoints (Craig to confirm the mapping), or your own form handler on the host. The form
   markup is plain HTML (`<form method="post" action="/thank-you/" data-lead>`), so either one
   drops in.
2. **There is no tracking on the pages.** No GTM, no GA4, no PostcardMania snippet, no Search
   Console verification tag. If you serve the static files, add the container to every page's
   `<head>` (one find-and-replace across the HTML), or tell Craig the container ID and it will
   be built in. If you rebuild in Bricks, add it the usual way.
3. **Leave `/blog/` with WordPress.** The live blog posts stay where they are. This package ships
   no `blog/` folder on purpose, so nothing can collide with them.

---

## What's in the zip

| Folder | What it is | Who needs it |
|---|---|---|
| `README.html` / `.md` | This file. The `.html` opens formatted in a browser | Everyone |
| `docs/CUTOVER-CHECKLIST.md` | The launch, step by step, with URLs to spot-check afterwards | Whoever does the cutover |
| `docs/PAGES.md` | Every page on the site, with its status (indexable or noindex) | Reference |
| `docs/DESIGN-SYSTEM.md` | Colors, type, spacing, components | Bricks rebuild |
| `docs/BRICKS-BUILD-GUIDE.md` | How to rebuild the site in Bricks: templates, behaviour, SEO rules | Bricks rebuild |
| `redirects/htaccess-301s.txt` | ~1,380 Apache 301/410 rules. Paste above `# BEGIN WordPress` | Cutover (static path) |
| `redirects/redirection.csv` | The same rules in the Redirection plugin's import format | Cutover (Bricks path) |
| `redirects/missing-redirects-resolved.csv` | Your 119-URL "missing redirects" list, row by row, with where each now lands | Your review |
| `bricks-kit/content/` | One sheet per page: SEO fields, copy in page order, JSON-LD. Start at `content/index.html` | Bricks rebuild |
| `bricks-kit/design/` | Design tokens as CSS and JSON, plus the copy voice rules | Bricks rebuild |
| `bricks-kit/seo/meta-all-pages.csv` | Title, description and canonical for every page | Both paths |
| `website/` | The built site: plain HTML, CSS, images, fonts. No PHP, no database, no build step | Cutover (static path) |

Left out on purpose: the blog folder (see above), Netlify's `_redirects` (the host is Apache),
the staging robots file (it disallows everything), internal review pages, and the template
screenshots from the last package. The preview site is current and the screenshots were not.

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
- No superlatives and no absolute "guarantee" language. The voice rules are in
  `bricks-kit/design/voice-spec.json`.

### Manufacturer badges

The site shows James Hardie **Elite Preferred**, GAF **GoldElite Commercial**, Owens Corning
**Preferred Contractor** and BBB **A+**, each from supplied artwork. One open question: James
Hardie's current program names its top tier "Alliance Elite", and "Elite Preferred" is the
retired program's name. Craig is confirming with the Hardie rep, and the badge may be swapped.

---

## What changed since the August 28 package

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

Don't double-click the HTML files. They reference their stylesheets the way a web server
serves them, so they open unstyled from a folder. Either use the preview URL above (the same
build as `website/`), or run `python3 -m http.server` inside `website/` and open
http://localhost:8000.

The preview is `noindex` and blocks crawlers on purpose, so it cannot compete with the live
site. The production `robots.txt` inside `website/` is the permissive one.

## Questions

Craig Brown, craig@coldstreamsolar.com.
