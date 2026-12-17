# Site crawl, 2026-12-17 (SEO Plan task 4, migration step 9a)

Read-only crawl of https://coldstreamexteriors.com two days after the switch. Rerun with
`node reports/crawl-2026-12-17/crawl.mjs data/live-urls.txt out.json`.

- **150 sitemap pages:** all 200. Every page has a unique title and description, exactly one H1, a
  self canonical, structured data, no noindex, and no image without alt text.
- **443 old WordPress URLs:** 401 redirect (301) to a working page, 41 are still the same page (200),
  1 is deliberately gone (410: /sample-page/). No 404s.
- **162 internal link targets:** none broken, none redirecting.
- Small items: 5 titles run 61–64 characters (home, /gutters/, the three city hubs), so Google
  may trim them on narrow screens. /instant-roof-quote/ is thin (127 words) because it is the
  Roofle tool.
