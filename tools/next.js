// node tools/next.js [n] [lane/lanes] : the next papers to add. JEE Main first, then the smaller exams, then MHT CET.
// With a lane, such as 2/7, only that lane's share is listed, so that several people can work at once without doing the same paper.
// A paper is done when shifts/<file>.txt exists, and left out when tools/skipped/<file>.txt exists.
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
const c = vm.createContext({}); vm.runInContext(fs.readFileSync(path.join(root, 'shifts.js'), 'utf8') + ';globalThis.z={EXAMS,yearsOf,papersOf}', c); const { EXAMS, yearsOf, papersOf } = c.z;
const names = d => new Set(fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.txt')).map(f => f.replace('.txt', '')) : []), have = names('shifts'), skip = names('tools/skipped');
const all = ex => yearsOf(ex).flatMap(y => papersOf(ex, y)), first = [2025, 2026, 2024], rank = y => first.includes(y) ? first.indexOf(y) : 3030 - y;
const jee = all('jee').sort((a, b) => rank(a.y) - rank(b.y)), small = ['neet', 'bitsat', 'adv', 'wb', 'kcet', 'comedk'].map(all), oth = []; for (let i = 0; small.some(L => L[i]); i++) small.forEach(L => L[i] && oth.push(L[i]));
// Shares are cut from the full list, so they never change as papers are finished. Of the seven lanes, lane 2 is not running: the other six take its papers in turn.
const RUN6 = [1, 3, 4, 5, 6, 7], owner = i => lanes !== 7 ? i % lanes + 1 : i % 7 === 1 ? RUN6[Math.floor(i / 7) % 6] : i % 7 + 1;
const [lane, lanes] = (process.argv[3] || '1/1').split('/').map(Number), q = [...jee, ...oth, ...all('cet')].filter((_, i) => owner(i) === lane).filter(x => !have.has(x.f) && !skip.has(x.f));
console.log(`${have.size} done in all, ${skip.size} skipped, ${q.length} left${lanes > 1 ? ' in lane ' + lane : ''}`);
for (const ex in EXAMS) { const A = all(ex); console.log(`  ${EXAMS[ex].n}: ${A.filter(x => have.has(x.f)).length} of ${A.length}`); }
for (const x of q.slice(0, +process.argv[2] || 3)) console.log(`\nfile:   shifts/${x.f}.txt\nlabel:  ${x.l}\nids:    <subject letter>${x.c}-1, e.g. p${x.c}-1\nsource: ${x.u}`);
