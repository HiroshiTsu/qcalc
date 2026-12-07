package io.github.hiroshitsu.qcalc;

import android.content.Context;

import com.google.ar.core.ArCoreApk;

/**
 * (2.0.0, item 33) Whether this phone can measure with AR: asked by the page through Ar.state (by name, so that a build without ARCore
 * has none of it), only when the AR tool is opened. ARCore is "optional" (AndroidManifest.xml): QCalc installs on every phone, and
 * Google Play Services for AR is installed from Google Play only when measuring is started on a phone that supports it.
 */
public final class ArSupport {
    private ArSupport() {
    }

    /** "ready", "notinstalled", "old" (Google Play Services for AR too old), "unsupported", "checking" (ask again soon), "error". */
    public static String state(Context c) {
        ArCoreApk.Availability a = ArCoreApk.getInstance().checkAvailability(c);
        if (a == null) return "error";
        switch (a) {
            case SUPPORTED_INSTALLED:
                return "ready";
            case SUPPORTED_NOT_INSTALLED:
                return "notinstalled";
            case SUPPORTED_APK_TOO_OLD:
                return "old";
            case UNSUPPORTED_DEVICE_NOT_CAPABLE:
                return "unsupported";
            case UNKNOWN_CHECKING:
                return "checking";
            default:
                return "error";
        }
    }
}
