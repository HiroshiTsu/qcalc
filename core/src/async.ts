// QCalc core: the states of waiting (R3, refactor-design.md version 7 §5.2 row 5: Latest and Loader). Two rules written once:
//   latest: only the newest request lives; an answer of an older one is dropped (M02, R5-11), by its generation, not by hand;
//   once: a file loaded once for all who ask; a load that failed is tried again by the next who asks (until then each script of the
//         page had its own "…Loading" with the same lines).

/** The generations of one kind of request: next() starts one, current(g) says whether g is still the newest, end(g) ends it. */
export type Latest = { next(): number; current(g: number): boolean; end(g: number): void; now(): number };

/**
 * A counter of generations. next() makes the requests before it old (current gives false for them); end(g) makes g old too when it is
 * still the newest (a request that finished and must not be taken again). now() is the newest generation, for a request that takes
 * it when it starts and checks it later (as `my = seq` did).
 */
export function latest(): Latest {
  let g = 0;
  return Object.freeze({
    next(): number { g++; return g; },
    current(x: number): boolean { return x === g; },
    end(x: number): void { if (x === g) g++; },
    now(): number { return g; }
  });
}

/**
 * The load of something once: the function given is called at the first ask and its promise shared by every ask after it; when it
 * fails (rejects, or throws as it starts), the failure goes to those who asked, and the next ask calls it again.
 */
export function once<T>(load: () => Promise<T>): () => Promise<T> {
  let p: Promise<T> | null = null;
  return (): Promise<T> => {
    if (p) return p;
    let started: Promise<T>;
    try { started = Promise.resolve(load()); } catch (e) { return Promise.reject(e); }
    const q: Promise<T> = started.then((v) => v, (e) => { if (p === q) p = null; throw e; });
    p = q;
    return q;
  };
}
