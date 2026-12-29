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
  # The answer must be the same character by character, and so must ans. "input" of ans (√(2), for inserting it) is looked for by the engine for 400 ms only
  # (exact_again of qalc-engine.cc): on a busy computer it is the digits instead, now and then, in any version: said, and not a difference (2.3.1)
  cmp <(head -n 1 base.out) <(head -n 1 current.out)
  python3 - <<'PY'
import json
a, b = (json.loads(open(f).read().splitlines()[1]) for f in ('base.out', 'current.out'))
x, y = a.pop('input', ''), b.pop('input', '')
assert a == b, 'ans is another one'
if x != y:
    assert '√(2)' in (x, y) and '1.41421356' in x + y, 'the text of ans is another one'
    print('NOTE the exact form of ans was not found in time by one of them')
PY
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
