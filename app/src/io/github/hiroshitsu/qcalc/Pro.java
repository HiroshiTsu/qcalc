package io.github.hiroshitsu.qcalc;

import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.util.Log;

import org.json.JSONObject;

import java.io.File;

/**
 * QCalc Pro: a one-time purchase in Google Play (the one-time product PRODUCT_ID) that unlocks
 * features of the page (see "Pro" in app.js): a precision above 1000 digits, 3D graphs, the
 * color themes, exporting the history, and the Pro features of later versions.
 *
 * This class keeps the state and reports it to the page. The purchase itself is made by
 * PlayBilling (app/src-billing), which uses the Google Play Billing Library; it is part of the app
 * only when the app is built with the library (Gradle with qcalc.billing=true, see app/build.gradle).
 * It is loaded by its name, so that the app also builds and runs without it.
 *
 * "billing" as the page sees it:
 *   "debug"  a test build (package name ending in .debug): Pro is unlocked; the Pro panel can
 *            lock it, to see the app as without Pro
 *   "play"   PlayBilling is in the app: Pro can be bought (also while Google Play cannot be reached, or PlayBilling could not be
 *            started: that is said when the user buys or restores)
 *   "none"   a build without PlayBilling: Pro cannot be bought, so the page locks nothing
 *
 * (2.3.1, WA-4) What the build has, and whether it works now, are two things (included, store()): until 2.3.0 a PlayBilling that could not
 * be started counted as a build without it. A new user was then taken for one of before Pro, for good, and who had bought Pro was told
 * "none". A failure now gives nothing and takes nothing, and PlayBilling is started again the next time it is needed.
 *
 * Who used QCalc before Pro began keeps the Pro features ("legacy"): every start of a build
 * without billing marks the installation, and the first start of a build with billing also counts
 * an installation that already has a saved history or settings, or WebView data, from an
 * older version.
 */
final class Pro {

    static final String PRODUCT_ID = "qcalc_pro";
    /** Users of the versions before Pro keep the Pro features (see above). */
    private static final boolean LEGACY_USERS_KEEP_PRO = true;

    /** What PlayBilling does. Its methods may be called on any thread. */
    interface Store {
        /** Connects to Google Play and asks for the price and the purchases. */
        void start();

        /** Asks for the purchases (and the price, if it is not known yet) again. */
        void refresh();

        /** Shows Google Play's purchase screen. */
        void buy(Activity activity);

        /** Asks for the purchases and reports a message when there is none. */
        void restore();

        void end();
    }

    /** How PlayBilling reports to this class (on any thread). */
    interface Owner {
        /** The result of a query of the purchases or of a purchase: owned, or pending (paid later). */
        void owned(boolean owned, boolean pending);

        /** A purchase that is paid later, by its token: whether the user has not been told of it yet (from now on told). */
        boolean newPending(String token);

        /** The price in the user's currency, as Google Play shows it ("¥600"). */
        void price(String formatted);

        /** A message for the user, in English (the page translates the known ones). */
        void message(String text);
    }

    /** Google Play could not be reached (the page has it in the 10 languages: google-play-not-connected). */
    static final String CANNOT_CONNECT = "Could not connect to Google Play. Try again later.";

    /** Called with the JSON of an event for the page: {"event":"pro", …}. */
    interface Listener {
        void changed(String eventJson);
    }

    private final SharedPreferences prefs;
    private final Listener listener;
    private final Context app;
    private final String billing;
    /** Whether PlayBilling is in this build. */
    private final boolean included;
    /** PlayBilling, once it could be started (store()). */
    private Store store;
    private boolean ended;
    private boolean owned, pending, legacy, testLocked;
    private String price;

    Pro(Context context, Listener listener) {
        app = context.getApplicationContext();
        this.listener = listener;
        prefs = app.getSharedPreferences("pro", Context.MODE_PRIVATE);
        boolean debug = app.getPackageName().endsWith(".debug");
        included = !debug && hasPlayBilling();
        billing = debug ? "debug" : included ? "play" : "none";
        if (!included) {
            // a build in which Pro cannot be bought: whoever starts it used QCalc before Pro
            if (!prefs.getBoolean("pre_pro", false)) prefs.edit().putBoolean("pre_pro", true).apply();
        } else if (!prefs.getBoolean("era", false)) {
            // the first start of a build with billing (before the WebView or the engine write anything)
            boolean before = prefs.getBoolean("pre_pro", false) || usedBefore(app);
            // (on the disk before the WebView makes its folder: with apply(), a first start that ended at once (no WebView, or one being
            // updated) left the folder without this mark, and at the next start a new user counted as one of before Pro, for good)
            if (!prefs.edit().putBoolean("era", true).putBoolean("legacy", LEGACY_USERS_KEEP_PRO && before).commit()) Log.w("QCalc", "pro: not written");
        }
        owned = prefs.getBoolean("owned", false);
        legacy = included && prefs.getBoolean("legacy", false);
        testLocked = debug && prefs.getBoolean("test_locked", false);
        price = prefs.getString("price", null);
    }

    private static final String PLAY_BILLING = "io.github.hiroshitsu.qcalc.PlayBilling";

    /** Whether the app was built with PlayBilling; only a class that is not there says no, not one that cannot be used now. */
    private static boolean hasPlayBilling() {
        try {
            Class.forName(PLAY_BILLING, false, Pro.class.getClassLoader());
            return true;
        } catch (ClassNotFoundException e) {
            return false;
        } catch (LinkageError e) {
            return true;
        }
    }

    /** PlayBilling, started when it is first needed; null in a build without it, after end(), and when it cannot be started (the next call tries again). */
    private synchronized Store store() {
        if (store == null && included && !ended) store = loadStore();
        return ended ? null : store;
    }

    private Store loadStore() {
        try {
            Class<?> c = Class.forName(PLAY_BILLING);
            return (Store) c.getDeclaredConstructor(Context.class, Owner.class).newInstance(app, new Owner() {
                @Override
                public void owned(boolean isOwned, boolean isPending) {
                    setOwned(isOwned, isPending);
                }

                @Override
                public boolean newPending(String token) {
                    return isNewPending(token);
                }

                @Override
                public void price(String formatted) {
                    setPrice(formatted);
                }

                @Override
                public void message(String text) {
                    report(text);
                }
            });
        } catch (Throwable t) {
            Log.w("QCalc", "Google Play Billing", t);
            return null;
        }
    }

    /** Whether this installation has data of an older version (it used QCalc before). */
    private static boolean usedBefore(Context app) {
        File state = new File(app.getFilesDir(), "state");
        String[] names = state.list();
        if (names != null && names.length > 0) return true;
        File web = new File(app.getApplicationInfo().dataDir, "app_webview");
        return web.isDirectory();
    }

    void start() {
        Store s = store();
        if (s != null) s.start();
    }

    void refresh() {
        Store s = store();
        if (s != null) s.refresh();
    }

    void buy(Activity activity) {
        Store s = store();
        if (s != null) s.buy(activity);
        else if (included) report(CANNOT_CONNECT);
    }

    void restore() {
        Store s = store();
        if (s != null) s.restore();
        else report(included ? CANNOT_CONNECT : null);
    }

    void end() {
        Store s;
        synchronized (this) {
            ended = true; // (first: what is on its way is no longer told, nor kept: the next screen has asked for it itself)
            s = store;
        }
        if (s != null) s.end();
    }

    /** Test builds: see the app with or without Pro. */
    void setTestUnlocked(boolean unlocked) {
        if (!"debug".equals(billing)) return;
        synchronized (this) {
            testLocked = !unlocked;
        }
        prefs.edit().putBoolean("test_locked", !unlocked).apply();
        report(null);
    }

    synchronized boolean unlocked() {
        if ("debug".equals(billing)) return !testLocked;
        return included && (owned || legacy);
    }

    /** For QalcNative.proInfo(): {billing, pro, legacy, price, state}. */
    synchronized String info() {
        JSONObject o = new JSONObject();
        try {
            o.put("billing", billing);
            o.put("pro", unlocked());
            o.put("legacy", legacy && !owned);
            if (price != null) o.put("price", price);
            if (pending && !owned) o.put("state", "pending");
        } catch (Exception ignored) {
            // (cannot happen: plain values)
        }
        return o.toString();
    }

    private void setOwned(boolean isOwned, boolean isPending) {
        synchronized (this) {
            // the purchases are asked for whenever the app comes back to the screen: nothing new, no event
            if (ended || (owned == isOwned && pending == isPending)) return;
            owned = isOwned;
            pending = isPending;
            prefs.edit().putBoolean("owned", isOwned).apply(); // (in the order they are told, as the fields)
        }
        report(null);
    }

    /** The last pending purchase told is kept (only a number made from its token), over new screens and starts too. */
    private synchronized boolean isNewPending(String token) {
        if (ended) return false; // (the next screen asks, and tells it)
        String mark = token == null ? "" : Integer.toHexString(token.hashCode());
        if (mark.equals(prefs.getString("pending_told", null))) return false;
        prefs.edit().putString("pending_told", mark).apply();
        return true;
    }

    private void setPrice(String formatted) {
        if (formatted == null || formatted.isEmpty()) return;
        synchronized (this) {
            if (ended || formatted.equals(price)) return;
            price = formatted;
            prefs.edit().putString("price", formatted).apply();
        }
        report(null);
    }

    private void report(String message) {
        synchronized (this) {
            if (ended) return;
        }
        JSONObject o = new JSONObject();
        try {
            o.put("event", "pro");
            if (message != null) o.put("message", message);
        } catch (Exception ignored) {
            // (cannot happen: plain values)
        }
        listener.changed(o.toString());
    }
}
