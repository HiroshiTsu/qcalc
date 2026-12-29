#!/bin/bash
# The tests of the app's Java that run on a computer (JDK 17 or later, python3), without a phone: (2.2.1, T8 of appendix D of
# handoff/plan/refactor-prevention-221.md: CI had none)
#   EngineTest.java                    the engines' processes, stop, ans given back, the purchases (stand-ins: stubs/, fake-engine.py)
#   ProTest.java                       (2.3.1, WA-4, WA-6) who has QCalc Pro: failures of Google Play, late answers, screens that are gone
#   tests/phase1/state.sh, tests/state-gen/state-gen.sh   the files of the saved state and their generations
#   PageQueueTest.java                 what the page is told when it is ready (JV-4)
#   SafeTest.java, java-rules.cjs      work on threads, files written whole, texts cut (2.2.1, NG-226 to NG-232), and that the app uses only them
#   SaveTest.java, HandedTest.java    (2.3.1, WA-5) the text of a file being saved, a model and an image given to others: by a number, never another one's
#   RatesTest.java                     (2.4, item 17) the exchange rates that come with the app, and the times of the files of rates
#   tests/ar/ArGeomTest.java           the arithmetic of AR measuring
# Run: bash tests/java/run.sh [the tree tested, default this one]
set -u
HERE=$(cd "$(dirname "$0")/../.." && pwd)
TREE=$(cd "${1:-$HERE}" && pwd)
d=$(mktemp -d); trap 'rm -rf "$d"' EXIT
A=$TREE/app/src/io/github/hiroshitsu/qcalc
fail=0
step() { echo "== $1"; shift; "$@" || { echo "FAILED"; fail=1; }; }
engine() { javac -nowarn -d "$d/e" $(find "$HERE/tests/java/stubs" -name '*.java') "$A/Engine.java" "$A/RatesFiles.java" "$A/SafeFile.java" "$A/GiacEngine.java" "$A/Pro.java" "$A/Review.java" "$TREE/app/src-billing/io/github/hiroshitsu/qcalc/PlayBilling.java" "$HERE/tests/java/EngineTest.java" && java -cp "$d/e" io.github.hiroshitsu.qcalc.EngineTest "$HERE/tests/java/fake-engine.py"; }
step "the engines and the purchases" engine
pro() { # who has QCalc Pro (ProTest), in a build with PlayBilling and in one without
  javac -nowarn -d "$d/p" $(find "$HERE/tests/java/stubs" -name '*.java') "$A/Pro.java" "$A/Review.java" "$TREE/app/src-billing/io/github/hiroshitsu/qcalc/PlayBilling.java" "$HERE/tests/java/ProTest.java" && java -cp "$d/p" io.github.hiroshitsu.qcalc.ProTest &&
    rm "$d/p/io/github/hiroshitsu/qcalc/"PlayBilling*.class && java -cp "$d/p" io.github.hiroshitsu.qcalc.ProTest none; }
step "who has QCalc Pro (ProTest)" pro
step "the saved state (tests/phase1/state.sh)" bash -c "cd '$TREE' && sh tests/phase1/state.sh"
step "the generations of the saved state (tests/state-gen)" bash -c "cd '$TREE' && bash tests/state-gen/state-gen.sh"
step "what waits for the page (PageQueueTest)" bash -c "javac -d '$d/pq' '$A/PageQueue.java' '$HERE/tests/java/PageQueueTest.java' && java -cp '$d/pq' io.github.hiroshitsu.qcalc.PageQueueTest"
step "threads, files and texts (SafeTest)" bash -c "javac -d '$d/sf' '$A/Background.java' '$A/SafeFile.java' '$A/QuickText.java' '$A/PageQueue.java' '$HERE/tests/java/SafeTest.java' && java -Xmx160m -cp '$d/sf' io.github.hiroshitsu.qcalc.SafeTest"
step "the exchange rates of the app (RatesTest)" bash -c "javac -d '$d/rt' '$A/SafeFile.java' '$A/RatesFiles.java' '$HERE/tests/java/RatesTest.java' && java -cp '$d/rt' io.github.hiroshitsu.qcalc.RatesTest '$TREE/app/assets/rates'"
step "the exchange rates are as make-rates.py writes them" python3 "$TREE/make-rates.py" --check
python3 -I "$HERE/tests/java/save-screen.py" "$A/MainActivity.java" > "$d/SaveScreen.java" || fail=1
step "a file being saved (SaveTest: MainActivity's own code, save-screen.py)" bash -c "javac -nowarn -d '$d/sv' '$d/SaveScreen.java' '$A/SafeFile.java' '$A/KeptSaves.java' '$HERE/tests/java/SaveTest.java' && java -cp '$d/sv' io.github.hiroshitsu.qcalc.SaveTest"
step "files handed to another screen or app (HandedTest)" bash -c "javac -nowarn -d '$d/hd' \$(find '$HERE/tests/java/stubs' -name '*.java' -path '*/android/*' -o -name 'JSON*.java' -path '*/stubs/*') '$A/SafeFile.java' '$A/Real.java' '$A/ShareFiles.java' '$HERE/tests/java/HandedTest.java' && java -cp '$d/hd' io.github.hiroshitsu.qcalc.HandedTest"
step "the rules of the Java (java-rules.cjs)" node "$HERE/tests/java/java-rules.cjs" "$TREE"
step "AR measuring (tests/ar)" bash -c "javac -d '$d/ar' '$TREE/app/src-ar/io/github/hiroshitsu/qcalc/ArGeom.java' '$TREE/tests/ar/ArGeomTest.java' && java -cp '$d/ar' io.github.hiroshitsu.qcalc.ArGeomTest"
echo "java: exit $fail"
exit $fail
