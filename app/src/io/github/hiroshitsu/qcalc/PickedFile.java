package io.github.hiroshitsu.qcalc;

import android.content.ContentResolver;
import android.content.Context;
import android.database.Cursor;
import android.net.Uri;
import android.provider.OpenableColumns;
import android.util.Log;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;

/**
 * (2.2.1, NG-229) A file of another app, chosen in Android's file picker or shared: its name, its kind and its bytes, or why it was not read.
 * The one place that reads one (until then three copies of the same, for the notes, a data file and the CAD tool, each with other catches).
 * Only "content:" addresses are read, at most max bytes whatever size the other app says; an app that gives nothing for {@link #QUIET_MS}
 * (a cloud storage that is not reached) is not waited for longer.
 */
final class PickedFile {
    private static final String TAG = "QCalc";
    /** Long: a cloud storage may fetch the whole file (64 MB) before it gives its first byte. */
    static final long QUIET_MS = 180000;

    /** The name the other app gives, or null; its kind, or null. */
    final String name, mime;
    /** The size the other app gives, or -1. */
    final long size;
    /** The bytes, or null with why: "read" or "too-big". */
    final byte[] bytes;
    final String error;

    private PickedFile(String name, String mime, long size, byte[] bytes, String error) {
        this.name = name;
        this.mime = mime;
        this.size = size;
        this.bytes = bytes;
        this.error = error;
    }

    /** The name in at most 200 characters, or the end of the address when the other app gives none; null without both. */
    String nameOr(Uri uri) {
        String s = name != null ? name : uri != null ? uri.getLastPathSegment() : null;
        return s == null ? null : QuickText.clip(s, 200);
    }

    /** Reads it (call it on a background thread). Never throws. */
    static PickedFile read(Context c, final Uri uri, final int max) {
        if (uri == null || !"content".equals(uri.getScheme())) return new PickedFile(null, null, -1, null, "read");
        final ContentResolver r = c.getContentResolver();
        try {
            return Background.within(QUIET_MS, new Background.Task<PickedFile>() {
                @Override
                public PickedFile run(Background.Alive alive) throws IOException {
                    return readNow(r, uri, max, alive);
                }
            });
        } catch (IOException | RuntimeException | OutOfMemoryError e) {
            Log.w(TAG, "file: read", e);
            return new PickedFile(null, null, -1, null, "read");
        }
    }

    private static PickedFile readNow(ContentResolver r, Uri uri, int max, Background.Alive alive) throws IOException {
        String name = null, mime = null;
        long size = -1;
        try (Cursor cur = r.query(uri, new String[] {OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE}, null, null, null)) {
            if (cur != null && cur.moveToFirst()) {
                int n = cur.getColumnIndex(OpenableColumns.DISPLAY_NAME), s = cur.getColumnIndex(OpenableColumns.SIZE);
                if (n >= 0 && !cur.isNull(n)) name = cur.getString(n);
                if (s >= 0 && !cur.isNull(s)) size = cur.getLong(s);
            }
        } catch (RuntimeException e) {
            Log.w(TAG, "file: name", e);
        }
        alive.on();
        if (size > max) return new PickedFile(name, null, size, null, "too-big");
        try {
            mime = r.getType(uri);
        } catch (RuntimeException e) {
            // (not known)
        }
        alive.on();
        try (InputStream in = r.openInputStream(uri)) {
            if (in == null) return new PickedFile(name, mime, size, null, "read");
            ByteArrayOutputStream out = new ByteArrayOutputStream(size > 0 ? (int) size : 65536);
            byte[] buf = new byte[65536];
            int k;
            while ((k = in.read(buf)) > 0) {
                alive.on();
                out.write(buf, 0, k);
                // (the size the other app gave may be missing or wrong)
                if (out.size() > max) return new PickedFile(name, mime, -1, null, "too-big");
            }
            return new PickedFile(name, mime, size, out.toByteArray(), null);
        } catch (IOException | RuntimeException | OutOfMemoryError e) {
            Log.w(TAG, "file: read", e);
            return new PickedFile(name, mime, size, null, "read");
        }
    }
}
