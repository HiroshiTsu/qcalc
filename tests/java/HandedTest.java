package io.github.hiroshitsu.qcalc;

import android.content.Context;
import android.content.Intent;

import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.Base64;

/**
 * (2.3.1, WA-5) The files the app hands to another screen or app (Real: the model of the realistic view; ShareFiles: a shared image): the
 * next one does not take away or change the one that is still being read. Run by tests/java/run.sh.
 */
public class HandedTest {
    static int passed, failed;

    static void check(String id, String what, String got, String want) {
        boolean ok = got.equals(want);
        if (ok) passed++; else failed++;
        System.out.println((ok ? "PASS " : "FAIL ") + id + "  " + what + (ok ? "" : ": got <" + got + "> for <" + want + ">"));
    }

    static boolean parts(Context c, String whole, int sent) {
        byte[] b = whole.getBytes(StandardCharsets.UTF_8);
        return Real.begin(c, b.length) && Real.part(Base64.getEncoder().encodeToString(java.util.Arrays.copyOf(b, sent)));
    }

    static String text(File f) throws Exception {
        return f.isFile() ? Files.readString(f.toPath()) : "none";
    }

    public static void main(String[] a) throws Exception {
        File dir = Files.createTempDirectory("handed").toFile();
        Context c = new Context(dir);
        parts(c, "the first model", 15);
        Intent one = Real.open(c, "{}");
        File f = new File((String) one.extras.get("file"));
        check("HD01", "a model given in parts is there whole", text(f), "the first model");
        InputStream in = new FileInputStream(f); // (the viewer has begun to read)
        String some = new String(in.readNBytes(4), StandardCharsets.UTF_8);
        parts(c, "another", 7);
        String rest = new String(in.readAllBytes(), StandardCharsets.UTF_8);
        check("HD02", "a second tap: the viewer reads its own model to the end", some + rest, "the first model");
        Real.open(c, "{}");
        check("HD03", "and the next viewer gets the second one", text(f), "another");
        parts(c, "a third one", 3); // (given up in the middle)
        check("HD04", "a model not given whole is not opened, and leaves the one there", (Real.open(c, "{}") == null) + " " + text(f), "true another");

        File half = SafeFile.temporary(f);
        check("HD07", "nor does it leave its half in the cache", String.valueOf(half.exists()), "false");
        boolean tooLong = Real.begin(c, 3) && Real.part(Base64.getEncoder().encodeToString("too long".getBytes(StandardCharsets.UTF_8)));
        check("HD08", "nor one that is longer than it said", tooLong + " " + half.exists() + " " + text(f), "false false another");

        File cache = c.getCacheDir();
        long now = System.currentTimeMillis();
        File first = ShareFiles.newFile(cache, "image/png", now);
        Files.writeString(first.toPath(), "A");
        File second = ShareFiles.newFile(cache, "image/png", now);
        Files.writeString(second.toPath(), "B");
        check("HD05", "a second image leaves the first for the app that is still to read it, also within one millisecond", text(first) + text(second) + ShareFiles.isName(second.getName()), "ABtrue");
        first.setLastModified(now - 3601000);
        File other = new File(first.getParentFile(), "other.txt");
        Files.writeString(other.toPath(), "x");
        other.setLastModified(now - 3601000);
        ShareFiles.newFile(cache, "image/gif", now + 5);
        check("HD06", "an image goes after an hour; nothing else in the folder does", text(first) + " " + text(second) + " " + text(other), "none B x");
        System.out.println(passed + " passed, " + failed + " failed");
        System.exit(failed == 0 && passed == 8 ? 0 : 1);
    }
}

class RealViewActivity {
}
