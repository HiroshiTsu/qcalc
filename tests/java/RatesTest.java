package io.github.hiroshitsu.qcalc;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.util.HashMap;
import java.util.Map;

/** (D-203, item 17) The rates that come with the app: put beside the engine when it has none or older ones; and the time of rates that could not be updated. */
public class RatesTest {
    static int passed, failed;

    static void check(String id, String what, boolean ok) {
        System.out.println((ok ? "PASS " : "FAIL ") + id + " " + what);
        if (ok) passed++;
        else failed++;
    }

    static File dir() throws IOException {
        return Files.createTempDirectory("rates-").toFile();
    }

    static void write(File f, String t, long time) throws IOException {
        Files.write(f.toPath(), t.getBytes("UTF-8"));
        if (time > 0 && !f.setLastModified(time)) throw new IOException("time");
    }

    static String read(File f) throws IOException {
        return new String(Files.readAllBytes(f.toPath()), "UTF-8");
    }

    static RatesFiles.Source from(final File d) {
        return new RatesFiles.Source() {
            @Override
            public InputStream open(String name) throws IOException {
                return new FileInputStream(new File(d, name));
            }
        };
    }

    public static void main(String[] a) throws Exception {
        final File app = new File(a[0]); // (app/assets/rates of the tree)
        final long day = RatesFiles.dayOf(read(new File(app, "rates.json"))), H = 3600000L;
        check("RT01", "the day of the rates of the app is read", day > RatesFiles.dayOf("{\"date\": \"2026-09-28\"") && day % (24 * H) == 0);
        check("RT01", "no day in what is none", RatesFiles.dayOf("") == 0 && RatesFiles.dayOf("{\"date\"") == 0 && RatesFiles.dayOf("{\"date\": \"soon, soon\"}") == 0 && RatesFiles.dayOf("{\"date\": 20261227, \"eur\": {}}") == 0);

        File d = dir();
        int n = RatesFiles.place(from(app), d);
        boolean same = n == 3;
        for (String f : RatesFiles.NAMES) same &= read(new File(d, f)).equals(read(new File(app, f))) && new File(d, f).lastModified() == day;
        check("RT02", "a new phone gets the three, with the time of their rates", same && d.list().length == 3);
        check("RT02", "and once only", RatesFiles.place(from(app), d) == 0);

        write(new File(d, "rates.json"), "downloaded later", day + 5 * H);
        write(new File(d, "btc.json"), "downloaded before", day - 5 * H);
        n = RatesFiles.place(from(app), d);
        check("RT03", "what was downloaded later stays, an older one is replaced", n == 1 && read(new File(d, "rates.json")).equals("downloaded later") && new File(d, "btc.json").lastModified() == day);

        File e = dir();
        check("RT04", "rates that are not in the app: nothing is put", RatesFiles.place(new RatesFiles.Source() {
            @Override
            public InputStream open(String name) throws IOException {
                throw new FileNotFoundException(name);
            }
        }, e) == 0 && e.list().length == 0);
        File broken = dir();
        write(new File(broken, "rates.json"), "{}", 0);
        check("RT04", "nor broken ones", RatesFiles.place(from(broken), e) == 0 && e.list().length == 0);
        check("RT04", "nor in a folder that is not there", RatesFiles.place(from(app), new File(e, "none")) == 0);

        // an update in which only the last file came: libqalculate gives the files that are as before the time of now
        File old = new File(d, "eurofxref-daily.xml"), none = new File(d, "never.json");
        long before = day - 30 * 24 * H, now = day + 9 * H;
        old.setLastModified(before);
        Map<File, Long> kept = new HashMap<>();
        kept.put(old, old.lastModified());
        kept.put(none, none.lastModified());
        old.setLastModified(now);
        double t = RatesFiles.afterReload(kept, now / 1000.0);
        check("RT05", "a server that did not answer: its rates keep their time, and the time told is theirs", old.lastModified() == before && t == before / 1000.0 && !none.exists());
        check("RT05", "all came: the time of the engine", RatesFiles.afterReload(new HashMap<File, Long>(), 1234.5) == 1234.5);
        System.out.println(passed + " passed, " + failed + " failed");
        System.exit(failed == 0 ? 0 : 1);
    }
}
