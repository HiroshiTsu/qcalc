// QCalc core: the freshness of what the page keeps (2.2.1, stage 3 of handoff/plan/refactor-prevention-221.md, K4). Three rules written once:
// Each page has its own (scope(): app.js makes one at its start):
//   defsVersion: one number for the user's variables and functions. defsChanged() advances it: the page calls it in invalidateCatalogs (a
//                definition made, changed or taken back, a file of the history read, the engine started again, the rates read) and when
//                Bridge.commit sends an expression that changes something;
//   settingsKey: the settings an answer depends on, picked from the SettingsSnapshot (settings.ts), as one text;
//   derivedCache: a Map of kept answers that empties itself when the version of the definitions or the key of its settings is not the one
//                its answers were kept with (WW-4: until then each cache was emptied by hand, and three were forgotten). freshKey gives the
//                same stamp for what is kept elsewhere (the samples of a graph: WW-5, and I4-01 of tests/ui/test-i4-fresh.js).
import type { SettingsSnapshot } from './settings.ts';

/** A setting an answer may depend on: a field of the SettingsSnapshot. */
export type SettingName = 'angle' | 'precision' | 'approx' | 'complex' | 'units' | 'numfmt' | 'fraction';
/** What a kept answer depends on: the user's definitions, settings. */
export type Deps = { readonly defs?: boolean; readonly settings?: readonly SettingName[] };

/** What the samples of a graph depend on (WW-5, I4-01): the definitions, and the settings that change the values sampled (the angle unit:
 * sin(x) in degrees; complex numbers: which values are real; units). The digits, the notation, fractions and the base shown change only
 * how an answer is written. */
export const SAMPLES: Deps = Object.freeze({ defs: true, settings: Object.freeze(['angle', 'complex', 'units'] as SettingName[]) });

const PICK: { readonly [k in SettingName]: (s: SettingsSnapshot) => string | number } = {
  angle: (s) => s.angle,
  precision: (s) => s.calc.precision,
  approx: (s) => s.calc.approx,
  complex: (s) => s.calc.complex,
  units: (s) => s.calc.units,
  numfmt: (s) => s.nf.dec + s.nf.group,
  fraction: (s) => s.display.fraction
};
const known = (f: string): f is SettingName => Object.prototype.hasOwnProperty.call(PICK, f);

/** The settings named, read from s, as one text (the same settings give the same text). A name that is not a setting: TypeError. */
export function settingsKey(fields: readonly SettingName[], s: SettingsSnapshot): string {
  return JSON.stringify(fields.map((f) => {
    if (!known(f)) throw new TypeError('settingsKey: "' + String(f) + '" is not a setting');
    return [f, PICK[f](s)];
  }));
}

// a Map whose entries belong to one stamp: read, written or counted under another one, it is emptied first
class Derived<K, V> extends Map<K, V> {
  stamp: string | null = null;
  now: () => string;
  constructor(now: () => string) { super(); this.now = now; }
  fresh(): void {
    const now = this.now();
    if (now !== this.stamp) { super.clear(); this.stamp = now; }
  }
  get(k: K): V | undefined { this.fresh(); return super.get(k); }
  has(k: K): boolean { this.fresh(); return super.has(k); }
  set(k: K, v: V): this { this.fresh(); return super.set(k, v); }
  delete(k: K): boolean { this.fresh(); return super.delete(k); }
  get size(): number { this.fresh(); return super.size; }
  keys(): MapIterator<K> { this.fresh(); return super.keys(); }
  values(): MapIterator<V> { this.fresh(); return super.values(); }
  entries(): MapIterator<[K, V]> { this.fresh(); return super.entries(); }
  forEach(f: (v: V, k: K, m: Map<K, V>) => void, self?: unknown): void { this.fresh(); super.forEach(f, self); }
  [Symbol.iterator](): MapIterator<[K, V]> { return this.entries(); }
}

function checkDeps(what: string, deps: Deps): void {
  if (!deps || typeof deps !== 'object') throw new TypeError(what + ': deps { defs, settings } are needed');
  if (deps.settings !== undefined && !Array.isArray(deps.settings)) throw new TypeError(what + ': settings must be a list');
  for (const f of deps.settings || []) if (!known(f)) throw new TypeError(what + ': "' + String(f) + '" is not a setting');
}

/** The freshness of one page: its version of the definitions, how it reads its settings, its caches. */
export type Fresh = {
  /** The version of the user's definitions: it only grows. */
  defsVersion(): number;
  /** A definition may have changed: every kept answer that depends on the definitions is old now. Gives the new version. */
  defsChanged(): number;
  /** How the settings of now are read (the page's settingsNow), for freshKey and the caches that depend on settings. */
  useSettings(now: () => SettingsSnapshot): void;
  /**
   * The stamp of what deps names, now: the version of the definitions (when deps.defs) and the key of the settings (deps.settings). A
   * thing kept with one stamp is old when the stamp of now is another. Settings named before useSettings: TypeError.
   */
  freshKey(deps: Deps): string;
  /**
   * A Map of kept answers named once (a name given twice: TypeError) and emptied by itself when what deps names changes. deps must name
   * something: a Map that depends on nothing is not a cache of answers (mark it "// cache-ok: why" in the page instead).
   */
  derivedCache<K, V>(name: string, deps: Deps): Map<K, V>;
  /** The caches registered, by name, with what each depends on. */
  caches(): { name: string; deps: Deps }[];
};

/** The freshness of one page (app.js makes one at its start; each page of the tests its own). */
export function scope(): Fresh {
  let defs = 0, now: (() => SettingsSnapshot) | null = null;
  const registry = new Map<string, Deps>();
  const freshKey = (deps: Deps): string => {
    checkDeps('freshKey', deps);
    const fields = deps.settings || [];
    let set = '';
    if (fields.length) {
      if (!now) throw new TypeError('freshKey: the settings are not known yet (useSettings)');
      set = settingsKey(fields, now());
    }
    return (deps.defs ? 'd' + defs : '') + '|' + set;
  };
  return Object.freeze({
    defsVersion: (): number => defs,
    defsChanged: (): number => { defs += 1; return defs; },
    useSettings(f: () => SettingsSnapshot): void {
      if (typeof f !== 'function') throw new TypeError('useSettings: a function is needed');
      now = f;
    },
    freshKey,
    derivedCache<K, V>(name: string, deps: Deps): Map<K, V> {
      if (typeof name !== 'string' || !name) throw new TypeError('derivedCache: a name is needed');
      if (registry.has(name)) throw new TypeError('derivedCache: "' + name + '" is registered twice');
      checkDeps('derivedCache', deps);
      if (!deps.defs && !(deps.settings && deps.settings.length)) throw new TypeError('derivedCache: "' + name + '" depends on nothing');
      const own: Deps = Object.freeze({ defs: !!deps.defs, settings: Object.freeze((deps.settings || []).slice()) });
      registry.set(name, own);
      return new Derived<K, V>(() => freshKey(own));
    },
    caches: (): { name: string; deps: Deps }[] => Array.from(registry.keys()).sort().map((name) => ({ name, deps: registry.get(name) as Deps }))
  });
}
