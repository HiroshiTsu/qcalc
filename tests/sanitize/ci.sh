#!/bin/bash
# The calculation engine built with the sanitizers and run, as one job of the full test (tests/server/run_all.py, SA-qalc-engine; on
# GitHub in the group "sanitize"): build.sh (the libraries from third_party, once in a work folder: about 40 minutes with 2 cores) and
# run.sh. The exit status is run.sh's: 0 only without a report of a memory error or of undefined behaviour.
#   bash tests/sanitize/ci.sh <a folder for the reports>       (QCALC_ASAN_DIR: the work folder of build.sh, kept between runs)
set -uo pipefail
OUT=${1:?a folder for the reports}
cd "$(dirname "$0")/../.."
W=${QCALC_ASAN_DIR:-$(mktemp -d)}
bash tests/sanitize/build.sh "$W" || { echo "FAIL the build with the sanitizers"; exit 1; }
bad=0
bash tests/sanitize/run.sh "$W/qalc-engine-asan" "$OUT" && echo "PASS no memory error, no undefined behaviour" || { echo "FAIL the sanitizers (or the run) found something: $OUT"; bad=1; }
# (2.2.1, D-154: the same entry with random requests, 20 minutes; FUZZ_SECONDS=0: not)
if [ "${FUZZ_SECONDS:-1200}" != 0 ]; then
  bash tests/sanitize/fuzz.sh "$W" "$OUT/fuzz" "${FUZZ_SECONDS:-1200}"; f=$?
  case $f in 0) echo "PASS random requests: nothing found" ;; 1) echo "FAIL random requests: a unit that ends the engine, $OUT/fuzz (crash-*, log.txt)"; bad=1 ;; *) echo "FAIL random requests: it did not run or could not be built (exit $f), nothing is said about the engine: $OUT/fuzz/log.txt"; bad=1 ;; esac
  [ $f = 0 ] || [ -z "${GITHUB_ACTIONS:-}" ] || echo "::error title=random requests::exit $f, crashes $(find "$OUT/fuzz" -maxdepth 1 -name 'crash-*' 2>/dev/null | wc -l), $(tail -n 4 "$OUT/fuzz/log.txt" 2>/dev/null | cut -c1-200 | tr '\n' ' ' | sed 's/%/%25/g')"
  rm -rf "$OUT/fuzz/units" "$OUT/fuzz/new"
fi
exit $bad
