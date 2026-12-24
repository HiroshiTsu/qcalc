#!/bin/sh
# Host JVM only. Use the production class and stub just Context.getFilesDir.
set -eu
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
cat > "$dir/Context.java" <<'JAVA'
package android.content;
public class Context {
    public java.io.File getFilesDir() { return new java.io.File("."); }
}
JAVA
cat > "$dir/StateTest.java" <<'JAVA'
package io.github.hiroshitsu.qcalc;
import android.content.Context;
import java.nio.file.*;
import java.util.concurrent.*;

public class StateTest {
    static void roundTrip(Context ctx, ExecutorService writer, String text) throws Exception {
        StateStore.save(ctx, "qalc.history", text);
        writer.submit(() -> {}).get(10, TimeUnit.SECONDS);
        if (!text.equals(StateStore.load(ctx, "qalc.history")))
            throw new AssertionError("readback UTF-16 length " + text.length());
    }
    public static void main(String[] args) throws Exception {
        var field = StateStore.class.getDeclaredField("writer");
        field.setAccessible(true);
        var writer = (ExecutorService)field.get(null);
        try {
            var ctx = new Context();
            String key = "qalc.history";
            Path file = Path.of("state", key + ".json");
            for (int i=0; i<100; i++) StateStore.save(ctx, key, "[" + i + "]");
            String data = "[\"履歴" + "1".repeat(200000) + "\"]";
            StateStore.save(ctx, key, data);
            if (!data.equals(StateStore.load(ctx, key))) throw new AssertionError("pending");
            writer.submit(() -> {}).get(10, TimeUnit.SECONDS);
            if (!data.equals(Files.readString(file)) || !data.equals(StateStore.load(ctx, key)))
                throw new AssertionError("readback");
            StateStore.save(ctx, key, null);
            writer.submit(() -> {}).get(10, TimeUnit.SECONDS);
            if (Files.exists(file) || StateStore.has(ctx, key)) throw new AssertionError("remove");
            System.out.println("PASS latest, UTF-8, 200000 digits, delete");
            roundTrip(ctx, writer, "[\"日本語 English Español Deutsch Français Italiano Português Bahasa 한국어 中文 𝛑🧮 é ∑√∞± ≤ ≠ π\"]");
            if (args.length > 1) {
                roundTrip(ctx, writer, Files.readString(Path.of(args[1])));
                System.out.println("PASS supplied data");
            }
            System.out.println("PASS multilingual");
            if (args.length > 0) {
                String large = "\"" + "計".repeat(3000000) + "\"";
                StateStore.save(ctx, key, large);
                writer.submit(() -> {}).get(10, TimeUnit.SECONDS);
                if (!large.equals(StateStore.load(ctx, key)))
                    throw new AssertionError("UTF-8 readback: bytes=" + Files.size(file)
                        + ", has=" + StateStore.has(ctx,key));
                int limit = 4 * 1024 * 1024;
                roundTrip(ctx, writer, "\"" + "界".repeat(limit - 2) + "\"");
                StateStore.save(ctx, key, "x".repeat(limit + 1));
                writer.submit(() -> {}).get(10, TimeUnit.SECONDS);
                if (StateStore.has(ctx, key) || StateStore.load(ctx, key) != null)
                    throw new AssertionError("stale file after oversized update");
                System.out.println("PASS large and limit");
            }
        } finally {
            writer.shutdownNow();
        }
    }
}
JAVA
javac -d "$dir" app/src/io/github/hiroshitsu/qcalc/StateStore.java app/src/io/github/hiroshitsu/qcalc/SafeFile.java "$dir"/*.java
cd "$dir"
java io.github.hiroshitsu.qcalc.StateTest "$@"
