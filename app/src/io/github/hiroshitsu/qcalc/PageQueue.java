package io.github.hiroshitsu.qcalc;

import java.util.ArrayList;

/**
 * What the page is to be told and cannot hear yet, in order (2.2.1, JV-4; until then two fields of MainActivity): the place the widget,
 * a shortcut or the tile asked for, and the events of what was shared or picked. It waits until the page says that it is ready
 * (pageReady), at the start and, since JV-4, each time the page is loaded again (Reset everything, Read data): until then what came
 * during such a load was given to the page that was going away, and lost. After a load that never ends so, waited() gives it all the
 * same: nothing is held back for good. Used on the UI thread. Plain Java, tested without Android (tests/java/PageQueueTest.java).
 */
final class PageQueue {
    /** The page (null: there is none now). */
    interface Page {
        void open(String target);

        void event(String json);
    }

    private boolean seen;
    private boolean loading;
    private String place;
    private final ArrayList<String> events = new ArrayList<String>();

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
        seen = true;
        loading = false;
        give(page);
    }

    /** The page loaded again has not said in time that it is ready: told as if it were. */
    void waited(Page page) {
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

    private void give(Page page) {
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
