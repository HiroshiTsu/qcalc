#!/bin/bash
# All the pictures of the store of the given listings, taken from the app itself: 8 of the telephone, 8 of the 7-inch and 8 of the 10-inch tablet, the big picture and the cover of the video.
# Usage: bash store/growth-1226/make.sh <tree of the app> <listing,…|all>      e.g.  git worktree add --detach /tmp/app <commit>; bash make.sh /tmp/app all
# RAW (default /tmp/store-raw): where the screens are kept. SHOOT=no: compose again from the screens of before. PORT (8898). OUT (default final/): where the pictures go,
# e.g. OUT=/tmp/new to look first which pictures of another version are different (compare.py).
# It needs playwright (NODE_PATH) and tests/server/dev_server.py of that tree (with Giac through qemu, as in tests/ci).
set -u; APP=$(cd "$1" && pwd); LIST=$2; HERE=$(cd "$(dirname "$0")" && pwd); RAW=${RAW:-/tmp/store-raw}; OUT=${OUT:-$HERE/final}; PORT=${PORT:-8898}; URL=http://127.0.0.1:$PORT/; mkdir -p "$RAW" "$OUT"; export QCALC=$APP
[ "$LIST" = all ] && LIST=es-419,es-ES,en-GB,pt-BR,de,fr,it,id,ko,zh-TW,en-US,ja
SRV=; if [ "${SHOOT:-yes}" = yes ] && ! curl -s -o /dev/null $URL; then
  printf '#!/bin/sh\nexec qemu-aarch64-static %s/app/jniLibs/arm64-v8a/libgiacengine.so "$@"\n' "$APP" > /tmp/giac-store.sh; chmod +x /tmp/giac-store.sh
  cd "$APP"; DEV_GIAC=/tmp/giac-store.sh DEV_HOME=$(mktemp -d) python3 tests/server/dev_server.py $PORT > /tmp/store-server.log 2>&1 & SRV=$!; trap 'kill $SRV' EXIT; sleep 8; fi
cd "$HERE"; bad=0
for L in ${LIST//,/ }; do echo "== $L $(grep VERSION_NAME= "$APP/version.properties") $(git -C "$APP" rev-parse --short=8 HEAD)"
  if [ "${SHOOT:-yes}" = yes ]; then
    { node shoot-design.cjs $URL $RAW $L sum,inch,conv,again,steps,sell,split; node shoot.cjs $URL $RAW $L g2,g3
      for d in t7 t10; do node shoot-design.cjs $URL $RAW $L steps,sell $d; node shoot-design.cjs $URL $RAW $L sum,conv,again ${d}l; node shoot.cjs $URL $RAW $L g3 $d; done
      for d in phone t7 t10; do node shoot-custom.cjs $URL $RAW $L digits,subnet $d; done; } > $RAW/$L.log 2>&1
    grep -E 'ERROR|Error' $RAW/$L.log && bad=1; fi
  node compose-design.cjs $RAW "$OUT" $L final phone,t7,t10 > $RAW/$L.out && node compose-design.cjs $RAW "$OUT" $L final big >> $RAW/$L.out && node compose-custom.cjs $RAW "$OUT" $L add >> $RAW/$L.out || bad=1
  echo "$(ls "$OUT/$L" | wc -l) pictures (26 are meant)"; done
exit $bad
