# How to edit and deploy coldstreamexteriors.com

Written 2026-12-17 (migration step 9e) so the live site isn't a one-person secret.

## The two Netlify sites

| | Production | Staging |
|---|---|---|
| Address | https://coldstreamexteriors.com | https://coldstream-exteriors-staging.netlify.app |
| Netlify site | `coldstream-exteriors`, id `6da51bd8-106a-4e8e-8cf3-cae636d41d18` | the staging site in this folder's `netlify.toml` |
| Git branch | **`production`**: exactly what is live | `main` and the working branches |
| Search engines | indexed | blocked (`noindex` header + `robots-staging.txt`) |
| Deployed by | `scripts/deploy-production.mjs` (below) | `netlify deploy --prod --no-build --dir=dist` from this folder |

Domain and DNS are in Jon's GoDaddy account. The DNS time-to-live is 10 minutes until the two-week
watch ends (about Dec 29), then it goes back to an hour.

## Rules that keep the live site safe

1. **Never run `netlify deploy` against production.** This folder's `netlify.toml` is the staging
   config and adds a `noindex` header, which would pull the site out of Google.
2. **Build with test data off:** `COLDSTREAM_FIXTURES=0 npm run build && npm run verify`. Without
   `COLDSTREAM_FIXTURES=0` the build ships sample reviews.
3. **Live changes start from the `production` branch**, not from `main`. `main` carries staging-only
   work (painting pages, the Storm Damage menu move) that is not live yet.
4. **Every deploy is a draft first.** Look at the preview, then publish. Keep the previous deploy id
   so you can roll back in one command.

## Making a change live

```sh
git checkout production
git checkout -b fix/<what>                 # make the change here
COLDSTREAM_FIXTURES=0 npm run build && npm run verify
node scripts/deploy-production.mjs         # dry run: lists what would change, uploads nothing
node scripts/deploy-production.mjs --draft # uploads a draft, prints a preview link and the publish command
# check the preview (it always shows a noindex header; that is Netlify's preview behaviour)
node scripts/deploy-production.mjs --publish <draft id>
# check https://coldstreamexteriors.com, then merge the branch into production and push
```

To undo: `node scripts/deploy-production.mjs --rollback <previous deploy id>` (the `--draft` step
prints it). Netlify's dashboard can do the same: Deploys → pick the old deploy → "Publish deploy".

### What the script does, and why

The live deploy carries its own server config as a file, `/netlify.toml` (the 1,460 redirect rules,
resolved by the first deploy). The script starts from the **live file list**, swaps in the files
that changed, adds new pages, and keeps every other live file. It never sends `_redirects`,
`_headers`, `robots-staging.txt` or a new `netlify.toml`. Pages with a form always show as
"changed" in the dry run because Netlify rewrites forms on upload; that is expected.

**Changing redirects** therefore isn't covered by the script yet: the rules live in that deployed
`/netlify.toml`, not in `dist/_redirects`. Edit `src/data/redirects.js`, rebuild, and regenerate the
production config before deploying. Ask before doing this the first time.

## Where things are

- Copy and page facts: `src/data/` (markets, services, nav, claims). Decisions and why: `DECISIONS.md`.
- Tag Manager: our container `GTM-PMR68W2F` (account "Coldstream Exteriors", craigbrown313@gmail.com).
- Search Console: domain property for coldstreamexteriors.com, same Google account. Sitemap is
  `https://coldstreamexteriors.com/sitemap.xml` (submitted Dec 17).
- Website leads: forms go to Netlify Forms and on to Coldstream OS's Leads desk.
- Baselines and crawl reports: `reports/`.

## Deploy log

| Date | Deploy id | What |
|---|---|---|
| 2026-12-17 | 6b242b4edd46be4a0b7c4989 | Privacy policy SMS wording |
| 2026-12-17 | 6b242cf92b484df397a5d19c | Commercial Roofing off the Columbus and St. Louis menus (live now) |
| 2026-12-17 | 6b245340fa8ad0825b7c7278 | Draft only, to test the deploy script. Not published; same content as live. |
