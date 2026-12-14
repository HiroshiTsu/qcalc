// The WebView file from the TypeScript: strip the types (Node's own stripTypeScriptTypes, no new tool), drop "export",
// wrap in a classic script that puts the functions on window.QalcCore.<name>. Then check the syntax level with acorn
// (no ?., ??, private #) and that it runs as a classic script. CI: run this and compare with the committed .js.
import { stripTypeScriptTypes } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const acorn = createRequire(import.meta.url)('/opt/npm-tools/node_modules/acorn');
const [src, out, ns] = process.argv.slice(2);
let js = stripTypeScriptTypes(readFileSync(src, 'utf8'), { mode: 'strip' });
const names = [...js.matchAll(/^export (?:function|const) ([A-Za-z_]\w*)/gm)].map((m) => m[1]);
js = js.replace(/^export (?=function|const)/gm, '').replace(/^export \{[^}]*\};?$/gm, '');
const body = "(function () {\n'use strict';\n" + js + '\nvar core = window.QalcCore = window.QalcCore || {};\ncore.' + ns + ' = Object.freeze({ ' + names.join(', ') + ' });\n})();\n';
writeFileSync(out, '// GENERATED from ' + src.split('/').pop() + ' by build-core.mjs: do not edit\n' + body);
// syntax level: parse as ES2020 script, refuse ?. ?? and #
const ast = acorn.parse(body, { ecmaVersion: 2020, sourceType: 'script' });
const bad = [];
(function w(n) { if (!n || typeof n !== 'object') return; if (n.type === 'ChainExpression') bad.push('?.'); if (n.type === 'LogicalExpression' && n.operator === '??') bad.push('??'); if (n.type === 'PrivateIdentifier') bad.push('#');
  for (const k in n) { const v = n[k]; if (v && typeof v === 'object') { if (Array.isArray(v)) v.forEach(w); else if (v.type) w(v); } } })(ast);
// run as a classic script in a fresh context, as the WebView would
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(body, ctx);
const q = ctx.window.QalcCore[ns];
const r = q.readNumber('1,5', { dec: ',', group: '.' });
console.log(JSON.stringify({ exported: names.length, syntaxProblems: bad, runsAsClassicScript: r.kind === 'num' && q.toEngine(r.value) === '1.5', lines: body.split('\n').length }));
