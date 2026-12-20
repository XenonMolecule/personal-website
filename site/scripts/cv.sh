#!/bin/sh
# Builds a preview of the CV from cv/ (a private clone of its Overleaf project) and opens it.
# The CV on the site is built and published by .github/workflows/cv.yml, not by this script.
set -e
root="$(cd "$(dirname "$0")/../.." && pwd)"
cv="$root/cv"

if [ ! -d "$cv/.git" ]; then
  echo "No CV source found. Clone the Overleaf project into cv/ at the top of the repo:"
  echo "  git clone <the Git address from Overleaf's menu> cv"
  exit 1
fi

# Keep build files out of the Overleaf project.
grep -qx '.build/' "$cv/.git/info/exclude" 2>/dev/null || echo '.build/' >> "$cv/.git/info/exclude"

if [ -n "$(git -C "$cv" status --porcelain)" ]; then
  echo "cv/ has edits that aren't on Overleaf yet, so this builds them without pulling."
elif ! git -C "$cv" pull --ff-only --quiet; then
  echo "Couldn't pull from Overleaf, so this builds the local copy."
fi

mkdir -p "$cv/.build"
if ! latexmk -pdf -interaction=nonstopmode -halt-on-error -cd -outdir=.build "$cv/main.tex" \
    > "$cv/.build/latexmk.log" 2>&1; then
  echo "The CV didn't build:"
  grep -A3 '^!' "$cv/.build/main.log" || tail -20 "$cv/.build/latexmk.log"
  exit 1
fi

echo "Built cv/.build/main.pdf"
if command -v open > /dev/null 2>&1; then open "$cv/.build/main.pdf"; fi
