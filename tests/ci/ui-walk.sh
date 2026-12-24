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
# (a second server with the app's Giac, as in invariants.sh, for the tests that ask it: test-oneref221.js, OR02)
G=$((P + 1)); SG=; GIAC_BIN="$ROOT/app/jniLibs/arm64-v8a/libgiacengine.so"; GIAC=; GBASE="http://127.0.0.1:$P/"
if [ "$(uname -m)" = aarch64 ]; then GIAC="$GIAC_BIN"
elif command -v qemu-aarch64-static > /dev/null; then GIAC="$OUT/giac-under-qemu.sh"; printf '#!/bin/sh\nexec %s %s "$@"\n' "$(command -v qemu-aarch64-static)" "$GIAC_BIN" > "$GIAC"; chmod +x "$GIAC"; fi
if [ -n "$GIAC" ]; then DEV_HOME=$(mktemp -d) DEV_GIAC="$GIAC" python3 tests/server/dev_server.py "$G" > "$OUT/server-giac.log" 2>&1 & SG=$!; GBASE="http://127.0.0.1:$G/"; fi
trap 'kill $S $SG 2>/dev/null' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$P/" && break; sleep 1; done
export BASE="http://127.0.0.1:$P/"
code=0
node tests/ui/test-walkfix221.js "$BASE" > "$OUT/walkfix.log" 2>&1 || code=1
cat "$OUT/walkfix.log"
# ((2.2.1, fix/answer-forms-221) what the page makes of an answer in every setting: under a minute)
node tests/ui/test-answerforms221.js "$BASE" > "$OUT/answerforms.log" 2>&1 || code=1
cat "$OUT/answerforms.log"
# ((2.2.1, fix/rounded-refs-221) an approximate answer in the next calculation (NG-97), the function of the table of values (NG-101))
for t in roundedrefs221 tableread221 freshloop221 rpnexact221; do node "tests/ui/test-$t.js" "$BASE" > "$OUT/$t.log" 2>&1 || code=1; cat "$OUT/$t.log"; done
# ((2.2.1, fix/field-221, NG-150) the place of the expression on a low screen, and walked at random)
for t in lowscreen221 entrywalk221 shadow3d230 textbook222 modetap230 boxtap230 lowkeys230 deletekey230 caretsight230 listing230 histgrip230 kbinput230 rpnwalk230 fastkeys230 textbookback230 largetouch230; do node "tests/ui/test-$t.js" "$BASE" > "$OUT/$t.log" 2>&1 || code=1; cat "$OUT/$t.log"; done
# ((2.3.0) the same on the screens Simple, Functions and Convert, and with "Paste" offered)
node tests/ui/test-lowscreen230.js "$BASE" > "$OUT/lowscreen230.log" 2>&1 || code=1; cat "$OUT/lowscreen230.log"
node tests/ui/test-entrywalk230.js "$BASE" --seeds 1-3 > "$OUT/entrywalk230.log" 2>&1 || code=1; cat "$OUT/entrywalk230.log"
for i in $(seq 1 60); do curl -s -o /dev/null "$GBASE" && break; sleep 1; done
# (walklast221, WL05: the integral of sin(x)/x is worked out by Giac)
for t in oneref221 walklast221; do BASE="$GBASE" node "tests/ui/test-$t.js" "$GBASE" > "$OUT/$t.log" 2>&1 || code=1; cat "$OUT/$t.log"; done
# (names given by the user, used, saved, given again, with starts between; NG-625, NG-626)
BASE="$BASE" node tests/ui/test-namewalk221.js --seeds 1-4 --steps 30 --jobs "${UI_JOBS:-3}" > "$OUT/names.log" 2>&1 || code=1; cat "$OUT/names.log"
# ((2.3.0, feature/aria-230) what a screen reader is given on the main screens: names, the language, tests/ui/aria/*.yml; NG-630 …)
LANGS=ja,en node tests/ui/test-aria230.js > "$OUT/aria.log" 2>&1 || code=1; cat "$OUT/aria.log"
# (one tap on a line of the history acts on one line, NG-360)
node tests/ui/test-onetap230.js "$BASE" > "$OUT/onetap230.log" 2>&1 || code=1; cat "$OUT/onetap230.log"
# (the user's names beside the units: conversions and tools, NG-361, NG-362, NG-364)
node tests/ui/test-ownunits230.js "$BASE" > "$OUT/ownunits230.log" 2>&1 || code=1; cat "$OUT/ownunits230.log"
# (a variable with the name of a unit kept, and told in 2 m/s, NG-366, NG-369)
node tests/ui/test-keepdef230.js "$BASE" > "$OUT/keepdef230.log" 2>&1 || code=1; cat "$OUT/keepdef230.log"
node tests/ui/test-goeson230.js "$BASE" > "$OUT/goeson230.log" 2>&1 || code=1; cat "$OUT/goeson230.log"
node tests/ui/test-datadefs230.js > "$OUT/datadefs230.log" 2>&1 || code=1; cat "$OUT/datadefs230.log"
node tests/ui/test-randomwalk221.js "$BASE" --seeds "${RW_SEEDS:-1-6}" --steps "${RW_STEPS:-25}" --jobs "${UI_JOBS:-3}" --shots "$OUT/shots" > "$OUT/walk.log" 2>&1 || code=1
cat "$OUT/walk.log"
echo "ui-walk: exit $code (logs and pictures in $OUT)"
exit $code
