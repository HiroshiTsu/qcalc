#!/bin/bash
# Linux, JDK 21+. Isolate ALL file operations, including the interrupted writer.
set -eu
d=$(mktemp -d)
trap 'rm -rf "$d"' EXIT
src=app/src/io/github/hiroshitsu/qcalc/StateStore.java
cat > "$d/Context.java" <<'JAVA'
package android.content;
public class Context {
    public java.io.File getFilesDir() { return new java.io.File("."); }
}
JAVA
git show "15d102b:$src" > "$d/StateStore.java"
javac -d "$d/old" "$d/Context.java" "$d/StateStore.java" tests/phase3/StateQA.java
javac -d "$d/new" "$d/Context.java" "$src" "$(dirname "$src")/SafeFile.java" tests/phase3/StateQA.java
cd "$d"
class=io.github.hiroshitsu.qcalc.StateQA
java -cp old "$class" seed
java -cp new "$class" restore
# The FIFO stops the writer before rename. Wait for actual bytes before SIGKILL.
python3 - <<'PY'
import os, select, subprocess
path='state/qalc.history.json.tmp'
os.mkfifo(path)
fd=os.open(path, os.O_RDONLY|os.O_NONBLOCK)
p=subprocess.Popen(['java','-cp','new','io.github.hiroshitsu.qcalc.StateQA','interrupt'])
try:
    if not select.select([fd],[],[],10)[0] or not os.read(fd,1):
        raise RuntimeError("writer never reached temporary file")
finally:
    p.kill()
    p.wait()
    os.close(fd)
    os.unlink(path)
PY
echo partial > state/qalc.history.json.tmp
java -cp new "$class" restore
rm state/qalc.history.json.tmp
for mode in full parallel max oversize invalid; do
    /usr/bin/time -f "$mode RSS=%M KiB user=%U system=%S" java -Xmx128m -cp new "$class" "$mode"
done
