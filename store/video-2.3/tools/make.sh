#!/bin/bash
# Everything of the long videos with one command: the test server, the screens, the captions, the video, the subtitles, the text for YouTube, the checks (numbers, spelling).
#   bash store/video-2.3/tools/make.sh <tree of the app> [work folder] [listing …]        (all eleven listings where none is given)
# Needs: node with Playwright (NODE_PATH, or <tree>/tests/ci/node_modules), python3 with opencv, numpy and phunspell, ffmpeg, qemu-aarch64-static.
# RATES=<time of the rates that come with the app> (0:00 UTC of the day in app/assets/rates/rates.json, where serve.py puts them), PORT (8791), SKIP=1: do not film again what is in the work folder. SCENES=d4,d6: film only these again.
# It writes <listing>/video-long.mp4, overview-long.jpg, subtitles.srt, youtube.md, answers.json. A listing that fails is not copied, is named at the end, and the command ends with 1.
set -o pipefail
TREE=$(cd "$1" && pwd) || exit 2; WORK=${2:-/tmp/qcalc-video}; shift; shift; T=$(cd "$(dirname "$0")" && pwd); OUTD=$(dirname "$T"); PORT=${PORT:-8791}; export RATES=${RATES:-$(sed -n 's/.*"date": *"\([0-9-]*\)".*/\1/p' "$TREE/app/assets/rates/rates.json" | head -1)T00:00:00Z}
LIST=${*:-es-419 es-ES en-US ja pt-BR de fr it id ko zh-TW}; mkdir -p "$WORK"
export QCALC=$TREE NODE_PATH=${NODE_PATH:-$TREE/tests/ci/node_modules}; VER=$(sed -n 's/^VERSION_NAME=//p' "$TREE/version.properties")
Q=$(command -v qemu-aarch64-static); printf '#!/bin/sh\nexec %s %s "$@"\n' "$Q" "$TREE/app/jniLibs/arm64-v8a/libgiacengine.so" > "$WORK/giac.sh"; chmod +x "$WORK/giac.sh"
if [ -z "$SKIP" ]; then (cd "$TREE" && DEV_QEMU=$Q DEV_GIAC=$WORK/giac.sh DEV_HOME=$(mktemp -d) exec python3 "$T/serve.py" "$TREE" "$PORT") > "$WORK/server.log" 2>&1 & SRV=$!; trap 'kill $SRV 2>/dev/null' EXIT; sleep 4; kill -0 $SRV || { cat "$WORK/server.log"; exit 2; }; fi
declare -A DIC=([es-419]=es_MX [es-ES]=es_ES [en-US]=en_US [pt-BR]=pt_BR [de]=de_DE [fr]=fr_FR [it]=it_IT [id]=id_ID [ko]=ko_KR); FAIL=
one() { local l=$1 L=$WORK/$1-long
  if [ -z "$SKIP" ]; then [ -n "$SCENES" ] || rm -rf "${WORK:?}/$l"; node "$T/record.cjs" "http://127.0.0.1:$PORT/" "$WORK" "$l" "${SCENES:-open,work,school,steps,easy,history,units,cards,d1,d2,d3,d4,d5,d6,d7,d8$(node -p "require('$T/more.cjs')['$l'].long ? ',d9,d10,d11,d12,d13,d14' : ''")}" || return 1; fi
  node "$T/check.cjs" "$WORK" "$l" && node "$T/captions.cjs" "$WORK" "$l" && python3 "$T/compose.py" "$WORK" "$l" "$L.mp4" long && node "$T/srt.cjs" "$L-times.json" "$l" "$WORK/$l.srt" && node "$T/youtube.cjs" "$L-times.json" "$l" "$VER" "$RATES" "$WORK/$l-youtube.md" || return 1
  if [ -n "${DIC[$l]}" ]; then python3 "$T/spell.py" "$l" "${DIC[$l]}" "$WORK/$l.srt" "$WORK/$l-youtube.md" || return 1; else echo "$l: no dictionary of words for this language, read by eye"; fi
  mkdir -p "$OUTD/$l"; cp "$L.mp4" "$OUTD/$l/video-long.mp4"; cp "$L-overview.jpg" "$OUTD/$l/overview-long.jpg"; cp "$WORK/$l.srt" "$OUTD/$l/subtitles.srt"; cp "$WORK/$l-youtube.md" "$OUTD/$l/youtube.md"; cp "$WORK/$l/answers.json" "$OUTD/$l/"; }
for l in $LIST; do one "$l" > "$WORK/$l.log" 2>&1 && echo "OK $l $(date +%T) $(stat -c %s "$OUTD/$l/video-long.mp4")" || { FAIL="$FAIL $l"; echo "FAILED $l (see $WORK/$l.log)"; tail -3 "$WORK/$l.log"; }; grep -h NOTE "$WORK/$l.log"; done
[ -z "$FAIL" ] || { echo "NOT DONE:$FAIL"; exit 1; }
