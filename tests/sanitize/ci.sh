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
bash tests/sanitize/run.sh "$W/qalc-engine-asan" "$OUT" && echo "PASS no memory error, no undefined behaviour" || { echo "FAIL the sanitizers (or the run) found something: $OUT"; exit 1; }
