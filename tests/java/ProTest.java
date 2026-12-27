package io.github.hiroshitsu.qcalc;

import android.app.Activity;
import android.content.Context;

import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClient.BillingResponseCode;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.QueryProductDetailsResult;

import java.io.File;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * (2.3.1, WA-4, WA-6) Who has QCalc Pro: Pro and PlayBilling of the app with a stand-in for Google Play (stubs/). A failure of Google Play
 * gives and takes nothing; an answer older than what is known changes nothing; and what was bought, or given to the users of the versions
 * before Pro, stays. Run by tests/java/run.sh, once with PlayBilling in the build and once without ("none").
 */
public class ProTest {
    static int passed, failed;
    static final String SORRY = "Could not connect to Google Play. Try again later.", NONE = "No purchase of QCalc Pro was found",
            WAITS = "The payment is pending. QCalc Pro will be unlocked when it is complete.";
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
        System.exit(failed == 0 && passed == (args.length > 0 ? 2 : 26) ? 0 : 1);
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

        // the app ends right after its first start (the WebView cannot be made), before what was only applied reached the disk
        for (boolean before : new boolean[] {false, true}) {
            c = phone(before);
            new App(c); // (not ended: no end of the screen is told)
            c.getSharedPreferences("pro", 0).crash();
            check(before ? "PR20" : "PR19", before ? "a user of before Pro after such an end: keeps Pro" : "a new user whose first start ended at once: the data of the WebView is no sign of a user of before", start(c), before ? "play pro legacy" : "play free");
        }

        // WA-6: the order of the answers
        c = phone(false);
        BillingClient.hold = true;
        a = new App(c);
        update(PAID);
        String bought = a.state();
        BillingClient.answer(0, BillingResponseCode.OK, EMPTY);
        check("PR09", "asked before the purchase, answered after it: Pro stays, also at the next start", bought + ", " + a.state() + ", " + start(c), "play pro, play pro, play pro");
        a.pro.refresh();
        BillingClient.answer(BillingClient.asked.size() - 1, BillingResponseCode.OK, EMPTY);
        check("PR10", "asked after it, and there is none any more (a refund): Pro ends", a.state(), "play free");
        c = phone(false);
        BillingClient.hold = true;
        a = new App(c);
        a.pro.refresh();
        BillingClient.answer(1, BillingResponseCode.OK, PAID);
        BillingClient.answer(0, BillingResponseCode.OK, EMPTY);
        check("PR11", "two questions answered in the other order: the later one counts", a.state(), "play pro");
        a.pro.refresh();
        BillingClient.answer(2, BillingResponseCode.NETWORK_ERROR, EMPTY);
        check("PR12", "a question that failed takes nothing away", a.state(), "play pro");
        update(one("something_else", Purchase.PurchaseState.PURCHASED));
        check("PR13", "a purchase of another product says nothing of Pro", a.state(), "play pro");

        c = phone(false);
        c.getSharedPreferences("pro", 0).edit().putBoolean("era", true).putBoolean("owned", true).apply();
        BillingClient.hold = true;
        a = new App(c);
        App b = new App(c); // (the screen made again)
        a.pro.end();
        int said = a.said.size();
        BillingClient.answer(1, BillingResponseCode.OK, PAID);
        BillingClient.answer(0, BillingResponseCode.OK, EMPTY);
        check("PR14", "an answer to a screen that is gone changes nothing and is not told", b.state() + " " + (a.said.size() - said) + ", " + start(c), "play pro 0, play pro");

        c = phone(false);
        BillingClient.hold = true;
        a = new App(c);
        a.pro.restore();
        a.pro.refresh();
        BillingClient.answer(2, BillingResponseCode.OK, EMPTY);
        BillingClient.answer(1, BillingResponseCode.OK, EMPTY);
        if (BillingClient.asked.size() > 3) BillingClient.answer(3, BillingResponseCode.OK, EMPTY);
        check("PR15", "Restore whose answer came too late is asked again, and answered once", a.messages(), NONE);

        c = phone(false);
        BillingClient.holdConnect = true;
        a = new App(c);
        a.pro.restore();
        a.pro.end();
        BillingClient.hold = true;
        BillingClient.connections.get(0).run();
        check("PR16", "connected after the end: what waited is not asked", BillingClient.asked.size() + a.messages(), "0");

        c = phone(false);
        BillingClient.hold = true;
        a = new App(c);
        update(one(Pro.PRODUCT_ID, Purchase.PurchaseState.PENDING));
        String waits = a.state();
        a.pro.refresh();
        BillingClient.answer(1, BillingResponseCode.OK, PAID);
        check("PR17", "paid later: pending, then Pro", waits + ", " + a.state(), "play free pending, play pro");
        BillingClient.answer(0, BillingResponseCode.OK, null);
        a.pro.refresh();
        BillingClient.answer(2, BillingResponseCode.OK, null);
        check("PR18", "an answer without a list is no answer", a.state(), "play pro");

        // (2.3.1, the review of the Java) Google Play says "you have it already": what came of asking for it is said, at the Buy button and at the end of the purchase screen
        String[] ends = {"", "", ""};
        for (int k = 0; k < 3; k++) for (boolean atOnce : new boolean[] {true, false}) {
            c = phone(false);
            BillingClient.products = new QueryProductDetailsResult() {
                @Override public List<ProductDetails> getProductDetailsList() {
                    return Collections.singletonList(new ProductDetails() { @Override public String getProductId() { return Pro.PRODUCT_ID; } });
                }
            };
            a = new App(c);
            BillingClient.hold = true;
            if (atOnce) {
                BillingClient.launch = BillingResponseCode.ITEM_ALREADY_OWNED;
                a.pro.buy(new Activity());
            } else {
                BillingClient.updates.onPurchasesUpdated(new BillingResult(BillingResponseCode.ITEM_ALREADY_OWNED), null);
            }
            BillingClient.answer(0, k == 0 ? BillingResponseCode.NETWORK_ERROR : BillingResponseCode.OK, k == 2 ? PAID : EMPTY);
            ends[k] += (atOnce ? "" : " | ") + a.state() + ": " + a.messages();
        }
        check("PR21", "had already, but it could not be asked for: said", ends[0], "play free: " + SORRY + " | play free: " + SORRY);
        check("PR22", "had already, and it is not found: said", ends[1], "play free: " + NONE + " | play free: " + NONE);
        check("PR23", "had already, and it is found: Pro, without a message", ends[2], "play pro:  | play pro: ");

        // a payment that is made later is told once for each purchase, however often the app is shown or started again
        c = phone(false);
        a = new App(c);
        BillingClient.purchases = Collections.singletonList(new Purchase(Pro.PRODUCT_ID, Purchase.PurchaseState.PENDING, "token-1"));
        update(BillingClient.purchases);
        a.pro.refresh();
        a.pro.refresh();
        String once = a.messages();
        a.pro.end();
        App later = new App(c);
        later.pro.refresh();
        check("PR24", "a pending payment is told once, also over a new start; its state stays", once + "|" + later.messages() + "|" + later.state(), WAITS + "||play free pending");
        later.pro.restore();
        check("PR25", "Restore says it again: it was asked", later.messages(), WAITS);
        BillingClient.purchases = Collections.singletonList(new Purchase(Pro.PRODUCT_ID, Purchase.PurchaseState.PENDING, "token-2"));
        later.pro.refresh();
        later.pro.refresh();
        check("PR26", "another purchase is told once too", later.messages(), WAITS + " / " + WAITS);
    }
}
