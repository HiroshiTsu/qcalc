// QCalc core: the states of waiting (R3). latest: only the newest request of a lane lives; once: a file loaded once for all who ask.

/** The generations of one kind of request: next() starts one, current(g) says whether g is still the newest, end(g) ends it. */
export type Latest = { next(): number; current(g: number): boolean; end(g: number): void; now(): number };

/** ((2.2.1, K3) The lanes: each way of the page that waits and then writes (tests/refactor/async-lanes.cjs). */
export const LANES = Object.freeze({
  field: 'the input field: each change of its text',
  preview: 'the live answer (= makes it old too)',
  programmer: 'the programmer\'s bits',
  suggest: 'the suggestions under the field',
  formCard: 'a form of a calculus or matrix card',
  valueTable: 'the table of values',
  details: 'the details sheet of a line',
  wholeAnswer: 'the sheet of the whole answer',
  wholeEdit: 'the live answer of that sheet',
  steps: 'the steps of a line',
  olderLines: 'the older history lines',
  histFilter: 'the lines found by the search of the history, once before the next picture (2.4.0, H-3)',
  plot: 'the samples of the 2D graph',
  implicit: 'the implicit lines of the 2D graph',
  graphZeros: 'the zeros and extrema of the 2D graph',
  graphTangent: 'the tangent of the 2D graph',
  areaRange: 'the area tool\'s range',
  areaLength: 'the area tool\'s length',
  revolution: 'the solids of revolution',
  plot3d: 'the samples of the 3D graph',
  volume: 'the volume of a 3D graph',
  shapes: 'the shapes and tanks',
  profile: 'the solid from a profile',
  stl: 'the STL file',
  measured: 'the volume from measured values',
  definitions: 'the user\'s definitions',
  selection: 'the bar of the selected lines',
  memory: 'the memory keys',
  everyday: 'the everyday calculations',
  notes: 'the lines of the notes',
  notesTable: 'the table of the notes',
  distribution: 'the distributions',
  convert: 'the unit converter',
  cad: 'a CAD file read in parts',
  cadLoad: 'the CAD file shown (the newest asked for)',
  itPreview: 'the preview of the IT tools',
  physics: 'the physics formulas',
  practice: 'the practice problems',
  cardExample: 'the example of a tool card'
});

/** The name of a lane of LANES. */
export type Lane = keyof typeof LANES;

/**
 * A counter of generations of one lane of LANES (another name: a TypeError). next() makes the requests before it old; end(g) makes g old
 * too when it is the newest; now() is the newest generation, for a request that takes it when it starts and checks it later.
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

/** ((2.2.1, K3) Each change of el.value through the property is a generation of gen (typing: the page counts "input"). */
export function countValue(el: { value: string }, gen: Latest): void {
  let proto: object | null = Object.getPrototypeOf(el), d: PropertyDescriptor | undefined;
  while (proto !== null && (d = Object.getOwnPropertyDescriptor(proto, 'value')) === undefined) proto = Object.getPrototypeOf(proto);
  const acc = d !== undefined && typeof d.get === 'function' && typeof d.set === 'function' ? d : null;
  let own = String(el.value);
  const read = (): string => (acc ? String(acc.get!.call(el)) : own);
  const write = (v: string): void => { if (acc) acc.set!.call(el, v); else own = String(v); };
  Object.defineProperty(el, 'value', {
    configurable: true, enumerable: true,
    get: read,
    set(v: string) { const before = read(); write(v); if (read() !== before) gen.next(); }
  });
}

/**
 * The load of something once: the function given is called at the first ask and its promise shared by every ask after it; when it
 * fails (rejects, or throws as it starts), the failure goes to those who asked, and the next ask calls it again.
 * rest: one asked often (each line drawn): after a failure the next asks get the same failure for rest.wait ms, and after rest.tries
 * failures always (LD-1: a script that failed to load once was never asked for again, until the app was closed).
 */
export function once<T>(load: () => Promise<T>, rest?: { readonly tries: number; readonly wait: number; readonly now: () => number }): () => Promise<T> {
  let p: Promise<T> | null = null, failed: { e: unknown; at: number } | null = null, tries = 0;
  const ask = (): Promise<T> => {
    if (p) return p;
    let started: Promise<T>;
    try { started = Promise.resolve(load()); } catch (e) { return Promise.reject(e); }
    const q: Promise<T> = started.then((v) => v, (e) => { if (p === q) p = null; throw e; });
    p = q;
    return q;
  };
  if (!rest) return ask;
  return (): Promise<T> => {
    if (failed && (tries >= rest.tries || rest.now() - failed.at < rest.wait)) return Promise.reject(failed.e);
    if (p) return p;
    failed = null;
    const q = ask();
    q.catch((e) => { tries++; failed = { e, at: rest.now() }; });
    return q;
  };
}
