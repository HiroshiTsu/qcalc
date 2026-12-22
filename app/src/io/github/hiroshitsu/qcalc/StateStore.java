package io.github.hiroshitsu.qcalc;

import android.content.Context;

import java.io.DataInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.CharBuffer;
import java.nio.charset.Charset;
import java.nio.charset.CharsetDecoder;
import java.nio.charset.CoderResult;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.regex.Pattern;

/**
 * Small JSON documents of the page (history, settings, the expression being typed), written
 * to files right away. WebView's localStorage writes its data to disk only after a delay, so
 * the newest history could be lost if the app was closed from the recent-apps screen right
 * after a calculation.
 *
 * Writing happens on a background thread so that the page never waits for the disk; a newer
 * text for the same name replaces one that has not been written yet.
 *
 * (2.0.1, fix/state-generation) The page keeps each value in two copies, this file and localStorage, and
 * reads the one of the newer generation: the text of a value is "\u0001g" + its generation + "\u0001" +
 * the JSON, a deletion the same mark with nothing after it (see store in app.js). A text without the mark
 * was saved before 2.0.1 and is generation 0. The page's texts are stored as they come (save); the app's own
 * values go through saveValue, which gives them the next generation, and are read with value. A write that
 * fails is told to the listener (the page says it was not saved when its localStorage copy failed too).
 */
final class StateStore {

    /** Told when the file of a name could not be written (on the writer's thread). */
    interface FailureListener {
        void failed(String name, long generation);
    }

    private static volatile FailureListener failures;

    static void setFailureListener(FailureListener l) {
        failures = l;
    }

    static void clearFailureListener(FailureListener l) {
        if (failures == l) failures = null;
    }

    private static final String GEN_MARK = "\u0001g";

    private static final Pattern NAME = Pattern.compile("[a-z0-9._-]{1,64}");
    // String.length() counts UTF-16 code units. Each needs at most three UTF-8
    // bytes (a supplementary character uses two units and four bytes).
    private static final int MAX_CHARS = 4 * 1024 * 1024;
    private static final int MAX_BYTES = 3 * MAX_CHARS;
    private static final Charset UTF8 = Charset.forName("UTF-8");
    private static final String REMOVE = new String("\u0000remove");

    private static final ExecutorService writer = Executors.newSingleThreadExecutor();
    private static final Map<String, String> pending = new HashMap<String, String>();

    private StateStore() {
    }

    private static File file(Context ctx, String name) {
        File dir = new File(ctx.getFilesDir(), "state");
        if (!dir.isDirectory() && !dir.mkdirs()) return null;
        return new File(dir, name + ".json");
    }

    static boolean validName(String name) {
        return name != null && NAME.matcher(name).matches();
    }

    /** Returns the stored text, or null if there is none. */
    static String load(Context ctx, String name) {
        if (!validName(name)) return null;
        // lock order everywhere: StateStore.class, then pending
        synchronized (StateStore.class) {
            synchronized (pending) {
                String p = pending.get(name);
                if (p != null) return p == REMOVE ? null : p;
            }
            File f = file(ctx, name);
            if (f == null || !f.isFile()) return null;
            long size = f.length();
            if (size > MAX_BYTES) return null;
            try (DataInputStream in = new DataInputStream(new FileInputStream(f))) {
                // Avoid duplicating the full byte array for large multilingual histories.
                byte[] bytes = new byte[(int) size];
                in.readFully(bytes);
                if (in.read() != -1) return null;
                // A decoder reports malformed input instead of silently inserting U+FFFD.
                // Returning null lets the page try its independent localStorage copy.
                ByteBuffer input = ByteBuffer.wrap(bytes);
                if (size <= MAX_CHARS) return UTF8.newDecoder().decode(input).toString();
                // Large CJK values need far fewer UTF-16 units than bytes. Bound the
                // normal path, but keep reading legacy files longer than MAX_CHARS.
                CharBuffer chars = CharBuffer.allocate(MAX_CHARS);
                CharsetDecoder decoder = UTF8.newDecoder();
                CoderResult result = decoder.decode(input, chars, true);
                if (result.isOverflow()) {
                    return UTF8.newDecoder().decode(ByteBuffer.wrap(bytes)).toString();
                }
                if (result.isError()) result.throwException();
                return new String(chars.array(), 0, chars.position());
            } catch (IOException e) {
                return null;
            }
        }
    }

    /**
     * Whether a value is stored under the name (1.11.0), without reading it; (2.0.1) a deletion with its
     * generation is no value (such a file is only the mark: a few bytes, read to tell).
     */
    static boolean has(Context ctx, String name) {
        if (!validName(name)) return false;
        synchronized (StateStore.class) {
            synchronized (pending) {
                String p = pending.get(name);
                if (p != null) return p != REMOVE && !deleted(p);
            }
            File f = file(ctx, name);
            if (f == null || !f.isFile()) return false;
            if (f.length() > HEAD) return true;
            String head = head(f);
            return head != null && !deleted(head);
        }
    }

    // the longest mark: "\u0001g" + up to 17 digits + "\u0001" (the page's generations are safe integers)
    private static final int HEAD = 24;

    /** The first bytes of a file as text (up to HEAD), or null. */
    private static String head(File f) {
        byte[] b = new byte[HEAD];
        int n = 0;
        try (FileInputStream in = new FileInputStream(f)) {
            int r;
            while (n < HEAD && (r = in.read(b, n, HEAD - n)) > 0) n += r;
        } catch (IOException e) {
            return null;
        }
        return new String(b, 0, n, UTF8);
    }

    /** The generation of a stored text: 0 without the mark (saved before 2.0.1), -1 when the mark cannot be read. */
    static long generation(String text) {
        if (text == null || !text.startsWith(GEN_MARK)) return 0;
        int e = text.indexOf('\u0001', 2);
        if (e <= 2 || e >= 20) return -1;
        try {
            long g = Long.parseLong(text.substring(2, e));
            return g >= 0 ? g : -1;
        } catch (NumberFormatException x) {
            return -1;
        }
    }

    /** Whether a stored text is a deletion (the mark with nothing after it). */
    static boolean deleted(String text) {
        if (text == null || !text.startsWith(GEN_MARK)) return false;
        int e = text.indexOf('\u0001', 2);
        return e > 2 && e == text.length() - 1;
    }

    /** The stored value without its mark (the JSON), or null when there is none, it was deleted or its mark cannot be read. */
    static String value(Context ctx, String name) {
        String t = load(ctx, name);
        if (t == null || !t.startsWith(GEN_MARK)) return t;
        if (generation(t) < 0 || deleted(t)) return null;
        return t.substring(t.indexOf('\u0001', 2) + 1);
    }

    /**
     * Stores a value of the app's own (the language, the colours of the bars) with the next generation of the
     * name, newer than what the file has or is about to have (null: a deletion). The page's copy in
     * localStorage is not seen here; the page writes these names only when it brings back a reset or a data
     * file, just before the app writes the same value.
     */
    static void saveValue(Context ctx, String name, String json) {
        if (!validName(name)) return;
        long g;
        synchronized (StateStore.class) {
            String cur;
            synchronized (pending) {
                cur = pending.get(name);
            }
            if (cur == REMOVE) cur = null;
            else if (cur == null) {
                File f = file(ctx, name);
                cur = f != null && f.isFile() ? head(f) : null;
            }
            g = Math.max(0, generation(cur)) + 1;
        }
        save(ctx, name, GEN_MARK + g + "\u0001" + (json != null ? json : ""));
    }

    /** Stores the text (null removes it). */
    static void save(final Context ctx, final String name, String data) {
        if (!validName(name)) return;
        // (1.21.0) a text too long for a file: the old file goes, so that the page reads its newer copy in localStorage (until then
        // the old file stayed, and was read before localStorage at the next start: what was added since seemed lost); (2.0.1) with a
        // generation, a deletion of that generation (the page reads its value in localStorage before it)
        if (data != null && data.length() > MAX_CHARS) {
            long g = generation(data);
            data = data.startsWith(GEN_MARK) && g >= 0 ? GEN_MARK + g + "\u0001" : null;
        }
        boolean schedule;
        synchronized (pending) {
            schedule = !pending.containsKey(name);
            pending.put(name, data == null ? REMOVE : data);
        }
        if (!schedule) return; // the scheduled write will pick up the newer text
        writer.execute(new Runnable() {
            @Override
            public void run() {
                synchronized (StateStore.class) {
                    String text;
                    synchronized (pending) {
                        text = pending.remove(name);
                    }
                    if (text != null) write(ctx, name, text == REMOVE ? null : text);
                }
            }
        });
    }

    /** Called with the StateStore.class lock held. */
    private static void write(Context ctx, String name, String data) {
        File f = file(ctx, name);
        if (f == null) {
            failed(name, data);
            return;
        }
        if (data == null) {
            if (!f.delete() && f.exists()) failed(name, null);
            return;
        }
        File tmp = new File(f.getPath() + ".tmp");
        try {
            FileOutputStream out = new FileOutputStream(tmp);
            try {
                out.write(data.getBytes(UTF8));
                out.getFD().sync();
            } finally {
                out.close();
            }
            if (!tmp.renameTo(f)) {
                tmp.delete();
                failed(name, data);
            }
        } catch (IOException e) {
            tmp.delete();
            failed(name, data);
        }
    }

    // (2.0.1) the file of the name keeps what it had: the listener is told, with the generation of the text not written
    private static void failed(String name, String data) {
        FailureListener l = failures;
        if (l == null) return;
        try {
            l.failed(name, generation(data));
        } catch (RuntimeException ignored) {
            // (the listener's own fault must not stop the writer)
        }
    }
}
