package io.github.hiroshitsu.qcalc;

import java.util.ArrayList;

/**
 * What the page is to be told and cannot hear yet, in order (2.2.1, JV-4; until then two fields of MainActivity): the place the widget,
 * a shortcut or the tile asked for, and the events of what was shared or picked. It waits until the page says that it is ready
 * (pageReady), at the start and, since JV-4, each time the page is loaded again (Reset everything, Read data): until then what came
 * during such a load was given to the page that was going away, and lost. After a load that never ends so, waited() gives it all the
 * same: nothing is held back for good. When the activity is made again (its renderer gone) it goes to the next one with what waits
 * (next, NG-8; until then a file shared meanwhile was lost). Used on the UI thread. Plain Java, tested without Android (tests/java/PageQueueTest.java).
 */
final class PageQueue {
    /** The page (null: there is none now). */
    interface Page {
        void open(String target);

        void event(String json);
    }

    /**
     * The page that said it is ready: told also what comes from the activity before it, which has none (NG-14: a shared file read to its
     * end after the new page was ready waited for the next event).
     */
    private Page now;
    private boolean seen;
    private boolean loading;
    private String place;
    private final ArrayList<String> events = new ArrayList<String>();

    /** The page is gone (its renderer), or the activity is made again: the next page is to be ready for the first time; what waits is kept for it. */
    void next() {
        now = null;
        seen = false;
        loading = false;
    }

    /**
     * The answer to a request of the page (a line of JSON that begins with its id) that could not be given to its engine: failed, with
     * that id. "" when it cannot be read. (NG-6: until then always "", which the page takes for its oldest request: another one, being
     * worked out, failed, and the one refused waited.)
     */
    static String refused(String request) {
        java.util.regex.Matcher m = REQUEST.matcher(request == null ? "" : request);
        return m.find() ? "{\"id\":" + m.group(1) + ",\"ok\":false,\"code\":\"engine\"}" : "";
    }

    /**
     * (2.2.1, NG-228) The event told instead of one that the memory is too small for (a data file of up to 16 MB, written into a script):
     * that the file was not read; null for another event.
     */
    static String tooLarge(String json) {
        java.util.regex.Matcher m = FILE_EVENT.matcher(json);
        return m.lookingAt() ? m.group() + ",\"error\":\"read\"}" : null;
    }

    private static final java.util.regex.Pattern FILE_EVENT = java.util.regex.Pattern.compile("\\{\"event\":\"(?:import\",\"from\":\"\\w+|backupfile)\"(?=,)");

    private static final java.util.regex.Pattern REQUEST = java.util.regex.Pattern.compile("^\\{\"id\":(\\d+|\"g\\d+\"),");

    /** The page has been ready once: the first load waits for that alone, however long. */
    boolean seen() {
        return seen;
    }

    /** A load of the page begins. true: it is loaded again; waited() is to be called after a time if ready() is not. */
    boolean started() {
        if (seen) loading = true;
        return seen;
    }

    /** The page says that it is ready. */
    void ready(Page page) {
        now = page;
        seen = true;
        loading = false;
        give(page);
    }

    /** The page loaded again has not said in time that it is ready: told as if it were. */
    void waited(Page page) {
        if (page == null) return; // (the time of a page that is gone)
        loading = false;
        give(page);
    }

    /** Where the page is to go, now or when it is ready (the last one asked for). */
    void place(String target, Page page) {
        place = target;
        give(page);
    }

    /** An event for the page, now or when it is ready. */
    void event(String json, Page page) {
        events.add(json);
        give(page);
    }

    private void give(Page from) {
        Page page = from == null ? now : from;
        if (!seen || loading || page == null) return;
        if (place != null) {
            String target = place;
            place = null;
            page.open(target);
        }
        ArrayList<String> all = new ArrayList<String>(events);
        events.clear();
        for (String ev : all) page.event(ev);
    }
}
