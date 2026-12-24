#!/bin/bash
# Every screen on another size: as when it is opened there (tests/ui/test-staleshape222.js; 2.2.2, NG-150, NG-151, NG-152, NG-846), with the app's
# engine. In CI (check.yml, the job "shape", in three parts: UI_PART=1/3 …) and here.
#   bash tests/ci/ui-shape.sh [folder of the log, default /tmp/ui-shape]
set -u
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
OUT=${1:-/tmp/ui-shape}
mkdir -p "$OUT"
cd "$ROOT"
if [ -d "$ROOT/tests/ci/node_modules" ]; then export NODE_PATH="$ROOT/tests/ci/node_modules${NODE_PATH:+:$NODE_PATH}"; fi
if ! node -e "require('playwright')" 2>/dev/null; then echo "ui-shape: node cannot load playwright (NODE_PATH=${NODE_PATH:-}): run tests/ci/setup.sh"; exit 1; fi
P=${UI_PORT:-8797}
DEV_HOME=$(mktemp -d) python3 tests/server/dev_server.py "$P" > "$OUT/server.log" 2>&1 &
S=$!
trap 'kill $S 2>/dev/null' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$P/" && break; sleep 1; done
BASE="http://127.0.0.1:$P/" node tests/ui/test-staleshape222.js > "$OUT/ui-shape.log" 2>&1
code=$?
cat "$OUT/ui-shape.log"
echo "ui-shape: exit $code (log and pictures in $OUT)"
exit $code
