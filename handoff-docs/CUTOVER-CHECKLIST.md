# Cutover checklist

For the WordPress + Bricks build. Work top to bottom. Steps in "The cutover" are ONE change. Do
not spread them across days: the redirects and the rebuilt pages go live together, or ~1,380
rules point at pages that are not there yet.

## Before

- [ ] **Lead forms deliver.** Each market's leads reach its office, and every submission lands
      on `/thank-you/` (README, item 1). A form that delivers nowhere loses every lead from
      launch day on.
- [ ] **Tracking is on every page**: GTM `GTM-NWP5JCD5` with GA4 inside it, the conversion on
      `/thank-you/`, plus PostcardMania and Search Console verification if the current install
      has them (README, item 2).
- [ ] Back up the current WordPress site, its database and its `.htaccess`.
- [ ] Every page in `docs/PAGES.md` is built, and its title, description and index/noindex
      match `bricks-kit/seo/meta-all-pages.csv`, and it canonicals to its own URL. The 14 noindex pages stay noindex.
- [ ] **Reviews are per market:** Cincinnati, Columbus and St. Louis pages each show only
      their own office's Google reviews and rating; national pages mix all three (README,
      "Google reviews").
- [ ] Side-by-side check against the preview at desktop and 390px wide: homepage, one market
      landing, one sub-service, one town page, the free-estimate page.

## The cutover

- [ ] **Publish the rebuilt pages** at their final URLs.
- [ ] **Retire the old pages.** Every old page the redirect list points away from is set to
      draft or trashed, so nothing old stays indexable underneath a redirect.
- [ ] **Redirects:** import `redirects/redirection.csv` into the Redirection plugin. (Or paste
      `redirects/htaccess-301s.txt` into `.htaccess` **above** `# BEGIN WordPress`. Use one,
      not both.)
- [ ] **Do NOT touch `/blog/`, the posts, `/wp-content/`, `/sms-privacy-policy/` or
      `/sms-terms-conditions/`.** They stay exactly as they are.
- [ ] **Sitemap:** the SEO plugin's sitemap lists only the indexable pages plus the blog posts.
      No noindex page and no redirected URL appears in it.
- [ ] **`robots.txt`** matches `website/robots.txt`, and `website/llms.txt` is served at
      `/llms.txt`.

## Verify (10 minutes)

- [ ] `coldstreamexteriors.com/` loads the new homepage over HTTPS.
- [ ] Old URL spot-checks. Each should 301 to the target shown:
      - `/cincinnati/residential-roofing/` → `/cincinnati/roofing/`
      - `/columbus/seamless-gutters/` → `/columbus/gutters/`
      - `/st-louis/roof-repair/` → `/st-louis/roofing/roof-repair/`
      - `/mason/` → `/cincinnati/locations/mason/`
      - `/west-chester/windows/` → `/cincinnati/windows/`
      - `/cincinnati/windows/bay-bow-windows/` → `/cincinnati/windows/`
      - `/contact-us/` → `/free-estimate/`
      - `/commercial-roofing/` → `/cincinnati/commercial-roofing/`
- [ ] `/wildwood__trashed/roofing/` returns **410**.
- [ ] `/cincinnati/roofing/wind-damage/` loads its own page and does **not** redirect.
- [ ] `/blog/` and a few posts load exactly as before.
- [ ] `/robots.txt` allows crawling and names the sitemap. It must NOT say `Disallow: /`.
- [ ] Submit a test lead from `/free-estimate/` and from one market page. Confirm each arrives
      at the right office and the conversion fires on `/thank-you/` (GTM preview mode).
- [ ] Phone numbers: Cincinnati pages show (513) 258-0450, Columbus (614) 812-0811,
      St. Louis (314) 380-8111.
- [ ] View source on one page: one JSON-LD block, the page's own canonical, no stray
      `noindex`.

## After

- [ ] Google Search Console: submit the sitemap.
- [ ] Watch Search Console's page indexing report for two weeks. 404 spikes mean a redirect
      gap; send the URLs to Craig and the rule gets added.
