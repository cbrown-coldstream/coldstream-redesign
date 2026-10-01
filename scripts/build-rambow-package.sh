#!/bin/bash
# RAMBOW HANDOFF PACKAGE — ONE zip Craig can email to the production host team.
#
# Output: ~/Cold-Stream-Folder/rambow-handoff/
#   README.html              loose copy, so the package can be previewed before sending
#   coldstream-handoff-<date>.zip
#     README.html / README.md
#     docs/        cutover checklist, Bricks build guide, design system, page inventory
#     redirects/   redirection.csv, htaccess-301s.txt, missing-redirects-resolved.csv
#     bricks-kit/  content sheets, design tokens, meta CSV
#     website/     the built reference site — image/asset source, and the fallback if served as-is
#
# REPACKAGED 2026-09-25 (owner: "small enough to be emailed, nothing redundant"). The Aug 28
# package was three zips and 22MB. What came out and why:
#   · kit screens/ (9MB)   stale the day after they were taken; the preview site is the spec.
#   · kit seo/ duplicates  redirects CSV, robots.txt and llms.txt each shipped twice — one copy
#                          now, in redirects/ and website/.
#   · per-doc .html twins  only README gets one; the docs are short markdown.
#   · the Bricks kit       owner, 2026-09-25: the Astro build is served as-is, nothing is rebuilt
#                          in WordPress. The kit, its guide, the design-system doc and the
#                          Redirection-plugin CSV are out; build-bricks-kit.mjs stays in the repo.
#
# REVERSED 2026-10-01 (DECISIONS §103). Rambow recommended rebuilding in WordPress + Bricks — the
# blog stays at /blog/ on the same install instead of a second host or a subdomain, forms and
# tracking go through WordPress, and the team edits the site itself — and the owner agreed. The
# kit, its guide, the design-system doc and the Redirection CSV are back. website/ stays: it is
# where the photos, logos and badges come from, and it is the fallback if the plan flips again.
#
# WHAT IS EXCLUDED FROM website/, AND WHY — this list is the point of the script:
#   blog/               DECISIONS §52: /blog/ stays with WordPress; shipping no folder makes
#                       the collision impossible rather than merely documented.
#   handoff/            The staging walkthrough of these same instructions.
#   pagemap.html        Internal build tooling, not site pages.
#   review.html         Internal review wall.
#   _redirects          Netlify syntax; the host is Apache — htaccess-301s.txt is the real one.
#   robots-staging.txt  The Disallow-everything staging file. Uploading it would be catastrophic
#                       if anything ever served it as /robots.txt.
set -euo pipefail
cd "$(dirname "$0")/.."

npm run build
npm run verify

OUT="$HOME/Cold-Stream-Folder/rambow-handoff"
STAGE="$(mktemp -d)/coldstream-handoff"
ZIP="$OUT/coldstream-handoff-$(date +%Y-%m-%d).zip"
rm -rf "$OUT"; mkdir -p "$OUT" "$STAGE"

html_wrap() {
  local title="$1"
  cat <<HTML
<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>$title</title>
<style>
  body{font-family:-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.6;color:#101B26;
       max-width:860px;margin:40px auto;padding:0 24px;background:#fff}
  h1,h2,h3{font-weight:800;line-height:1.15}
  h1{border-bottom:3px solid #E8843B;padding-bottom:10px}
  code{background:#F2F6F9;border:1px solid #E4EAEF;border-radius:4px;padding:1px 5px;font-size:.92em}
  pre code{display:block;padding:12px;overflow-x:auto}
  table{border-collapse:collapse;width:100%}
  th,td{border:1px solid #E4EAEF;padding:8px 12px;text-align:left;vertical-align:top}
  th{background:#F2F6F9}
</style>
HTML
}

# ── docs ─────────────────────────────────────────────────────────────────────
mkdir -p "$STAGE/docs" "$STAGE/redirects"
cp handoff-docs/README.md "$STAGE/README.md"
{ html_wrap "Coldstream Exteriors — website handoff"; npx --yes marked --gfm < handoff-docs/README.md; } > "$STAGE/README.html"
cp handoff-docs/CUTOVER-CHECKLIST.md handoff-docs/BRICKS-BUILD-GUIDE.md handoff-docs/DESIGN-SYSTEM.md PAGES.md "$STAGE/docs/"

# ── redirects: one copy of each format ───────────────────────────────────────
cp redirects/redirection.csv "$STAGE/redirects/redirection.csv"
cp redirects/htaccess.txt "$STAGE/redirects/htaccess-301s.txt"
cp handoff-docs/missing-redirects-resolved.csv "$STAGE/redirects/"

# ── Bricks kit, without screenshots (stale the day after they are taken) ─────
node scripts/build-bricks-kit.mjs
mkdir -p "$STAGE/bricks-kit/seo"
rsync -a rambow-handoff-kit/content rambow-handoff-kit/design "$STAGE/bricks-kit/"
cp rambow-handoff-kit/seo/meta-all-pages.csv "$STAGE/bricks-kit/seo/"

# ── website ──────────────────────────────────────────────────────────────────
rsync -a dist/ "$STAGE/website/" \
  --exclude blog/ --exclude handoff/ --exclude pagemap.html --exclude review.html \
  --exclude _redirects --exclude robots-staging.txt --exclude .DS_Store

(cd "$(dirname "$STAGE")" && zip -qr -9 -X "$ZIP" coldstream-handoff)
cp "$STAGE/README.html" "$OUT/README.html"
rm -rf "$(dirname "$STAGE")"

echo
echo "Package ready: $ZIP"
ls -lh "$OUT"
echo "pages in website/: $(unzip -l "$ZIP" | grep -c 'website/.*index.html$')"
# List once: `unzip -l | grep -q` under pipefail fails on SIGPIPE when grep exits early.
LISTING="$(unzip -l "$ZIP")"
for bad in "website/blog/" "website/handoff/" "pagemap.html" "review.html" "_redirects" "robots-staging.txt" "screens/"; do
  if grep -q "$bad" <<<"$LISTING"; then echo "  ✗ $bad LEAKED"; exit 1; fi
done
echo "  ✓ none of the excluded items are in the zip"
for need in "bricks-kit/content/index.html" "bricks-kit/design/tokens.css" "bricks-kit/seo/meta-all-pages.csv" \
            "docs/BRICKS-BUILD-GUIDE.md" "docs/DESIGN-SYSTEM.md" "redirects/redirection.csv"; do
  if ! grep -q "$need" <<<"$LISTING"; then echo "  ✗ $need MISSING"; exit 1; fi
done
echo "  ✓ the Bricks kit, its guide and the Redirection CSV are in the zip"
