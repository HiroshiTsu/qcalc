package io.github.hiroshitsu.qcalc;

import android.content.Context;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;

/**
 * (2.1.0, feature/cas-giac, D-018 to D-020) Runs Giac, the symbolic calculations (packaged as lib/arm64-v8a/libgiacengine.so, made by
 * build-giac.sh from bridge/giac-engine.cc), as a child process of its own beside the calculation engine (Engine), and talks to it with
 * one JSON object per line, as Engine does: one request at a time, each with a deadline; a process that does not answer in time, that
 * ends, or that says "restart" is started again for the next request. It keeps nothing between runs (no "ans": the page gives Giac the
 * whole expression each time). Started only when the page first asks for it, not with the app.
 */
final class GiacEngine {

    interface Callback {
        void done(String response);
    }

    private static final String EOF = "\u0000EOF";
    /** Time on top of a request's own timeout: giac-engine answers by itself 2 s after it (and then exits if it could not stop). */
    private static final long GRACE_MS = 8000;
    private static final long DEFAULT_TIMEOUT_MS = 10000;

    private static GiacEngine instance;

    static synchronized GiacEngine get(Context context) {
        if (instance == null) instance = new GiacEngine(context.getApplicationContext());
        return instance;
    }

    private final Context ctx;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private Process proc;
    private BufferedWriter toEngine;
    private LinkedBlockingQueue<String> lines;
    private volatile Process currentProcess;
    private volatile boolean cancelled;
    /** A request is being worked on (call): a stop counts also while Giac is started ((2.2.1) as in Engine). */
    private volatile boolean busy;

    private GiacEngine(Context context) {
        ctx = context;
    }

    /** Whether the program is in this build of the app (the list "Technologies in use", the page's choice to ask Giac). */
    boolean present() {
        return new File(ctx.getApplicationInfo().nativeLibraryDir, "libgiacengine.so").isFile();
    }

    void submit(final String request, final Callback callback) {
        worker.execute(new Runnable() {
            @Override
            public void run() {
                String response;
                try {
                    response = call(request);
                } catch (RuntimeException | OutOfMemoryError e) {
                    response = error(null, "Communication with Giac failed (" + e + ")", "engine");
                }
                callback.done(response);
            }
        });
    }

    /** Stops the calculation in progress (the process is ended; the request returns "cancelled"). Not synchronized: call() waits. */
    void cancel() {
        if (busy) cancelled = true;
        Process p = currentProcess;
        if (p != null) {
            cancelled = true;
            p.destroy();
        }
    }

    synchronized String call(String request) {
        if (request == null || request.indexOf('\n') >= 0 || request.indexOf('\r') >= 0 || request.length() > 200000) {
            return error(null, "The request is not valid", "bad_request");
        }
        Object id;
        long budget = DEFAULT_TIMEOUT_MS + GRACE_MS;
        try {
            JSONObject r = new JSONObject(request);
            id = r.opt("id");
            long t = r.optLong("timeout", 0);
            if (t > 0) budget = Math.min(t, 600000) + GRACE_MS;
        } catch (Exception e) {
            return error(null, "The request is not valid", "bad_request");
        }
        if (!present()) return error(id, "Giac is not in this version of the app", "absent");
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
                if (cancelled) return error(id, "The calculation was stopped", "cancelled");
                write(request);
                sent = true;
                String line = await(id, budget);
                if (line != null && !EOF.equals(line)) {
                    if (line.contains("\"restart\":true")) stop();
                    return line;
                }
                stop();
                if (cancelled) return error(id, "The calculation was stopped", "cancelled");
                if (line == null) return error(id, "The calculation took too long and was stopped", "timeout");
                return error(id, "Giac stopped unexpectedly", "crash");
            } catch (IOException e) {
                stop();
                if (cancelled) return error(id, "The calculation was stopped", "cancelled");
                lastError = e.getMessage() != null ? e.getMessage() : e.toString();
                if (sent) return error(id, "Communication with Giac failed (" + lastError + ")", "engine");
            }
        }
        return error(id, "Could not start Giac (" + lastError + ")", "engine");
    }

    private void write(String request) throws IOException {
        toEngine.write(request);
        toEngine.write('\n');
        toEngine.flush();
    }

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
            return "{\"id\":null,\"ok\":false,\"error\":\"giac error\"}";
        }
    }

    private void ensureRunning() throws IOException {
        if (proc != null && isAlive(proc)) return;
        stop();
        File exe = new File(ctx.getApplicationInfo().nativeLibraryDir, "libgiacengine.so");
        ProcessBuilder pb = new ProcessBuilder(exe.getAbsolutePath());
        pb.environment().put("HOME", ctx.getFilesDir().getAbsolutePath());
        pb.environment().put("LANG", "C.UTF-8");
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
                    while ((line = reader.readLine()) != null) queue.add(line);
                } catch (IOException | OutOfMemoryError ignored) {
                    // (the process ended: EOF below)
                } finally {
                    queue.add(EOF); // (whatever stopped the reading: the request must not wait for its whole time)
                }
            }
        }, "giac-stdout");
        readerThread.setDaemon(true);
        readerThread.start();
        final InputStream err = p.getErrorStream();
        Thread drain = new Thread(new Runnable() {
            @Override
            public void run() {
                byte[] buf = new byte[4096];
                try {
                    while (err.read(buf) >= 0) {
                        // discard what Giac prints
                    }
                } catch (IOException ignored) {
                    // (the process ended)
                }
            }
        }, "giac-stderr");
        drain.setDaemon(true);
        drain.start();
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
}
