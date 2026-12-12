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
 */
final class StateStore {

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

    /** Whether a text is stored under the name, without reading it (1.11.0). */
    static boolean has(Context ctx, String name) {
        if (!validName(name)) return false;
        synchronized (StateStore.class) {
            synchronized (pending) {
                String p = pending.get(name);
                if (p != null) return p != REMOVE;
            }
            File f = file(ctx, name);
            return f != null && f.isFile();
        }
    }

    /** Stores the text (null removes it). */
    static void save(final Context ctx, final String name, String data) {
        if (!validName(name)) return;
        // (1.21.0) a text too long for a file: the old file goes, so that the page reads its newer copy in localStorage (until then
        // the old file stayed, and was read before localStorage at the next start: what was added since seemed lost)
        if (data != null && data.length() > MAX_CHARS) data = null;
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
        if (f == null) return;
        if (data == null) {
            f.delete();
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
            if (!tmp.renameTo(f)) tmp.delete();
        } catch (IOException e) {
            tmp.delete();
        }
    }
}
