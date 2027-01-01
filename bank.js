// Loads years/*.json (made from shifts/*.txt by tools/build.js) and turns them into questions.
// The text format is described in CONTRIBUTING.md.
const BANK = []; let lostYears = [];
// Options are written with the answer anywhere the author likes, so turn them round by a fixed amount for each id. Never change this: saved answers depend on it.
const turn = (id, opts) => /^.(24|25|26)-/.test(id) || opts.length !== 4 || /is true|^Both/.test(opts[0]) ? 0 : [...id].reduce((n, c) => n * 7 + c.charCodeAt(0), 3) % 4;
function parseShift(text) {
  const label = text.match(/^# (.+)$/m)[1].trim();
  return text.split(/^@ /m).slice(1).map(b => {
    const L = b.trimEnd().split('\n'), [id, ch] = L[0].trim().split('|'), o = { id, ch, s: id[0].toUpperCase(), y: +label.match(/ 20(\d\d) ·/)[1], x: exOf(label), src: label, q: '', o: [], steps: [] };
    for (const l of L.slice(1)) {
      const k = l.slice(0, 2), v = l.slice(2);
      if (k === '- ') o.o.push(v); else if (k === '= ') o.a = +v; else if (k === '=m') { o.t = 'multi'; o.a = v.split(',').map(Number); } else if (k === '* ') { const z = v.trim().split(/\s+/); o.mk = [+z[0], +z[1], ...z.slice(2)]; } else if (k === '~ ') o.idea = v;
      else if (k === '> ') o.steps.push(v); else if (k === '! ') o.trap = v; else o.q += (o.q ? '\n' : '') + l;
    }
    o.t ||= o.o.length ? 'mcq' : 'num'; const r = turn(id, o.o); if (r) { o.o = o.o.map((_, i, a) => a[(i - r + 4) % 4]); const w = a => (a - 1 + r) % 4 + 1; o.a = Array.isArray(o.a) ? o.a.map(w).sort() : w(o.a); } return o;
  });
}
// JEE Main loads first so the page is ready quickly; the other exams follow
const PART1 = PARTS.filter(p => /^\d+$/.test(p)).reverse(), PART2 = PARTS.filter(p => !/^\d+$/.test(p));
async function loadBank(list, done) {
  const parts = {}, lost = [];
  await Promise.all(list.map(async y => { for (let n = 0; n < 2; n++) try { const r = await fetch(`years/${y}.json`); if (!r.ok) throw Error(r.status); parts[y] = (await r.json()).flatMap(parseShift); done?.(y); return; } catch { } lost.push(y); }));
  for (const y of list) BANK.push(...(parts[y] || [])); lostYears.push(...lost); return lost;
}
