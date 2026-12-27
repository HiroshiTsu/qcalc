package io.github.hiroshitsu.qcalc;

import android.content.Context;
import android.content.Intent;
import android.os.SystemClock;
import android.util.Base64;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;

/**
 * (2.1.0, feature/filament-viewer, D-026, D-027; PoC-6) The "realistic view" of a model of the page's 3D view, seen from the rest of the
 * app without Filament: RealViewActivity (app/src-gltfio, in a process of its own) is in the builds that have Filament and gltfio
 * (Gradle always; build-apk.sh and build-aab.sh with FILAMENT_AAR and GLTFIO_AAR) and is reached by name. The page gives the model as
 * glTF (GLB) in Base64 parts (begin, part, open), written to cache/real/model.glb; what the viewer gives back comes to the page as a
 * "realview" event. One model at a time; the file is written again for the next, beside the one there, which it replaces only when it is
 * whole (2.3.1, WA-5: a second tap while the viewer started emptied the file it was reading).
 */
final class Real {
    static final String VIEW = "io.github.hiroshitsu.qcalc.RealViewActivity";
    static final long MAX = 64L << 20;

    private static FileOutputStream out;
    /** The file being written; no longer there once it is whole and has taken its place. */
    private static File half;
    private static long size, written;

    private Real() {
    }

    /** Whether this build has the viewer (Filament and gltfio built in). */
    static boolean built() {
        try {
            Class.forName(VIEW);
            return true;
        } catch (Throwable e) {
            return false;
        }
    }

    static File file(Context c) {
        return new File(new File(c.getCacheDir(), "real"), "model.glb");
    }

    /** A new model of n bytes: the file opened (an earlier one replaced); false when it cannot be taken. */
    static synchronized boolean begin(Context c, long n) {
        drop();
        if (n <= 0 || n > MAX || !built()) return false;
        try {
            File f = file(c);
            File dir = f.getParentFile();
            if (dir == null || (!dir.isDirectory() && !dir.mkdirs())) return false;
            half = SafeFile.temporary(f);
            out = new FileOutputStream(half, false);
            size = n;
            written = 0;
            return true;
        } catch (IOException e) {
            drop();
            return false;
        }
    }

    /** The next part (Base64); false when it does not fit or cannot be written (then the model is dropped). */
    static synchronized boolean part(String b64) {
        if (out == null || b64 == null || b64.length() > 2 * 1024 * 1024) return false;
        try {
            byte[] b = Base64.decode(b64, Base64.DEFAULT);
            if (written + b.length > size) {
                drop();
                return false;
            }
            out.write(b);
            written += b.length;
            return true;
        } catch (IOException | IllegalArgumentException e) {
            drop();
            return false;
        }
    }

    /** All the parts written: the viewer to open (with the time it was asked, for "opened in … ms"), or null. */
    static synchronized Intent open(Context c, String setup) {
        boolean whole = out != null && written == size && close();
        if (!whole || setup == null || setup.length() > 4000) {
            drop();
            return null;
        }
        try {
            SafeFile.finish(file(c));
        } catch (IOException e) {
            drop();
            return null;
        }
        half = null;
        return new Intent().setClassName(c, VIEW).putExtra("file", file(c).getPath()).putExtra("setup", setup)
                .putExtra("t0", SystemClock.elapsedRealtime());
    }

    /** Closes the file; false when its end could not be written. */
    private static boolean close() {
        FileOutputStream o = out;
        out = null;
        try {
            if (o != null) o.close();
            return true;
        } catch (IOException e) {
            return false;
        }
    }

    /** A model given up: what was written of it (up to 64 MB) does not stay in the cache. */
    private static void drop() {
        close();
        if (half != null) half.delete();
        half = null;
    }

    /** The page's event of what the viewer gave back (or of a cancel or an error). */
    static String event(String result) {
        try {
            JSONObject o = new JSONObject(result != null && result.length() <= 4000 ? result : "{}");
            if (o.length() == 0) o.put("cancelled", true);
            o.put("event", "realview");
            return o.toString();
        } catch (JSONException e) {
            return error("failed");
        }
    }

    static String error(String code) {
        try {
            return new JSONObject().put("event", "realview").put("error", code).toString();
        } catch (JSONException e) {
            return "{\"event\":\"realview\",\"error\":\"failed\"}";
        }
    }
}
