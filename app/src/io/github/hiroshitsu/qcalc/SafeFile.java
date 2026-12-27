package io.github.hiroshitsu.qcalc;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.Charset;

/**
 * (2.2.1, NG-228, NG-230) A file written whole or not at all: a new file beside it (.tmp), on the disk (sync), then renamed; when any of
 * it fails, the old file stays as it was and the new one is removed (until then a download that did not fit on a full disk left its .tmp
 * there). A long text is written in pieces, and too little memory is an IOException, as a full disk. Plain Java (tests/java/SafeTest.java).
 */
final class SafeFile {
    private static final Charset UTF8 = Charset.forName("UTF-8");
    /** The characters written at once: the bytes of a whole text of 16 million characters would take up to 48 MB more. */
    private static final int PIECE = 65536;

    private SafeFile() {
    }

    /** The text in UTF-8, as text.getBytes(UTF-8) gives it. */
    static void write(OutputStream out, String text) throws IOException {
        try {
            for (int at = 0, n = text.length(); at < n; ) {
                int to = Math.min(n, at + PIECE);
                // (the two halves of a character stay together)
                if (to < n && Character.isHighSurrogate(text.charAt(to - 1)) && Character.isLowSurrogate(text.charAt(to))) to--;
                out.write(text.substring(at, to).getBytes(UTF8));
                at = to;
            }
        } catch (OutOfMemoryError e) {
            throw new IOException("little memory");
        }
    }

    static void replace(File target, String text) throws IOException {
        replace(target, text, null, 0);
    }

    static void replace(File target, byte[] data) throws IOException {
        replace(target, null, data, 0);
    }

    /** With the time the file is to have (milliseconds): it is never there with another one. */
    static void replace(File target, byte[] data, long time) throws IOException {
        replace(target, null, data, time);
    }

    private static void replace(File target, String text, byte[] data, long time) throws IOException {
        File tmp = temporary(target);
        boolean ok = false;
        try {
            FileOutputStream out = new FileOutputStream(tmp);
            try {
                if (text != null) write(out, text);
                else out.write(data);
                out.getFD().sync();
            } finally {
                out.close();
            }
            if (time > 0 && !tmp.setLastModified(time)) throw new IOException("no time");
            finish(target);
            ok = true;
        } finally {
            if (!ok) tmp.delete();
        }
    }

    /** The file written beside target, whole now, takes its place at once: who has the old one open goes on reading the old one. */
    static void finish(File target) throws IOException {
        if (!temporary(target).renameTo(target)) throw new IOException("rename failed");
    }

    /** The file written before target is replaced. */
    static File temporary(File target) {
        return new File(target.getPath() + ".tmp");
    }
}
