package io.github.hiroshitsu.qcalc;

import android.content.Context;

import java.io.File;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.List;

/**
 * (2.2.1, fix/java-stop-221) The Java classes that run the engines (Engine, GiacEngine) and ask Google Play (PlayBilling), on a computer:
 * the production sources with the stand-ins of tests/java/stubs and a stand-in for the engines' program (fake-engine.py). Run by run.sh.
 */
public class EngineTest {
    static int passed, failed;

    interface Case { void run() throws Exception; }

    static void test(String id, String name, Case c) {
        try {
            c.run();
            passed++;
            System.out.println("PASS " + id + " " + name);
        } catch (Throwable t) {
            failed++;
            System.out.println("FAIL " + id + " " + name + ": " + t);
        }
    }

    static void has(String text, String part) {
        if (text == null || !text.contains(part)) throw new AssertionError("no " + part + " in " + text);
    }

    static void same(Object a, Object b) {
        if (!String.valueOf(a).equals(String.valueOf(b))) throw new AssertionError(a + " is not " + b);
    }

    static File program;

    /** A new app: its folder with the two programs. */
    static Context app() throws Exception {
        File dir = Files.createTempDirectory("qcalc-java").toFile(), lib = new File(dir, "lib");
        lib.mkdirs();
        for (String n : new String[] {"libqalcengine.so", "libgiacengine.so"}) {
            File f = new File(lib, n);
            Files.copy(program.toPath(), f.toPath());
            f.setExecutable(true);
        }
        return new Context(dir);
    }

    static <T> T make(Class<T> c, Context ctx) throws Exception {
        var k = c.getDeclaredConstructor(Context.class);
        k.setAccessible(true);
        return k.newInstance(ctx);
    }

    static List<String> asked(Context ctx) throws Exception {
        File f = new File(ctx.getFilesDir(), "requests.log");
        List<String> l = new ArrayList<>();
        if (f.isFile()) for (String s : Files.readAllLines(f.toPath())) l.add(s);
        return l;
    }

    static String ans(Context ctx) {
        return ctx.getSharedPreferences("engine", 0).getString("ans", null);
    }

    static String calc(int id, String expr) {
        return "{\"id\":" + id + ",\"cmd\":\"calc\",\"expr\":\"" + expr + "\",\"timeout\":5000}";
    }

    /** Presses "stop" when the program has been asked for what (the request is on its way then). */
    static Thread stopWhen(Context ctx, String what, Runnable cancel) {
        Thread t = new Thread(() -> {
            try {
                for (int i = 0; i < 400 && !asked(ctx).contains(what); i++) Thread.sleep(10);
                Thread.sleep(100);
            } catch (Exception e) {
                throw new RuntimeException(e);
            }
            cancel.run();
        });
        t.start();
        return t;
    }

    public static void main(String[] args) throws Exception {
        program = new File(args[0]);
        test("JE-01", "stop pressed while ans is given back to a new engine: the calculation is stopped, not run", () -> {
            Context c = app();
            c.getSharedPreferences("engine", 0).edit().putString("ans", "slow1").apply();
            Engine e = make(Engine.class, c);
            Thread t = stopWhen(c, "set_ans slow1", e::cancel);
            has(e.call(calc(5, "1+1")), "\"code\":\"cancelled\"");
            t.join();
            same(asked(c).contains("calc 1+1"), false);
        });
        test("JE-02", "and ans is not forgotten: the next calculation has it", () -> {
            Context c = app();
            c.getSharedPreferences("engine", 0).edit().putString("ans", "slow2").apply();
            Engine e = make(Engine.class, c);
            Thread t = stopWhen(c, "set_ans slow2", e::cancel);
            e.call(calc(5, "1+1"));
            t.join();
            same(ans(c), "slow2");
            has(e.call(calc(6, "ans+1")), "\"result\":\"ans+1\"");
            same(asked(c).lastIndexOf("set_ans slow2") > 0, true);
            same(ans(c), "slow2");
        });
        test("JE-03", "an ans the engine does not take, or that ends it, is forgotten, and the calculation is run", () -> {
            for (String bad : new String[] {"bad", "die"}) {
                Context c = app();
                c.getSharedPreferences("engine", 0).edit().putString("ans", bad).apply();
                Engine e = make(Engine.class, c);
                has(e.call(calc(7, "2+2")), "\"result\":\"2+2\"");
                same(ans(c), null);
            }
        });
        test("JE-04", "a new ans is kept, and given to the engine started after restart", () -> {
            Context c = app();
            Engine e = make(Engine.class, c);
            e.call(calc(1, "store3"));
            for (int i = 0; i < 100 && ans(c) == null; i++) Thread.sleep(10);
            same(ans(c), "store3");
            has(e.call(calc(2, "restart")), "\"restart\":true");
            has(e.call(calc(3, "4+4")), "\"result\":\"4+4\"");
            same(asked(c).contains("set_ans store3"), true);
            same(asked(c).contains("not through the gate"), false); // (2.3.1, D-189: with whole_words, a word that is no name now is refused)
        });
        test("JE-04b", "(RV-3) the constant of an integral is kept as 'C', not as the unit C, for the next engine", () -> {
            Context c = app();
            Engine e = make(Engine.class, c);
            e.call(calc(1, "store_C"));
            for (int i = 0; i < 100 && ans(c) == null; i++) Thread.sleep(10);
            same(ans(c), "(1/3)*x^3+'C'");
            e.call(calc(2, "store_2C"));
            for (int i = 0; i < 100 && ans(c).startsWith("(1/3)"); i++) Thread.sleep(10);
            same(ans(c), "1.5x² C + 'C'");
            has(e.call(calc(3, "restart")), "\"restart\":true");
            has(e.call(calc(4, "4+4")), "\"result\":\"4+4\"");
            same(asked(c).contains("set_ans 1.5x² C + 'C'"), true);
        });
        test("JE-05", "stop pressed in a calculation, an engine that ends: said, and the next calculation works", () -> {
            Context c = app();
            Engine e = make(Engine.class, c);
            Thread t = stopWhen(c, "calc slow", e::cancel);
            has(e.call(calc(1, "slow")), "\"code\":\"cancelled\"");
            t.join();
            has(e.call(calc(2, "die")), "\"code\":\"crash\"");
            has(e.call(calc(3, "5+5")), "\"result\":\"5+5\"");
        });
        test("JE-07", "stop pressed while the engine is started with the app (warmUp): ans is not forgotten", () -> {
            Context c = app();
            c.getSharedPreferences("engine", 0).edit().putString("ans", "slow3").apply();
            Engine e = make(Engine.class, c);
            Thread t = stopWhen(c, "set_ans slow3", e::cancel);
            e.warmUp();
            t.join();
            has(e.call(calc(1, "ans+1")), "\"result\":\"ans+1\"");
            same(ans(c), "slow3");
        });
        test("JE-06", "Giac: stop pressed in a calculation; an old stop does not stop the next one", () -> {
            Context c = app();
            GiacEngine g = make(GiacEngine.class, c);
            Thread t = stopWhen(c, "calc slow", g::cancel);
            has(g.call(calc(1, "slow")), "\"code\":\"cancelled\"");
            t.join();
            g.cancel();
            has(g.call(calc(2, "6+6")), "\"result\":\"6+6\"");
        });
        test("JE-09", "the page is told of each new engine but the first, before the answer of what it asks (2.6.0: the names made with := are given back)", () -> {
            Context c = app();
            Engine e = make(Engine.class, c);
            List<String> said = java.util.Collections.synchronizedList(new ArrayList<>());
            e.setEventListener(said::add);
            has(e.call(calc(1, "1+1")), "\"result\":\"1+1\"");
            same(said, "[]");
            has(e.call(calc(2, "restart")), "\"restart\":true");
            has(e.call(calc(3, "2+2")), "\"result\":\"2+2\"");
            same(said, "[{\"event\":\"engine\"}]");
            has(e.call(calc(4, "die")), "\"code\":\"crash\"");
            e.call(calc(5, "3+3"));
            same(said.size(), 2);
            e.cancel(); // (nothing is worked out: the process is ended all the same, as when the phone ends it)
            Thread.sleep(300);
            has(e.call(calc(6, "4+4")), "\"result\":\"4+4\"");
            same(said.size(), 3);
            e.call(calc(7, "5+5"));
            same(said.size(), 3);
        });
        test("JB-01", "Restore without Google Play: said once; the next look at the purchases (the app shown again) says nothing", () -> {
            List<String> said = new ArrayList<>();
            PlayBilling b = new PlayBilling(app(), new Pro.Owner() {
                @Override public void owned(boolean o, boolean p) { }
                @Override public boolean newPending(String t) { return true; }
                @Override public void price(String f) { }
                @Override public void message(String m) { said.add(m); }
            });
            com.android.billingclient.api.BillingClient.setup = com.android.billingclient.api.BillingClient.BillingResponseCode.SERVICE_UNAVAILABLE;
            b.restore();
            same(said, "[Could not connect to Google Play. Try again later.]");
            com.android.billingclient.api.BillingClient.setup = com.android.billingclient.api.BillingClient.BillingResponseCode.OK;
            b.refresh();
            same(said, "[Could not connect to Google Play. Try again later.]");
            b.restore();
            same(said.get(said.size() - 1), "No purchase of QCalc Pro was found");
            same(said.size(), 2);
        });
        test("JB-02", "a purchase found by the number of its product (getProductsList, Billing 9.2.1): paid, pending, another product, none", () -> {
            List<String> told = new ArrayList<>();
            PlayBilling b = new PlayBilling(app(), new Pro.Owner() {
                @Override public void owned(boolean o, boolean p) { told.add(o + "," + p); }
                @Override public boolean newPending(String t) { return true; }
                @Override public void price(String f) { }
                @Override public void message(String m) { }
            });
            Object[][] cases = { {"qcalc_pro", 1, "true,false"}, {"qcalc_pro", 2, "false,true"}, {"other", 1, "false,false"} };
            for (Object[] c : cases) {
                com.android.billingclient.api.BillingClient.purchases = java.util.Collections.singletonList(new com.android.billingclient.api.Purchase((String) c[0], (Integer) c[1]));
                b.refresh();
                same(told.get(told.size() - 1), c[2]);
            }
            com.android.billingclient.api.BillingClient.purchases = new ArrayList<>();
            b.refresh();
            same(told.get(told.size() - 1), "false,false");
        });
        test("JB-03", "Google Play goes away before it is connected: said, and what was asked for is not done later by itself (NG-231)", () -> {
            List<String> said = new ArrayList<>();
            PlayBilling b = new PlayBilling(app(), new Pro.Owner() {
                @Override public void owned(boolean o, boolean p) { }
                @Override public boolean newPending(String t) { return true; }
                @Override public void price(String f) { }
                @Override public void message(String m) { said.add(m); }
            });
            com.android.billingclient.api.BillingClient.lost = true;
            b.buy(new android.app.Activity());
            b.restore();
            same(said, "[Could not connect to Google Play. Try again later., Could not connect to Google Play. Try again later.]");
            com.android.billingclient.api.BillingClient.lost = false;
            b.refresh();
            same(said.size(), 2);
        });
        System.out.println("\n" + passed + " passed, " + failed + " failed");
        System.exit(failed == 0 && passed == 12 ? 0 : 1);
    }
}
