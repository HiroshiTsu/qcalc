#!/bin/bash
# Usage: [BASE=<commit of the version before>] bash tests/phase4/precision.sh [qemu-aarch64]
set -euo pipefail
d=$(mktemp -d)
trap 'rm -rf "$d"' EXIT
engine=app/jniLibs/arm64-v8a/libqalcengine.so
git show "${BASE:-a4a20f2}:$engine" > "$d/base"
cp "$engine" "$d/current"
cd "$d"
chmod 700 base current
sha256sum base current
echo '{"id":1,"cmd":"calc","expr":"sqrt(2)","opts":{"precision":200000},"max_chars":1000000,"timeout":180000,"store":true}' > request
for i in 1 2 3; do
  for v in base current; do
    mkdir "$v-$i"
    HOME="$d/$v-$i" /usr/bin/time -f "$v elapsed=%e cpu=%U+%S peak_KiB=%M" "$@" "./$v" < request > "$v.out"
  done
  cmp base.out current.out
done
python3 - <<'PY'
import json, math, sys
if hasattr(sys, 'set_int_max_str_digits'):
    sys.set_int_max_str_digits(210000)
value = str((math.isqrt(2 * 10**400000) + 5)//10)
with open('base.out') as f:
    reply = json.loads(f.readline())
if not reply['ok'] or reply['result'] != (value[0]+'.'+value[1:]).rstrip('0'):
    raise ValueError('sqrt(2) mismatch')
print('PASS 200000 digits')
PY
