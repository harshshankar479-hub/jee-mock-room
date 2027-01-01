// NODE_PATH=/tmp/k/node_modules node tools/check.js : checks every shift file (first: npm i --prefix /tmp/k katex@0.16.9)
const fs = require('fs'), path = require('path'), vm = require('vm'), katex = require('katex'), root = path.join(__dirname, '..');
const c = vm.createContext({}); vm.runInContext(['shifts.js', 'bank.js'].map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n') + ';globalThis.p=parseShift;globalThis.z={EXAMS,yearsOf,papersOf}', c); const { EXAMS, yearsOf, papersOf } = c.z;
const names = Object.keys(EXAMS).flatMap(k => yearsOf(k).flatMap(y => papersOf(k, y))), ids = new Set(); let bad = 0, n = 0; const say = (id, m) => { bad++; console.log(id + ': ' + m); };
for (const f of fs.readdirSync(path.join(root, 'shifts')).sort()) {
  const t = fs.readFileSync(path.join(root, 'shifts', f), 'utf8'), x = names.find(z => z.f + '.txt' === f); if (!x) { say(f, 'file name is not a known shift'); continue; } if (t.split('\n')[0] !== '# ' + x.l) say(f, 'first line must be "# ' + x.l + '"');
  const code = x.c, Q = c.p(t); if (Q.length < 10) say(f, 'only ' + Q.length + ' questions');
  for (const q of Q) {
    n++; if (ids.has(q.id)) say(q.id, 'used twice'); ids.add(q.id); if (!/^[mpc]\d{2}-\d+$/.test(q.id) && !new RegExp('^[mpcbel]' + code + '-\\d+$').test(q.id)) say(q.id, 'id must look like p' + code + '-1');
    if (!q.q || !q.ch || !q.idea || !q.steps.length || !q.trap || ![].concat(q.a).every(Number.isFinite)) say(q.id, 'a part is missing'); if (q.t !== 'num' && (q.o.length !== 4 || ![].concat(q.a).every(v => [1, 2, 3, 4].includes(v)))) say(q.id, 'needs 4 options and an answer from 1 to 4'); if (q.t !== 'num' && new Set(q.o).size < q.o.length) say(q.id, 'two options are the same');
    for (const s of [q.q, ...q.o, q.idea, ...q.steps, q.trap]) { const p = s.split('$'); if (p.length % 2 === 0) say(q.id, 'unpaired $: ' + s.slice(0, 60)); p.forEach((m, i) => { if (i % 2) try { katex.renderToString(m, { strict: 'ignore' }); } catch (e) { say(q.id, e.message); } }); if (/(first|second|third|fourth|last) (two )?option|option [1-4A-D]\b/i.test([q.idea, ...q.steps, q.trap].join(' ')) && !/^.(24|25|26)-/.test(q.id)) { say(q.id, 'solution names an option by position, but options are reordered'); break; } }
  }
}
console.log(`${n} questions, ${bad} problems`); process.exit(bad ? 1 : 0);
