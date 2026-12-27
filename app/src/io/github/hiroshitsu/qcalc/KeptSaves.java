package io.github.hiroshitsu.qcalc;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.nio.charset.Charset;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import java.util.regex.Pattern;

/**
 * (2.3.1, WA-5) The texts being saved while the system's file picker is open, kept for a screen that is made again meanwhile (little
 * memory, "Don't keep activities"; 1.17.1, L1): a file of the cache for each save (cache/saves/&lt;number&gt;.txt), and until it is written
 * the text itself. Everything is done by the number of the save, which goes with the screen (onSaveInstanceState): until 2.3.0 there was
 * one file for all of them, so that a save could be given the text of the one before it, with "saved", and the late removal of one took
 * away the copy of the next. A number is made here and is no name of the user's. One object for the app: its screens come and go while the
 * threads run on. Plain Java (tests/java/SaveTest.java).
 */
final class KeptSaves {
    /** The folder in the cache, and the one file of the versions before 2.3.1 (removed). */
    static final String DIR = "saves", BEFORE = "pending-save.txt";
    private static final Pattern NUMBER = Pattern.compile("[0-9a-f]{32}");
    /** A copy that nobody asked for (the app swept away while the picker was open) goes after a day. */
    private static final long OLD_MS = 24L * 3600 * 1000;

    private final File cache;
    private final long max;
    /** The texts whose copies are not written yet; one that is closed is no longer here. */
    private final Map<String, String> writing = new HashMap<String, String>();

    KeptSaves(File cache, long maxBytes) {
        this.cache = cache;
        max = maxBytes;
    }

    /** A new save: its number. The text is known by it from now on; write() makes the copy. */
    synchronized String open(String text) {
        String id = UUID.randomUUID().toString().replace("-", "");
        writing.put(id, text);
        return id;
    }

    /** Writes the copy (on a background thread; a new file, then renamed: never half a text), unless the save is closed already. */
    void write(String id) throws IOException {
        String text;
        synchronized (this) {
            text = writing.get(id);
        }
        if (text == null) return;
        File f = file(id), dir = f.getParentFile();
        if (!dir.isDirectory() && !dir.mkdirs() && !dir.isDirectory()) throw new IOException("no folder");
        SafeFile.replace(f, text);
        synchronized (this) {
            if (writing.remove(id) == null) f.delete(); // (closed while it was written)
        }
    }

    /** The text of the save with this number, or null (no number, none of them, or its copy was not written before the app ended). */
    String read(String id) {
        if (!isNumber(id)) return null;
        synchronized (this) {
            String text = writing.get(id);
            if (text != null) return text;
        }
        File f = file(id);
        if (!f.isFile() || f.length() > max) return null;
        try {
            FileInputStream in = new FileInputStream(f);
            try {
                ByteArrayOutputStream b = new ByteArrayOutputStream((int) f.length());
                byte[] buf = new byte[65536];
                int n;
                while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
                return new String(b.toByteArray(), Charset.forName("UTF-8"));
            } finally {
                in.close();
            }
        } catch (IOException | OutOfMemoryError e) {
            return null;
        }
    }

    /** The save has ended (written, or the picker closed without a file): its copy is removed, and no other. */
    void close(String id) {
        if (!isNumber(id)) return;
        synchronized (this) {
            writing.remove(id);
            file(id).delete();
            SafeFile.temporary(file(id)).delete();
        }
    }

    /** Removes what was left behind: copies older than a day that no save waits for (open: the one of this screen, or null). */
    void sweep(String open) {
        File before = new File(cache, BEFORE);
        before.delete();
        SafeFile.temporary(before).delete();
        File[] all = new File(cache, DIR).listFiles();
        if (all == null) return;
        long now = System.currentTimeMillis(); // clock-ok: against the time of a file
        for (File f : all) {
            if (now - f.lastModified() <= OLD_MS || (open != null && f.getName().startsWith(open))) continue;
            f.delete();
        }
    }

    private static boolean isNumber(String id) {
        return id != null && NUMBER.matcher(id).matches();
    }

    private File file(String id) {
        return new File(new File(cache, DIR), id + ".txt");
    }
}
