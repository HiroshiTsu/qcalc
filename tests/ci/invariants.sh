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
P1=${INV_PORT:-8791}; P2=$((P1 + 1))
DEV_HOME=$(mktemp -d) python3 tests/server/dev_server.py "$P1" > "$OUT/server.log" 2>&1 &
S1=$!
DEV_HOME=$(mktemp -d) DEV_QEMU="$ROOT/tests/server/slow_engine.py" python3 tests/server/dev_server.py "$P2" > "$OUT/server-slow.log" 2>&1 &
S2=$!
trap 'kill $S1 $S2 2>/dev/null' EXIT
for p in "$P1" "$P2"; do for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$p/" && break; sleep 1; done; done
fail=0
for t in i1-noeffects i2-display i4-fresh; do
  BASE="http://127.0.0.1:$P1/" node "tests/ui/test-$t.js" > "$OUT/$t.log" 2>&1 || fail=1
  tail -4 "$OUT/$t.log"
done
BASE="http://127.0.0.1:$P2/" node tests/ui/test-i3-lastwins.js > "$OUT/i3-lastwins.log" 2>&1 || fail=1
tail -4 "$OUT/i3-lastwins.log"
echo "invariants: exit $fail (logs in $OUT)"
exit $fail
