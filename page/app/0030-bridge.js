  // ------------------------------------------------------------- bridge
  const Bridge = window.QalcEngineBridge(tr);
  // ((2.2.1, R5 and R6 of handoff/quality/root-causes-221.md) what a reply of the engine is: by its kind, not by its text
  const { kindOf, cellsOf, numberOf, numberOr, textOr, came, firstForm, lastForm, lastPlain, noted, isNote } = QalcCore.answer;
  // ((2.2.1, S2 and S5 of handoff/plan/one-parser-221.md, D-133) how an expression is read for the engine: once, into one tree (core/src/tree.ts), and written from it with
  // every bracket and × (core/src/write.ts): the text for the engine and what is said beside it; what is not read is said (refused) and not sent. Until S5 there was another
  // way beside it, the text rewritten step by step (QalcCore.forms, vars, symbols; tokenize and parse of mathview.js; mltex.js)
  // (NG-47) what the tree wrote is not read once more on its way out (the last 64 texts, by the text itself: the same text means the same)
  // each with the text that it was written from (typed) and whether that has a divisor side by side, 6/2(1 + 2)
  const written = new Map(); // cache-ok: state (texts, no answers)
  // ((2.2.1, stage 3 of handoff/plan/refactor-prevention-221.md, K4) the freshness of what the page keeps from the engine (QalcCore.fresh, core/src/fresh.ts): the version of the
  // user's definitions, and the caches of answers, emptied by themselves when the version or the settings they depend on are not those they were kept with (WW-4)
  Bridge.fresh = QalcCore.fresh.scope();
  // ((2.3.1, D-189) the texts that the tree wrote, which go through the gate of the exit below as they are. Only while the names mean what they meant then: a * x written before a := 3 is read again)
  const passed = Bridge.fresh.derivedCache('passed', { defs: true }), pass = (t) => { passed.delete(t); passed.set(t, true); if (passed.size > 64) passed.delete(passed.keys().next().value); };
  Bridge.typedOf = (e) => { const w = written.get(e); return w && w.typed !== undefined ? w.typed : e; }; // (for what is said of an expression as it was typed)
  Bridge.asIs = (t) => { if (QalcCore.tree.parse(t).k === 'refused') pass(t); return t; }; // (a text of the page's own, asked of the engine although it is none that is read: kg(); yln() is read, y · ln())
  Bridge.asSent = (t) => { pass(t); return t; }; // (a text in the engine's own words, 1*(mph) to mph: a unit there, whatever mph is to the user)
  // ((2.3.1, D-227) what is known of a text that was written before, to put it back with the text when it is used once more without being read again: the notes)
  Bridge.known = (e, w) => { if (w === undefined) return written.get(e); if (w) { written.delete(e); written.set(e, w); if (written.size > 64) written.delete(written.keys().next().value); } };
  const treeForm = Bridge.treeForm = (e, inFunction) => {
    const said = { read: [], variable: [], large: false, infinite: false };
    if (/^\d{1,15}(?:\.\d{1,15})?$/.test(e)) return written.set(e, { typed: e, ambiguous: false, percent: false, cut: '' }), pass(e), { expr: e, said, cut: '' }; // ((2.3.2, item 46) a plain number is written as it is: ans at the start did not have to wait for the first reading of all)
    const n = QalcCore.tree.parse(e);
    if (n.k === 'refused') return { refused: n };
    if (n.k === 'other') return null;
    const expr = QalcCore.write.forEngine(n, said, inFunction);
    if (typeof expr !== 'string') return null;
    written.delete(expr); written.set(expr, { typed: e.length < 20000 ? e : undefined, ambiguous: !!said.ambiguous, per: said.per || '', percent: !!said.percent, added: !!said.added, points: said.points || '', share: said.share || '', cut: n.cut || '' });
    if (written.size > 64) written.delete(written.keys().next().value);
    pass(expr);
    return { expr, said, cut: n.cut || '' };
  };
  // (S3) the expression that the LaTeX of the textbook input is, as it is typed: read into the tree (core/src/texread.ts) and written for the field (typed.ts), also
  // while it is not typed to its end (2+). Throws while a box is empty and for what is not an expression
  Bridge.readTeX = (latex, boxes) => { // (boxes: an empty one as □, NG-641)
    if (!QalcCore.evidence) throw new Error('not read: qalc-tex.js is on its way');
    const comma = commaMode, t = QalcCore.typed.typedText(QalcCore.texread.readTeX(latex, (l) => 'fgh'.includes(l) || QalcCore.symbols.ownFunction(l), comma));
    if (!boxes && t.includes('□')) throw new Error('a box is still empty');
    // (the gate of core/src/evidence.ts, D-189: every digit, letter and sign of the LaTeX is in t, or it is said which is not)
    const passed = QalcCore.evidence.ofTeX(latex, t, comma);
    if (QalcCore.gate.isStop(passed)) throw new Error('not read: ' + passed.what); // (said at =)
    return passed;
  };
  // ((2.3.1, D-189) whether the engine made the answer of a calculation of = its ans: not one with an error (kept: false), which changes nothing in the engine
  Bridge.wasKept = (r) => came(r) && r.kept !== false;
  // what is said when no answer came
  /** @param {import('../../core/src/answer.ts').Absent} why */
  Bridge.noAnswer = (why) => (why === 'lost' ? tr('t.no-reply-from-the.26a3f5', 'No reply from the calculation engine', '計算エンジンから応答がありません')
    : why === 'stopped' ? tr('t.the-calculation-was-stopped.56d42a', 'The calculation was stopped', '計算を中止しました') : tr('t.the-calculation-took-too.1405b8', 'The calculation took too long and was stopped', '時間がかかりすぎたため計算を中止しました'));
  // ((2.1.0, fix/ans-restore, MEDIUM-1 of the review of 12-12) While ans waits to be given back to a new engine (ansLater, see ansBack),
  // the first request that uses ans sends it first: set_ans, then the request, in this order (the engine takes them one after the other,
  // so the request is not held back here). A calculation kept in the history gives the engine a new ans: nothing is given back then.
  let ansLater = null; // (see ansBack)
  // ((2.1.0, fix/cas-wrong, B-10 H08) ansLater given up by a calculation of = whose answer gave the engine a new ans: { id, a }. When that
  // answer is not kept (ansAgain) and the engine takes it back (unstore), the engine's ans is as before it, without the held-back value:
  // ansLater is needed again)
  let ansLaterGiven = null;
  // ((2.1.0, fix/ans-restore) true from the moment the newest line was edited or its edit undone (engineAsHistory) until the engine
  // gives the event "ans" again (a calculation, or the set_ans of the page with "keep"). The app keeps the ans of that event for its
  // next start (Engine.java): until 2.1.0 set_ans gave none, and after such an edit the app started again with the ans from before it
  // (2 + 3 edited to 2 + 4: ans 5). While it is true (an exact form held back, ansLater, and not used yet) the page gives ans again at
  // the start, as when the app kept none.
  let ansFromPage = false;
  try { ansFromPage = store.get('qalc.ansFromPage', false) === true; } catch (e) { }
  // ((2.1.0, fix/ans-after-restore, B-10 H04 of ChatGPT's review of 12-13) ans as a new engine has it (undefined: "ans + 1" is "1 + undefined"),
  // when the history the page starts with has no line that is ans (after Reset everything, a data file with no history or only lines of
  // tools) or the answer of that line cannot be given: until then the engine kept the ans of the history of before (5 after 9 was read in)
  const ANS_NONE = { expr: 'undefined', keep: true };
  const setAnsFromPage = (v) => { if (v === ansFromPage) return; ansFromPage = v; try { if (v) store.persist('qalc.ansFromPage', true); else store.del('qalc.ansFromPage'); } catch (e) { } };
  {
    // every expression of a request read into the tree and written from it: the calculation (engineForm does it before, for Giac too), the graphs, the tables, the tools, in this one place
    // ((2.2.1, NG-844) a variable with the name of a unit or a constant has a name of its own in the engine (m__v, QalcCore.vars.engineName): given to it here, and read back in all
    // that the engine says, but the form to be worked out again (input: 2 a__v + 5 a has the variable and the ares apart; insertText of value.ts reads it). apart: there may be one (until then nothing is looked through)
    let apart = false;
    const first = Bridge.send, unitNames = new Set(), OWN = QalcCore.vars.ownTyped; // cache-ok: state (the names the engine has under another one, as it told last)
    const back = (x) => (typeof x === 'string' ? OWN(x) : Array.isArray(x) ? x.map(back) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, back(v)])) : x);
    // ((2.6.0, feature/ac-stop-260) the names made with := as the engine has them, for an engine that starts again (engine-bridge.js, lost): the variables with their values, from its
    // last list of them, and the functions (Bridge.ownFunctions: tempFuncs, 0380), each with the line that it was given. They are in no file: after a stop, or a calculation past its
    // time, f(3) + a was "not a valid variable"
    const NM = {
      vars: new Map(), lines: new Map(), opts: undefined, // cache-ok: state (the names that the engine has)
      seen(cmd, p, r) {
        const makes = cmd === 'calc' && !!p && p.preview === false && !p.own;
        if (makes && p.opts) NM.opts = p.opts;
        if (!makes && cmd !== 'user_defs' && cmd !== 'delete_def') return r;
        return Promise.resolve(r).then((a) => {
          if (!a || !a.ok) return a;
          if (cmd === 'user_defs') { NM.vars.clear(); for (const v of a.variables || []) if (v.temporary) NM.vars.set(v.name, v.value); } // await-ok: the engine answers in order
          else if (!makes) { if (p.kind === 'variable') NM.vars.delete(p.name); } // await-ok: the engine answers in order
          else if (/^save\(/.test(String(a.parsed)) && !a.restart) {
            const f = /["']([^"'()\s]+)\([^"']*["'][^"']*\)$/.exec(a.parsed) || /^\s*([^\s():=]+)\s*\([^()]*\)\s*:?=/.exec(p.expr);
            if (f) NM.lines.set(f[1], { expr: p.expr, opts: p.opts }); // await-ok: the engine answers in order
          }
          return a;
        });
      },
      once: function engineCommit(q) { return first('calc', Object.assign({ timeout: 3000, preview: false, store: false, own: true }, q)); },
      // (one after the other; a name that the engine ends on again is left out, and the others are given once more)
      give() {
        const made = Bridge.ownFunctions().map(([name, d]) => { const t = d.sig + ' := (' + d.expr + ')', T = NM.lines.has(name) ? null : treeForm(t, false); return [name, NM.lines.get(name) || { expr: (T && T.expr) || t, opts: NM.opts }]; });
        const list = Array.from(NM.vars, ([name, v]) => [name, { expr: name + ' := (' + v + ')', opts: NM.opts }]).concat(made);
        return !list.length ? null : async (again) => {
          const no = new Set();
          for (let i = 0, rounds = 0; i < list.length; i++) {
            if (no.has(list[i][0])) continue;
            const a = await NM.once(list[i][1]);
            const bad = !a || !a.ok || a.restart || (a.messages || []).some((m) => m.type === 'error');
            if (bad && !(a && a.code === 'cancelled')) no.add(list[i][0]);
            if (again() && rounds++ < 20) i = -1;
          }
          if (no.size) Bridge.namesGone(Array.from(no, OWN));
        };
      }
    };
    Bridge.setNames(NM.give); Bridge.namesGone = () => { }; Bridge.ownFunctions = () => []; // (given by 0380)
    const raw = (cmd, p) => {
      apart = apart || cmd === 'define_var' || Object.keys(p || {}).some((k) => [].concat(p[k]).some((t) => typeof t === 'string' && t.includes('__v')));
      const r = NM.seen(cmd, p, first(cmd, p));
      return !apart || cmd === 'user_defs' ? r : Promise.resolve(r).then((a) => { if (!a || typeof a !== 'object') return a; for (const k of ['result', 'parsed', 'messages', 'error', 'items', 'names']) if (a[k]) a[k] = back(a[k]); return a; });
    };
    // ((2.3.1, D-189) the gate of the exit: what the tree refuses goes to no command of the engine, whoever asks. Until then its text went out as it was typed, and only the check of the line iv
    // below stood before it. Nested deeper than the tree reads: numbers and signs alone go out, there is nothing in them to take for something else)
    // whole: x+ in a graph or a tool is not typed to its end. = works out what stands before the sign and says so (D-144); a graph drew x without a word
    const forms = (inFunction, whole, stop) => (t) => {
      if (typeof t !== 'string' || !t.trim() || (passed.has(t) && !(whole && (written.get(t) || {}).cut))) return t;
      const T = treeForm(t, inFunction);
      if (whole && T && T.cut) stop(trf('t.a-value-is-missing-at.df56d7', 'A value is missing at “{0}”', '「{0}」の部分に、数か式が足りません', T.cut));
      if (T && !T.refused) return T.expr;
      if (T || !QalcCore.gate.isPlain(t)) stop(Bridge.refused(t) || trf('t.cannot-be-read-here-check.d4bce9', '“{0}” cannot be read here: check how it is written', '「{0}」の部分を読み取れません。書き方を確認してください', String(T ? T.refused.text : t).slice(0, 40)));
      return t;
    };
    // what the engine said of 6/2(1 + 2) as it was typed, now that it is given every bracket; and the variables with a name of their own (t__, core/src/write.ts) as typed
    const REPLACED = 'A global unit or variable was deactivated. It will be restored after the new variable has been removed.';
    const AMBIGUOUS = 'The expression is ambiguous (be careful when combining implicit multiplication and division)';
    // (and the signs at the end that the tree left out, 1.5 + 2.25 /, said as the engine said of them; D-144)
    const said = (r, w) => {
      const ambiguous = !!w && w.ambiguous;
      if (r && r.ok && w && w.cut) r.messages = [{ type: 'warning', text: 'Misplaced operator(s) "' + w.cut + '" ignored' }].concat(r.messages || []);
      if (r && r.ok && w && w.per) r.messages = [{ type: 'warning', text: '“/' + w.per + '” divides by ' + w.per.split('·')[0] + ' only. To divide by all of it, type /(' + w.per + ')' }].concat(r.messages || []);
      if (r && r.ok && w && w.added) r.messages = [{ type: 'warning', text: 'The errors after a value are added up. For errors that are independent, type 5±1 + 0±2' }].concat(r.messages || []);
      if (r && r.ok && w && w.points) { const [a, b] = w.points.split('|').map(toDisplay); r.messages = [{ type: 'warning', text: `±${b}% is ${b}% of the ${a}%. For percentage points, type (${a}±${b})%` }].concat(r.messages || []); }
      if (r && r.ok && w && w.share) { const t = QalcCore.answer.inShare(String(r.result || ''), w.share); if (t) { r.result = t; r.comparison = true; } else r.messages = [{ type: 'warning', text: 'Misplaced operator(s) "to ' + w.share + '" ignored' }].concat(r.messages || []); } // (L04: x² = 4 to %)
      if (r && r.ok && w && w.percent && typeof r.parsed === 'string') r.parsed = QalcCore.write.hundreds(r.parsed); // (NG-240)
      if (r && r.ok) { for (const k of ['result', 'parsed', 'input']) if (typeof r[k] === 'string') r[k] = QalcCore.write.namesTyped(r[k]); if (ambiguous && !(r.messages || []).some((m) => m.text === AMBIGUOUS)) r.messages = [{ type: 'warning', text: AMBIGUOUS }].concat(r.messages || []); }
      return r;
    };
    // ((NG-66) a definition saved is shown, and kept in the data file, as it was typed (x^2 + 1), not as it was written for the engine ((x^2)+1): the text typed beside the
    // one the engine has, and only for that one. A definition saved by another version, or gone, has none
    const DEFS_TYPED = 'qalc.defs.typed';
    const typedDefs = {
      put(cmd, p, q) {
        const f = cmd === 'define_func', at = f ? 'f' : 'v', name = String(p.name), text = f ? 'expr' : 'value', all = store.get(DEFS_TYPED, {}), d = Object.assign({ f: {}, v: {} }, all && typeof all === 'object' ? all : {});
        d[at] = Object.assign({}, d[at]);
        if (p[text] === q[text]) { if (!d[at][name]) return; delete d[at][name]; } else d[at][name] = [q[text], p[text]];
        store.persist(DEFS_TYPED, d);
      },
      shown(r) {
        if (!r || !r.ok) return r;
        const d = store.get(DEFS_TYPED, null) || {};
        unitNames.clear(); for (const v of r.variables || []) if (OWN(v.name) !== v.name) unitNames.add(OWN(v.name)); // await-ok: the engine answers in order
        apart = apart || unitNames.size > 0;
        const as = (l, at, text) => (l || []).map((x) => {
          const name = OWN(x.name), t = (d[at] || {})[name], was = Array.isArray(t) && t[0] === x[text] ? t[1] : unitNames.size ? QalcCore.vars.definitionRead(String(x[text]), unitNames) : x[text];
          return name === x.name && was === x[text] ? x : Object.assign({}, x, { name, as: x.name, [text]: was }, x.title ? { title: OWN(x.title) } : {});
        });
        return Object.assign({}, r, { variables: as(r.variables, 'v', 'value'), functions: as(r.functions, 'f', 'expr') });
      }
    };
    const send = (cmd, p) => {
      if (cmd === 'user_defs') return raw(cmd, p).then((r) => typedDefs.shown(r));
      if (cmd === 'delete_def' && p && p.kind === 'variable') return raw(cmd, Object.assign({}, p, { name: QalcCore.vars.engineName(p.name) }));
      if (!p || !/^(?:calc|plot|plot3d|set_ans|uses|define_\w+)$/.test(cmd)) return raw(cmd, p);
      const iv = cmd === 'uses' ? '' : Object.keys(p).filter((k) => k !== 'name' && k !== 'var').flatMap((k) => p[k]).map((t) => (typeof t === 'string' && !passed.has(t) ? Bridge.refused(t) : '')).find(Boolean);
      if (iv) return Promise.resolve({ ok: false, error: iv, messages: [] });
      let no = '';
      const q = {}, read = forms(cmd === 'define_func', cmd !== 'calc' && cmd !== 'uses', (why) => { no = no || why; });
      for (const k of Object.keys(p)) q[k] = k === 'name' || k === 'var' ? p[k] : Array.isArray(p[k]) ? p[k].map(read) : read(p[k]);
      if (no) return Promise.resolve({ ok: false, error: no, messages: [] });
      // ((2.3.0, NG-366) one with the name of a unit or a constant is kept too, by its name there: until then m := 3 was gone when the app was closed, and could not be saved)
      if (cmd === 'define_var') q.name = QalcCore.vars.engineName(p.name);
      const w = cmd === 'calc' && typeof q.expr === 'string' ? written.get(q.expr) : undefined;
      // (a := 70 kg to N, also of the list of variables: its value first, through the gate of every answer; when that stops, nothing is given a value)
      // (x = 5 ft to cm, sent as x := …, too)
      const typed = Bridge.typedOf(cmd === 'calc' ? q.expr : cmd === 'define_var' ? q.value : '') || '0', eq = cmd === 'calc' && p.preview === false && / (?:to|→|->) /.test(typed) && !typed.includes(':=') ? QalcCore.asks.definedAs(typed) : '', text = eq ? QalcCore.names.defines(typed).name + ' := ' + eq : typed;
      const whole = p.store === false && p.preview !== false ? null : QalcCore.tree.parse(text), of = whole && whole.k === 'define' && !whole.head.includes('(') ? whole.x : cmd === 'define_var' ? whole : null;
      if (of && of.k === 'to' && !p.passed) {
        const t = text.slice(of.a, of.b);
        // ((2.6.0, L03) and the name gets what is said: x := 5 ft to cm is 152.4 cm, as #n of the line. The engine keeps the 5 ft of it, and x × 2 was 10 ft. An amount by a rate with its width, as #n has)
        const given = (r, near) => {
          const k = r && r.ok && typeof r.input === 'string' && /[\p{L}\p{Sc}°%]/u.test(r.input) && !/[=<>≤≥]/.test(r.input) ? QalcCore.value.ofItem(r.input, !!r.approx, undefined, Number(p.opts && p.opts.precision) || 15) : null; // num-ok: count
          return k && (k.exact || near) ? { expr: '(' + QalcCore.value.forEngine(k, Infinity).text + ')', near: !k.exact } : null;
        };
        return send('calc', Object.assign({}, p, { expr: t, store: false, input: true })).then((r) => {
          if (r && r.gate) return r;
          const g = p.preview === false ? given(r, cmd === 'calc') : null;
          return send(cmd, Object.assign({}, p, { passed: true }, cmd === 'define_var' && g && !g.near ? { value: g.expr } : {})).then((a) => (cmd !== 'calc' || !g || !a || !a.ok ? a
            : send('calc', Object.assign({}, p, { expr: QalcCore.names.defines(text).name + ' := ' + g.expr, store: false, passed: true })).then((b) => (b && b.ok && g.near ? Object.assign(a, { nearValue: true }) : a))));
        });
      }
      delete q.passed;
      if (/^define_/.test(cmd)) return raw(cmd, q).then((r) => { if (r && r.ok) typedDefs.put(cmd, p, q); return r; });
      const names = typeof q.expr === 'string' && q.expr.includes('__');
      if (q.opts && q.opts.told && cmd !== 'calc') { q.opts = Object.assign({}, q.opts); delete q.opts.told; } // (uses: a question about the text)
      if (cmd !== 'calc') return names ? raw(cmd, q).then((r) => said(r)) : raw(cmd, q);
      // ((2.2.1, fix/answer-forms-221) how it was asked goes with the answer (undoneMessage: "Always exact", the unit of the angles), and a complex
      // number is written so that it is read again as it is (NG-44)
      // ((2.3.1, D-196) told: the exact form too where it is what was typed, 1/3: sent as 1 × (1/3), a value, as an ans that is put in (UW02). The same number, exact as before; what was read is said as typed)
      // ((2.3.2, ER) an answer with an error of its own is shown with it (#1 + #1 of 5±0.1 was 10), in one unit: 90 min ± 5 min was "1 h + 30 min + interval(−300, 300) s"
      const asValue = (o0) => { const o = Object.assign({}, o0); delete o.other; if (typeof o.expr === 'string') o.expr = QalcCore.source.unmarked(o.expr); if (typeof o.expr === 'string' && o.opts && QalcCore.source.mayHave(o.expr) && QalcCore.asks.spreadShown(o.expr, o.expr)) o.opts = Object.assign({}, o.opts, { mixed_units: false, spread: true }); if (!o.opts || !o.opts.told) return o; const opts = Object.assign({}, o.opts); delete opts.told; return Object.assign({}, o, { opts, expr: '1*(' + o.expr + ')' }); };
      // ((2.3.2, ER) each error in the values, a ± b, is one source (QalcCore.source): it goes with a name for it, and what was read is said, and shown before ≈, as it was typed)
      const sent = (o) => {
        const t = typeof o.expr === 'string' ? o.expr : '', e = QalcCore.source.onceEach(t);
        const plain = () => Promise.resolve(raw(cmd, asValue(o))), told = (r, put) => { if (r && r.ok && QalcCore.source.isWide(t, put)) r.messages = (r.messages || []).concat({ type: 'information', text: 'Interval potentially calculated wide.' }); return r; };
        if (e === t) return plain().then((r) => told(r, false));
        const typed = raw(cmd, Object.assign(asValue(o), { store: false, preview: true, timeout: 500 }));
        return Promise.all([raw(cmd, asValue(Object.assign({}, o, { expr: e }))), typed]).then(([r, as]) => {
          // (|a − b| has no derivative where it is 0: as the engine has it, and said)
          if (!r || !r.ok || noted(r, 'zero')) { if (r && r.ok && o.store) ansAgain(r); return plain().then((x) => told(x, false)); }
          return told(Object.assign(r, QalcCore.source.answered(r, (as && as.parsed) || '', t)), true);
        });
      };
      const asked = (o) => sent(o).then((r) => {
        if (!r || typeof r !== 'object') return r;
        if (o.opts && o.opts.told && r.parsed) r.parsed = String(r.parsed).replace(/^1 × \((.*)\)$/, '$1');
        const O = o.opts || {};
        // (with "Always exact" the engine refuses a number it has not worked out, sqrtpi(π): "must be a number >= 0", and leaves an ans
        // that is a decimal as "ans"; worked out with decimals then; what it
        // kept of the refused one as ans is taken back first)
        if (O.approx === 'exact' && QalcCore.answer.refusedExact(r)) { if (o.store) ansAgain(r); return asked(Object.assign({}, o, { opts: Object.assign({}, O, { approx: 'auto' }) })); }
        // (three equations the engine gives up on as they stand, x + y + z = 6, x + y − z = 0, x − y + z = 2: worked out with them in another order; the first answer stays when none is found)
        if (!o.other && noted(r, 'isolate')) {
          const list = QalcCore.asks.otherOrders(String(o.expr));
          const next = (i) => (i >= list.length ? asked(Object.assign({}, o, { other: true })) : asked(Object.assign({}, o, { expr: list[i], other: true, store: false, preview: true })).then((x) => (noted(x, 'isolate') || !came(x) ? next(i + 1) : asked(Object.assign({}, o, { expr: list[i], other: true })).then((y) => Object.assign(y, r.parsed ? { parsed: r.parsed } : {})))));
          if (list.length) return next(0);
        }
        // (m := 3: said as the engine says of a name it has, that m is the variable from now on; the metre stays in km and in the constants)
        const made = r.ok && o.store !== false && /^\s*(\S+)__v\s*:?=(?!=)/.exec(String(o.expr));
        if (made && !QalcCore.symbols.ownAs(made[1]) && QalcCore.vars.isEngineWord(made[1])) r.messages = [{ type: 'warning', text: REPLACED }].concat(r.messages || []);
        // ((2.3.1, NG-179) one notice comes from the engine as an error, that dB and bel are reckoned as other units. A notice from here on, where every answer comes in, for all
        // the places that ask whether there was an error: 1 bel to dB is 10 dB, and the converter gave nothing
        for (const m of r.messages || []) if (isNote(m, 'ratio')) m.type = 'warning';
        r.asked = QalcCore.answer.askedAs(O);
        if (typeof r.result === 'string') r.result = ((t) => (QalcCore.answerunit ? QalcCore.answerunit.unitNames(t, Bridge.typedOf(String(p.expr))) : t))(QalcCore.answer.answerForm(r.result)); // (answerunit: qalc-words.js, which the engine waits for)
        if (typeof r.result === 'string') { const t = QalcCore.value.moneyShown(r.result); if (t !== r.result && QalcCore.value.moneyLong(String(o.expr)).some(Bridge.byRate)) { r.result = t; r.approx = true; } }
        if (typeof r.result === 'string' && r.approx && QalcCore.answer.exchanged(String(o.expr), r)) r.result = QalcCore.value.priceShown(r.result); // ((2.3.2, SC-1) 10 USD/h in yen: 1568.817 ¥/h; what is kept has every digit)
        if (typeof r.input === 'string') r.input = QalcCore.value.inputKept(r.input, r.result, !!r.approx, O.precision);
        // ((2.3.1, LB-2) ans + #1 is 9.42…, not "π + ans ≈ 9.42…"
        { const t = typeof r.result === 'string' ? QalcCore.answer.withoutAns(r.result) : r.result; if (t !== r.result) { r.result = t; r.approx = true; } }
        if (typeof r.parsed === 'string') r.parsed = QalcCore.write.valuesRead(QalcCore.angles.anglesTyped(r.parsed), String(p.expr)); // (arcsin(0.5) + 30° goes with one unit: AN-1; #1π: 5 × pi, not (1 × 5) × pi; D-195)
        // ((2.3.1, D-189, gate 3 of handoff/plan/no-silent-reading.md) every answer goes through the check of its quantity here, where every answer comes in: what "to" asked for and what it is
        return Promise.resolve(Bridge.quantityGate(Bridge.ratesTold(r, o.expr), Bridge.typedOf(o.expr), String(o.expr), o.store, O)).then((g) => {
          // (ans × 3 after 5 $/h: a price by a rate has four decimals, as 5 $/h × 3 has; what is kept has every digit)
          const rated = !!(g && g.rated), priced = (x) => { if (rated && x && typeof x.result === 'string') x.result = QalcCore.value.priceShown(x.result); return x; };
          if (!g || !g.again) return priced(g);
          // ((D-226) $20 × 8 is $160: that is the answer, exactly, for the line, ans, #n, the memory and a copy. What it is in the money of the region, the first answer, is only shown beside it, a message of the type "near")
          if (g.money) {
            const own = Object.assign({}, o, { opts: Object.assign({}, O, { ungated: true }) }), said = r.messages || [];
            // (#1 × 3 of an amount by a rate: ¥13.0669 beside it, as an amount is shown, not ¥13.0668628609471 with the width of the page's)
            const t = String(r.result), beside = QalcCore.value.moneyShown(t.includes('±') && !QalcCore.asks.spreadShown(String(o.expr), String(o.expr)) ? t.replace(/±[\d.]+(?:E[−-]?\d+)?$/, '') : t);
            if (o.store) ansAgain(r);
            return asked(Object.assign({}, own, { expr: g.again })).then((x) => (came(x) ? Object.assign(x, { parsed: g.read, messages: (String(r.result).length <= 200 ? [{ type: 'near', text: beside }] : []).concat(said.filter((m) => !(x.messages || []).some((y) => y.text === m.text)), x.messages || []) }) : asked(own))); // reply-ok: a message that both have, once
          }
          // (5 $/h shown as ≈ ¥784.41/h: only shown so. The line, ans and the memory have the first one, 5 $/h, exactly: from the second they had 784.408507646335 ¥/h, and three times it was "=", BR-4)
          if (g.read !== undefined && r.approx && QalcCore.value.otherMoney(r.result, Bridge.typedOf(o.expr))) {
            const own = Object.assign({}, O, { ungated: true }), uses = o.store && ANS.test(String(o.expr)), body = QalcCore.asks.definedAs(String(o.expr)); // (ans × 2: asked with the ans of before it, or it was 4 times ans)
            if (uses) ansAgain(r);
            return asked(Object.assign({}, o, { expr: (body && QalcCore.asks.definedAs(g.again)) || g.again, store: false, preview: true, opts: own })).then((x) => (x && x.ok && !x.approx ? (o.store && !uses ? ansAgain(r) : 0, asked(Object.assign({}, o, { expr: g.again, opts: own }))) : uses ? asked(Object.assign({}, o, { opts: own })) : Promise.resolve(r)).then((y) => { delete y.again; delete y.read; return x && x.ok && x.approx && y && y.ok ? Object.assign(y, { result: priced(x).result }) : y; })
              // (x := 5 $/h: the line has the value of what x is, 5 $/h too; the engine tells one of a definition in its own units, 0.2179 ¥/s, and so was the memory)
              .then((y) => (!body || !came(y) ? y : asked(Object.assign({}, o, { expr: body, store: false, preview: true, input: true, opts: own })).then((z) => (came(z) && typeof z.input === 'string' && z.input ? Object.assign(y, { input: z.input, keptAs: z.input }) : y)))));
          }
          if (o.store) ansAgain(r); // (what the engine kept of the first one is taken back first, as above)
          if (g.read === undefined) return asked(Object.assign({}, o, { expr: g.again }));
          // (the same quantity in the unit that was typed, RU-1: it needs no gate, and what was read is said as it was typed, without the " to ¥/h")
          return asked(Object.assign({}, o, { expr: g.again, opts: Object.assign({}, O, { ungated: true }) })).then((x) => (x && x.ok ? priced(Object.assign(x, { parsed: g.read })) : asked(Object.assign({}, o, { opts: Object.assign({}, O, { ungated: true }) }))));
        });
      });
      return (w && (w.ambiguous || w.per || w.percent || w.added || w.points || w.share || w.cut)) || names ? asked(q).then((r) => said(r, w)) : asked(q);
    }, ANS = { test: (e) => QalcCore.lex.ansIn(e).length > 0 }; // ((R2) as the engine reads ans, also ans²)
    // (any text of the request: expr, exprs of a plot, its range, the value of a definition)
    const usesAns = (p) => !!p && typeof p === 'object' && Object.keys(p).some((k) => [].concat(p[k]).some((e) => typeof e === 'string' && ANS.test(e)));
    Bridge.quantityGate = (r) => r; // (given by 0100)
    Bridge.refused = () => ''; // (why an expression is not sent, given by 0100: formatProblem of what goes to the engine)
    let gate = null; // (while the set_ans of a line's decimal may still have to follow: the requests that use ans wait for it)
    // ((2.2.1, DL-b) while the engine's ans is another line's for one calculation (ownAns, until p is done): a calculation of = and what uses ans wait)
    let held = null;
    // (one inside another: both are waited for)
    Bridge.holdAns = (p) => { const all = held ? Promise.all([held, p]) : p; held = all; all.then(() => { if (held === all) held = null; }); return p; }; // await-ok: opened only by the promise that set it (held === all)
    // ((2.3.0, NG-904) a value that is ans from now on (the one of before ans2), for the one that holds what uses ans meanwhile: keepAsAns. As engineCommit below, not waiting for the hold
    Bridge.newAns = function engineCommit(expr) { return send('calc', { expr, preview: false, store: true, timeout: 4000 }); };
    Bridge.heldNow = () => !!held || QC.names.now();
    Bridge.heldDone = async () => { while (held || QC.names.now()) await (held || QC.names.done()); };
    Bridge.send = (cmd, p) => {
      if (held && cmd === 'calc' && p && (p.store || usesAns(p))) return held.then(() => Bridge.send(cmd, p));
      if (gate && cmd !== 'set_ans' && usesAns(p)) return gate.then(() => Bridge.send(cmd, p));
      if (ansLater && cmd !== 'set_ans') {
        if (usesAns(p)) {
          const a = ansLater; ansLater = null;
          // (stopped with the request after it (the engine started again): given again before the next one that uses ans)
          const again = (r) => { if (r && r.ok === false && r.code === 'cancelled' && !ansLater) ansLater = a; };
          const exact = Promise.resolve(send('set_ans', { expr: a.expr, precision: a.precision, keep: true }));
          if (!a.or) { exact.then(again, () => { }); return send(cmd, p); }
          // (when the exact form was not worked out within the 15 s set_ans may take (a slow phone: e^π with 200,000 digits took 4 s on
          // a PC, 18 s under qemu), the engine stopped it and started again without ans: then the decimal the line keeps, with "approx",
          // before the request)
          const g = exact.then((r) => {
            again(r);
            if (!(r && r.set === true) && !(r && r.code === 'cancelled')) return Promise.resolve(send('set_ans', a.or)).then(again, () => { });
          }, () => { });
          gate = g;
          g.then(() => { if (gate === g) gate = null; }); // await-ok: the bridge's own gate, opened only by the promise that set it (gate === g)
          return g.then(() => Bridge.send(cmd, p)); // (in the order sent: the gate is opened first, then this, then the ones that waited)
        } else if (cmd === 'calc' && p && p.store) {
          // ((2.1.0, LOW-4 of the review of 12-13) the calculation of = gives the engine a new ans when its reply has a value: ansLater
          // is given up then, not when it is sent (when it fails, stopped, past the time limit, the engine has no new ans and ansLater
          // is still needed; an answer that is not kept gives the newest line's ans again: ansAgain). Meanwhile the requests that use
          // ans wait (the set_ans of ansLater sent before the reply would follow the calculation and replace its ans).
          const a = ansLater, res = Promise.resolve(send(cmd, p));
          const g = res.then((r) => { if (ansLater === a && Bridge.wasKept(r)) { ansLater = null; ansLaterGiven = { id: r.id, a }; } }, () => { }); // await-ok: checked on the same line: ansLater === a
          gate = g;
          g.then(() => { if (gate === g) gate = null; }); // await-ok: the bridge's own gate, opened only by the promise that set it (gate === g)
          return res;
        }
      }
      return send(cmd, p);
    };
  }
  // ((2.2.1, the whole review of 12-21, WW-3) the one check of what the graphs and their tools send for samples (plot, plot3d): the engine
  // works them out without the check of the calc preview (deferred), so that a line of a graph with a definition ran it (zv := x^2 drawn:
  // zv was 99.55…, the value at the last point; x + save(7, "zq"): zq was 7; a range save(2, "zr") too). An expression or a range that
  // defines or changes something (not QalcCore.engine.isAutoSafe) is not sent: the answer is refused, with Bridge.refusedNote as its error
  {
    const send = Bridge.send, NAMES = /^(?:user_defs|delete_def|define_(?:var|func))$/; // (T-24: what makes, takes away or lists the names of the user)
    const texts = (p) => [].concat(p.exprs || [], ['min', 'max', 'xmin', 'xmax', 'ymin', 'ymax'].map((k) => p[k])).filter((t) => typeof t === 'string');
    // what is said of lines that are not drawn (as they are given: a box gives them as typed)
    /** @param {string[]} lines */
    Bridge.refusedNote = (lines) => tr('t.not-drawn-a-graph-does-not.394bf7', 'Not drawn: {0}. A graph does not define names or change anything: define them in the input field, and write only the function here', '描画できません：{0}。グラフの欄では、名前の定義や値の変更はできません。定義は計算の入力欄で行い、ここには関数だけを書いてください')
      .replace('{0}', lines.map((t) => (t.length > 40 ? t.slice(0, 39) + '…' : t)).join(', '));
    Bridge.send = (cmd, p) => {
      if ((cmd === 'plot' || cmd === 'plot3d') && p) {
        const bad = texts(p).filter((t) => !QalcCore.engine.isAutoSafe(t));
        if (bad.length) return Promise.resolve({ ok: false, refused: true, error: Bridge.refusedNote(bad), messages: [] });
        // ((2.2.1, fix/random-walk-221, RW-20) an end of the range left empty, or no whole value ("("): the range is not right, as the engine says of one that
        // it cannot read; it took them for 0, and the graph was drawn from 0 with no word
        const r = [['', 'min', 'max'], ['x ', 'xmin', 'xmax'], ['y ', 'ymin', 'ymax']].find((e) => e.slice(1).some((k) => typeof p[k] === 'string' && (!p[k].trim() || QalcCore.box.unread(p[k]))));
        if (r) return Promise.resolve({ ok: false, error: 'invalid ' + r[0] + 'range', messages: [] });
      }
      if (NAMES.test(cmd)) return QC.names.hold(send(cmd, p));
      return send(cmd, p);
    };
  }
  // (x² + 2x + 5 = 0 is "false", and ln(x) + ln(x + 3) = 3 stayed as it was typed: said, with solve(…), which has the complex solutions, and Giac's)
  QC.equationNote = (expr, result) => {
    const eq = QalcCore.asks.unsolved(Bridge.typedOf(expr), result), ask = eq ? toDisplay(eq.ask) : '';
    return !eq ? '' : eq.why === 'none' ? trf('t.no-real-solution-to-look-for.6330b3', 'No real solution. To look for complex solutions: {0}', '実数の解はありません。複素数の解を調べるときは：{0}', ask)
      : trf('t.not-solved-in-this-form-you.3446ad', 'Not solved in this form. You can try: {0}', 'この形のままでは解けませんでした。次の式で解けることがあります：{0}', ask);
  };
  // ((2.2.1, stage 1 of the refactoring, K2: handoff/plan/refactor-prevention-221.md §3) the two ways to ask the engine to work out an
  // expression. Bridge.ask changes nothing: preview true and store false whatever it is given (the tools, the preview, the graphs, a
  // value worked out again, the statistics, the checks of Giac's answers). Bridge.commit may change something (a definition, ans): only
  // "=" (and its parts: Giac's answer kept, a value defined with ±), a line of the history edited, the history given back to the engine
  // (engineAsHistory) and the screen of definitions use it. engineCommit is the one place of the page that sends preview false or store
  // true (the ratchet "effects" counts them anywhere else)
  Bridge.ask = (cmd, p) => Bridge.send(cmd, Object.assign({}, p, { preview: true, store: false }));
  // (keep: the answer kept as the engine's ans; never from the request's own fields)
  // ((2.2.1, stage 3, K4) an expression that changes something (a definition, save(…)) makes a new version of the definitions once it is
  // answered: the samples and the kept answers of the old ones are old (I4-01: the solid of revolution of ff(x) := x stayed that of the
  // old ff after ff(x) := 2x). After its answer: what was asked before it is answered before it, and kept with the old version
  Bridge.commit = function engineCommit(cmd, p, keep) {
    const r = Bridge.send(cmd, Object.assign({}, p, { preview: false, store: !!keep }));
    if (QalcCore.engine.isAutoSafe(String((p && p.expr) || ''))) return r;
    return Promise.resolve(r).finally(() => Bridge.fresh.defsChanged());
  };
  window.QalcBridge = {
    receive: (r) => Bridge.receive(r), receiveText: (t) => Bridge.receiveText(t), receiveEvent: (t) => Bridge.receiveEvent(t),
    receiveGiac: (t) => Bridge.receiveGiac(t) // ((2.1.0, feature/cas-giac) the replies of Giac)
  };

