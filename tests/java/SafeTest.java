package io.github.hiroshitsu.qcalc;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/** (2.2.1, NG-226 to NG-232) Background, SafeFile, QuickText.clip, PageQueue.tooLarge. Run by tests/java/run.sh. */
public class SafeTest {
    static int passed, failed;

    static void check(String id, String what, boolean ok) {
        if (ok) passed++; else failed++;
        System.out.println((ok ? "PASS " : "FAIL ") + id + "  " + what);
    }

    static String why(long quiet, Background.Task<String> t) {
        try {
            return "gave " + Background.within(quiet, t);
        } catch (IOException e) {
            return e.getMessage();
        }
    }

    static boolean failsWith(Runnable work) throws Exception {
        CountDownLatch told = new CountDownLatch(1);
        Background.start("t", work, told::countDown);
        return told.await(3, TimeUnit.SECONDS);
    }

    public static void main(String[] a) throws Exception {
        boolean[] out = new boolean[1];
        Thread.setDefaultUncaughtExceptionHandler((t, e) -> out[0] = true); // (on the phone: the app is closed)
        check("SF01", "work that throws, runs out of memory or nests too deep is told as failed, and the app stays",
                failsWith(() -> { throw new IllegalStateException(); }) && failsWith(() -> { throw new OutOfMemoryError(); })
                        && failsWith(() -> { throw new StackOverflowError(); }) && !out[0]);
        check("SF02", "work that ends is not told as failed", !failsWith(() -> { }));
        long t0 = System.nanoTime();
        String hung = why(200, alive -> { Thread.sleep(60000); return "x"; });
        long ms = (System.nanoTime() - t0) / 1000000;
        check("SF03", "another app that never answers is given up after the time: " + hung + ", " + ms + " ms", hung.equals("no answer") && ms >= 190 && ms < 3000);
        check("SF04", "slow, but going on, is waited for", why(300, alive -> { for (int i = 0; i < 8; i++) { Thread.sleep(100); alive.on(); } return "all"; }).equals("gave all"));
        String[] later = new String[1];
        CountDownLatch end = new CountDownLatch(1);
        why(100, alive -> { Thread.sleep(400); try { alive.on(); } catch (IOException e) { later[0] = e.getMessage(); } end.countDown(); return ""; });
        end.await(3, TimeUnit.SECONDS);
        check("SF05", "the work given up is told so at its next step", "given up".equals(later[0]));
        check("SF06", "an error of the work comes as an IOException", why(300, alive -> { throw new OutOfMemoryError("m"); }).contains("OutOfMemoryError"));

        StringBuilder b = new StringBuilder("a");
        while (b.length() < 200000) b.append("\uD83E\uDDEE計é1");
        for (String s : new String[] {"", "x", b.toString(), b + "\uD83E", "\uDDEE" + b}) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            SafeFile.write(o, s);
            if (!java.util.Arrays.equals(o.toByteArray(), s.getBytes(StandardCharsets.UTF_8))) failed++;
        }
        check("SF07", "a text written in pieces has the bytes of the whole (characters of two halves at the ends of the pieces)", failed == 0);
        File dir = Files.createTempDirectory("sf").toFile(), f = new File(dir, "a.json");
        SafeFile.replace(f, "one");
        SafeFile.replace(f, "two");
        boolean two = Files.readString(f.toPath()).equals("two") && dir.list().length == 1;
        File full = new File(dir, "d");
        full.mkdir();
        new File(full, "in").createNewFile(); // (a target that cannot be replaced)
        boolean threw = false;
        try {
            SafeFile.replace(full, new byte[] {1});
        } catch (IOException e) {
            threw = true;
        }
        check("SF08", "replaced whole; when it fails it says so, and no .tmp is left", two && threw && !SafeFile.temporary(full).exists() && dir.list().length == 2);
        check("SF09", "a name cut at a character of two halves", QuickText.clip("ab\uD83E\uDDEE", 3).equals("ab") && QuickText.clip("abc", 3).equals("abc") && QuickText.clip("abcd", 3).equals("abc"));
        check("SF10", "an event too large for the memory is told as a file not read; another one has no such event",
                "{\"event\":\"backupfile\",\"error\":\"read\"}".equals(PageQueue.tooLarge("{\"event\":\"backupfile\",\"name\":\"a\",\"text\":\"x\"}"))
                        && "{\"event\":\"import\",\"from\":\"share\",\"error\":\"read\"}".equals(PageQueue.tooLarge("{\"event\":\"import\",\"from\":\"share\",\"text\":\"x\"}"))
                        && PageQueue.tooLarge("{\"event\":\"pro\"}") == null);
        System.out.println(passed + " passed, " + failed + " failed");
        System.exit(failed == 0 && passed == 10 ? 0 : 1);
    }
}
