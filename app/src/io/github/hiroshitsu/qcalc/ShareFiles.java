package io.github.hiroshitsu.qcalc;

import java.io.File;
import java.io.IOException;
import java.util.regex.Pattern;

/**
 * The images that the page shares (1.12.0, D4): their names and types, apart from Android so that
 * they can be tested on a computer. A shared image is a file in the app's cache (cache/shared/),
 * served to the app that receives it by ShareProvider; only names made here are served.
 */
final class ShareFiles {
    private ShareFiles() {
    }

    /** The folder in the cache. */
    static final String DIR = "shared";
    /** The largest image, in bytes (a GIF of the 3D graph is at most 2 MB; a PNG is smaller). */
    static final int MAX_BYTES = 4 * 1024 * 1024;
    private static final long KEEP_MS = 3600 * 1000;
    private static final Pattern NAME = Pattern.compile("qcalc-[0-9]{1,19}\\.(png|gif)");

    /** The type of a shared image ("image/png" or "image/gif"), or null for one that is not allowed. */
    static String typeOf(String mime) {
        return "image/png".equals(mime) || "image/gif".equals(mime) ? mime : null;
    }

    /**
     * (2.3.1, WA-5) The file for a new image, in the folder of the cache. The images before it are removed once they are an hour old: until
     * 2.3.0 all of them were, also the one that another app had just been given and was still to read (a queue of uploads).
     */
    static File newFile(File cache, String mime, long now) throws IOException {
        File dir = new File(cache, DIR);
        if (!dir.isDirectory() && !dir.mkdirs() && !dir.isDirectory()) throw new IOException("dir");
        File[] old = dir.listFiles();
        if (old != null) for (File f : old) if (isName(f.getName()) && Math.abs(now - f.lastModified()) > KEEP_MS) f.delete(); // clock-ok: against the time of a file
        File f = new File(dir, nameFor(mime, now));
        for (int k = 1; f.exists(); k++) f = new File(dir, nameFor(mime, now + k)); // (two within one millisecond)
        return f;
    }

    /** A new name for an image of the type (a time in milliseconds keeps the names apart). */
    static String nameFor(String mime, long now) {
        return "qcalc-" + Math.max(0, now) + ("image/gif".equals(mime) ? ".gif" : ".png");
    }

    /** Whether a name is one of these images (nothing else in the cache is served). */
    static boolean isName(String name) {
        return name != null && NAME.matcher(name).matches();
    }

    /** The type of the image of a name. */
    static String typeOfName(String name) {
        return name != null && name.endsWith(".gif") ? "image/gif" : "image/png";
    }
}
