// The names the page's script app/assets/app.js takes from the other scripts of index.html and from the Android app (2.2.0, D-056
// 【２】: app.js checked by TypeScript with checkJs, core/tools/types.mjs). The core's modules are typed from their sources.
declare const QalcCore: {
  offers: typeof import('../../core/src/offers.ts');
  wall: typeof import('../../core/src/wall.ts');
  angles: typeof import('../../core/src/angles.ts');
  digits: typeof import('../../core/src/digits.ts'); gate: typeof import('../../core/src/gate.ts'); undo: typeof import('../../core/src/undo.ts');
  source: typeof import('../../core/src/source.ts');
  answer: typeof import('../../core/src/answer.ts');
  box: typeof import('../../core/src/box.ts');
  numbers: typeof import('../../core/src/numbers.ts');
  measures: typeof import('../../core/src/measures.ts');
  answerunit: typeof import('../../core/src/answerunit.ts');
  shop: typeof import('../../core/src/shop.ts'); fit: typeof import('../../core/src/fit.ts');
  vars: typeof import('../../core/src/vars.ts');
  words: typeof import('../../core/src/words.ts');
  tree: typeof import('../../core/src/tree.ts');
  write: typeof import('../../core/src/write.ts');
  texread: typeof import('../../core/src/texread.ts');
  typed: typeof import('../../core/src/typed.ts');
  fx: typeof import('../../core/src/fx.ts');
  asks: typeof import('../../core/src/asks.ts');
  settings: typeof import('../../core/src/settings.ts');
  history: typeof import('../../core/src/history.ts');
  codec: typeof import('../../core/src/codec.ts');
  result: typeof import('../../core/src/result.ts');
  engine: typeof import('../../core/src/engine.ts');
  width: typeof import('../../core/src/width.ts');
  value: typeof import('../../core/src/value.ts');
  arith: typeof import('../../core/src/arith.ts');
  async: typeof import('../../core/src/async.ts');
  clock: typeof import('../../core/src/clock.ts');
  native: typeof import('../../core/src/native.ts'); // (2.2.1, refactor/native-calls-221)
  symbols: typeof import('../../core/src/symbols.ts'); // (2.2.0, D-054)
  spoken: typeof import('../../core/src/spoken.ts'); // (2.3.0, NG-342)
  localwords: typeof import('../../core/src/localwords.ts'); // (2.3.1, D-195)
  voice: typeof import('../../core/src/voice.ts'); // (2.3.2; with spoken in qalc-voice.js, localwords and answerunit in qalc-words.js, asform and phrases in qalc-phrases.js, texread and evidence in qalc-tex.js: read after the first screen)
  sides: typeof import('../../core/src/sides.ts'); phrases: typeof import('../../core/src/phrases.ts'); // (2.3.2, PH-1)
  asform: typeof import('../../core/src/asform.ts'); // (2.3.2, AF-1)
  spellings: typeof import('../../core/src/spellings.ts'); // (2.3.1, D-189)
  meaning: typeof import('../../core/src/meaning.ts'); // (2.3.1, D-189)
  evidence: typeof import('../../core/src/evidence.ts'); // (2.3.1, D-189)
  functions: typeof import('../../core/src/functions.ts'); // (2.2.1, refactor/function-names-221)
  forms: typeof import('../../core/src/forms.ts'); // (2.2.1, fix/reading-calc-221)
  names: typeof import('../../core/src/names.ts'); // (2.3.0, plan/names-230)
  lex: typeof import('../../core/src/lex.ts'); // (2.2.1 stage 4, K7: the one reading of the words of an expression)
  fresh: typeof import('../../core/src/fresh.ts'); // (2.2.1, stage 3, K4)
  linenames: typeof import('../../core/src/linenames.ts'); find: typeof import('../../core/src/find.ts'); // (2.4.0, G-3, H-1)
  persist: typeof import('../../core/src/persist.ts'); // (2.2.1, stage 3, K4)
  mixed: typeof import('../../core/src/mixed.ts'); // (feature/next-15)
};
// (2.2.0, refactor/parts-qc) the page's own scripts under the namespace QC (app/assets/qc-num.js)
type QcDec = { m: bigint; e: number };
declare const QC: {
  wide: { on: boolean; menu: () => void; days(still?: boolean): void; open(): void; close(line?: any): boolean; toggle(): void; start(parts: any): void }; // ((2.4.0, K-4) the history over the whole screen: qc-wide.js)
  offers: { io: any; readonly open: boolean; update(): void; after(f: any, text: string, op?: boolean): void; tapLine(f: any, x: number): void; tapMath(mf: any, x: number, y: number): void; afterMath(mf: any, text: string, op?: boolean): void; chosen(v: string, p: number, s: number, e: number): readonly [number, number] | null }; // ((2.6.0, D-276) the row over the field: qc-offers.js)
  signFind(): void; // ((2.5.1, D-250) every sign with its name, searched: 0080-elements-1.js)
  one(lang: string, id: string, text: string, parts: unknown[]): any; // (qc-one.js)
  said: { keep<T>(t: T, w: unknown): T; mark(lines: any[]): void; again(m: any, trf: any, engine: (s: string) => string): string }; // ((2.4.0) what a text of the page was made of: qc-one.js)
  inFormat: { (lang: string, text: string, en: string): string; dot: boolean }; // (qc-one.js)
  percentSign(lang: string): ' %' | '%'; PCT: ' %' | '%'; // (qc-one.js: the sign of per cent after a number shown, of the language of the page)
  equationNote(expr: string, result: string): string; // (page/app/0030-bridge.js)
  text: { wayTables(ways: string[][][], rows: number[]): void; clip(t: unknown, n: number): string; numberPart(t: unknown): string; engineNum(v: unknown): string; tableWays(cut: (sep: string | null) => string[][], seps: string[], dec: string, units: boolean, group?: string): { ways: string[][][]; seps: (string | null)[]; sign: string; clash: string[] | null } };
  fn: { insertText(h: any, at?: any): any; shownValue(val: { text: string }): string; niceNumber(v: number): string; viridis(t: number): number[]; quotNum(q: { n: any; d: any }): number; debounce(fn: (...a: any[]) => any, ms: number): (...a: any[]) => void; own(table: any, key: any): any; answersOf(nodes: HTMLElement[] | (() => HTMLElement[]), work: () => any, ms: number, gen?: { next(): number }): () => void; farNumber(x: any, n: number, trim?: boolean): { m: string; e: number } | null; near(x: any): number; answersFor(boxes: (() => ArrayLike<HTMLInputElement>)[], nodes: () => (HTMLElement | null)[]): { made(i: number): void; see(): void } };
  /** the keys for the formulas typed in a box of a panel (qc-keys.js) */
  exprKeys(p: any): any;
  ui: { leave(): void; stay(): () => boolean; wholeChoice(sel: HTMLSelectElement): void; onSize(box: Element, again: () => void, wide?: boolean, who?: string): void; onScreen(order: number, fn: (font: boolean) => void): void; onBack(fn: () => boolean): void; back(): boolean; twice(what: string): boolean; drawn(e: HTMLElement): number; band(strip: HTMLElement, words: string[]): HTMLElement & { shut(): void } };
  num: {
    decAlign(a: QcDec, b: QcDec): [bigint, bigint, number];
    decAdd(...xs: QcDec[]): QcDec;
    decMul(...xs: QcDec[]): QcDec;
    decNeg(a: QcDec): QcDec;
    decCmp(a: QcDec, b: QcDec): number;
    decDivText(a: QcDec, b: bigint | number | string, n: number): string;
    unitWord(u: string, lang: string): string; decText(a: QcDec): string;
  };
  inTurn(say: (text: string) => void): Turn; turn: Turn; // ((2.3.0, NG-659) one step at a time, the rest in its order
  stops(bridge: any, of: { now(): number; busy(): boolean; stopping(): boolean; tool(): boolean; typed(): string; mark(): void; say(): void; words(s?: number): string; wait(stop: (() => void) | null): void }): Stops; stop: Stops; // ((2.6.0, feature/ac-stop-260) what is being worked out is stopped
  names: Readonly<{ hold<T>(p: T): T; now(): boolean; done(): Promise<void> }>; // ((2.3.1, T-24) while the names of the user are being made or listed
  listing(box: Element, say: { wait?: string; failed: string | ((e: any) => string); again: string }, read: () => any, make: (value: any) => any, live?: () => boolean): Promise<void>; // ((2.3.0, NG-656) a list read, then made
  findCurrency(): void; // (2.3.1)
  fold: { io: any; readonly on: boolean; readonly by: '' | 'hand' | 'scroll'; readonly goes: boolean; WHY: any; box: any; set(on: boolean, why?: 'hand' | 'scroll'): void; scrolled(down: boolean, end: number, high: number): void; atEnd(): void; screen(): void; grip(): HTMLElement; button(run: () => void, id?: string): HTMLElement; bar(run: () => void, id?: string): HTMLElement; swipes(pad: HTMLElement | null, at: string, hidden: () => boolean, go: (hide: boolean) => void): void }; // ((2.5.0, K-8) the keys hidden and shown: qc-fold.js)
  kinds: { KINDS: any; units(u: string): string; is(name: any): boolean; has(box: any, what: string): boolean; said(j: number, cells: any[]): boolean; of(box: any, f: any): any; types(t: string, box: any, f: any): string; after(t: string, box?: any): boolean }; moneyCode(): string; today: any; // ((2.6.0, D-274) what is typed into a box: qc-kinds.js)
  caretKept(): void; sheet: (title: any, actions: any, long?: boolean, name?: string) => Promise<any>; // ((2.6.0) the sheet of choices, for a script of its own)
  textEnds: (p: any) => QCEnds; ends: QCEnds; // ((2.6.0, D-272) ⇤ ⇥, ↶ held, 1.234 pasted: qc-steps.js)
  steps: { io: any; state: any; note(): void; apart(): void; step(back: boolean): boolean; key(e: KeyboardEvent): boolean; begin(empty?: boolean): void; before(v: string): void; leave(f: () => void): void; take(): any; give(x: any): void; show(): boolean; caret(): void; each(f: (v: string) => string, aside?: any): void; texts(): string[]; to(n: number): boolean }; // ((2.4.0, K-1) ↶ and ↷ of the field: qc-steps.js)
  back: { all(): void; start(parts: any): void; leave(d: { h: any; v: string; s: number; e: number; steps: any }): void; drop(h: any): void; note(): void; each(f: (v: string) => string): void; readonly drafts: any[] }; // ((2.6.0, H1, H2) the row with the way back: qc-back.js)
  lineMenu?(sh: any, words: Record<string, string>, no: string, pinned: boolean): void; // ((2.4.0, K-2) the menu of a line arranged: qc-linemenu.js)
  noteRow?(row: HTMLElement, inp: HTMLElement): HTMLElement; // ((2.6.0, T-4) a line of the notes, its result under it when it is long: qc-noteline.js)
  noteName?(line: string): { readonly name: string; readonly body: string } | null;
  noteLines?(list: HTMLElement): void;
  wholeVals?(body: HTMLElement): void; // ((2.6.0, D-275) a value whose digits are broken into two lines, in smaller letters: qc-noteline.js)
  fitPin?(pin: HTMLElement, body: HTMLElement): void;
  now: { io: any; way(kind: string, id: string): void; made(p: any): void; touch(): void; begin(): void; edit(): void; back(): Promise<void>; leave(): void }; // ((2.3.2) what comes back when the page's process was gone: qc-gone.js)
  caretAt(field: HTMLTextAreaElement | HTMLInputElement): number; // ((2.3.0, NG-655) the end of the selection that moves
  give: { failed: boolean; notes(was?: any): void; mine(): string; words(): Promise<boolean>; tools(): void; lifted(): void; kept(): void; fade(box: HTMLElement | null): void; sideways(body: HTMLElement): void; oldRates(m: any, whole?: boolean): HTMLElement | null }; // (2.3.2: the engine did not start; the scripts after the first screen are read, qalc-tex.js to qalc-phrases.js; the list of the tools opened; the finger lifted after a long press; the answer kept drawn again)
  toSight(node: Element, how: any): void; // (2.3.1, XB02: an answer that comes into sight by itself, not while a box is typed in)
  seen: { own(expr: string, own: string): string; line(h: any): string; reply(expr: string, r: any): string; show(text: string, value: string, msgs?: any): void; value(): string }; // (2.3.1, D-228: the answer of an equation as it is seen, x = 3, x = 2; the preview and the value it stands for)
  start: { building: boolean; engine: Promise<any> | null; lines(all: number): number; rest(): Promise<void> | null; mark(k: string): void; times(): { [k: string]: number } }; // ((2.3.2, item 46) the first screen and its times)
  press: { lifted(node: Element): void }; // ((2.3.0, NG-650) the click after a touch
  grip(box: HTMLElement, hum?: () => void): void; // ((2.3.0, D-173) the ridges at the edge of a list that scrolls)
  textbook: { [name: string]: (...args: any[]) => any }; // ((2.2.2) the textbook input: tex, open, put, keyboard)
};
// (the Android app's objects and the scripts of the page without types yet)
declare const QalcNative: any;
declare const QalcDev: any;
declare const QMath: any;
declare const katex: any;
declare const MathJax: any;
declare const MathLive: any;
declare const occtimportjs: any;
declare const Filament: any;
interface Window { [name: string]: any }
interface Stops { words?: string; begin(): number; done(): void; eq(): void; key(): boolean; fresh(): boolean }
// (2.3.0, NG-659, NG-376) the steps that wait for the engine, one at a time (QC.inTurn, qc-num.js)
interface Turn {
  field: { is(): boolean; go(f: () => void): void } | null; type: ((k: string) => void) | null; aside: boolean;
  at(f: () => void, name: string): boolean; put(f: () => void, name: string): void; busy(): boolean; asked(): number; next(): string;
  start(): void; wait(f: () => void, name: string, own?: boolean, first?: boolean): boolean; drop(): void; end(): void;
  shut(): boolean; until(p: Promise<any>): Promise<void>; hold(p: Promise<any>): void;
}
interface QCEnds { show(): void; held(): boolean; unsure(t: string): boolean; put(t: string): void; asked(): [any, any] | null }
