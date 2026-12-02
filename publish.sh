#!/usr/bin/env bash
#
# Publishes this portfolio to GitHub as a repository named minhaj224ict
# and turns on GitHub Pages.
#
# Usage:
#   ./publish.sh <github-username>
#
# Example:
#   ./publish.sh minhaj224ict
#
# Requires: git, and a GitHub account with push access (HTTPS + credentials
# or SSH already configured on this machine).

set -euo pipefail

# Default account for this project. Override by passing a username:
#   ./publish.sh some-other-user
USERNAME="${1:-osamabinepstien911}"
REPO="minhaj224ict"
BRANCH="main"

if [ -z "$USERNAME" ]; then
  echo "Usage: ./publish.sh <github-username>"
  exit 1
fi

REMOTE="https://github.com/$USERNAME/$REPO.git"
PAGES_URL="https://$USERNAME.github.io/$REPO/"

echo "→ Repository : $REMOTE"
echo "→ Live at    : $PAGES_URL"
echo

# 1. Point the metadata at the real Pages URL
node - "$USERNAME" <<'NODE'
const fs = require("fs");
const user = process.argv[2];
const url = `https://${user}.github.io/minhaj224ict/`;
let html = fs.readFileSync("index.html", "utf8");
html = html.replace(
  /https:\/\/[^"']+\.github\.io\/[^"']*/g,
  url,
);
fs.writeFileSync("index.html", html);
console.log("   updated canonical / Open Graph URLs →", url);
NODE

# 2. Verify the production build before publishing anything
echo "→ Building…"
npm run build

# 3. Commit and push
git init -b "$BRANCH" 2>/dev/null || git checkout "$BRANCH"
git add .
if git diff --cached --quiet; then
  echo "→ Nothing new to commit."
else
  git commit -m "minhaj224ict: MD Minhaj personal portfolio"
fi

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REMOTE"
else
  git remote add origin "$REMOTE"
fi

git push -u origin "$BRANCH"

echo
echo "✓ Pushed to $REMOTE"
echo
echo "Last step (one time, in the browser):"
echo "  1. Open $REMOTE/settings/pages"
echo "  2. Under 'Build and deployment' set Source → GitHub Actions"
echo "  3. Re-run the deploy workflow (Actions → Deploy to GitHub Pages → Run workflow)"
echo
echo "Your site will be live at $PAGES_URL"
