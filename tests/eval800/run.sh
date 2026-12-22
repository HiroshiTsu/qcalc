#!/bin/bash
# The 800 problems for development (and the 3 of 2.2.0) through the page, and their answers against the ones marked (check.py). Part of
# the full test (tests/server/run_all.py, the job EN-eval800); the 200 problems kept for the evaluation are not here and not read.
#   bash tests/eval800/run.sh <the test server with Giac> <a folder for the answers>
set -uo pipefail
URL=${1:?the test server, with Giac}
OUT=${2:?a folder for the answers}
cd "$(dirname "$0")/../.."
mkdir -p "$OUT"
python3 -I - "$OUT/problems.json" <<'P' || exit 1
import json, sys
d = 'handoff/reviews/problems/'
json.dump([p for f in ('development-800.json', 'development-extra-220.json') for p in (dict(q, qcalc_candidate=q.get('qcalc_candidate') or q['args'][0]) if f.endswith('220.json') else q
           for q in json.load(open(d + f, encoding='utf-8')))], open(sys.argv[1], 'w', encoding='utf-8'), ensure_ascii=False)
P
node tests/eval800/run-eval.js --url "$URL" --problems "$OUT/problems.json" --candidates tests/eval800/other-candidates.json --out "$OUT/run.json" || exit 1
python3 -I tests/eval800/check.py "$OUT/run.json"
