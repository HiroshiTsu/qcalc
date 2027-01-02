// The tools of regular expressions (it.js, it-rxb.js) in Node, without a page: { conv, rxb }
const vm = require('vm'), fs = require('fs'), path = require('path');
module.exports = function () {
  const w = {}; w.window = w; w.document = { createElement: () => ({}) }; w.navigator = {}; w.console = console;
  vm.createContext(w);
  for (const f of ['qalc-core.js', 'it.js', 'it-rxbt.js', 'it-rxb.js', 'it-rxex.js', 'it-rxsay.js', 'it-rxkeep.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', '..', 'app', 'assets', f), 'utf8'), w, { filename: f });
  module.exports.bt = w.QIT._.rxbt;
  return { conv: w.QIT._.conv, rxb: w.QIT._.rxb, bt: w.QIT._.rxbt, w };
};
