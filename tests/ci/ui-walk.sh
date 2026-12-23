#!/bin/bash
# The page used at random (2.2.1, fix/random-walk-221; QCalc実装5) with the app's engine: what the walks found before (test-walkfix221), and a few
# short walks of tests/ui/test-randomwalk221.js, a few minutes in all. The seeds are always the same, so that a change is not stopped by a fault
# it did not make; more of them by hand:
#   bash tests/ci/ui-walk.sh [folder of the log and the pictures, default /tmp/ui-walk]     RW_SEEDS=1-6 RW_STEPS=25
set -u
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
OUT=${1:-/tmp/ui-walk}
mkdir -p "$OUT"
cd "$ROOT"
if [ -d "$ROOT/tests/ci/node_modules" ]; then export NODE_PATH="$ROOT/tests/ci/node_modules${NODE_PATH:+:$NODE_PATH}"; fi
if ! node -e "require('playwright')" 2>/dev/null; then echo "ui-walk: node cannot load playwright (NODE_PATH=${NODE_PATH:-}): run tests/ci/setup.sh"; exit 1; fi
P=${UI_PORT:-8794}
DEV_HOME=$(mktemp -d) python3 tests/server/dev_server.py "$P" > "$OUT/server.log" 2>&1 &
S=$!
trap 'kill $S 2>/dev/null' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$P/" && break; sleep 1; done
export BASE="http://127.0.0.1:$P/"
code=0
node tests/ui/test-walkfix221.js "$BASE" > "$OUT/walkfix.log" 2>&1 || code=1
cat "$OUT/walkfix.log"
# ((2.2.1, fix/answer-forms-221) what the page makes of an answer in every setting: under a minute)
node tests/ui/test-answerforms221.js "$BASE" > "$OUT/answerforms.log" 2>&1 || code=1
cat "$OUT/answerforms.log"
# ((2.2.1, fix/rounded-refs-221) an approximate answer in the next calculation (NG-97), the function of the table of values (NG-101))
for t in roundedrefs221 tableread221 freshloop221 oneref221 rpnexact221; do node "tests/ui/test-$t.js" "$BASE" > "$OUT/$t.log" 2>&1 || code=1; cat "$OUT/$t.log"; done
node tests/ui/test-randomwalk221.js "$BASE" --seeds "${RW_SEEDS:-1-6}" --steps "${RW_STEPS:-25}" --jobs "${UI_JOBS:-3}" --shots "$OUT/shots" > "$OUT/walk.log" 2>&1 || code=1
cat "$OUT/walk.log"
echo "ui-walk: exit $code (logs and pictures in $OUT)"
exit $code
