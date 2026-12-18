#!/usr/bin/env bash
# Check that every place that holds the media kit version agrees: VERSION, README.md, CHANGELOG.md, templates/assets/ctms.js.
set -euo pipefail
cd "$(dirname "$0")/.."
v="$(tr -d '[:space:]' < VERSION)"
fail=0
grep -q "^\*\*Version:\*\* $v " README.md || { echo "README.md: Version line is not $v"; fail=1; }
grep -q "^## $v " CHANGELOG.md || { echo "CHANGELOG.md: no section for $v"; fail=1; }
grep -q "var KIT_VERSION = '$v';" templates/assets/ctms.js || { echo "templates/assets/ctms.js: KIT_VERSION is not $v"; fail=1; }
stale=$(grep -rlE 'assets/ctms\.(css|js)("|\?v=)' templates --include=*.html | xargs grep -LE "assets/ctms\.(css|js)\?v=$v\"" || true)
[ -z "$stale" ] || { echo "Asset links without ?v=$v: $stale"; fail=1; }
[ "$fail" = 0 ] && echo "Version $v is consistent."
exit "$fail"
