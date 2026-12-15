package io.github.hiroshitsu.qcalc;

import android.content.Context;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.*;

/**
 * (2.0.1, fix/state-generation) StateStore with the generations of the page's values: reading the mark, the value without it, a
 * deletion that is no value, the app's own values with the next generation, a write that failed told with its generation, a text too
 * long for a file, and the readers of MainActivity (the language through Lang.saved, the settings). Run by state-gen.sh.
 */
public class StateGenQA {
    static final Context ctx = new Context();
    static ExecutorService writer;
    static int passed, failed;
    static final String M = "\u0001g";

    static void flush() throws Exception {
        writer.submit(() -> {}).get(15, TimeUnit.SECONDS);
    }
    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError(what);
    }
    static Path file(String name) {
        return Path.of("state", name + ".json");
    }
    static String read(String name) throws Exception {
        return Files.readString(file(name), StandardCharsets.UTF_8);
    }
    interface Case { void run() throws Exception; }
    static void test(String id, String name, Case c) {
        try {
            c.run();
            passed++;
            System.out.println("PASS " + id + " " + name);
        } catch (Throwable t) {
            failed++;
            System.out.println("FAIL " + id + " " + name + ": " + t);
        }
    }

    public static void main(String[] args) throws Exception {
        var f = StateStore.class.getDeclaredField("writer");
        f.setAccessible(true);
        writer = (ExecutorService) f.get(null);
        Files.createDirectories(Path.of("state"));
        try {
            test("J01", "the generation of a text: none (2.0.0) is 0, a broken mark -1", () -> {
                check(StateStore.generation("[1,2]") == 0, "legacy");
                check(StateStore.generation(null) == 0, "null");
                check(StateStore.generation(M + "17\u0001[1]") == 17, "17");
                check(StateStore.generation(M + "9007199254740991\u0001{}") == 9007199254740991L, "max safe");
                check(StateStore.generation(M + "x\u0001[1]") == -1, "letters");
                check(StateStore.generation(M + "\u0001[1]") == -1, "empty");
                check(StateStore.generation(M + "123456789012345678\u0001[1]") == -1, "too long");
                check(StateStore.deleted(M + "5\u0001"), "deletion");
                check(!StateStore.deleted(M + "5\u0001\"\""), "empty string is a value");
                check(!StateStore.deleted("\"\""), "legacy");
            });
            test("J02", "value(): the JSON without the mark; a deletion, a broken mark or none: null; 2.0.0 text as it is", () -> {
                StateStore.save(ctx, "j.a", M + "3\u0001{\"appearance\":\"dark\"}");
                StateStore.save(ctx, "j.b", M + "4\u0001");
                StateStore.save(ctx, "j.c", M + "z\u0001[1]");
                flush();
                Files.writeString(file("j.d"), "[\"old\"]");
                check("{\"appearance\":\"dark\"}".equals(StateStore.value(ctx, "j.a")), "value");
                check(StateStore.value(ctx, "j.b") == null, "deleted");
                check(StateStore.value(ctx, "j.c") == null, "broken mark");
                check("[\"old\"]".equals(StateStore.value(ctx, "j.d")), "legacy");
                check(StateStore.value(ctx, "j.none") == null, "none");
                check((M + "3\u0001{\"appearance\":\"dark\"}").equals(StateStore.load(ctx, "j.a")), "load gives the page the whole text");
            });
            test("J03", "has(): a deletion (written or waiting) is no value; values and 2.0.0 files are", () -> {
                StateStore.save(ctx, "k.del", M + "2\u0001");
                check(!StateStore.has(ctx, "k.del"), "waiting deletion");
                flush();
                check(!StateStore.has(ctx, "k.del"), "written deletion");
                StateStore.save(ctx, "k.val", M + "2\u00011");
                check(StateStore.has(ctx, "k.val"), "waiting value");
                flush();
                check(StateStore.has(ctx, "k.val"), "written value");
                Files.writeString(file("k.old"), "1");
                check(StateStore.has(ctx, "k.old"), "legacy one byte");
                StateStore.save(ctx, "k.big", M + "2\u0001\"" + "x".repeat(100) + "\"");
                flush();
                check(StateStore.has(ctx, "k.big"), "longer than the head");
                check(!StateStore.has(ctx, "k.none"), "none");
            });
            test("J04", "saveValue(): the next generation of what the file has or is about to have; null a deletion", () -> {
                StateStore.saveValue(ctx, "s.lang", "\"de\"");
                flush();
                check(read("s.lang").equals(M + "1\u0001\"de\""), "first");
                Files.writeString(file("s.old"), "\"fr\"");
                StateStore.saveValue(ctx, "s.old", "\"it\"");
                flush();
                check(read("s.old").equals(M + "1\u0001\"it\""), "after a 2.0.0 file");
                StateStore.save(ctx, "s.lang", M + "7\u0001\"ja\"");
                StateStore.saveValue(ctx, "s.lang", "\"ko\"");
                check(StateStore.load(ctx, "s.lang").equals(M + "8\u0001\"ko\""), "after a waiting text of the page");
                flush();
                StateStore.saveValue(ctx, "s.lang", null);
                flush();
                check(read("s.lang").equals(M + "9\u0001"), "deletion");
                check(!StateStore.has(ctx, "s.lang") && StateStore.value(ctx, "s.lang") == null, "deleted");
                StateStore.saveValue(ctx, "s.lang", "\"es\"");
                flush();
                check(read("s.lang").equals(M + "10\u0001\"es\""), "after the deletion");
                Files.writeString(file("s.big"), M + "41\u0001\"" + "y".repeat(5000) + "\"");
                StateStore.saveValue(ctx, "s.big", "1");
                flush();
                check(read("s.big").equals(M + "42\u00011"), "a long file: only its head read");
            });
            test("J05", "a write that fails is told with its generation; one that works is not", () -> {
                List<String> told = Collections.synchronizedList(new ArrayList<>());
                StateStore.FailureListener l = (name, g) -> told.add(name + "#" + g);
                StateStore.setFailureListener(l);
                try {
                    Files.createSymbolicLink(Path.of(file("f.x") + ".tmp"), Path.of("/dev/full"));
                    StateStore.save(ctx, "f.x", M + "12\u0001[\"new\"]");
                    flush();
                    check(told.equals(List.of("f.x#12")), "told " + told);
                    check(!Files.exists(file("f.x")), "nothing written");
                    StateStore.save(ctx, "f.y", M + "3\u0001[1]");
                    flush();
                    check(told.size() == 1, "a good write told nothing");
                    StateStore.clearFailureListener((name, g) -> { });
                    check(told.size() == 1, "another listener does not clear it");
                } finally {
                    StateStore.clearFailureListener(l);
                }
                StateStore.save(ctx, "f.x", M + "13\u0001[1]");
                flush();
                check(told.size() == 1, "cleared");
            });
            test("J06", "a text too long for a file: the deletion of its generation (2.0.0 text: the file removed, as before)", () -> {
                StateStore.save(ctx, "t.long", M + "5\u0001[0]");
                flush();
                String big = "\"" + "x".repeat(4 * 1024 * 1024) + "\"";
                StateStore.save(ctx, "t.long", M + "6\u0001" + big);
                flush();
                check(read("t.long").equals(M + "6\u0001"), "deletion of 6");
                Files.writeString(file("t.raw"), "[0]");
                StateStore.save(ctx, "t.raw", big);
                flush();
                check(!Files.exists(file("t.raw")), "removed");
            });
            test("J07", "MainActivity's readers: the language through Lang.saved(value), the settings' JSON", () -> {
                StateStore.save(ctx, "qalc.lang", M + "4\u0001\"pt-BR\"");
                flush();
                check("pt-BR".equals(Lang.saved(StateStore.value(ctx, "qalc.lang"))), "marked");
                Files.writeString(file("qalc.langsys"), "\"de\"");
                check("de".equals(Lang.saved(StateStore.value(ctx, "qalc.langsys"))), "2.0.0");
                StateStore.saveValue(ctx, "qalc.langsys", null);
                flush();
                check(Lang.saved(StateStore.value(ctx, "qalc.langsys")) == null, "deleted");
                check(Lang.saved(StateStore.load(ctx, "qalc.lang")) == null, "the whole text is not a language (why value is needed)");
                StateStore.save(ctx, "qalc.settings", M + "8\u0001{\"appearance\":\"dark\",\"digits\":15}");
                flush();
                String s = StateStore.value(ctx, "qalc.settings");
                check(s.startsWith("{") && s.contains("\"appearance\":\"dark\""), "settings JSON " + s);
                StateStore.saveValue(ctx, "qalc.barcolors", "#112233,#445566");
                flush();
                check("#112233,#445566".equals(StateStore.value(ctx, "qalc.barcolors")), "bar colours");
            });
            test("J08", "the page's text is kept as it is (the largest one with its mark, Japanese and emoji)", () -> {
                String text = M + "123\u0001\"π🧮" + "界".repeat(4 * 1024 * 1024 - 20) + "\"";
                check(text.length() <= 4 * 1024 * 1024, "fits " + text.length());
                StateStore.save(ctx, "qalc.history", text);
                flush();
                check(text.equals(StateStore.load(ctx, "qalc.history")), "round trip");
                check(StateStore.generation(StateStore.load(ctx, "qalc.history")) == 123, "generation");
            });
        } finally {
            writer.shutdownNow();
        }
        System.out.println(passed + " passed, " + failed + " failed");
        if (failed > 0) System.exit(1);
    }
}
