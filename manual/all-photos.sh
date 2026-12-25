#!/bin/bash
# All the pictures of the user manual again, in ten languages, with one command (2.3.0, docs/230): the photos (shots.js), those of the Pro sheet (pro-photos.js), the web version and
# the one in the app (build.py), the PDFs (pdf.py), and a check of all of it. The page is that of this tree, on test servers of its own (JOBS languages side by side).
#   manual/all-photos.sh             writes into docs/manual and app/assets/pro
#   OUT=/tmp/x manual/all-photos.sh  a try: photos, Pro photos and contact sheets go to that folder, the tree stays as it is (no build.py, no PDFs)
# Also: LANGS=ja,de  PHOTOS=modes,main (only these are taken again; the others stay, and the rest is made and checked as always; about 14 minutes for all on 2 processors, 4 jobs)  JOBS=4  PORT=8790 (the first of JOBS ports)  CHROME=/path (for the PDFs)
# A photo that was not taken as meant is taken once more; then it is an error. Exit code 0: every photo that manual/src asks for is there, taken in this run, and the PDFs have the version of
# version.properties. Look at the contact sheets (one for a language) afterwards: that a photo shows the right thing is for eyes.
set -u
cd "$(dirname "$0")/.." || exit 2
ROOT=$PWD; TRY=${OUT:-}; IMG=${TRY:-$ROOT/docs/manual}; L=${LANGS:-ja,en,de,es,fr,ko,zh-TW,it,pt-BR,id}; JOBS=${JOBS:-4}; PHOTOS=${PHOTOS:-}; PORT=${PORT:-8790}
WORK=$(mktemp -d); STAMP=$WORK/start; touch "$STAMP"; SERVERS=(); bad=0
trap 'kill "${SERVERS[@]}" 2>/dev/null' EXIT
node -e "require('playwright')" || { echo 'ERROR Playwright is not found (NODE_PATH)'; exit 2; }
for ((i = 0; i < JOBS; i++)); do
  DEV_HOME=$(mktemp -d) python3 tests/server/dev_server.py $((PORT + i)) > "$WORK/server$i.log" 2>&1 & SERVERS+=($!)
done
for ((i = 0; i < JOBS; i++)); do
  for ((k = 0; k < 60; k++)); do curl -sf -o /dev/null "http://127.0.0.1:$((PORT + i))/" && break; sleep 0.5; done
  # (another program on the port: its page would be in the photos)
  kill -0 "${SERVERS[$i]}" 2>/dev/null && [ $k -lt 60 ] || { echo "ERROR no server on port $((PORT + i))"; cat "$WORK/server$i.log"; exit 2; }
done
IFS=, read -ra ALL <<< "$L"
one() {  # one <worker>: every JOBS-th language, on the server of the worker
  for ((n = $1; n < ${#ALL[@]}; n += JOBS)); do
    local lang=${ALL[$n]} base=http://127.0.0.1:$((PORT + $1))/ log=$WORK/${ALL[$n]}.log
    SHOTS_OUT=$IMG node manual/shots.js "$base" "$lang" $PHOTOS > "$log" 2>&1
    local again; again=$(awk '$3 == "ERROR" { printf "%s%s", c, $2; c = "," }' "$log")
    [ -n "$again" ] && { echo "$lang again: $again"; SHOTS_OUT=$IMG node manual/shots.js "$base" "$lang" "$again" > "$log.2" 2>&1; grep ERROR "$log.2"; }
    echo "$lang done, $((SECONDS)) s"
  done
}
W=(); for ((i = 0; i < JOBS; i++)); do one $i & W+=($!); done; wait "${W[@]}"
for lang in "${ALL[@]}"; do
  for p in $(sed -n 's/^:shot: \([a-z0-9]*\) .*/\1/p' "manual/src/$lang.txt"); do
    f=$IMG/$lang/img/$p.jpg; [ -s "$f" ] && { [ "$f" -nt "$STAMP" ] || [[ -n $PHOTOS && ",$PHOTOS," != *",$p,"* ]]; } || { echo "ERROR $lang: no new photo $p"; bad=1; }
  done
  command -v montage > /dev/null && { mkdir -p "$WORK/sheets"; montage "$IMG/$lang/img/"*.jpg -tile 6x -geometry 270x540+4+4 -label '%t' "$WORK/sheets/$lang.jpg"; }
done
if [ $bad = 0 ]; then
  if [ -n "$TRY" ]; then SHOTS_OUT=$IMG PRO_OUT=$TRY/pro node manual/pro-photos.js "$L" || bad=1
  else
    node manual/pro-photos.js "$L" && python3 manual/build.py && python3 manual/pdf.py "$L" || bad=1
    V=$(sed -n 's/^VERSION_NAME=//p' version.properties)
    for lang in "${ALL[@]}"; do
      f=docs/manual/$lang/QCalc-manual-$lang.pdf
      [ "$f" -nt "$STAMP" ] || { echo "ERROR $lang: no new PDF"; bad=1; continue; }
      command -v pdftotext > /dev/null && { pdftotext -l 3 "$f" - | grep -qF "$V" || { echo "ERROR $lang: the PDF does not say $V"; bad=1; }; echo "$lang $(pdfinfo "$f" | awk '/^Pages/ { print $2 }') pages, $(pdfimages -list "$f" | tail -n +3 | wc -l) pictures"; }
    done
  fi
fi
[ -n "$TRY" ] && [ -d "$WORK/sheets" ] && cp -r "$WORK/sheets" "$TRY/"
echo "contact sheets: ${TRY:-$WORK}/sheets   logs: $WORK   $SECONDS s   $([ $bad = 0 ] && echo OK || echo FAILED)"
exit $bad
