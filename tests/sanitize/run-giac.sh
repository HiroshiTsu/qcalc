#!/bin/bash
# The sanitizer run of the Giac engine (2.2.1, R1 and T1): the engine built by tests/sanitize/build-giac.sh is given the requests of
# tests/sanitize/giac-requests.py (the rules, the stores refused, the settings of R1, an error and a stop, every name of the list as
# name(0), name(1), name(x), and ((R1-a) name(1, 2), 13 numbers and a list, as giac-store.py GS07); the reports (kept in
# <out>/san.<pid>, as run.sh keeps them) are summarised by summary.py. Giac itself is not
# built with the sanitizers, and some of its functions end the process (DROP, SWAP… on an empty stack: tests/phase1/giac-store.py GS07):
# the run is for comparing the reports of the engine before and after a change (the same requests, the same list), not "none at all".
# (hard_rss_limit_mb: a built-in function that takes all the memory it can is stopped at 2.5 GB, not the other programs.)
# Usage: tests/sanitize/run-giac.sh <engine built with the sanitizers> <out dir> <names file>
set -uo pipefail
P=$(cd "$(dirname "$0")/../.." && pwd)
E=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
O=$(mkdir -p "$2" && cd "$2" && pwd)
N=$(cd "$(dirname "${3:?a names file}")" && pwd)/$(basename "$3")
rm -f "$O"/san.*
cat > "$O/engine.sh" <<W
#!/bin/sh
export ASAN_OPTIONS="detect_leaks=1:detect_stack_use_after_return=1:strict_string_checks=1:check_initialization_order=1:hard_rss_limit_mb=2500"
export UBSAN_OPTIONS="print_stacktrace=1:halt_on_error=0"
export QCALC_GIAC_ANY=1
exec "$E" "\$@" 2>>"$O/san.\$\$"
W
chmod +x "$O/engine.sh"
mkdir -p "$O/run" && cd "$O/run"  # (a function that writes a file writes it here)
echo "=== $(date +%T) requests"
python3 -I "$P/tests/sanitize/giac-requests.py" "$O/engine.sh" "$N" > "$O/requests.jsonl"
echo "=== $(date +%T) summary"
python3 -I "$P/tests/sanitize/summary.py" "$O"
