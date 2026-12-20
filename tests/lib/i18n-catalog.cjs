// The sentences' IDs for the tests (2.2.0, D-060【１】): the languages' files are keyed by the ID of a sentence ('t.words.3f2a9c',
// core/tools/i18n-ids.mjs), not by its English. A test that looks a translation up by its English, or wants the English of a key, uses
// these: idOf (the same rule as the tool: "t." + the first words + "." + 6 hex digits of the SHA-1 of the English), and catalog (the
// ID → English of every call of the page and of the tools' scripts, read from their sources).
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

function idOf(en) {
  const words = String(en).toLowerCase().replace(/<[^>]*>/g, ' ').replace(/\{\d+\}/g, ' ').match(/[a-z0-9]+/g) || [];
  let slug = '';
  for (const w of words) { const next = slug ? slug + '-' + w : w; if (next.length > 28) break; slug = next; }
  if (!slug) slug = words.length ? words[0].slice(0, 28) : 'x';
  return 't.' + slug + '.' + createHash('sha1').update(String(en), 'utf8').digest('hex').slice(0, 6);
}

// ID → English of the calls of a checkout (root: the folder of the repository)
function catalog(root) {
  const ts = require(path.join(path.resolve(root), 'node_modules', 'typescript'));
  const ID = /^t\.[a-z0-9-]+\.[0-9a-f]{6}$/, out = new Map();
  const text = (n) => (!n ? null : ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) ? n.text : ts.isParenthesizedExpression(n) ? text(n.expression)
    : ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken ? ((a, b) => (a === null || b === null ? null : a + b))(text(n.left), text(n.right)) : null);
  const parts = path.join(root, 'page', 'app'), assets = path.join(root, 'app', 'assets');
  const files = fs.readdirSync(parts).filter((f) => f.endsWith('.js')).map((f) => path.join(parts, f))
    .concat(fs.readdirSync(assets).filter((f) => /^(it(-[a-z]+)?|cad|ar|tech|engine-bridge)\.js$/.test(f)).map((f) => path.join(assets, f)));
  for (const f of files) {
    const sf = ts.createSourceFile(f, fs.readFileSync(f, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    (function walk(n) {
      // (any call or array whose string is an ID followed by its English)
      const list = ts.isCallExpression(n) ? n.arguments : ts.isArrayLiteralExpression(n) ? n.elements : null;
      if (list) for (let i = 0; i + 1 < list.length; i++) { const a = text(list[i]); if (a !== null && ID.test(a)) { const e = text(list[i + 1]); if (e !== null && !out.has(a)) out.set(a, e); } }
      ts.forEachChild(n, walk);
    })(sf);
  }
  return out;
}

// a language's texts keyed by English again ({ ID: translation } → { English: translation }; "ID (ctx)" → "English (ctx)")
function byEnglish(texts, cat) {
  const out = {};
  for (const [k, v] of Object.entries(texts || {})) {
    const m = /^(t\.[a-z0-9-]+\.[0-9a-f]{6})( \([^()]+\))?$/.exec(k);
    const en = m && cat.has(m[1]) ? cat.get(m[1]) + (m[2] || '') : k;
    out[en] = v;
  }
  return out;
}

module.exports = { idOf, catalog, byEnglish };
