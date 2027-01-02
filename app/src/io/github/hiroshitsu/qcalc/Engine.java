package io.github.hiroshitsu.qcalc;

import android.app.LocaleManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.res.Resources;
import android.os.Build;
import android.os.LocaleList;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.util.Currency;
import java.util.Locale;
import java.util.Map;
import java.util.TimeZone;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;

/**
 * Runs the calculation engine (libqalculate, packaged as lib/arm64-v8a/libqalcengine.so)
 * as a child process and talks to it with one JSON object per line.
 *
 * Every request has a deadline: if the engine does not answer in time (a calculation that
 * cannot be interrupted, or a hang), the process is killed and started again on the next
 * request. The engine reports each new "ans" value as an event line; the value is kept in
 * SharedPreferences and given back to a new engine process, so "ans" survives restarts.
 */
final class Engine {

    interface Callback {
        void done(String response);
    }

    /** Receives event lines from the engine (for example the text of a new "ans"). */
    interface EventListener {
        void onEvent(String json);
    }

    private static final String EOF = "\u0000EOF";
    private static final String ANS_EVENT = "{\"event\":\"ans\"";
    /**
     * Time on top of a request's own timeout. The engine answers by itself 3 s after the time
     * limit (and then exits); this is only a backstop for an engine that does not answer at all.
     */
    private static final long GRACE_MS = 10000;
    private static final long DEFAULT_TIMEOUT_MS = 30000;
    /**
     * Longest "ans" value that is kept. An approximate result with 200000 digits (the highest
     * precision) is saved as "interval(lower, upper)", about 400000 characters.
     */
    private static final int MAX_SAVED_ANSWER = 500000;

    private static Engine instance;

    static synchronized Engine get(Context context) {
        if (instance == null) instance = new Engine(context.getApplicationContext());
        return instance;
    }

    private final Context ctx;
    private static boolean ratesPlaced; // (guarded by this: ensureRunning is called with the lock)
    private final SharedPreferences prefs;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private Process proc;
    private BufferedWriter toEngine;
    private LinkedBlockingQueue<String> lines;
    private volatile Process currentProcess;
    private volatile String lastAnswer;
    /** The saved "ans" has been read (savedAnswer); only the worker thread reads or sets it. */
    private boolean answerRead;
    private volatile boolean cancelled;
    /** A request is being worked on (call): a stop counts also while its engine is started. */
    private volatile boolean busy;
    private volatile EventListener listener;

    private Engine(Context context) {
        ctx = context;
        // the saved "ans" (up to MAX_SAVED_ANSWER characters) is read by the worker thread when the
        // engine starts (savedAnswer), not here on the main thread while the app starts (1.12.0)
        prefs = ctx.getSharedPreferences("engine", Context.MODE_PRIVATE);
    }

    /** The "ans" to give a new engine process: the newest one, or the one saved by an earlier run. */
    private String savedAnswer() {
        if (!answerRead) {
            answerRead = true;
            if (lastAnswer == null) lastAnswer = prefs.getString("ans", null);
        }
        return lastAnswer;
    }

    File userDir() {
        File dir = new File(ctx.getFilesDir(), "qalculate");
        if (!dir.isDirectory()) dir.mkdirs();
        return dir;
    }

    void setEventListener(EventListener l) {
        listener = l;
    }

    void clearEventListener(EventListener l) {
        if (listener == l) listener = null;
    }

    /** Starts the engine in the background so that the first calculation is fast. */
    void warmUp() {
        worker.execute(new Runnable() {
            @Override
            public void run() {
                synchronized (Engine.this) {
                    // ((2.2.1, JV-a) busy, as for a request: a stop while ans is given back does not lose ans)
                    cancelled = false;
                    busy = true;
                    try {
                        ensureRunning();
                    } catch (IOException ignored) {
                        // (the first request starts it again, and says why it cannot)
                    } finally {
                        busy = false;
                    }
                }
            }
        });
    }

    void submit(final String request, final Callback callback) {
        worker.execute(new Runnable() {
            @Override
            public void run() {
                String response;
                try {
                    response = call(request);
                } catch (RuntimeException | OutOfMemoryError e) {
                    response = error(null, "Communication with the calculation engine failed (" + e + ")", "engine");
                }
                callback.done(response);
            }
        });
    }

    /**
     * Stops the calculation in progress: the engine process is killed (the request then
     * returns "cancelled") and it is started again on the next request.
     * Not synchronized on purpose: call() holds the lock while it waits.
     */
    void cancel() {
        if (busy) cancelled = true;
        Process p = currentProcess;
        if (p != null) {
            cancelled = true;
            p.destroy();
        }
    }

    /** Sends one request and waits for its response line. Safe to call from any background thread. */
    synchronized String call(String request) {
        if (request == null || request.indexOf('\n') >= 0 || request.indexOf('\r') >= 0) {
            return error(null, "The request is not valid", "bad_request");
        }
        Object id;
        long budget = DEFAULT_TIMEOUT_MS;
        try {
            JSONObject r = new JSONObject(request);
            id = r.opt("id");
            long requestTimeout = r.optLong("timeout", 0);
            JSONArray exprs = r.optJSONArray("exprs");
            int n = exprs != null ? Math.max(1, exprs.length()) : 1;
            if (requestTimeout > 0) budget = requestTimeout * n + GRACE_MS;
        } catch (Exception e) {
            return error(null, "The request is not valid", "bad_request");
        }

        cancelled = false;
        busy = true;
        try {
            return run(request, id, budget);
        } finally {
            busy = false;
        }
    }

    private String run(String request, Object id, long budget) {
        String lastError = "";
        for (int attempt = 0; attempt < 2; attempt++) {
            boolean sent = false;
            try {
                ensureRunning();
                syncTimeZone();
                // ((2.2.1, fix/java-stop-221) stopped while the engine was started: the request is not sent
                if (cancelled) return error(id, "The calculation was stopped", "cancelled");
                write(request);
                sent = true;
                String line = await(id, budget);
                if (line != null && !EOF.equals(line)) {
                    // the engine exits after this reply (time limit, out of memory): start a new one next time
                    if (line.contains("\"restart\":true")) stop();
                    return line;
                }
                stop();
                if (cancelled) return error(id, "The calculation was stopped", "cancelled");
                if (line == null) return error(id, "The calculation took too long and was stopped", "timeout");
                // The engine ended while working on this request. It is not sent again:
                // the same request would most likely end the new engine too.
                return error(id, "The calculation engine stopped unexpectedly. Try a simpler expression.", "crash");
            } catch (IOException e) {
                stop();
                if (cancelled) return error(id, "The calculation was stopped", "cancelled");
                lastError = e.getMessage() != null ? e.getMessage() : e.toString();
                if (sent) return error(id, "Communication with the calculation engine failed (" + lastError + ")", "engine");
                // writing failed: the engine had already exited; start it again and send once more
            }
        }
        return error(id, "Could not start the calculation engine (" + lastError + ")", "engine");
    }

    /** The UTC offset the running engine was given (POSIX TZ, see posixTimeZone). */
    private String engineTz;

    /**
     * (1.17.1, item 11 of the list for 1.17, the ECC review of 1.16.4, LOW) After a change of summer time or of the time zone the
     * engine kept the offset it was started with: now and today were an hour (or more) off until the app was opened again. The new
     * offset is given to it (set_tz); an engine that does not take it is started again with it.
     */
    private void syncTimeZone() throws IOException {
        String tz = posixTimeZone();
        if (tz.equals(engineTz)) return;
        write("{\"id\":-2,\"cmd\":\"set_tz\",\"tz\":\"" + tz + "\"}");
        String reply = await(-2, 5000);
        if (reply != null && !EOF.equals(reply) && reply.contains("\"set\":true")) { engineTz = tz; return; }
        stop();
        ensureRunning();
    }

    private void write(String request) throws IOException {
        toEngine.write(request);
        toEngine.write('\n');
        toEngine.flush();
    }

    /**
     * Waits for the complete response line with the same id (stray, stale or cut-off lines are
     * skipped). Returns null on timeout and EOF if the engine exited.
     */
    private String await(Object id, long timeoutMs) {
        String prefix = "{\"id\":" + jsonId(id) + ",";
        // (how long, not the time of day, which jumps when the clock is set)
        long deadline = System.nanoTime() / 1000000 + timeoutMs;
        try {
            while (true) {
                long left = deadline - System.nanoTime() / 1000000;
                if (left <= 0) return null;
                String line = lines.poll(left, TimeUnit.MILLISECONDS);
                if (line == null || EOF.equals(line)) return line;
                if (line.startsWith(prefix) && line.endsWith("}")) return line;
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return null;
        }
    }

    private static String jsonId(Object id) {
        if (id == null || id == JSONObject.NULL) return "null";
        if (id instanceof String) return JSONObject.quote((String) id);
        return String.valueOf(id);
    }

    private static String error(Object id, String message, String code) {
        try {
            JSONObject err = new JSONObject();
            err.put("id", id == null ? JSONObject.NULL : id);
            err.put("ok", false);
            err.put("error", message);
            err.put("code", code);
            return err.toString();
        } catch (Exception e) {
            return "{\"id\":null,\"ok\":false,\"error\":\"engine error\"}";
        }
    }

    /**
     * ((2.3.1, RV-3) the text of "ans" with the constant of an integral as 'C'. In "value" it is a bare C, which a new engine reads as
     * a coulomb: ans of integrate(x^2) was x³/3 + 1 C after the engine was started again. "input" of the same event tells it from
     * the unit: when every C of the value is the constant they are written 'C', and where both are there "input" itself is kept)
     */
    static String constantKept(String value, String input) {
        int n = (input.length() - input.replace("'C'", "").length()) / 3;
        if (n == 0) return value;
        String kept = value.replaceAll("(?<![\\p{L}\\p{N}_'])C(?![\\p{L}\\p{N}_'])", "'C'");
        return (kept.length() - kept.replace("'C'", "").length()) / 3 == n ? kept : input;
    }

    /** An "ans" event from the engine: remember the value for the next engine process. */
    private void onAnswerEvent(String line) {
        try {
            JSONObject o = new JSONObject(line);
            String value = constantKept(o.optString("value", ""), o.optString("input", ""));
            if (value.length() == 0 || value.length() > MAX_SAVED_ANSWER) value = null;
            lastAnswer = value;
            prefs.edit().putString("ans", value).apply();
        } catch (Exception ignored) {
            // (not an event that can be read: "ans" stays as it was)
        }
    }

    /** (2.6.0, feature/ac-stop-260) whether an engine has been started before: see the event "engine" below. */
    private boolean startedBefore;

    private void ensureRunning() throws IOException {
        if (proc != null && isAlive(proc)) return;
        stop();
        if (!ratesPlaced) {
            ratesPlaced = true; // (once for each start of the app: the rates that came with it, where the engine has older ones)
            RatesFiles.place(new RatesFiles.Source() {
                @Override
                public InputStream open(String name) throws IOException {
                    return ctx.getAssets().open("rates/" + name);
                }
            }, userDir());
            RatesFiles.agree(userDir()); // (files of two hours, from an update of another day: FX-1)
        }
        File exe = new File(ctx.getApplicationInfo().nativeLibraryDir, "libqalcengine.so");
        ProcessBuilder pb = new ProcessBuilder(exe.getAbsolutePath());
        Map<String, String> env = pb.environment();
        env.put("HOME", ctx.getFilesDir().getAbsolutePath());
        env.put("QALCULATE_USER_DIR", userDir().getAbsolutePath());
        engineTz = posixTimeZone();
        env.put("TZ", engineTz);
        env.put("LANG", "C.UTF-8");
        String currency = localCurrency(ctx);
        if (currency != null) env.put("QALC_CURRENCY", currency);
        pb.directory(ctx.getFilesDir());
        final Process p = pb.start();
        proc = p;
        currentProcess = p;
        toEngine = new BufferedWriter(new OutputStreamWriter(p.getOutputStream(), "UTF-8"));
        final LinkedBlockingQueue<String> queue = new LinkedBlockingQueue<String>();
        lines = queue;
        final BufferedReader reader = new BufferedReader(new InputStreamReader(p.getInputStream(), "UTF-8"));
        Thread readerThread = new Thread(new Runnable() {
            @Override
            public void run() {
                try {
                    String line;
                    while ((line = reader.readLine()) != null) {
                        if (line.startsWith(ANS_EVENT)) {
                            onAnswerEvent(line);
                            EventListener l = listener;
                            if (l != null) l.onEvent(line);
                        } else {
                            queue.add(line);
                        }
                    }
                } catch (IOException | OutOfMemoryError ignored) {
                    // (the process ended: EOF below)
                } finally {
                    queue.add(EOF); // (whatever stopped the reading: the request must not wait for its whole time)
                }
            }
        }, "qalc-stdout");
        readerThread.setDaemon(true);
        readerThread.start();
        final InputStream err = p.getErrorStream();
        Thread drain = new Thread(new Runnable() {
            @Override
            public void run() {
                byte[] buf = new byte[4096];
                try {
                    while (err.read(buf) >= 0) {
                        // discard diagnostics
                    }
                } catch (IOException ignored) {
                    // (the process ended)
                }
            }
        }, "qalc-stderr");
        drain.setDaemon(true);
        drain.start();
        // ((2.6.0, feature/ac-stop-260) a new process has none of the names made with := (k := 2): the page is told, and gives them back before it asks anything else. It sees for itself
        // that one was stopped or crashed, but not that the phone ended one while QCalc was not in use
        if (startedBefore) {
            EventListener l = listener;
            if (l != null) l.onEvent("{\"event\":\"engine\"}");
        }
        startedBefore = true;
        // give "ans" back to the new process
        String ans = savedAnswer();
        if (ans != null && ans.length() > 0) {
            String reply = null;
            try {
                JSONObject r = new JSONObject();
                r.put("id", -1); // ids below 1 are never used by the page
                r.put("cmd", "set_ans");
                r.put("expr", ans);
                // ((2.3.1, D-189) through the gate of the engine: a word that is no name now (kept by another version, or of a
                // variable that is gone) is refused, not cut into letters and units. What the engine wrote itself is read whole)
                r.put("opts", new JSONObject().put("whole_words", true));
                write(r.toString());
                reply = await(-1, 20000); // the engine allows set_ans 15 s (a long value is slow to read), and answers by itself 3 s later
            } catch (Exception ignored) {
                // (no answer: handled below, as an engine that ended)
            }
            // (1.17.0, the ECC review of 1.16.5, HIGH) a saved "ans" that the engine did not take is forgotten: one that stopped
            // every new engine (a number with a huge exponent took 36 s to read) left no calculation working until the app's
            // data was cleared. An engine that did not answer, or that ended, is replaced by one without it.
            if (reply == null || EOF.equals(reply) || !reply.contains("\"set\":true")) {
                // ((2.2.1, fix/java-stop-221) but when the user stopped it here, the engine did not refuse it: "ans" is kept for the
                // next engine. Until then a stop here lost "ans" and the calculation ran in the engine started again without it)
                if (busy && cancelled) {
                    stop();
                    throw new IOException("stopped");
                }
                lastAnswer = null;
                prefs.edit().putString("ans", null).apply();
                if (reply == null || EOF.equals(reply) || reply.contains("\"restart\":true")) {
                    stop();
                    ensureRunning();
                }
            }
        }
    }

    private void stop() {
        if (proc != null) {
            proc.destroy();
            proc = null;
        }
        if (toEngine != null) {
            try {
                toEngine.close();
            } catch (IOException ignored) {
                // (the process is gone already)
            }
            toEngine = null;
        }
        currentProcess = null;
    }

    private static boolean isAlive(Process p) {
        try {
            p.exitValue();
            return false;
        } catch (IllegalThreadStateException e) {
            return true;
        }
    }

    /**
     * The currency of the phone's region (JPY in Japan), or null. It is taken from the device's
     * first language, not from the app's: from 1.11.0 the app's language can be set apart from the
     * device's (Android 13 and later), and "English" alone has no region.
     */
    private static String localCurrency(Context ctx) {
        try {
            LocaleList l = null;
            if (Build.VERSION.SDK_INT >= 33) {
                LocaleManager m = ctx.getSystemService(LocaleManager.class);
                if (m != null) l = m.getSystemLocales();
            }
            if (l == null || l.isEmpty()) l = Resources.getSystem().getConfiguration().getLocales();
            Locale first = l.isEmpty() ? Locale.getDefault() : l.get(0);
            Currency c = Currency.getInstance(first);
            return c != null ? c.getCurrencyCode() : null;
        } catch (RuntimeException e) {
            return null; // a language without a region
        }
    }

    /** The engine is a static Linux binary; give it the current UTC offset as a POSIX TZ string. */
    private static String posixTimeZone() {
        int minutes = TimeZone.getDefault().getOffset(System.currentTimeMillis()) / 60000; // clock-ok: the offset of the day
        int a = Math.abs(minutes);
        return String.format(Locale.US, "LOC%s%d:%02d", minutes >= 0 ? "-" : "+", a / 60, a % 60);
    }
}
