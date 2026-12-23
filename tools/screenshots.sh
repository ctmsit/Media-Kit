#!/usr/bin/env bash
# Render templates/*.html to templates/screenshots/<page>-<theme>.png with headless Chromium.
# Usage: tools/screenshots.sh                      (all pages, both themes)
#        tools/screenshots.sh signin               (one page)
#        BRAND=brightline tools/screenshots.sh whitelabel/site   (white-label page with another brand)
#        LOOK=glass tools/screenshots.sh topbar-nav   (Liquid Glass version, saved as <page>-glass-<theme>.png)
# Needs: chromium (or set CHROME=/path/to/chrome), python3.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/templates/screenshots"
CHROME="${CHROME:-chromium}"
PORT="${PORT:-8765}"
mkdir -p "$OUT"

# Page name and window size (desktop width x height)
declare -A SIZE=(
  [index]=1440x1000
  [topbar-nav]=1440x1000
  [sidebar-nav]=1440x1000
  [signin]=1440x900
  [components]=1440x1000
  [light-dark]=1440x1000
  [mobile]=1440x2000
  [mobile-app]=500x900
  [icons]=1440x1000
  [motion]=1440x1000
  [liquid-glass]=1440x1000
  [email]=1440x1000
  [error]=1440x900
  [walkthrough]=1440x1000
  [accessibility]=1440x1000
  [help]=1440x1000
  [press]=1440x1000
  [chat]=1440x1000
  [email-confirm]=1440x900
  [whitelabel/index]=1440x1000
  [whitelabel/site]=1440x1000
  [whitelabel/portal]=1440x1000
  [whitelabel/signin]=1440x900
)
PAGES=("${@:-${!SIZE[@]}}")

python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$ROOT" >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null' EXIT
sleep 1

PROFILE="$(mktemp -d)"
for page in "${PAGES[@]}"; do
  size="${SIZE[$page]:-1440x1000}"
  for theme in light dark; do
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
      --user-data-dir="$PROFILE" --force-device-scale-factor=1 \
      --window-size="${size/x/,}" --virtual-time-budget=4000 \
      --screenshot="$OUT/${page//\//-}${LOOK:+-$LOOK}-$theme.png" \
      "http://127.0.0.1:$PORT/templates/$page.html?theme=$theme&look=${LOOK:-standard}&shot=1${BRAND:+&brand=$BRAND}" >/dev/null 2>&1
    echo "$OUT/${page//\//-}${LOOK:+-$LOOK}-$theme.png"
  done
done
rm -rf "$PROFILE"
