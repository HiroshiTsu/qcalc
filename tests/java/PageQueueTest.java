package io.github.hiroshitsu.qcalc;

import java.util.ArrayList;
import java.util.List;

/** (2.2.1, JV-4) What waits for the page (PageQueue): PQ01 to PQ06. Run by tests/java/run.sh. */
public class PageQueueTest {
    static int passed, failed;
    static final List<String> told = new ArrayList<>();
    static final PageQueue.Page PAGE = new PageQueue.Page() {
        public void open(String t) { told.add("open " + t); }
        public void event(String j) { told.add(j); }
    };

    static void check(String id, String what, boolean ok) {
        if (ok) passed++; else failed++;
        System.out.println((ok ? "PASS " : "FAIL ") + id + "  " + what + (ok ? "" : "  " + told));
        told.clear();
    }

    public static void main(String[] a) {
        PageQueue q = new PageQueue();
        q.place("tools", null);
        q.started();
        q.event("a", PAGE);
        q.event("b", PAGE);
        boolean none = told.isEmpty();
        q.ready(PAGE);
        check("PQ01", "before the first load is ready nothing is told, then all in order", none && told.equals(List.of("open tools", "a", "b")));
        q.event("c", PAGE);
        q.place("convert", PAGE);
        check("PQ02", "told at once when it is ready", told.equals(List.of("c", "open convert")));
        boolean again = q.started();
        q.event("shared", PAGE);
        q.place("calc", PAGE);
        none = told.isEmpty();
        q.ready(PAGE);
        check("PQ03", "what comes while the page is loaded again is told when it is ready (lost until then)", again && none && told.equals(List.of("open calc", "shared")));
        q.started();
        q.event("d", PAGE);
        q.waited(PAGE);
        q.event("e", PAGE);
        check("PQ04", "a page that never says that it is ready is told after the time, and at once from then", told.equals(List.of("d", "e")));
        PageQueue f = new PageQueue();
        check("PQ05", "the first load asks for no time", !f.started() && !f.seen());
        q.next();
        q.event("f", null);
        q.event("g", null);
        none = told.isEmpty();
        q.ready(PAGE);
        check("PQ06", "with no page (its renderer gone) kept for the next", none && told.equals(List.of("f", "g")));
        PageQueue n = new PageQueue();
        n.ready(PAGE);
        n.next();
        n.event("file", null);
        n.place("tools", null);
        n.next();
        n.started();
        n.event("late", PAGE);
        n.waited(null);
        none = told.isEmpty() && !n.seen();
        n.ready(PAGE);
        check("PQ07", "the activity made again: what waited goes to its page, when that is ready (NG-8)", none && told.equals(List.of("open tools", "file", "late")));
        n.event("read", null);
        n.place("convert", null);
        check("PQ09", "told by the activity before, whose page is gone, after the new page is ready: at once (NG-14)", told.equals(List.of("read", "open convert")));
        n.started();
        n.waited(null);
        n.event("held", PAGE);
        none = told.isEmpty();
        n.ready(PAGE);
        check("PQ10", "the time of the page before, run out, does not end the wait for the new one", none && told.equals(List.of("held")));
        check("PQ08", "a request refused is answered with its own id (NG-6)", PageQueue.refused("{\"id\":12,\"cmd\":\"calc\"}").equals("{\"id\":12,\"ok\":false,\"code\":\"engine\"}")
                && PageQueue.refused("{\"id\":\"g3\",\"cmd\":\"eval\"}").equals("{\"id\":\"g3\",\"ok\":false,\"code\":\"engine\"}")
                && PageQueue.refused("x").isEmpty() && PageQueue.refused(null).isEmpty());
        System.out.println(passed + " passed, " + failed + " failed");
        System.exit(failed == 0 ? 0 : 1);
    }
}
