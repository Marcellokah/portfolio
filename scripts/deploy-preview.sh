#!/bin/sh
# A kész build (dist/) noindex-szel a GitHub Pages előnézetre: https://marcellokah.github.io
# Használat: scripts/deploy-preview.sh "<üzenet>"   (előtte: npm run build)
# Az éles oldalt (almasimarcell.dev, Cloudflare Pages) nem érinti. Az előnézet minden oldala noindex, nofollow, a canonical az éles címre mutat
# (a build alapból azzal készül). A robots.txt nem tilt: így a Google látja a noindexet és a canonicalt, és az
# előnézet nem versenyez az éles oldallal (egy Disallow mellett a noindex láthatatlan maradna).
set -eu
MSG="${1:-Előnézet}"
REPO="Marcellokah/marcellokah.github.io"
SHA="$(git rev-parse --short HEAD)"
[ -d dist ] || { echo "Nincs dist/: előbb npm run build." >&2; exit 1; }

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
gh repo clone "$REPO" "$WORK/site" -- --depth 1 --quiet

# A régi tartalom törlése (a .git és a .nojekyll marad), az új build bemásolása.
find "$WORK/site" -mindepth 1 -maxdepth 1 ! -name .git ! -name .nojekyll -exec rm -rf {} +
cp -R dist/. "$WORK/site/"
touch "$WORK/site/.nojekyll"

# noindex minden HTML-oldalon (a meglévő robots-metát lecseréli), és nem tiltó robots.txt.
find "$WORK/site" -name '*.html' -print0 | xargs -0 perl -0pi -e 's/<meta name="robots"[^>]*>//g; s/<head>/<head><meta name="robots" content="noindex, nofollow">/'
printf 'User-agent: *\nAllow: /\n' > "$WORK/site/robots.txt"
rm -f "$WORK/site/sitemap-index.xml" "$WORK/site/sitemap-0.xml"

cd "$WORK/site"
git add -A
git commit -q -m "Előnézet: $SHA ($MSG)"
git push -q origin HEAD
echo "Előnézet feltöltve: $SHA ($MSG)"
