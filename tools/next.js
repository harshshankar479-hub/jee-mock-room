// node tools/next.js [n] : the next papers to add: two JEE Main shifts, then one paper of another exam, and so on. MHT CET comes last. Papers in tools/skipped.txt are left out.
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
const c = vm.createContext({}); vm.runInContext(fs.readFileSync(path.join(root, 'shifts.js'), 'utf8') + ';globalThis.z={EXAMS,yearsOf,papersOf}', c); const { EXAMS, yearsOf, papersOf } = c.z;
const have = new Set(fs.readdirSync(path.join(root, 'shifts')).map(f => f.replace('.txt', ''))), sk = path.join(__dirname, 'skipped.txt'), skip = new Set((fs.existsSync(sk) ? fs.readFileSync(sk, 'utf8').split('\n') : []).map(l => l.split(' ')[0]).filter(Boolean));
const all = ex => yearsOf(ex).flatMap(y => papersOf(ex, y)), open = L => L.filter(x => !have.has(x.f) && !skip.has(x.f));
const first = [2025, 2026, 2024], jee = open(all('jee').sort((a, b) => (first.indexOf(a.y) + 9 * (first.indexOf(a.y) < 0)) - (first.indexOf(b.y) + 9 * (first.indexOf(b.y) < 0)) || b.y - a.y));
const small = ['neet', 'bitsat', 'adv', 'wb', 'kcet', 'comedk'].map(k => open(all(k))), oth = []; for (let i = 0; small.some(L => L[i]); i++) small.forEach(L => L[i] && oth.push(L[i])); oth.push(...open(all('cet')));
const q = []; while (jee.length || oth.length) q.push(...jee.splice(0, 2), ...oth.splice(0, 1));
console.log(`${have.size} done, ${skip.size} skipped, ${q.length} left`);
for (const ex in EXAMS) { const A = all(ex); console.log(`  ${EXAMS[ex].n}: ${A.filter(x => have.has(x.f)).length} of ${A.length}`); }
for (const x of q.slice(0, +process.argv[2] || 3)) console.log(`\nfile:   shifts/${x.f}.txt\nlabel:  ${x.l}\nids:    <subject letter>${x.c}-1, e.g. p${x.c}-1\nsource: ${x.u}`);
