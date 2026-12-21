// QCalc core: the states of waiting (R3, refactor-design.md version 7 §5.2 row 5: Latest and Loader). Two rules written once:
//   latest: only the newest request lives; an answer of an older one is dropped (M02, R5-11), by its generation, not by hand;
//   once: a file loaded once for all who ask; a load that failed is tried again by the next who asks (until then each script of the
//         page had its own "…Loading" with the same lines).

/** The generations of one kind of request: next() starts one, current(g) says whether g is still the newest, end(g) ends it. */
export type Latest = { next(): number; current(g: number): boolean; end(g: number): void; now(): number };

/**
 * ((2.2.1, stage 2, K3) The table of the lanes: each way of the page that waits for an answer and then writes, with what it is. Its
 * generations come from latest(lane). A lane is a name: each panel made again gets a latest(lane) of its own. tests/refactor/async-lanes.cjs
 */
export const LANES = Object.freeze({
  field: 'the input field: each change of its text',
  preview: 'the live answer (= makes it old too)',
  programmer: 'the bits of the programmer\'s page',
  suggest: 'the suggestions under the field',
  formCard: 'a form of a calculus or matrix card',
  valueTable: 'the table of values',
  details: 'the details sheet of a line',
  wholeAnswer: 'the sheet of the whole answer',
  wholeEdit: 'the live answer of that sheet',
  steps: 'the steps of a line',
  olderLines: 'the older lines drawn after the start',
  plot: 'the samples of the 2D graph',
  graphZeros: 'the zeros and extrema of the 2D graph',
  graphTangent: 'the tangent of the 2D graph',
  areaRange: 'the range a to b of the area tool',
  areaLength: 'the length of a curve of the area tool',
  revolution: 'the solids of revolution',
  plot3d: 'the samples of the 3D graph',
  volume: 'the volume and surface of a 3D graph',
  shapes: 'the shapes and tanks',
  profile: 'the solid from a profile',
  stl: 'the STL file',
  measured: 'the volume from measured values',
  definitions: 'the list of the user\'s definitions',
  selection: 'the bar of the selected lines',
  memory: 'the memory keys',
  everyday: 'the everyday calculations',
  notes: 'the lines of the notes',
  notesTable: 'the table of the notes',
  distribution: 'the probability distributions',
  convert: 'the unit converter',
  cad: 'a CAD file read in parts',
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

/**
 * ((2.2.1, stage 2, K3) Every change of el.value through the property is a new generation of gen (the same text again is none): el.value
 * becomes an accessor of el that calls the one it had (a textarea's), or keeps the text for a plain property. Typing, pasting and an IME
 * change the text without it: the page counts them on "input".
 */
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
