#!/bin/bash
# One group of the full test (ci/full-test, D-050): the jobs that tests/ci/plan.py gives to GROUP, run by tests/server/run_all.py.
#
#   bash tests/ci/run-group.sh GROUP OUT [GROUPS]
#
# GROUP is "phase", "engine", "engine-old", "engine-doors", "sanitize", "screens" or "ui-K" (tests/ci/plan.py), OUT a new folder for the results (summary.tsv and logs/ of run_all.py, and
# group.txt, names.txt, env.txt, exit.txt, servers/), GROUPS how many groups share the tests of the page (default 8, as the plan).
# QCALC_CI_NAMES (a file of job names, one a line) runs those jobs instead of the group's: for a short local check.
#
# The app's own engine and Giac (app/jniLibs/arm64-v8a, static arm64 programs) run as they are on an arm64 computer (the arm64 runner
# of GitHub Actions) and under qemu-aarch64-static on another (then the tests that read QCALC_TIME_LIMIT get 240 s). The tests of
# the page need the test server (tests/server/dev_server.py) with Giac, and test-intervalanswer210 two more with the simulated lossy
# engine (tests/server/lossy_engine.py), without and with Giac, test-i3-lastwins one more with the slowed engine (slow_engine.py), test-names220 one with the page and the engine of release/2.1.1. The exit status is run_all.py's: 0 only when every job ran and passed.
set -uo pipefail
GROUP=${1:?GROUP: phase, engine, sanitize, screens or ui-K}
OUT=${2:?OUT: a folder for the results}
GROUPS_N=${3:-8}
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
cd "$ROOT"
mkdir -p "$OUT/servers"
OUT=$(cd "$OUT" && pwd)
echo "$GROUP" > "$OUT/group.txt"
echo 125 > "$OUT/exit.txt"   # (until run_all.py has ended: 125 = it did not end)

# the tools: the pinned Playwright of tests/ci when it is installed (tests/ci/setup.sh), the venv with mpmath when there is one
if [ -d "$ROOT/tests/ci/node_modules" ]; then
  export NODE_PATH="$ROOT/tests/ci/node_modules${NODE_PATH:+:$NODE_PATH}"
fi
export QCALC_NODE_PATH="${NODE_PATH:-}"
if [ -n "${QCALC_CI_VENV:-}" ] && [ -x "$QCALC_CI_VENV/bin/python3" ]; then
  export PATH="$QCALC_CI_VENV/bin:$PATH"
fi
CHROME=$(node -e "process.stdout.write(require('playwright-core').chromium.executablePath())" 2>/dev/null || true)
[ -x "$CHROME" ] || CHROME=""

# Java 21 or newer: the tests of the saved state compile Java (tests/phase3/StateQA.java closes an ExecutorService: Java 19 or newer).
# The runner's own java (first on PATH, and JAVA_HOME) is 17: full-test #1 stopped P3-state at compiling. Take Ubuntu's openjdk-21 that
# tests/ci/setup.sh installs (or QCALC_CI_JAVA_HOME), first on PATH. Without one, a group with the jobs that use Java (the "jav" of
# tests/server/run_all.py) does not run them: it stops here, and they are 未実施.
JAVA_JOBS='^(P1-state|P1-ar|P3-state|P4-measure|SG-state-gen)$'
jmajor() { "$1/bin/javac" -version 2>&1 | sed -n 's/^javac \([0-9][0-9]*\).*/\1/p' | head -1; }
JAVA21=""
for d in "${QCALC_CI_JAVA_HOME:-}" "/usr/lib/jvm/java-21-openjdk-$(dpkg --print-architecture 2>/dev/null)" "${JAVA_HOME:-}"; do
  [ -n "$d" ] && [ -x "$d/bin/java" ] && [ -x "$d/bin/javac" ] || continue
  m=$(jmajor "$d")
  if [ -n "$m" ] && [ "$m" -ge 21 ]; then JAVA21=$d; break; fi
done
if [ -n "$JAVA21" ]; then export JAVA_HOME="$JAVA21" PATH="$JAVA21/bin:$PATH"; fi

# the engine: as it is on arm64, else under qemu
case "$(uname -m)" in
  aarch64|arm64) QEMU="" ;;
  *) QEMU=$(command -v qemu-aarch64-static || command -v qemu-aarch64 || true)
     [ -n "$QEMU" ] || { echo "no qemu-aarch64-static: the arm64 engine cannot run here" | tee "$OUT/env.txt"; exit 3; }
     export QCALC_TIME_LIMIT=${QCALC_TIME_LIMIT:-240} ;;
esac
GIAC_BIN="$ROOT/app/jniLibs/arm64-v8a/libgiacengine.so"
if [ -n "$QEMU" ]; then
  GIAC="$OUT/servers/giac-under-qemu.sh"
  printf '#!/bin/sh\nexec %s %s "$@"\n' "$QEMU" "$GIAC_BIN" > "$GIAC"
  chmod 700 "$GIAC"
else
  GIAC="$GIAC_BIN"
fi

{
  echo "group: $GROUP of phase + $GROUPS_N groups of the page"
  echo "commit: $(git rev-parse HEAD)"
  echo "machine: $(uname -srm)"
  echo "os: $(. /etc/os-release 2>/dev/null && echo "$PRETTY_NAME")"
  echo "engine: app/jniLibs/arm64-v8a/libqalcengine.so $(sha256sum app/jniLibs/arm64-v8a/libqalcengine.so | cut -c1-16)…${QEMU:+ under $QEMU}"
  echo "giac: app/jniLibs/arm64-v8a/libgiacengine.so $(sha256sum "$GIAC_BIN" | cut -c1-16)…${QEMU:+ under $QEMU}"
  echo "python: $(python3 --version 2>&1)  mpmath: $(python3 -c 'import mpmath; print(mpmath.__version__)' 2>&1 | tail -1)"
  echo "node: $(node --version)  playwright: $(node -e "process.stdout.write(require('playwright-core/package.json').version)" 2>&1)"
  echo "chromium: ${CHROME:-(not found)}"
  echo "java: $(java -version 2>&1 | grep -v '^Picked up' | head -1)$([ -n "$JAVA21" ] && echo " ($JAVA21)" || echo " (no Java 21: the jobs that use Java do not run)")"
  echo "fonts: system-ui $(fc-match system-ui 2>&1)  sans-serif $(fc-match sans-serif 2>&1)  monospace $(fc-match monospace 2>&1)"
  echo "QCALC_TIME_LIMIT: ${QCALC_TIME_LIMIT:-(set by each test)}"
} > "$OUT/env.txt"
cat "$OUT/env.txt"

# the names of the jobs
if [ -n "${QCALC_CI_NAMES:-}" ]; then
  cp "$QCALC_CI_NAMES" "$OUT/names.txt"
else
  python3 tests/ci/plan.py --groups "$GROUPS_N" --group "$GROUP" --names-out "$OUT/names.txt" || { echo "the plan failed"; exit 3; }
fi
echo "$(wc -l < "$OUT/names.txt") jobs in this group"
if [ -z "$JAVA21" ] && grep -qE "$JAVA_JOBS" "$OUT/names.txt"; then
  echo "no Java 21 (tests/ci/setup.sh installs it): $(grep -E "$JAVA_JOBS" "$OUT/names.txt" | tr '\n' ' ')need it; the group stops (未実施)" | tee -a "$OUT/env.txt"
  exit 3
fi

PIDS=()
stop() { for p in "${PIDS[@]:-}"; do [ -n "$p" ] && kill "$p" 2>/dev/null; done; wait 2>/dev/null; }
trap stop EXIT
# start a test server: serve PORT NAME [env…]; waits until it answers (up to 120 s)
serve() {
  local port=$1 name=$2; shift 2
  env "$@" DEV_HOME="$(mktemp -d)" python3 tests/server/dev_server.py "$port" > "$OUT/servers/$name.log" 2>&1 &
  PIDS+=($!)
  for i in $(seq 1 120); do
    if python3 -c "import urllib.request,sys; urllib.request.urlopen('http://127.0.0.1:$port/', timeout=2)" 2>/dev/null; then return 0; fi
    sleep 1
  done
  echo "the test server $name (port $port) did not start"; cat "$OUT/servers/$name.log"; return 1
}

ARGS=(--out "$OUT" --names "$OUT/names.txt" --qemu "$QEMU" --limit "${QCALC_CI_LIMIT:-5400}")
[ -n "$CHROME" ] && ARGS+=(--chrome "$CHROME")
# (as root, a local run: tests/phase1/ui.cjs keeps Chromium's sandbox, which does not start as root: run it as QCALC_CI_USER)
[ "$(id -u)" = 0 ] && [ -n "${QCALC_CI_USER:-}" ] && ARGS+=(--user "$QCALC_CI_USER")
if [ "$GROUP" = phase ]; then
  ARGS+=(--only phase)
elif [ "$GROUP" = sanitize ]; then
  ARGS+=(--only sanitize)
elif [ "$GROUP" = screens ]; then
  serve 8787 main || exit 3   # (without Giac, and nothing else running: as tests/ci/ui-audit.sh)
  ARGS+=(--only ui --url http://127.0.0.1:8787/ --jobs 1)
elif [[ "$GROUP" = engine* ]]; then
  serve 8787 main DEV_GIAC="$GIAC" || exit 3
  ARGS+=(--only engine --url http://127.0.0.1:8787/)
else
  serve 8787 main DEV_GIAC="$GIAC" || exit 3
  ARGS+=(--only ui --url http://127.0.0.1:8787/ --giac http://127.0.0.1:8787/ --jobs "${QCALC_CI_JOBS:-2}")
  if grep -qx 'UI-test-intervalanswer210' "$OUT/names.txt"; then
    SIM_ENV=(DEV_QEMU="$ROOT/tests/server/lossy_engine.py")
    [ -n "$QEMU" ] && SIM_ENV+=(LOSSY_QEMU="$QEMU")
    serve 8815 sim "${SIM_ENV[@]}" || exit 3
    serve 8816 simg "${SIM_ENV[@]}" DEV_GIAC="$GIAC" || exit 3
    ARGS+=(--sim http://127.0.0.1:8815/ --simg http://127.0.0.1:8816/)
  fi
  if grep -qx 'UI-test-names220' "$OUT/names.txt"; then
    # (the page and the engine of 2.1.1, out of git: the names must be read as they were)
    BEFORE=$(mktemp -d)
    REV=$(git rev-parse -q --verify origin/release/2.1.1 || git rev-parse -q --verify release/2.1.1) || { echo "release/2.1.1 is not here: test-names220 cannot run"; exit 3; }
    git archive "$REV" app/assets app/jniLibs/arm64-v8a/libqalcengine.so | tar -x -C "$BEFORE" || exit 3
    serve 8788 before DEV_ASSETS="$BEFORE/app/assets" DEV_ENGINE="$BEFORE/app/jniLibs/arm64-v8a/libqalcengine.so" || exit 3
    ARGS+=(--before http://127.0.0.1:8788/)
  fi
  if grep -qx 'UI-test-i3-lastwins' "$OUT/names.txt"; then
    serve 8817 slow DEV_QEMU="$ROOT/tests/server/slow_engine.py" ${QEMU:+SLOW_QEMU="$QEMU"} || exit 3
    ARGS+=(--slow http://127.0.0.1:8817/)
  fi
fi
python3 tests/server/run_all.py "${ARGS[@]}"
code=$?
echo "$code" > "$OUT/exit.txt"
exit "$code"
