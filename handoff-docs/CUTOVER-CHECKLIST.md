# Cutover checklist

Work top to bottom. Steps in "The deploy" are ONE change. Do not spread them across days: the
redirects and the pages go live together, or ~1,380 rules point at pages that are not there yet.

## Before

- [ ] **Lead forms have a destination** (README, item 1). A form that posts to `/thank-you/` and
      stops there loses every lead from launch day on.
- [ ] **Tracking is on the pages**: GTM / GA4 / PostcardMania / Search Console verification
      (README, item 2).
- [ ] Confirm you can edit `.htaccess` on the host and that `mod_rewrite` is active.
- [ ] Back up the current WordPress site and its `.htaccess`.
- [ ] Skim `docs/PAGES.md`. It lists every page this package serves.

## The deploy

- [ ] **Upload** the contents of `website/` to the web root. It is flat static files: `index.html`
      at the root, one folder per page. Nothing to install.
- [ ] **Redirects:** paste `redirects/htaccess-301s.txt` into `.htaccess` **above** the
      `# BEGIN WordPress` block. Order matters: WordPress's catch-all must not run first. (On the
      Bricks path, import `redirects/redirection.csv` into the Redirection plugin instead.)
- [ ] **Stop WordPress routing these paths.** The static files now own them:
      `/`, `/roofing/`, `/siding/`, `/windows/`, `/gutters/`, `/storm-damage/`,
      `/cincinnati/…`, `/columbus/…`, `/st-louis/…`, `/about-us/`, `/free-estimate/`,
      `/thank-you/`, `/financing/`, `/instant-roof-quote/`, `/service-areas/`,
      `/privacy-policy/`, `/terms/`, `/sitemap/`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`.
- [ ] **Do NOT touch `/blog/`, `/wp-content/`, `/sms-privacy-policy/` or
      `/sms-terms-conditions/`.** WordPress keeps serving all four.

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
- [ ] `/blog/` still shows the WordPress blog.
- [ ] `/robots.txt` allows crawling and names the sitemap. It must NOT say `Disallow: /`.
- [ ] Submit a test lead from `/free-estimate/` and confirm it arrives.
- [ ] Phone numbers: Cincinnati pages show (513) 258-0450, Columbus (614) 812-0811,
      St. Louis (314) 380-8111.

## After

- [ ] Google Search Console: submit `https://coldstreamexteriors.com/sitemap.xml`.
- [ ] Watch Search Console's page indexing report for two weeks. 404 spikes mean a redirect
      gap; send the URLs to Craig and the rule gets added.
