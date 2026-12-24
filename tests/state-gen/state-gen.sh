#!/bin/bash
# (2.0.1, fix/state-generation) The generations of the saved state: StateStore (Java, with a stand-in for Android's Context, as
# tests/phase3/state.sh) and the page's store (JavaScript). Linux, JDK 21+, Node. Run from the root of the repository.
set -eu
root=$PWD
d=$(mktemp -d)
trap 'rm -rf "$d"' EXIT
cat > "$d/Context.java" <<'JAVA'
package android.content;
public class Context {
    public java.io.File getFilesDir() { return new java.io.File("."); }
}
JAVA
src=app/src/io/github/hiroshitsu/qcalc
javac -d "$d/classes" "$d/Context.java" "$src/StateStore.java" "$src/SafeFile.java" "$src/Lang.java" tests/state-gen/StateGenQA.java
(cd "$d" && java -cp classes io.github.hiroshitsu.qcalc.StateGenQA)
node "$root/tests/state-gen/generation.cjs"
