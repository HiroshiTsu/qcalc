#!/bin/bash
# The pictures of the 4 custom store listings (IT and CAD, en-US and ja): 25 each (8 of the telephone, 8 + 8 of the tablets, the big picture), into final/custom-<it|cad>-<listing>/. After make.sh: some of them are pictures of the main listing.
# Usage: bash store/growth-1226/make-custom.sh <tree of the app> [en-US,ja]      RAW, OUT, PORT, SHOOT=no: as in make.sh
set -u; APP=$(cd "$1" && pwd); LIST=${2:-en-US,ja}; HERE=$(cd "$(dirname "$0")" && pwd); RAW=${RAW:-/tmp/store-raw}; OUT=${OUT:-$HERE/final}; PORT=${PORT:-8898}; URL=http://127.0.0.1:$PORT/; export QCALC=$APP; mkdir -p "$RAW"
SRV=; if [ "${SHOOT:-yes}" = yes ] && ! curl -s -o /dev/null $URL; then
  printf '#!/bin/sh\nexec qemu-aarch64-static %s/app/jniLibs/arm64-v8a/libgiacengine.so "$@"\n' "$APP" > /tmp/giac-store.sh; chmod +x /tmp/giac-store.sh
  cd "$APP"; DEV_GIAC=/tmp/giac-store.sh DEV_HOME=$(mktemp -d) python3 tests/server/dev_server.py $PORT > /tmp/store-server.log 2>&1 & SRV=$!; trap 'kill $SRV' EXIT; sleep 8; fi
cd "$HERE"; bad=0
for L in ${LIST//,/ }; do echo "== custom $L $(grep VERSION_NAME= "$APP/version.properties") $(git -C "$APP" rev-parse --short=8 HEAD)"
  if [ "${SHOOT:-yes}" = yes ]; then for d in phone t7 t10; do node shoot-custom.cjs $URL "$RAW" $L - $d || bad=1; done > "$RAW/custom-$L.log" 2>&1; grep ERROR "$RAW/custom-$L.log" && bad=1; fi
  for k in it cad; do node compose-custom.cjs "$RAW" "$OUT" $L $k > "$RAW/custom-$k-$L.out" 2>&1 || { bad=1; tail -3 "$RAW/custom-$k-$L.out"; }; echo "custom-$k-$L: $(ls "$OUT/custom-$k-$L" | wc -l) pictures (25 are meant)"; done; done
exit $bad
