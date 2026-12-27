package io.github.hiroshitsu.qcalc;

import android.app.Activity;
import android.content.Context;

import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClient.BillingResponseCode;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.Purchase;

import java.io.File;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * (2.3.1, WA-4) Who has QCalc Pro: Pro and PlayBilling of the app with a stand-in for Google Play (stubs/). A failure of Google Play
 * gives and takes nothing; and what was bought, or given to the users of the versions before Pro, stays. Run by tests/java/run.sh, once with PlayBilling in the build and once without ("none").
 */
public class ProTest {
    static int passed, failed;
    static final String SORRY = "Could not connect to Google Play. Try again later.", NONE = "No purchase of QCalc Pro was found";
    static final List<Purchase> EMPTY = new ArrayList<>(), PAID = one(Pro.PRODUCT_ID, Purchase.PurchaseState.PURCHASED);

    static List<Purchase> one(String id, int state) {
        return Collections.singletonList(new Purchase(id, state));
    }

    static void check(String id, String what, String got, String want) {
        boolean ok = got.equals(want);
        if (ok) passed++; else failed++;
        System.out.println((ok ? "PASS " : "FAIL ") + id + "  " + what + (ok ? "" : ": got <" + got + "> for <" + want + ">"));
    }

    /** An installation: its files and settings stay from one start of the app to the next. */
    static Context phone(boolean usedBefore) throws Exception {
        BillingClient.fresh();
        File dir = Files.createTempDirectory("pro").toFile();
        if (usedBefore) {
            new File(dir, "state").mkdir();
            new File(dir, "state/qalc.history").createNewFile();
        }
        return new Context(dir);
    }

    static final class App {
        final List<String> said = new ArrayList<>();
        final Pro pro;

        App(Context c) {
            pro = new Pro(c, json -> said.add(json.contains("message") ? json.replaceAll(".*\"message\":\"|\"}.*", "") : "changed"));
            pro.start();
            new File(c.getFilesDir(), "app_webview").mkdir(); // (the WebView has its data from the first start on)
        }

        String state() {
            String i = pro.info();
            return i.replaceAll(".*\"billing\":\"(\\w+)\".*", "$1") + (i.contains("\"pro\":true") ? " pro" : " free") + (i.contains("\"legacy\":true") ? " legacy" : "") + (i.contains("pending") ? " pending" : "");
        }

        String messages() {
            StringBuilder b = new StringBuilder();
            for (String s : said) if (!s.equals("changed")) b.append(b.length() > 0 ? " / " : "").append(s);
            return b.toString();
        }
    }

    static void update(List<Purchase> p) {
        BillingClient.updates.onPurchasesUpdated(new BillingResult(BillingResponseCode.OK), p);
    }

    static String start(Context c) {
        App a = new App(c);
        String s = a.state();
        a.pro.end();
        return s;
    }

    public static void main(String[] args) throws Exception {
        if (args.length > 0) none();
        else billing();
        System.out.println(passed + " passed, " + failed + " failed");
        System.exit(failed == 0 && passed == (args.length > 0 ? 2 : 8) ? 0 : 1);
    }

    /** A build without PlayBilling: nothing is locked, and who uses it is a user of before Pro. */
    static void none() throws Exception {
        Context c = phone(false);
        App a = new App(c);
        check("PN01", "without Google Play Billing in the build", a.state() + " " + c.getSharedPreferences("pro", 0).getBoolean("pre_pro", false), "none free true");
        a.pro.restore();
        a.pro.buy(new Activity());
        check("PN02", "Restore there says no message", a.messages(), "");
    }

    static void billing() throws Exception {
        // WA-4: Google Play Billing in the build, but not started
        Context c = phone(false);
        check("PR01", "a new user", start(c) + ", " + start(c), "play free, play free");
        c = phone(false);
        BillingClient.broken = 1;
        check("PR02", "a new user whose first start could not start Google Play Billing: no Pro of the users of before", start(c) + ", " + start(c), "play free, play free");
        c = phone(true);
        BillingClient.broken = 1;
        check("PR03", "a user of before Pro with the same failure keeps Pro", start(c) + ", " + start(c), "play pro legacy, play pro legacy");
        c = phone(false);
        BillingClient.purchases = PAID;
        start(c);
        BillingClient.broken = 1;
        App a = new App(c);
        check("PR04", "Pro bought: it stays while Google Play Billing cannot be started", a.state() + " " + a.pro.unlocked(), "play pro true");
        c = phone(false);
        c.getSharedPreferences("pro", 0).edit().putBoolean("era", true).putBoolean("pre_pro", true).putBoolean("legacy", true).apply();
        BillingClient.broken = 1;
        check("PR05", "who was given Pro by a version before keeps it", start(c) + ", " + start(c), "play pro legacy, play pro legacy");
        c = phone(false);
        BillingClient.broken = 1;
        BillingClient.purchases = PAID;
        a = new App(c);
        String first = a.state();
        a.pro.refresh(); // (the app shown again)
        check("PR06", "started again when the app is shown again: the purchase is found", first + ", " + a.state(), "play free, play pro");
        c = phone(false);
        BillingClient.broken = 9;
        a = new App(c);
        a.pro.refresh();
        String quiet = a.messages();
        a.pro.buy(new Activity());
        a.pro.restore();
        check("PR07", "Buy and Restore say that Google Play could not be reached; the app shown again says nothing", quiet + "|" + a.messages(), "|" + SORRY + " / " + SORRY);
        c = phone(false);
        BillingClient.throwing = true;
        String thrown = "";
        a = null;
        try {
            a = new App(c);
            a.pro.restore();
            thrown = a.messages();
            BillingClient.throwing = false;
            a.pro.restore();
            thrown += " / " + a.said.get(a.said.size() - 1);
        } catch (RuntimeException e) {
            thrown = "thrown " + e;
        }
        check("PR08", "the connection that throws is a failure like the others, and the next one is made", thrown, SORRY + " / " + NONE);

    }
}
