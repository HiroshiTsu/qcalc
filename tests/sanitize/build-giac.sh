#!/bin/bash
# A test build of the Giac engine (bridge/giac-engine.cc) with the sanitizers of GCC (2.2.1, R1 and T1 of refactor-prevention-221 appendix
# C: the engine now keeps and puts back the settings and the variables of each request), as tests/sanitize/build.sh makes the calculation
# engine's: for the PC (x86-64, glibc) only. Giac (third_party/giac-geogebra-e6a23b06.tar.xz, the files and definitions of build-giac.sh)
# is built with the system's GCC without sanitizers, -O1 -g, against the GMP and MPFR of build.sh (run it first with the same work
# dir); the engine itself with AddressSanitizer and UndefinedBehaviorSanitizer. (Giac's own code is not looked into: a memory error in it
# is seen only where it reaches the engine's code or the allocator, a free twice for example.) Not for the app (build-giac.sh, zig).
# Usage: tests/sanitize/build-giac.sh <work dir of build.sh> [bridge source] [suffix]   → <work dir>/giac-engine-asan<suffix> (Giac once)
#   (a bridge source and a suffix: the engine of another tree, to compare before and after)
set -euo pipefail
P=$(cd "$(dirname "$0")/../.." && pwd)
W=$(cd "${1:?the work dir of tests/sanitize/build.sh}" && pwd)
BRIDGE=${2:-$P/bridge/giac-engine.cc}
PREFIX=$W/prefix
[ -f "$PREFIX/lib/libmpfr.a" ] && [ -f "$PREFIX/lib/libgmp.a" ] || { echo "no GMP/MPFR in $PREFIX (tests/sanitize/build.sh first)" >&2; exit 1; }
GIAC_COMMIT=e6a23b066e3469e3b67e7288758dad65c84531f6
TARBALL=$P/third_party/giac-geogebra-${GIAC_COMMIT:0:8}.tar.xz
(cd "$P/third_party" && grep " ${TARBALL##*/}\$" SHA256SUMS | sha256sum -c --quiet -) || { echo "the Giac source does not match SHA256SUMS" >&2; exit 1; }
G=$W/giac
mkdir -p "$G"
[ -d "$G/giac-geogebra-${GIAC_COMMIT:0:8}" ] || tar -xJf "$TARBALL" -C "$G"
SRC=$G/giac-geogebra-${GIAC_COMMIT:0:8}/src/giac
OUT=$G/obj-${GIAC_COMMIT:0:8}  # (as build-giac.sh: the objects of each commit in their own folder)
mkdir -p "$OUT"
DEFS="-DHAVE_NO_HOME_DIRECTORY -DGIAC_GGB -DIN_GIAC -DHAVE_LIB_PTHREAD -DGIAC_GENERIC_CONSTANTS -DTIMEOUT -DSIZEOF_VOID_P=8 -DHAVE_LIBMPFR -DVERSION=\"geogebra-${GIAC_COMMIT:0:8}\" -DHAVE_SYS_TIMES_H -DHAVE_UNISTD_H -DHAVE_SYS_TIME_H -DHAVE_SYSCONF"
one() {
  f=$1; b=$(basename "${f%.*}")
  [ -f "$OUT/$b.o" ] && [ "$OUT/$b.o" -nt "$f" ] && return 0
  case "$f" in
    *.c) gcc -O1 -g -w $DEFS -I"$PREFIX/include" -I"$SRC/headers" -c "$f" -o "$OUT/$b.o.part" ;;
    *) g++ -O1 -g -w -fpermissive -std=gnu++11 -fno-strict-aliasing $DEFS -I"$PREFIX/include" -I"$SRC/headers" -c "$f" -o "$OUT/$b.o.part" ;;
  esac
  mv "$OUT/$b.o.part" "$OUT/$b.o"
}
export -f one; export DEFS PREFIX SRC OUT
FILES="alg_ext.cc cocoa.cc csturm.cc derive.cc desolve.cc ezgcd.cc freeglut_stroke_roman.c gauss.cc gausspol.cc gen.cc global.cc help.cc
identificateur.cc ifactor.cc index.cc input_lexer.cc input_parser.cc intg.cc intgab.cc isom.cc lin.cc maple.cc mathml.cc misc.cc modfactor.cc
modpoly.cc moyal.cc opengl.cc pari.cc permu.cc plot.cc plot3d.cc prog.cc quater.cc risch.cc rpn.cc series.cc solve.cc sparse.cc subst.cc
sym2poly.cc symbolic.cc tex.cc threaded.cc ti89.cc tinymt32.cc TmpFGLM.cpp TmpLESystemSolver.cpp unary.cc usual.cc vecteur.cc"
echo "=== $(date +%T) Giac (without sanitizers)"
for f in $FILES; do echo "$SRC/cpp/$f"; done | xargs -P "${JOBS:-1}" -I{} bash -c 'one {}'
echo "=== $(date +%T) engine with AddressSanitizer and UndefinedBehaviorSanitizer"
g++ -O1 -g -std=gnu++11 -fno-strict-aliasing -fsanitize=address,undefined -fno-omit-frame-pointer $DEFS \
  -DGIAC_ENGINE_SOURCE="\"geogebra/giac ${GIAC_COMMIT:0:8}\"" -I"$PREFIX/include" -I"$SRC/headers" -c "$BRIDGE" -o "$G/giac-engine.o"
g++ -fsanitize=address,undefined "$G/giac-engine.o" $(for f in $FILES; do echo "$OUT/$(basename "${f%.*}").o"; done) -L"$PREFIX/lib" -lmpfr -lgmp \
  -lpthread -lm -o "$W/giac-engine-asan${3:-}"
echo "=== $(date +%T) done"
ls -la "$W/giac-engine-asan${3:-}"
