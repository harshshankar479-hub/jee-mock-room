// node tools/build.js : joins shifts/*.txt into years/*.json, one paper per line. Vercel runs it on every deployment, so years/ is not in git.
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..'), R = f => path.join(root, f);
const c = vm.createContext({}); vm.runInContext(fs.readFileSync(R('shifts.js'), 'utf8') + ';globalThis.z={EXAMS,yearsOf,papersOf,partOf,PARTS}', c); const { EXAMS, yearsOf, papersOf, partOf, PARTS } = c.z;
fs.mkdirSync(R('years'), { recursive: true }); let n = 0, k = 0; const out = Object.fromEntries(PARTS.map(p => [p, []]));
for (const ex in EXAMS) for (const y of yearsOf(ex)) for (const x of papersOf(ex, y)) { const f = R(`shifts/${x.f}.txt`); if (!fs.existsSync(f)) continue; const t = fs.readFileSync(f, 'utf8'); n += (t.match(/^@ /gm) || []).length; k++; out[partOf(ex, y)].push(JSON.stringify(t)); }
for (const p of PARTS) fs.writeFileSync(R(`years/${p}.json`), out[p].length ? '[\n' + out[p].join(',\n') + '\n]\n' : '[]\n');
if (process.env.VERCEL) fs.writeFileSync(R('index.html'), fs.readFileSync(R('index.html'), 'utf8').replace(/(<span id="qn">)\d+/, '$1' + n)); console.log(n + ' questions in ' + k + ' papers');
