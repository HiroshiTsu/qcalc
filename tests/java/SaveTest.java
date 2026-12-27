package io.github.hiroshitsu.qcalc;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;

/**
 * (2.3.1, WA-5) A file being saved while the system's picker is open: the text written is that of this save, whatever happened to the save
 * before it and whenever the threads run, or the page is told that it was not saved. The code is MainActivity's own (save-screen.py).
 * Run by tests/java/run.sh.
 */
public class SaveTest {
    static int passed, failed;
    static final String OK = "{\"event\":\"saved\",\"ok\":true}", NOT = "{\"event\":\"saved\",\"ok\":false,\"error\":\"Could not save the file\"}",
            CANCELLED = "{\"event\":\"saved\",\"ok\":false,\"cancelled\":true}";
    static File dir;

    static void check(String id, String what, String got, String want) {
        boolean ok = got.equals(want);
        if (ok) passed++; else failed++;
        System.out.println((ok ? "PASS " : "FAIL ") + id + "  " + what + (ok ? "" : ": got <" + got + "> for <" + want + ">"));
    }

    static void fresh() throws IOException {
        dir = Files.createTempDirectory("save").toFile();
        SaveScreen.cache = new File(dir, "cache");
        SaveScreen.cache.mkdir();
        SaveScreen.noPicker = false;
        SaveScreen.processEnds();
    }

    /** The file chosen in the picker: the event the page got and what is in the file. */
    static String chosen(SaveScreen s) throws IOException {
        File f = File.createTempFile("out", ".csv", dir);
        SaveScreen.Intent i = new SaveScreen.Intent();
        i.data = new SaveScreen.Uri(f);
        s.answer(SaveScreen.RESULT_OK, i);
        SaveScreen.runAll();
        String told = s.page.isEmpty() ? "nothing" : s.page.get(s.page.size() - 1);
        return (told.equals(OK) ? "saved" : told.equals(NOT) ? "not saved" : told) + " [" + Files.readString(f.toPath()) + "]";
    }

    static int files(File d) {
        int n = 0;
        File[] all = d.listFiles();
        if (all != null) for (File f : all) n += f.isDirectory() ? files(f) : 1;
        return n;
    }

    static File kept(File d) {
        File[] all = d.listFiles();
        if (all != null) for (File f : all) {
            File k = f.isDirectory() ? kept(f) : f;
            if (k != null) return k;
        }
        return null;
    }

    public static void main(String[] a) throws Exception {
        fresh();
        SaveScreen s = new SaveScreen(null);
        s.save("one");
        check("SV01", "saved by the screen that asked, before the copy was written", chosen(s), "saved [one]");
        s.save("two");
        SaveScreen.runAll();
        check("SV02", "saved again, after the copy was written; nothing is left in the cache", chosen(s) + " " + files(SaveScreen.cache), "saved [two] 0");

        fresh();
        s = new SaveScreen(null);
        s.save("alone");
        SaveScreen.runAll();
        SaveScreen.Bundle b = s.state();
        SaveScreen.processEnds();
        s = new SaveScreen(b);
        SaveScreen.runAll();
        check("SV03", "the app ended while the picker was open: saved from the copy; nothing is left", chosen(s) + " " + files(SaveScreen.cache), "saved [alone] 0");

        // the fault: the copy of A is still there, and the one of B is not yet
        fresh();
        s = new SaveScreen(null);
        s.save("A: the whole history");
        SaveScreen.runAll();
        s.answer(0, null); // (Back in the picker; the copy is removed on a thread, late)
        s.save("B: a table");
        b = s.state();
        SaveScreen.processEnds();
        s = new SaveScreen(b);
        check("SV04", "B is saved, the app ends before B's copy is written: not the text of A", chosen(s), "not saved []");

        fresh();
        s = new SaveScreen(null);
        s.save("A");
        SaveScreen.runAll();
        b = s.state();
        SaveScreen.processEnds(); // (A was never answered: the app was swept away)
        s = new SaveScreen(null);
        s.save("B");
        b = s.state();
        SaveScreen.processEnds();
        s = new SaveScreen(b);
        check("SV05", "a copy left by an app that ended is not the text of the next save", chosen(s), "not saved []");

        fresh();
        s = new SaveScreen(null);
        s.save("A");
        SaveScreen.runAll();
        s.answer(0, null);
        Runnable removeA = SaveScreen.WORK.remove(0);
        s.save("B");
        SaveScreen.runAll();
        removeA.run(); // (late)
        b = s.state();
        SaveScreen.processEnds();
        s = new SaveScreen(b);
        check("SV06", "the copy of A removed late leaves the one of B", chosen(s), "saved [B]");

        // (the screen made again in the same app: "Don't keep activities")
        fresh();
        s = new SaveScreen(null);
        s.save("slow");
        b = s.state();
        Runnable late = SaveScreen.WORK.remove(0);
        s = new SaveScreen(b);
        String got = chosen(s);
        late.run();
        check("SV07", "the screen made again before the copy was written: saved, and the copy written late is not left", got + " " + files(SaveScreen.cache), "saved [slow] 0");

        fresh();
        SaveScreen first = new SaveScreen(null);
        first.save("A");
        SaveScreen.runAll();
        b = first.state();
        SaveScreen second = new SaveScreen(b);
        second.answer(0, null);
        Runnable drop = SaveScreen.WORK.remove(SaveScreen.WORK.size() - 1);
        second.save("B");
        SaveScreen.runAll();
        drop.run();
        b = second.state();
        check("SV08", "over two screens of one app: the text of B", chosen(new SaveScreen(b)), "saved [B]");

        fresh();
        s = new SaveScreen(null);
        s.save("A");
        SaveScreen.runAll();
        SaveScreen.processEnds();
        SaveScreen.Bundle none = new SaveScreen.Bundle(); // (kept by a version without the number)
        SaveScreen.Bundle wrong = new SaveScreen.Bundle();
        File secret = new File(SaveScreen.cache, "other.txt");
        Files.writeString(secret.toPath(), "secret");
        for (String k : new String[] {"saveId"}) wrong.putString(k, "../other");
        check("SV09", "no number, or one that is none: not saved, and no other file is read", chosen(new SaveScreen(none)) + " " + chosen(new SaveScreen(wrong)) + " " + secret.isFile(), "not saved [] not saved [] true");

        fresh();
        s = new SaveScreen(null);
        s.save("left");
        SaveScreen.runAll();
        SaveScreen.processEnds();
        File old = kept(SaveScreen.cache);
        new File(SaveScreen.cache, "pending-save.txt").createNewFile(); // (of a version before 2.3.1)
        new SaveScreen(null);
        SaveScreen.runAll();
        String young = files(SaveScreen.cache) + "";
        old.setLastModified(System.currentTimeMillis() - 25L * 3600 * 1000);
        new SaveScreen(null);
        SaveScreen.runAll();
        check("SV10", "a copy that nobody asked for goes after a day (at the next start); that of the versions before goes at once", young + " " + files(SaveScreen.cache), "1 0");

        fresh();
        SaveScreen.noPicker = true;
        s = new SaveScreen(null);
        s.save("x");
        SaveScreen.runAll();
        check("SV11", "no picker: told, and nothing is left", s.page + " " + files(SaveScreen.cache), "[" + NOT + "] 0");
        fresh();
        s = new SaveScreen(null);
        s.save("x");
        s.answer(0, null);
        SaveScreen.runAll();
        check("SV12", "closed without a file: told so, and nothing is left", s.page + " " + files(SaveScreen.cache), "[" + CANCELLED + "] 0");

        System.out.println(passed + " passed, " + failed + " failed");
        System.exit(failed == 0 && passed == 12 ? 0 : 1);
    }
}
