#!/bin/bash
# The measures of the screens (tests/ui/test-uiaudit221.js: wide, cut, shortened, over each other, 48 px, 4.5:1, a name) with the app's
# engine. In CI (check.yml, the job "ui", in two parts: UI_PART=1/2, 2/2) and here.
#   bash tests/ci/ui-audit.sh [folder of the log and the pictures, default /tmp/ui-audit]
set -u
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
OUT=${1:-/tmp/ui-audit}
mkdir -p "$OUT"
cd "$ROOT"
if [ -d "$ROOT/tests/ci/node_modules" ]; then export NODE_PATH="$ROOT/tests/ci/node_modules${NODE_PATH:+:$NODE_PATH}"; fi
if ! node -e "require('playwright')" 2>/dev/null; then echo "ui-audit: node cannot load playwright (NODE_PATH=${NODE_PATH:-}): run tests/ci/setup.sh"; exit 1; fi
P=${UI_PORT:-8795}
DEV_HOME=$(mktemp -d) python3 tests/server/dev_server.py "$P" > "$OUT/server.log" 2>&1 &
S=$!
trap 'kill $S 2>/dev/null' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$P/" && break; sleep 1; done
BASE="http://127.0.0.1:$P/" node tests/ui/test-uiaudit221.js --shots "$OUT/shots" > "$OUT/ui-audit.log" 2>&1
code=$?
cat "$OUT/ui-audit.log"
# ((2.3.0, NG-236) what is chosen looks chosen in every theme: the styles alone, a few seconds, in the first part)
case "${UI_PART:-1/1}" in 1/*) node tests/ui/test-chosen230.js || code=1 ;; esac
echo "ui-audit: exit $code (log and pictures in $OUT)"
exit $code
