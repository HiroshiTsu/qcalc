#!/bin/bash
# The native debug symbols of the engine for Google Play (1.18.3): native-debug-symbols.zip with
# arm64-v8a/libqalcengine.so, the engine of app/jniLibs with its symbol table and the debug information of the
# libraries, so that Android vitals can name the functions of a crash in the engine.
# Upload it in Play Console: App bundle explorer → the version → Downloads → Assets → Native debug symbols.
#
# build-engine.sh links the engine with -s. Linking it again without -s is not enough: zig then builds its own parts
# (libc++, compiler_rt …) for a program that is not stripped, and the code moves by a few bytes. So this script asks
# zig for the exact ld.lld command of the stripped link (ZIG_VERBOSE_LINK=1) and runs that command again without -s:
# the same objects, the same layout. It stops unless the stripped link gives app/jniLibs' engine byte for byte, and
# unless the result has the same loadable segments and sections as it (only the ELF header's place and number of the
# section headers differ). The engine has no GNU build ID (zig links with --build-id=none).
# Or, so that nothing has to be uploaded by hand (2.6.0, L71): python3 tests/release/aab-symbols.py THE.aab OUT/arm64-v8a/libqalcengine.so puts
# the names of the functions into the unsigned bundle, where Google Play looks for them; the app itself is not changed by a byte.
# The sources have to be built in the folder they were shipped from (/home/claude/qalc-android): FLINT has its paths in its messages.
# Usage: ./engine-symbols.sh [out-dir]   (PREFIX=… where build-engine.sh installed the static libraries; prefix by default)
set -euo pipefail
P=$(cd "$(dirname "$0")" && pwd)
PREFIX=${PREFIX:-$P/prefix}
OUT=${1:-$P/build/symbols}
SHIP=$P/app/jniLibs/arm64-v8a/libqalcengine.so
ZIG=$(python3 -c 'import ziglang, os; print(os.path.join(os.path.dirname(ziglang.__file__), "zig"))')
T=$OUT/work
mkdir -p "$OUT/arm64-v8a" "$T"

# 1) the link of build-engine.sh (with -s), with its ld.lld command printed
# (the C++ version as in build-engine.sh, read from it: until 2.6.0 it was written here too, stayed at c++17, and the links differed)
STD=$(sed -n 's/^"$T\/zcxx" -O2 \(-std=[^ ]*\) .*/\1/p' "$P/build-engine.sh"); [ -n "$STD" ] || { echo "no -std in build-engine.sh"; exit 1; }
ZIG_VERBOSE_LINK=1 "$ZIG" c++ -target aarch64-linux-musl -O2 "$STD" -static -I"$PREFIX/include" -I"$PREFIX/include/libxml2" \
  -DQALC_ENGINE_VERSION='"5.13.2"' "$P/bridge/qalc-engine.cc" \
  -L"$PREFIX/lib" -lqalculate -lxml2 -lflint -lmpfr -lgmp -lpthread -lm \
  -Wl,--gc-sections -Wl,-z,max-page-size=16384 -s -o "$T/engine-s" 2> "$T/link.txt"
cmp -s "$T/engine-s" "$SHIP" || { echo "the engine linked again differs from app/jniLibs' (other sources, libraries or zig?)"; exit 1; }

# 2) the same ld.lld command without -s
python3 -I - "$T/link.txt" "$T/engine-s" "$OUT/arm64-v8a/libqalcengine.so" > "$T/link-g.txt" <<'PY'
import sys
line = next(l for l in open(sys.argv[1]) if l.startswith('ld.lld '))
a = line.split()[1:]
assert a.count('-s') == 1 and a[a.index('-o') + 1] == sys.argv[2], 'an unexpected ld.lld command'
a.remove('-s')
a[a.index('-o') + 1] = sys.argv[3]
print('\n'.join(a))
PY
mapfile -t ARGS < "$T/link-g.txt"
"$ZIG" ld.lld "${ARGS[@]}"

# 3) the check: the same loadable bytes and allocated sections as the engine shipped
python3 -I - "$SHIP" "$OUT/arm64-v8a/libqalcengine.so" <<'PY'
import sys, struct
def elf(p):
    b = open(p, 'rb').read()
    assert b[:4] == b'\x7fELF' and b[4] == 2 and b[5] == 1
    phoff, shoff = struct.unpack_from('<QQ', b, 32)
    phes, phn, shes, shn, shstr = struct.unpack_from('<HHHHH', b, 54)
    segs = []
    for i in range(phn):
        t, fl, off, va, pa, fs, ms, al = struct.unpack_from('<IIQQQQQQ', b, phoff + i * phes)
        if t == 1:
            data = bytearray(b[off:off + fs])
            if off == 0:  # the ELF header: e_shoff, e_shnum and e_shstrndx tell where the section headers are
                data[40:48] = bytes(8); data[60:64] = bytes(4)
            segs.append((va, fs, ms, fl, al, bytes(data)))
    names = b[struct.unpack_from('<Q', b, shoff + shstr * shes + 24)[0]:]
    secs = []
    for i in range(shn):
        nm, ty, fl, ad, off, sz = struct.unpack_from('<IIQQQQ', b, shoff + i * shes)
        if fl & 2:
            secs.append((names[nm:names.index(b'\0', nm)].decode(), ty, ad, sz))
    return segs, secs
a, b = elf(sys.argv[1]), elf(sys.argv[2])
if a != b:
    sys.exit('the engine with symbols does not have the loadable bytes of the engine shipped')
print('loadable segments and allocated sections: the same as the engine shipped (%d segments, %d sections)' % (len(a[0]), len(a[1])))
PY

# 4) the zip for Play
(cd "$OUT" && zip -q -9 -X native-debug-symbols.zip arm64-v8a/libqalcengine.so)
ls -l "$OUT/native-debug-symbols.zip" "$OUT/arm64-v8a/libqalcengine.so"
