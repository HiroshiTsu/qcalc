package io.github.hiroshitsu.qcalc;

import android.content.Context;
import java.nio.file.*;
import java.util.concurrent.*;

public class StateQA {
    static final Context ctx = new Context();
    static final String key = "qalc.history";
    static final String old = "[\"旧🧮∑π\"]";
    static final Path file = Path.of("state", key + ".json");
    static ExecutorService writer;

    static void flush() throws Exception {
        writer.submit(() -> {}).get(15, TimeUnit.SECONDS);
    }
    static void save(String text) throws Exception {
        StateStore.save(ctx, key, text);
        flush();
    }
    static void check(boolean ok) {
        if (!ok) throw new AssertionError();
    }
    static void concurrent() throws Exception {
        try (var pool = Executors.newFixedThreadPool(8)) {
            var gate = new CountDownLatch(1);
            var tasks = new java.util.ArrayList<Future<?>>();
            for (int i=0; i<8; i++) {
                String name = "thread." + i;
                tasks.add(pool.submit(() -> {
                    gate.await();
                    for (int n=0; n<200; n++) {
                        StateStore.save(ctx, name, "[" + n + "]");
                        StateStore.save(ctx, key, "[" + n + "]");
                    }
                    return null;
                }));
            }
            gate.countDown();
            for (var task: tasks) task.get();
        }
        flush();
        for (int i=0; i<8; i++) check("[199]".equals(StateStore.load(ctx,"thread."+i)));
        check("[199]".equals(StateStore.load(ctx,key)));
    }
    public static void main(String[] args) throws Exception {
        var f = StateStore.class.getDeclaredField("writer");
        f.setAccessible(true);
        writer = (ExecutorService) f.get(null);
        try {
            switch (args[0]) {
                case "seed" -> save(old);
                case "restore" -> check(old.equals(StateStore.load(ctx,key)));
                case "interrupt" -> save("1".repeat(4*1024*1024));
                case "full" -> {
                    Files.createSymbolicLink(Path.of(file+".tmp"), Path.of("/dev/full"));
                    save("[42]");
                    check(old.equals(StateStore.load(ctx,key)));
                    check(!Files.exists(Path.of(file+".tmp")));
                    save("[43]");
                    check("[43]".equals(StateStore.load(ctx,key)));
                }
                case "parallel" -> concurrent();
                case "max" -> {
                    String text = "\"" + "界".repeat(4194302) + "\"";
                    save(text);
                    check(text.equals(StateStore.load(ctx,key)));
                    System.out.println("UTF-8 bytes " + Files.size(file));
                }
                case "oversize" -> {
                    try (var big = new java.io.RandomAccessFile(file.toFile(),"rw")) {
                        big.setLength(12*1024*1024+1);
                    }
                    check(StateStore.load(ctx,key)==null);
                }
                case "invalid" -> {
                    String legacy = "\"" + "a".repeat(4194304) + "\"";
                    Files.writeString(file, legacy);
                    check(legacy.equals(StateStore.load(ctx,key)));
                    Files.writeString(file, "界".repeat(1500000));
                    Files.write(file, new byte[]{(byte)0xc3}, StandardOpenOption.APPEND);
                    check(StateStore.load(ctx,key)==null);
                    Files.write(file,new byte[]{34,(byte)0xc3,34});
                    check(StateStore.load(ctx,key)==null);
                    check(Files.size(file)==3);
                    save("\"�\"");
                    check("\"�\"".equals(StateStore.load(ctx,key)));
                }
                default -> throw new IllegalArgumentException();
            }
            System.out.println("PASS " + args[0]);
        } finally { writer.shutdownNow(); }
    }
}
