#!/bin/bash
# The engine's entry with random requests (2.2.1, D-154): libFuzzer, AddressSanitizer and UndefinedBehaviorSanitizer of clang (fuzz-engine.cc). For the PC (x86-64) and the tests only.
# The libraries come from build.sh (its work folder); libqalculate is built once more with clang, watched too (its code decides what an expression runs through).
#   bash tests/sanitize/fuzz.sh <work folder of build.sh> <a folder for what is found> [seconds, 1200]
# Needs clang and its runtime (libclang-rt). What is found: crash-*, the unit that ended it (the first byte: what was asked; then the text), and its report in log.txt; run again with
#   <work folder>/fuzz-engine <unit>
# slow/: calculations that the engine could not stop 3 seconds after their time (it is started again by design; to be looked at, no fault of memory).
# Exit code: 0 nothing found, 1 something found, 2 it did not run.
set -uo pipefail
P=$(cd "$(dirname "$0")/../.." && pwd)
W=$(cd "${1:?the work folder of build.sh}" && pwd)
O=$(mkdir -p "${2:?a folder for what is found}" && cd "$2" && pwd)
T=${3:-1200}
PREFIX=$W/prefix
[ -f "$PREFIX/lib/libqalculate.a" ] || { echo "no libraries in $W (tests/sanitize/build.sh first)"; exit 2; }
SAN="-fsanitize=address,undefined -fno-sanitize-recover=undefined -fno-omit-frame-pointer"
if [ ! -f "$W/fuzz-prefix/lib/libqalculate.a" ]; then
  echo "=== $(date +%T) libqalculate with clang"
  rm -rf "$W/build/lq-fuzz" && mkdir -p "$W/build/lq-fuzz" && cd "$W/build/lq-fuzz" || exit 2
  export PKG_CONFIG_LIBDIR=$PREFIX/lib/pkgconfig PKG_CONFIG_PATH=$PREFIX/lib/pkgconfig
  CC=clang CXX=clang++ CFLAGS="-O1 -g -fsanitize=fuzzer-no-link,address -fno-omit-frame-pointer" CXXFLAGS="-O1 -g -fsanitize=fuzzer-no-link,address -fno-omit-frame-pointer" CPPFLAGS="-I$PREFIX/include -DQALC_USE_ARB" LDFLAGS="-L$PREFIX/lib" \
    "$W/src/libqalculate-5.13.2/configure" --prefix="$W/fuzz-prefix" --enable-static --disable-shared --enable-compiled-definitions --disable-insecure --without-libcurl --without-icu --without-gnuplot-call --with-readline=no --disable-nls > configure.log 2>&1 || { tail -20 configure.log; exit 2; }
  export ASAN_OPTIONS=detect_leaks=0
  make -C data > make.log 2>&1 && make -j"$(nproc)" -C libqalculate >> make.log 2>&1 && make -C libqalculate install > install.log 2>&1 || { tail -40 make.log; exit 2; }
fi
echo "=== $(date +%T) the engine"
clang++ -O1 -g -std=c++23 -fsanitize=fuzzer $SAN -I"$W/fuzz-prefix/include" -I"$PREFIX/include" -I"$PREFIX/include/libxml2" -DQALC_ENGINE_VERSION='"5.13.2"' "$P/tests/sanitize/fuzz-engine.cc" \
  "$W/fuzz-prefix/lib/libqalculate.a" -L"$PREFIX/lib" -lxml2 -lflint -lmpfr -lgmp -lpthread -lm -o "$W/fuzz-engine" || exit 2
node "$P/tests/sanitize/fuzz-seeds.cjs" "$O/units" "$O/words.dict" || exit 2
mkdir -p "$O/slow" "$O/new"
export FUZZ_SLOW=$O/slow ASAN_OPTIONS="detect_leaks=0:allocator_may_return_null=0:handle_abort=1:detect_stack_use_after_return=0" UBSAN_OPTIONS="print_stacktrace=1"
cd "$O" || exit 2
echo "=== $(date +%T) $T seconds"
# (a calculation that takes all the memory or a minute is stopped by the limits of the app in the app: not a fault here)
"$W/fuzz-engine" -fork="$(nproc)" -ignore_ooms=1 -ignore_timeouts=1 -ignore_crashes=1 -rss_limit_mb=2600 -timeout=20 -max_len=400 -max_total_time="$T" -dict=words.dict -artifact_prefix="$O/" new units > log.txt 2>&1
tail -3 log.txt | cut -c1-300
n=$(find "$O" -maxdepth 1 -name 'crash-*' | wc -l)
echo "=== $(date +%T) crashes: $n, not stopped in time: $(find slow -type f | wc -l), ooms: $(find "$O" -maxdepth 1 -name 'oom-*' | wc -l), new units: $(find new -type f | wc -l)"
grep -aE "SUMMARY|runtime error|no reply that can be read" log.txt | sort | uniq -c | sort -rn | head -30 | cut -c1-240
# (on GitHub: each unit found and its report as an annotation, read where the files of the run cannot be)
if [ -n "${GITHUB_ACTIONS:-}" ]; then
  for f in $(find "$O" -maxdepth 1 -name 'crash-*' | head -8); do
    FUZZ_SLOW= timeout 60 "$W/fuzz-engine" "$f" > one.txt 2>&1
    echo "::error title=fuzz-engine $(basename "$f" | cut -c1-20)::unit (base64): $(base64 -w0 "$f" | cut -c1-900)%0A$(grep -aE 'SUMMARY|runtime error|ERROR:|^ +#[0-9] ' one.txt | head -14 | cut -c1-220 | sed ':a;N;$!ba;s/%/%25/g;s/\n/%0A/g')"
  done
fi
grep -qE '^#[0-9]+: cov' log.txt || { echo "it did not run"; tail -20 log.txt | cut -c1-300; exit 2; }
[ "$n" = 0 ]
