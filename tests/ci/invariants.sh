#!/bin/bash
# The invariant tests I1 to I4 of stage 0 (handoff/plan/refactor-prevention-221.md §4) with the app's engine: two test servers (the
# engine as it is, and the engine through tests/server/slow_engine.py for I3), the four tests, their logs, the exit status 1 when one
# of them says a new fault or a known case passing (tests/ui/invariants-known.json). In CI (check.yml, the job "invariants") and here.
#   bash tests/ci/invariants.sh [folder of the logs, default /tmp/invariants]
# Needs: node with playwright (NODE_PATH), python3, the engine (app/jniLibs/arm64-v8a) run as it is on arm64 or under qemu-aarch64-static.
set -u
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
OUT=${1:-/tmp/invariants}
mkdir -p "$OUT"
cd "$ROOT"
# the pinned Playwright of tests/ci when it is installed (tests/ci/setup.sh writes only QCALC_CI_VENV to $GITHUB_ENV: its NODE_PATH was its
# own, and in CI each node of this script stopped at once on require('playwright') (12-21, runs of 9b0d99be and 815f20b7), as
# tests/ci/run-group.sh does
if [ -d "$ROOT/tests/ci/node_modules" ]; then export NODE_PATH="$ROOT/tests/ci/node_modules${NODE_PATH:+:$NODE_PATH}"; fi
if ! node -e "require('playwright')" 2>/dev/null; then echo "invariants: node cannot load playwright (NODE_PATH=${NODE_PATH:-}): run tests/ci/setup.sh"; exit 1; fi
P1=${INV_PORT:-8791}; P2=$((P1 + 1))
DEV_HOME=$(mktemp -d) python3 tests/server/dev_server.py "$P1" > "$OUT/server.log" 2>&1 &
S1=$!
DEV_HOME=$(mktemp -d) DEV_QEMU="$ROOT/tests/server/slow_engine.py" python3 tests/server/dev_server.py "$P2" > "$OUT/server-slow.log" 2>&1 &
S2=$!
# ((2.2.1, the review of 12-21 18:26 【４】) a third server with Giac for I1-E5 (RF-1): the app's Giac (app/jniLibs/arm64-v8a) as it is on
# arm64, under qemu-aarch64-static elsewhere; without either, I1-E5 says 未実施 (SKIP)
P3=$((P1 + 2)); S3=; GIAC_BIN="$ROOT/app/jniLibs/arm64-v8a/libgiacengine.so"; GIAC=
if [ -f "$GIAC_BIN" ]; then
  if [ "$(uname -m)" = aarch64 ]; then GIAC="$GIAC_BIN"
  elif command -v qemu-aarch64-static > /dev/null; then GIAC="$OUT/giac-under-qemu.sh"; printf '#!/bin/sh\nexec %s %s "$@"\n' "$(command -v qemu-aarch64-static)" "$GIAC_BIN" > "$GIAC"; chmod +x "$GIAC"; fi
fi
if [ -n "$GIAC" ]; then DEV_HOME=$(mktemp -d) DEV_GIAC="$GIAC" python3 tests/server/dev_server.py "$P3" > "$OUT/server-giac.log" 2>&1 & S3=$!; export GIAC_BASE="http://127.0.0.1:$P3/"; fi
trap 'kill $S1 $S2 $S3 2>/dev/null' EXIT
for p in "$P1" "$P2" ${S3:+"$P3"}; do for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$p/" && break; sleep 1; done; done
# ((K10) INV_VARIANT (de-lima, ja-tokyo, new: tests/ui/lib-invariants.js) is passed on; the logs have its name
V=${INV_VARIANT:+-$INV_VARIANT}
echo "invariants: variant ${INV_VARIANT:-(none)}, Giac ${GIAC:-(none: I1-E5 未実施)}"
fail=0
# ((2.3.2) INV_PART=1/2: every second test, as UI_PART in ui-walk.sh; the job took 2,870 s of its 3,600)
PART=${INV_PART:-1/1}; OF=${PART#*/}; NTH=$((${PART%/*} % OF)); at=0; ran=0
mine() { at=$((at + 1)); [ $((at % OF)) = "$NTH" ] || return 1; ran=$((ran + 1)); began=$SECONDS; }
said() { echo "invariants: $1 $((SECONDS - began)) s"; }
# ((2.2.1, stage 4, K8) and the history file written and read back over every part of the table of a line
# ((2.2.1, R2 of the review of 12-22) and a line with a superscript (bq², ans²) worked out again after an edit
# ((T2, appendix C) and the table of the kinds of characters beside a name, ans and #n: the lexer against the engine
# ((T2b, appendix C) and the lines worked out again with the engine's reading of a kept line (bqub, ansub)
# ((2.2.1, the owner 12-22 08:2x) and the functions of Giac QCalc refuses (GIAC_BASE)
# ((2.2.1, M4-1) and the app's own examples worked out in degrees and in radians: a new phone starts in degrees
# (one test on a line: two branches that each add one do not change the same line)
TESTS=(
  i1-noeffects
  i2-display
  i2-stats
  i4-fresh
  k8-rows
  lexsup221
  lexkinds221
  engineuses221
  giacrefused221
  dsolve221
  giacown221
  degree221
  failed-kept221
  giactext221
  giaclate221
  nextvalue221
  bars221
)
for t in "${TESTS[@]}"; do
  mine || continue
  # (a test that takes its address only as an argument would ask a server that is not there: said here, not as "Error" in its log)
  grep -q "process.env.BASE\|lib-invariants.js\|testrun.cjs" "tests/ui/test-$t.js" || { echo "test-$t.js does not read BASE"; fail=1; continue; }
  BASE="http://127.0.0.1:$P1/" node "tests/ui/test-$t.js" > "$OUT/$t$V.log" 2>&1 || fail=1
  tail -4 "$OUT/$t$V.log"
  grep -m3 -E "Error:|Cannot find|not found" "$OUT/$t$V.log" || true
  said "$t"
done
# ((2.2.1, F-2, part 2) the settings changed all at once: what the statistics, the notes, the converter, the tools, the physics, the table of
# values and the memory show, and what goes on to the next calculation (about 2 minutes, with settings of its own: in one variant only)
if [ -z "$V" ]; then
  if mine; then
    BASE="http://127.0.0.1:$P1/" node tests/ui/test-sweep2-221.js > "$OUT/sweep2-221.log" 2>&1 || fail=1
    tail -4 "$OUT/sweep2-221.log"
    said sweep2-221
  fi
  # ((D-130) and #n of a row of the graphs, the shapes, the solids (2D and 3D), the sections and the statistics is the whole value
  if mine; then
    BASE="http://127.0.0.1:$P1/" node tests/ui/test-fullvalue221.js > "$OUT/fullvalue221.log" 2>&1 || fail=1
    tail -4 "$OUT/fullvalue221.log"
    said fullvalue221
  fi
  if mine; then
    BASE="http://127.0.0.1:$P1/" node tests/ui/test-rest221.js > "$OUT/rest221.log" 2>&1 || fail=1
    tail -4 "$OUT/rest221.log"
    said rest221
  fi
  # ((2.2.1, refactor/calculus-sweep-221) where the variable stands in an expression: every function that takes one by every form (x, t and a long name
  # here, about 3 minutes; the whole of it in the full test)
  if mine; then
    QUICK=1 BASE="http://127.0.0.1:$P1/" node tests/ui/test-calculus-sweep221.js > "$OUT/calculus-sweep221.log" 2>&1 || fail=1
    tail -4 "$OUT/calculus-sweep221.log"
    said calculus-sweep221
  fi
  # ((2.2.1) a letter read as a unit, a constant or a prefix is said, in those functions, the graphs and the table of values
  if mine; then
    BASE="http://127.0.0.1:$P1/" node tests/ui/test-letternotice221.js > "$OUT/letternotice221.log" 2>&1 || fail=1
    tail -4 "$OUT/letternotice221.log"
    said letternotice221
  fi
fi
# ((2.2.1, CA-1 to CA-8) the text for Giac means what the calculation engine reads: about 200 expressions and 2,500 random ones worked out by
# both, and Giac's transforms against their integrals; no page, so in one variant only (about 15 s)
if [ -z "$V" ]; then
  # ((2.2.1, F-2 of appendix F, type S) the values of the graphs, the solids, the shapes, the tanks and the sections with two mixes of the
  # settings (the full sweep, each setting alone, is in the full test); it sets the language and the format itself, so in one variant only
  if mine; then
    SWEEP=short BASE="http://127.0.0.1:$P1/" node tests/ui/test-sweep221.js > "$OUT/sweep221.log" 2>&1 || fail=1
    tail -4 "$OUT/sweep221.log"
    said sweep221
  fi
  QALC_BIN="$ROOT/app/jniLibs/arm64-v8a/libqalcengine.so"; RUN=; [ "$(uname -m)" = aarch64 ] || RUN="$(command -v qemu-aarch64-static) "
  if ! mine; then :
  elif [ -n "$GIAC" ]; then
    for t in engines transforms checks; do
      node "tests/cas-text/$t.cjs" --giac "$GIAC" --engine "${RUN}$QALC_BIN" > "$OUT/cas-text-$t.log" 2>&1 || fail=1
      cut -c1-1500 "$OUT/cas-text-$t.log"
    done
  else echo "cas-text: 未実施 (no Giac)"; fi
fi
if mine; then
BASE="http://127.0.0.1:$P2/" node tests/ui/test-i3-lastwins.js > "$OUT/i3-lastwins$V.log" 2>&1 || fail=1
tail -4 "$OUT/i3-lastwins$V.log"
grep -m3 -E "Error:|Cannot find|not found" "$OUT/i3-lastwins$V.log" || true
said i3-lastwins
fi
[ "$ran" -gt 0 ] || { echo "invariants: nothing was run (INV_PART=$PART)"; fail=1; }
echo "invariants: part $PART, $ran of $at tests"
echo "invariants: exit $fail (logs in $OUT)"
exit $fail
