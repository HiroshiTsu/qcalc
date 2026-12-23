package io.github.hiroshitsu.qcalc;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.util.Base64;
import android.util.Log;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;

/**
 * (2.0.0, group 4) A file of a drawing or a model for the CAD tool (DXF, SVG, STL, OBJ, PLY; a DWG is told to be saved as DXF),
 * chosen in Android's file picker (ACTION_OPEN_DOCUMENT), as the calculation notes open a text or CSV file (NotesImport).
 *
 * <p>This only reads. No permission is needed: the file picker gives access to that one file only ("content:" addresses; others
 * are not read). At most {@link #MAX_BYTES}: a larger file is not read, and the page says so. The page decides the kind of file from
 * its name and its first bytes, so the picker offers every file (the kinds of CAD files are seldom known to Android). A file may be
 * tens of MB, too much for one event: the event "cadfile" gives its name, its size and the number of its parts, and the page takes
 * the parts one by one (Base64 of {@link #PART} bytes each, {@link #part}), then lets the bytes go ({@link #done}). Nothing is sent
 * anywhere.
 */
final class CadImport {
    private static final String TAG = "QCalc";
    /** The most that is read: 64 MB (a mesh of about a million triangles in a binary STL is 50 MB). */
    static final int MAX_BYTES = 64 * 1024 * 1024;
    /** The bytes of one part given to the page (its Base64 is a third longer). */
    static final int PART = 1024 * 1024;

    /** The bytes of the file read last, until the page has taken them (one file at a time). */
    private static byte[] held;
    /** The number of the reading begun last. */
    private static int reads;

    private CadImport() {
    }

    /** Android's file picker for one file of any kind (the page checks it). */
    static Intent pickerIntent() {
        Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        i.setType("*/*");
        return i;
    }

    /**
     * Reads the file chosen (call it on a background thread) and keeps its bytes: the event "cadfile" with its name, its size and the
     * number of its parts, or why it was not read ("too-big", "read").
     */
    static String read(Context c, Uri uri) {
        int my;
        synchronized (CadImport.class) {
            held = null;
            my = ++reads;
        }
        PickedFile f = PickedFile.read(c, uri, MAX_BYTES);
        String name = f.nameOr(uri);
        synchronized (CadImport.class) {
            // (NG-229: another file was chosen while this one was read, slowly: its bytes stay, the page may be taking them)
            if (my != reads) return "{\"event\":\"cadfile\",\"cancelled\":true}";
            held = f.bytes;
        }
        if (f.error != null) return error(f.error, name);
        try {
            JSONObject o = new JSONObject();
            o.put("event", "cadfile");
            if (name != null) o.put("name", name);
            o.put("size", f.bytes.length);
            o.put("parts", (f.bytes.length + PART - 1) / PART);
            return o.toString();
        } catch (JSONException e) {
            done();
            return error("read", name);
        }
    }

    /** Part k of the bytes kept, in Base64 ("" when there is no such part). */
    static String part(int k) {
        byte[] b;
        synchronized (CadImport.class) {
            b = held;
        }
        if (b == null || k < 0 || (long) k * PART >= b.length) return "";
        int from = k * PART, len = Math.min(PART, b.length - from);
        try {
            return Base64.encodeToString(b, from, len, Base64.NO_WRAP);
        } catch (OutOfMemoryError e) {
            return "";
        }
    }

    /** The bytes kept are let go (the page has them, or gave up). */
    static void done() {
        synchronized (CadImport.class) {
            held = null;
        }
    }

    /** (2.0.0, item 32) The two files of occt-import-js in the app (the page cannot fetch them from file:///android_asset). */
    private static final String[] OCCT = {"occt/occt-import-js.js", "occt/occt-import-js.wasm"};
    private static final byte[][] occtHeld = new byte[2][];

    private static int occtIndex(String which) {
        return "js".equals(which) ? 0 : "wasm".equals(which) ? 1 : -1;
    }

    /** The size of a file of occt-import-js ("js" or "wasm"), read and kept for its parts; -1 when it cannot be read. */
    static long occtSize(Context c, String which) {
        int i = occtIndex(which);
        if (i < 0) return -1;
        synchronized (CadImport.class) {
            if (occtHeld[i] == null) {
                try (InputStream in = c.getAssets().open(OCCT[i])) {
                    ByteArrayOutputStream out = new ByteArrayOutputStream(i == 1 ? 8 * 1024 * 1024 : 128 * 1024);
                    byte[] buf = new byte[65536];
                    int k;
                    while ((k = in.read(buf)) > 0) out.write(buf, 0, k);
                    occtHeld[i] = out.toByteArray();
                } catch (Exception | OutOfMemoryError e) {
                    Log.w(TAG, "occt: " + which, e);
                    return -1;
                }
            }
            return occtHeld[i].length;
        }
    }

    /** Part k of a file of occt-import-js, in Base64 ("" when there is none: call occtSize first). */
    static String occtPart(String which, int k) {
        int i = occtIndex(which);
        if (i < 0) return "";
        byte[] b;
        synchronized (CadImport.class) {
            b = occtHeld[i];
        }
        if (b == null || k < 0 || (long) k * PART >= b.length) return "";
        int from = k * PART, len = Math.min(PART, b.length - from);
        try {
            return Base64.encodeToString(b, from, len, Base64.NO_WRAP);
        } catch (OutOfMemoryError e) {
            return "";
        }
    }

    /** The files of occt-import-js are let go (the page has them). */
    static void occtDone() {
        synchronized (CadImport.class) {
            occtHeld[0] = null;
            occtHeld[1] = null;
        }
    }

    static String error(String what, String name) {
        try {
            JSONObject o = new JSONObject();
            o.put("event", "cadfile");
            o.put("error", "too-big".equals(what) ? "too-big" : "read");
            if (name != null) o.put("name", name);
            return o.toString();
        } catch (JSONException e) {
            return "{\"event\":\"cadfile\",\"error\":\"read\"}";
        }
    }
}
