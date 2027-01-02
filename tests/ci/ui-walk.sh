#!/bin/bash
# The page used at random (2.2.1, fix/random-walk-221; QCalc実装5) with the app's engine: what the walks found before (test-walkfix221), and a few
# short walks of tests/ui/test-randomwalk221.js, a few minutes in all. The seeds are always the same, so that a change is not stopped by a fault
# it did not make; more of them by hand:
#   bash tests/ci/ui-walk.sh [folder of the log and the pictures, default /tmp/ui-walk]     RW_SEEDS=1-6 RW_STEPS=25
set -u
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
OUT=${1:-/tmp/ui-walk}
mkdir -p "$OUT"
cd "$ROOT"
if [ -d "$ROOT/tests/ci/node_modules" ]; then export NODE_PATH="$ROOT/tests/ci/node_modules${NODE_PATH:+:$NODE_PATH}"; fi
if ! node -e "require('playwright')" 2>/dev/null; then echo "ui-walk: node cannot load playwright (NODE_PATH=${NODE_PATH:-}): run tests/ci/setup.sh"; exit 1; fi
P=${UI_PORT:-8794}
DEV_HOME=$(mktemp -d) python3 tests/server/dev_server.py "$P" > "$OUT/server.log" 2>&1 &
S=$!
# (a second server with the app's Giac, as in invariants.sh, for the tests that ask it: test-oneref221.js, OR02)
G=$((P + 1)); SG=; GIAC_BIN="$ROOT/app/jniLibs/arm64-v8a/libgiacengine.so"; GIAC=; GBASE="http://127.0.0.1:$P/"
if [ "$(uname -m)" = aarch64 ]; then GIAC="$GIAC_BIN"
elif command -v qemu-aarch64-static > /dev/null; then GIAC="$OUT/giac-under-qemu.sh"; printf '#!/bin/sh\nexec %s %s "$@"\n' "$(command -v qemu-aarch64-static)" "$GIAC_BIN" > "$GIAC"; chmod +x "$GIAC"; fi
if [ -n "$GIAC" ]; then DEV_HOME=$(mktemp -d) DEV_GIAC="$GIAC" python3 tests/server/dev_server.py "$G" > "$OUT/server-giac.log" 2>&1 & SG=$!; GBASE="http://127.0.0.1:$G/"; fi
trap 'kill $S $SG 2>/dev/null' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$P/" && break; sleep 1; done
export BASE="http://127.0.0.1:$P/"
code=0
# (UI_PART=1/5: every fifth test, 2.3.1: one after another they had grown past the 35 minutes of the job, and what came last was not run at all. The heavy ones stand beside each other in the list, so that each part gets some)
PART=${UI_PART:-1/1}; OF=${PART#*/}; NTH=$((${PART%/*} % OF)); at=0; ran=0
run() { # name, then the command; its log is shown when it is done
  at=$((at + 1)); [ $((at % OF)) = "$NTH" ] || return 0
  ran=$((ran + 1)); local name=$1 s=$SECONDS; shift
  "$@" > "$OUT/$name.log" 2>&1 || { code=1; echo "ui-walk: $name failed"; }
  cat "$OUT/$name.log"; echo "ui-walk: $name $((SECONDS - s)) s"
}
ui() { run "$1" node "tests/ui/test-$1.js" "$BASE" "${@:2}"; }
withgiac() { BASE="$GBASE" run "$1" node "tests/ui/test-$1.js" "$GBASE"; }
ui walkfix221
# ((2.2.1, fix/answer-forms-221) what the page makes of an answer in every setting: under a minute)
ui answerforms221
# ((2.2.1, fix/rounded-refs-221) an approximate answer in the next calculation (NG-97), the function of the table of values (NG-101))
for t in roundedrefs221 tableread221 freshloop221 rpnexact221; do ui "$t"; done
# ((2.2.1, fix/field-221, NG-150) the place of the expression on a low screen, and walked at random)
for t in lowscreen221 entrywalk221 shadow3d230 textbook222 modetap230 boxtap230 lowkeys230 deletekey230 caretsight230 listing230 histgrip230 kbinput230 rpnwalk230 fastkeys230 textbookback230 largetouch230; do ui "$t"; done
# ((2.3.0) the same on the screens Simple, Functions and Convert, and with "Paste" offered)
ui lowscreen230
ui entrywalk230 --seeds 1-3
for i in $(seq 1 60); do curl -s -o /dev/null "$GBASE" && break; sleep 1; done
# (walklast221, WL05: the integral of sin(x)/x is worked out by Giac)
for t in oneref221 walklast221; do withgiac "$t"; done
# (names given by the user, used, saved, given again, with starts between; NG-625, NG-626)
run names node tests/ui/test-namewalk221.js --seeds 1-4 --steps 30 --jobs "${UI_JOBS:-3}"
# ((2.3.0, feature/aria-230) what a screen reader is given on the main screens: names, the language, tests/ui/aria/*.yml; NG-630 …)
run aria env LANGS=ja,en node tests/ui/test-aria230.js
# (one tap on a line of the history acts on one line, NG-360; the user's names beside the units: conversions and tools, NG-361, NG-362, NG-364; a variable with the name of a unit kept, and told in 2 m/s, NG-366, NG-369)
for t in onetap230 ownunits230 keepdef230 goeson230 targetnote231 pastegate231 fraction231; do ui "$t"; done
run datadefs230 node tests/ui/test-datadefs230.js
# ((2.3.1) currencies and units found in one screen, D-180)
run unitpick231 node tests/ui/test-unitpick231.js
run curbig231 node tests/ui/test-curbig231.js
run curfind232 node tests/ui/test-curfind232.js
run findall232 node tests/ui/test-findall232.js
run screens232 node tests/ui/test-screens232.js
run first232 node tests/ui/test-first232.js
# ((2.6.0, D-276) the row over the field and the ways of typing)
ui typing260
# ((2.6.0, L73, L74) the blue = under a finger, the colors of the wallpaper)
ui pressed260
run manual232 node tests/ui/test-manual232.js
# ((2.3.1) the tools: a second solution given for the first, small prices shown 0.00, the answers of before while the new ones are worked out, T-01 …)
ui similar5-231
ui physgate231
run freshanswers231 node tests/ui/test-freshanswers231.js "$BASE" --jobs "${UI_JOBS:-2}"
run keptgate231 node tests/ui/test-keptgate231.js "$BASE" --jobs "${UI_JOBS:-2}"
ui toollines231
ui itunits231
ui orwords231
ui leftover231
ui last3-231
# ((2.5.0) the keys hidden and shown on every screen, K-8; the small letters above the keys, K-9)
ui keyhints250
ui keys251
# ((2.6.0, D-274) the keys of each kind of box; every box of the IT tools typed again with them, and each kind at the smallest sizes)
ui boxkeys260
run boxkeys260-f1 node tests/ui/test-boxkeys260.js "$BASE" --do 10 --part 1/3
run boxkeys260-f2 node tests/ui/test-boxkeys260.js "$BASE" --do 10 --part 2/3
run boxkeys260-f3 node tests/ui/test-boxkeys260.js "$BASE" --do 10 --part 3/3
ui screenstools260
ui left5-260
ui longtools260
ui fieldkinds260 --part 1/4
run fieldkinds260-2 node tests/ui/test-fieldkinds260.js "$BASE" --part 2/4
run fieldkinds260-3 node tests/ui/test-fieldkinds260.js "$BASE" --part 3/4
run fieldkinds260-4 node tests/ui/test-fieldkinds260.js "$BASE" --part 4/4
run fieldkinds260-f1 node tests/ui/test-fieldkinds260.js "$BASE" --fields --part 1/2
run fieldkinds260-f2 node tests/ui/test-fieldkinds260.js "$BASE" --fields --part 2/2
ui itfields260 --part 1/2
run itfields260-2 node tests/ui/test-itfields260.js "$BASE" --part 2/2
run itfields260-s1 node tests/ui/test-itfields260.js "$BASE" --sizes --part 1/5
run itfields260-s5 node tests/ui/test-itfields260.js "$BASE" --sizes --part 5/5
run itfields260-de1 node tests/ui/test-itfields260.js "$BASE" --in de --part 1/2
run itfields260-de2 node tests/ui/test-itfields260.js "$BASE" --in de --part 2/2
ui input250
ui define260
ui acstop260
ui left260
ui leftcalc260
ui keycols260
ui keyshide250 --part 1/4
run keyshide250-2 node tests/ui/test-keyshide250.js "$BASE" --part 2/4
run keyshide250-3 node tests/ui/test-keyshide250.js "$BASE" --part 3/4
run keyshide250-4 node tests/ui/test-keyshide250.js "$BASE" --part 4/4
# ((2.3.1, LB-1, LB-2) a line of the history that defines something, edited)
ui defedit231
# (after 2.3.1, CS-1, CS-2) a history file with dates and times, and one over 1 MB
ui histcsvdates
# (after 2.3.1, NT-1) the answers of the calculation notes in the forms of the field
ui noteforms
run histwalk231 node tests/ui/test-histwalk231.js "$BASE" --seeds "${HW_SEEDS:-1-6}"
run histnames240 node tests/ui/test-histnames240.js "$BASE"
run histlow240 node tests/ui/test-histlow240.js "$BASE"
run histfind240 node tests/ui/test-histfind240.js "$BASE"
ui namerace231
ui bigicons231
ui hiddenwide231
ui copythird231
ui priceper231
ui stray231
# ((2.3.2, feature/next-words-file) the readers of words in a script of their own, read after the first screen)
ui wordsfile232
# ((2.3.2, RU-1) so much for each of something: the unit as typed)
ui rateunit232
# ((2.3.2, WR-1 to WR-13) one meaning, written in other ways)
ui ways232
# ((2.3.2, ER) the errors of a ± b: one source each, all the digits in the next line, one unit)
ui spread232
ui oneworth232
ui sides232
ui phrases232
# ((2.3.1, SC-1, PT-1) 1 juta 200 ribu, 2 mil 500: one number; um dólar em reais)
ui scales231
ui histundo231
ui mvmarks231
# ((2.3.1, WA-5) what "saved" is said of, also when the page was loaded again while the picker was open)
ui savedwhat231
# ((2.3.1, WA-11) the search of Tools in the 10 languages)
ui toolwords231
ui tools240
# ((2.4.0, ChatGPT's review of 2.3.1 R08 to R11, D-238) the zeros of a graph, the line of data far from 0, a very large tank and speed, the names of a Karnaugh map)
ui reviewgraph240
# ((2.4.0, Q-4) the regressions of y far larger than its differences: the prediction and the equation of the history)
ui statslarge240
# ((2.5.0, T-1, D-244 no. 9) the buttons 円 万 億, % 割 of the box being typed in only)
ui toolunits250
# ((2.5.0, T-5, D-244 no. 12) a word no tool is found for: the calculations that can be typed)
ui typedforms250
# ((2.5.0, T-2, D-244 no. 10) what is wrong with a graph, over the picture; the picture of before pale)
ui graphsays250
# ((2.5.0, T-3, D-244 no. 11) the numeric answers of the tools of IT are values for #n)
ui itvalue250
run signs node tests/ci/counted.mjs tests/symbols/dict-examples.mjs "$BASE"
# ((2.3.2) no job had run these: the tools of IT beside the app (shortest paths, floating point, and values at random worked out by Python), the examples of the dictionary of signs)
run itgraph node tests/ci/counted.mjs tests/it-review/graph.cjs
run itnum node tests/ci/counted.mjs tests/it-review/num.cjs
run itpure bash -c 'set -o pipefail; node tests/it-review/pure.cjs --n 200 --seed 1 | node tests/ci/counted.mjs "${QCALC_CI_VENV:+$QCALC_CI_VENV/bin/}python3" tests/it-review/pure.py'
run fieldgate231 node tests/ui/test-fieldgate231.js "$BASE" --fmt dot --jobs "${UI_JOBS:-2}"
run walk node tests/ui/test-randomwalk221.js "$BASE" --seeds "${RW_SEEDS:-1-6}" --steps "${RW_STEPS:-25}" --jobs "${UI_JOBS:-3}" --shots "$OUT/shots"
[ "$ran" -gt 0 ] || { echo "ui-walk: nothing was run (UI_PART=$PART)"; code=1; }
echo "ui-walk: exit $code, part $PART, $ran of $at tests (logs and pictures in $OUT)"
exit $code
