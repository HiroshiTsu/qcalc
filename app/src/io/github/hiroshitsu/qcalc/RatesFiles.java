package io.github.hiroshitsu.qcalc;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.math.MathContext;
import java.util.Calendar;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.TimeZone;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * (D-203, item 17) The files of the exchange rates in the engine's folder, and their dates. libqalculate takes the time of a file as the day of its rates, so a
 * file is never left there with a time that is not that of its rates. The rates that come with the app (assets/rates, make-rates.py) are put there before the
 * engine starts, when it has none or older ones; without them the engine has those it was built with. Plain Java (tests/java/RatesTest.java).
 */
final class RatesFiles {
    /** The files as libqalculate names them (getExchangeRatesFileName); the day is written in the last one. */
    static final String[] NAMES = {"eurofxref-daily.xml", "btc.json", "rates.json"};
    private static final int MAX_BYTES = 1000000;

    /** The files that come with the app. */
    interface Source {
        InputStream open(String name) throws IOException;
    }

    private RatesFiles() {
    }

    /** Puts the rates of the app where the engine reads them, each file only when there is none or an older one. How many were put; none when anything is wrong with them. */
    static int place(Source app, File dir) {
        int put = 0;
        try {
            byte[] last = read(app, NAMES[2]);
            long day = dayOf(new String(last, "UTF-8"));
            if (day <= 0) return 0;
            for (String name : NAMES) {
                File f = new File(dir, name);
                if (f.lastModified() >= day) continue; // (0: there is none)
                SafeFile.replace(f, name.equals(NAMES[2]) ? last : read(app, name), day);
                put++;
            }
        } catch (IOException | RuntimeException e) {
            return put; // (a full disk, a file that is not there: the engine goes on with what it has)
        }
        return put;
    }

    /** The day in a rates.json ("date": "2026-12-27"), the beginning of it in UTC in milliseconds; 0 when there is none. */
    static long dayOf(String json) {
        int i = json.indexOf("\"date\"");
        i = i < 0 ? -1 : json.indexOf('"', i + 6);
        if (i < 0 || i + 11 >= json.length()) return 0;
        String d = json.substring(i + 1, i + 11);
        if (!d.matches("20[0-9]{2}-[01][0-9]-[0-3][0-9]")) return 0;
        Calendar c = Calendar.getInstance(TimeZone.getTimeZone("UTC"));
        c.clear();
        c.set(Integer.parseInt(d.substring(0, 4)), Integer.parseInt(d.substring(5, 7)) - 1, Integer.parseInt(d.substring(8, 10)));
        return c.getTimeInMillis();
    }

    /**
     * After the engine has read its files again: libqalculate gives a file that is the same as before the time of now, as if its rates were new (a server that did
     * not answer: the major currencies of last month were "updated now", and were not asked for again). The files that were not replaced get their own time back.
     *
     * @param kept    the files that were not replaced, with their times before
     * @param seconds the time the engine says
     * @return the time of the oldest rates, in seconds
     */
    static double afterReload(Map<File, Long> kept, double seconds) {
        for (Map.Entry<File, Long> e : kept.entrySet()) {
            if (e.getValue() <= 0) continue; // (there was none)
            e.getKey().setLastModified(e.getValue());
            seconds = Math.min(seconds, e.getValue() / 1000);
        }
        return seconds;
    }

    private static final Pattern CUBE = Pattern.compile("currency=['\"]([A-Z]{3})['\"]\\s+rate=['\"]([0-9]+(?:\\.[0-9]+)?)['\"]");
    private static final Pattern RATE = Pattern.compile("(\"([a-z0-9]+)\"\\s*:\\s*)([0-9]+(?:\\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)");

    /**
     * (2.3.1, FX-1) One rate for a currency, whichever file the engine takes it from. The major currencies are in both files, and the two are of other hours: 100 AED to JPY took
     * the yen of rates.json and 100 AED + 0 JPY that of the European Central Bank, 0.6 % apart. The major ones in rates.json become those of the bank, and all the others
     * go with the dollar, so that AED stays 3.6725 to the dollar. The file keeps its time. Nothing is written when they agree already, or are so far apart that one of them is wrong.
     */
    static boolean agree(File dir) {
        try {
            File file = new File(dir, NAMES[2]);
            long time = file.lastModified();
            String json = text(file), xml = text(new File(dir, NAMES[0]));
            Map<String, BigDecimal> bank = new HashMap<String, BigDecimal>(), all = new HashMap<String, BigDecimal>();
            for (Matcher m = CUBE.matcher(xml); m.find(); ) bank.put(m.group(1).toLowerCase(Locale.ROOT), new BigDecimal(m.group(2)));
            for (Matcher m = RATE.matcher(json); m.find(); ) all.put(m.group(2), new BigDecimal(m.group(3)));
            BigDecimal usd = bank.get("usd"), was = all.get("usd"), one = all.get("eur");
            if (usd == null || was == null || usd.signum() <= 0 || was.signum() <= 0 || (one != null && one.compareTo(BigDecimal.ONE) != 0)) return false;
            for (Map.Entry<String, BigDecimal> e : bank.entrySet()) {
                BigDecimal o = all.get(e.getKey());
                if (o != null && (o.signum() <= 0 || Math.abs(e.getValue().doubleValue() / o.doubleValue() - 1) > 0.25)) return false;
            }
            BigDecimal move = usd.divide(was, new MathContext(20));
            StringBuffer out = new StringBuffer(json.length() + 1000);
            Matcher m = RATE.matcher(json);
            while (m.find()) {
                BigDecimal of = bank.get(m.group(2)), v = new BigDecimal(m.group(3)), to = of != null ? of : m.group(2).equals("eur") || move.compareTo(BigDecimal.ONE) == 0 ? v : v.multiply(move).round(new MathContext(15));
                m.appendReplacement(out, Matcher.quoteReplacement(m.group(1) + (to.compareTo(v) == 0 ? m.group(3) : to.stripTrailingZeros().toPlainString())));
            }
            m.appendTail(out);
            if (out.toString().equals(json)) return false;
            SafeFile.replace(file, out.toString().getBytes("UTF-8"), time);
            return true;
        } catch (IOException | RuntimeException e) {
            return false; // (a file that is not there, a full disk: the rates stay as they are)
        }
    }

    private static String text(final File f) throws IOException {
        return new String(read(new Source() {
            @Override
            public InputStream open(String name) throws IOException {
                return new FileInputStream(f);
            }
        }, f.getName()), "UTF-8");
    }

    private static byte[] read(Source app, String name) throws IOException {
        try (InputStream in = app.open(name)) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) {
                out.write(buf, 0, n);
                if (out.size() > MAX_BYTES) throw new IOException("too large");
            }
            if (out.size() == 0) throw new IOException("empty");
            return out.toByteArray();
        }
    }
}
