#!/bin/bash
# The sanitizer run of the engine (2.2.0, D-056 【２】): the engine built by tests/sanitize/build.sh with AddressSanitizer and
# UndefinedBehaviorSanitizer is given refcheck's calculations (tests/refcheck, the cases of 2.0.1 and the random ones of its seed) and
# the requests of tests/sanitize/requests.py (every command, the options, requests that are not valid, time limits); the reports of the
# sanitizers (written by them to the engine's error output, kept in <out>/san.<pid> by the wrapper: with both runtimes, their option
# log_path did not send both kinds of report to its file) are summarised by summary.py. Exit 0 only when there is no report of a
# memory error or of undefined behaviour in the engine (the leaks at the end of the process are counted apart: see summary.py).
# (2.3.0) libqalculate is watched too, and the engine must not end by itself at any of the requests.
# Usage: tests/sanitize/run.sh <engine built with the sanitizers> <out dir>
set -uo pipefail
P=$(cd "$(dirname "$0")/../.." && pwd)
E=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
O=$(mkdir -p "$2" && cd "$2" && pwd)
rm -f "$O"/san.*
# (refcheck gives the engine only HOME, PATH and the currency: the options of the sanitizers are set by this wrapper)
cat > "$O/engine.sh" <<W
#!/bin/sh
export ASAN_OPTIONS="detect_leaks=1:detect_stack_use_after_return=1:strict_string_checks=1:check_initialization_order=1"
export UBSAN_OPTIONS="print_stacktrace=1:halt_on_error=0"
exec "$E" "\$@" 2>>"$O/san.\$\$"
W
chmod +x "$O/engine.sh"
# (first, that the sanitizers report here at all: a small program with a heap overflow and a signed overflow, built and run as the
# engine is; its two reports must be found, else the run says nothing)
echo "=== $(date +%T) self-check"
mkdir -p "$O/self" && rm -f "$O/self"/*
printf '#include <cstdlib>\n#include <climits>\nint main(int c, char**) { int *a = (int*) malloc(4 * sizeof(int)); int i = INT_MAX; i += c; a[4] = i; free(a); return 0; }\n' > "$O/self/t.cc"
g++ -O0 -g -fsanitize=address,undefined -fno-omit-frame-pointer "$O/self/t.cc" -o "$O/self/t"
UBSAN_OPTIONS="halt_on_error=0" "$O/self/t" 2> "$O/self/san.out" || true
if ! grep -qs "heap-buffer-overflow" "$O"/self/san.* || ! grep -qs "signed integer overflow" "$O"/self/san.*; then echo "the sanitizers did not report the self-check"; exit 2; fi
echo "=== $(date +%T) requests"
python3 -I "$P/tests/sanitize/requests.py" "$O/engine.sh" > "$O/requests.jsonl"
echo "=== $(date +%T) refcheck"
python3 -I "$P/tests/refcheck/refcheck.py" engine --engine "$O/engine.sh" --out "$O/refcheck" > "$O/refcheck.log" 2>&1
# (2.3.0, NG-433: expressions of a small grammar, equations above all, with a new seed each time; EQUATIONS_SECONDS=0: not)
if [ "${EQUATIONS_SECONDS:-300}" != 0 ]; then
  echo "=== $(date +%T) equations"
  rm -rf "$O/equations"
  node "$P/tests/sanitize/equations.cjs" "$E" "$O/equations" "${EQUATIONS_SECONDS:-300}" ${EQUATIONS_SEED:-}; eq=$?
else eq=0; fi
echo "=== $(date +%T) summary"
python3 -I "$P/tests/sanitize/summary.py" "$O"; sum=$?
[ "$sum" = 0 ] && [ "$eq" = 0 ]
