// QCalc core: the states of waiting (R3, refactor-design.md version 7 §5.2 row 5: Latest and Loader). Two rules written once:
//   latest: only the newest request lives; an answer of an older one is dropped (M02, R5-11), by its generation, not by hand;
//   once: a file loaded once for all who ask; a load that failed is tried again by the next who asks (until then each script of the
//         page had its own "…Loading" with the same lines).

/** The generations of one kind of request: next() starts one, current(g) says whether g is still the newest, end(g) ends it. */
export type Latest = { next(): number; current(g: number): boolean; end(g: number): void; now(): number };

/**
 * ((2.2.1, refactor-prevention-221 stage 2, K3) The table of the lanes: each way of the page that asks something, waits for the answer
 * and then writes the page or its state, with what it is. Each takes its generations from latest(lane), so a newer request makes the
 * older ones old and their answers are dropped (current(g) is false). Until then each had a counter of its own made by hand (the 39
 * "++seq" the ratchet counted, and 7 more such as "P.drawGen = (P.drawGen || 0) + 1"). A lane is a name, not one counter: each panel or
 * tool that is made again gets a new latest(lane) of its own.
 * tests/refactor/async-lanes.cjs checks that every lane here is used by the page and that the page uses no other.
 */
export const LANES = Object.freeze({
  programmer: 'the band of the programmer\'s page: the answer in bits, worked out for a base other than 10',
  commitPreview: 'the preview of the input field (= pressed makes the one on its way old)',
  suggest: 'the suggestions under the input field (a line that is done makes the ones on their way old)',
  formCard: 'the form of a calculus or matrix card and the expression it makes',
  valueTable: 'the table of values of a function',
  details: 'the details sheet of a line (the other forms of its answer)',
  wholeAnswer: 'the sheet of the whole answer of a line',
  wholeEdit: 'the live answer of the field in the sheet of the whole answer',
  steps: 'the steps of a line',
  olderLines: 'the older lines of the history, drawn a few at a time after the start',
  plot: 'the samples of the 2D graph',
  graphZeros: 'the zeros and extrema of the calculus box of the 2D graph (stopped too when other functions are drawn)',
  graphTangent: 'the tangent of the calculus box of the 2D graph (stopped too when other functions are drawn)',
  areaRange: 'the range a to b of the area tool of the graph, found from the crossing points of its pair of functions',
  areaLength: 'the length of a curve of the area tool of the graph',
  revolution: 'the solids of revolution of the area tool of the graph',
  plot3d: 'the samples of the 3D graph',
  volume: 'the volume and the surface area of a 3D graph, its regions given by formulas too',
  shapes: 'the shapes and tanks: area, length, volume, weight',
  profile: 'the solid from a profile',
  stl: 'the STL file for 3D printers',
  measured: 'the volume from measured values',
  definitions: 'the list of the user\'s variables and functions',
  selection: 'the bar of the lines selected in the history (sum, mean, what can be done with them)',
  memory: 'the memory keys M+, M−, MR and MC',
  everyday: 'the everyday calculations',
  notes: 'the lines of the notes',
  notesTable: 'the table of the notes',
  distribution: 'the probability distributions of the statistics',
  convert: 'the unit converter',
  cad: 'a CAD file read in parts',
  itPreview: 'the preview of the IT tools',
  physics: 'the physics formulas',
  practice: 'the practice problems',
  cardExample: 'the example of a tool card, worked out for the place of its slider'
});

/** The name of a lane of LANES. */
export type Lane = keyof typeof LANES;

/**
 * A counter of generations of one lane of LANES (a name that is not in the table is refused: a TypeError). next() makes the requests
 * before it old (current gives false for them); end(g) makes g old too when it is still the newest (a request that finished and must
 * not be taken again). now() is the newest generation, for a request that takes it when it starts and checks it later (as `my = seq`
 * did).
 */
export function latest(lane: Lane): Latest {
  if (!Object.prototype.hasOwnProperty.call(LANES, lane)) throw new TypeError('QalcCore.async.latest: "' + String(lane) + '" is not a lane of LANES');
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
