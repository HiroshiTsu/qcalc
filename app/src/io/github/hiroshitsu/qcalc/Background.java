package io.github.hiroshitsu.qcalc;

import java.io.IOException;

/**
 * (2.2.1, NG-228, NG-229) The one place where the app starts a thread of its own for a piece of work (the engines' readers apart): what a
 * thread throws and nobody catches closes the whole app, and an OutOfMemoryError (a large file, a long history) is no Exception, so that
 * the catches written for Exception let it through. Plain Java, tested without Android (tests/java/SafeTest.java).
 */
final class Background {
    /** Work with an end of its own, told while it goes on (alive), which throws once nobody waits for it. */
    interface Task<T> {
        T run(Alive alive) throws Exception;
    }

    interface Alive {
        void on() throws IOException;
    }

    private Background() {
    }

    /** Runs the work on a thread of its own; when it cannot be done (whatever it throws, little memory too), failed is run instead. */
    static void start(String name, final Runnable work, final Runnable failed) {
        Runnable all = new Runnable() {
            @Override
            public void run() {
                try {
                    work.run();
                } catch (RuntimeException | OutOfMemoryError | StackOverflowError e) {
                    failed.run();
                }
            }
        };
        try {
            new Thread(all, name).start();
        } catch (OutOfMemoryError e) { // (no thread could be made)
            failed.run();
        }
    }

    /**
     * What the task gives, waited for as long as it goes on: when it has said nothing (alive) for quietMs, it is given up and an IOException
     * is thrown (its thread ends at its next step, or with the call it hangs in). For what depends on another app: a file of a cloud
     * storage that is not reached never ended, and nothing was said.
     */
    static <T> T within(final long quietMs, final Task<T> task) throws IOException {
        final Waited<T> w = new Waited<T>();
        Thread t = new Thread(new Runnable() {
            @Override
            public void run() {
                T value = null;
                Throwable error = null;
                try {
                    value = task.run(w);
                } catch (Throwable e) {
                    error = e;
                }
                w.end(value, error);
            }
        }, "qalc-read");
        t.setDaemon(true);
        w.last = now();
        t.start();
        return w.get(quietMs);
    }

    private static long now() {
        return System.nanoTime() / 1000000;
    }

    private static final class Waited<T> implements Alive {
        private long last;
        private boolean done, gaveUp;
        private T value;
        private Throwable error;

        @Override
        public synchronized void on() throws IOException {
            if (gaveUp) throw new IOException("given up");
            last = now();
        }

        synchronized void end(T v, Throwable e) {
            value = v;
            error = e;
            done = true;
            notifyAll();
        }

        synchronized T get(long quietMs) throws IOException {
            try {
                while (!done) {
                    long left = last + quietMs - now();
                    if (left <= 0) {
                        gaveUp = true;
                        throw new IOException("no answer");
                    }
                    wait(left);
                }
            } catch (InterruptedException e) {
                gaveUp = true;
                Thread.currentThread().interrupt();
                throw new IOException("interrupted");
            }
            if (error != null) throw new IOException(String.valueOf(error));
            return value;
        }
    }
}
