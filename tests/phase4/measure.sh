#!/bin/bash
# Linux / JDK 21+. Compare independent processes, including disk sync.
set -euo pipefail
d=$(mktemp -d)
trap 'rm -rf "$d"' EXIT
src=app/src/io/github/hiroshitsu/qcalc/StateStore.java
git show "a4a20f2:$src" > "$d/StateStore.java"
cat > "$d/Context.java" <<'JAVA'
package android.content;
public class Context {
    public java.io.File getFilesDir() { return new java.io.File("."); }
}
JAVA
cat > "$d/Measure.java" <<'JAVA'
package io.github.hiroshitsu.qcalc;
import android.content.Context;
import java.util.concurrent.*;
public class Measure {
    public static void main(String[] args) throws Exception {
        var ctx = new Context();
        var f = StateStore.class.getDeclaredField("writer");
        f.setAccessible(true);
        var writer = (ExecutorService)f.get(null);
        try {
            String content = "\"" + "界".repeat(4194302) + "\"";
            long start = System.nanoTime();
            StateStore.save(ctx, "qalc.history", content);
            writer.submit(() -> {}).get(10, TimeUnit.SECONDS);
            long read = System.nanoTime();
            String copy = StateStore.load(ctx, "qalc.history");
            long end = System.nanoTime();
            if (!content.equals(copy)) throw new AssertionError();
            System.out.printf(java.util.Locale.ROOT, "save_ms=%.2f read_ms=%.2f ", (read-start)/1e6, (end-read)/1e6);
        } finally { writer.shutdownNow(); }
    }
}
JAVA
javac -d "$d/base" "$d/Context.java" "$d/Measure.java" "$d/StateStore.java"
javac -d "$d/current" "$d/Context.java" "$d/Measure.java" "$src" "$(dirname "$src")/SafeFile.java"
cd "$d"
for i in 1 2 3 4 5; do
  for version in base current; do
    (cd "$version"; /usr/bin/time -f "$version peak_KiB=%M" java -Xmx128m io.github.hiroshitsu.qcalc.Measure)
  done
done
