package io.github.hiroshitsu.qcalc;

import android.content.Context;
import android.content.Intent;

import org.json.JSONException;
import org.json.JSONObject;

/**
 * (2.0.0, item 33) AR measuring, seen from the rest of the app without ARCore: the classes that use ARCore (app/src-ar: ArSupport,
 * ArMeasureActivity, ArGeom) are in the builds that have it (Gradle always; build-apk.sh and build-aab.sh only with ARCORE_AAR), and
 * are reached here by name, so that app/src builds without them (then the page is told "absent").
 */
final class Ar {
    static final String SUPPORT = "io.github.hiroshitsu.qcalc.ArSupport";
    static final String MEASURE = "io.github.hiroshitsu.qcalc.ArMeasureActivity";

    private Ar() {
    }

    /** Whether this build can measure with AR (ARCore built in). */
    static boolean built() {
        try {
            Class.forName(SUPPORT);
            return true;
        } catch (Throwable e) {
            return false;
        }
    }

    /** ArSupport.state, or "absent" (no ARCore in this build) or "error". */
    static String state(Context c) {
        try {
            Object s = Class.forName(SUPPORT).getMethod("state", Context.class).invoke(null, c);
            return s instanceof String ? (String) s : "error";
        } catch (ClassNotFoundException e) {
            return "absent";
        } catch (Throwable e) {
            return "error";
        }
    }

    /** The AR screen, with what the page asked for (JSON: mode, units, dec, t). */
    static Intent measure(Context c, String setup) {
        return new Intent().setClassName(c, MEASURE).putExtra("setup", setup);
    }

    /** The page's event of what the AR screen gave back (a result or an error, as JSON), or of a cancel. */
    static String event(String result) {
        try {
            JSONObject o = new JSONObject(result != null && result.length() <= 4000 ? result : "{}");
            if (o.length() == 0) return cancelled();
            o.put("event", "armeasure");
            return o.toString();
        } catch (JSONException e) {
            return error("failed");
        }
    }

    static String cancelled() {
        return "{\"event\":\"armeasure\",\"cancelled\":true}";
    }

    static String error(String code) {
        try {
            return new JSONObject().put("event", "armeasure").put("error", code).toString();
        } catch (JSONException e) {
            return "{\"event\":\"armeasure\",\"error\":\"failed\"}";
        }
    }
}
