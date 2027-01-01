// Every JEE Main shift, by year; the other exams follow below. e = evening (Shift 2), m = morning (Shift 1). Used by the page and by tools/.
const SHIFTS = {
  2026: '8th-april-e 6th-april-e 6th-april-m 5th-april-e 5th-april-m 4th-april-e 4th-april-m 2nd-april-e 2nd-april-m 28th-january-e 28th-january-m 24th-january-e 24th-january-m 23rd-january-e 23rd-january-m 22nd-january-e 22nd-january-m 21st-january-e 21st-january-m',
  2025: '8th-april-e 7th-april-e 7th-april-m 4th-april-e 4th-april-m 3rd-april-e 3rd-april-m 2nd-april-e 2nd-april-m 29th-january-e 29th-january-m 28th-january-e 28th-january-m 24th-january-e 24th-january-m 23rd-january-e 23rd-january-m 22nd-january-e 22nd-january-m',
  2024: '9th-april-e 9th-april-m 8th-april-e 8th-april-m 6th-april-e 6th-april-m 5th-april-e 5th-april-m 4th-april-e 4th-april-m 1st-february-e 1st-february-m 31st-january-e 31st-january-m 30th-january-e 30th-january-m 29th-january-e 29th-january-m 27th-january-e 27th-january-m',
  2023: '15th-april-m 13th-april-e 13th-april-m 12th-april-m 11th-april-e 11th-april-m 10th-april-e 10th-april-m 8th-april-e 8th-april-m 6th-april-e 6th-april-m 1st-february-e 1st-february-m 31st-january-e 31st-january-m 30th-january-e 30th-january-m 29th-january-e 29th-january-m 25th-january-e 25th-january-m 24th-january-e 24th-january-m',
  2022: '30th-july-e 29th-july-e 29th-july-m 28th-july-e 28th-july-m 27th-july-e 27th-july-m 26th-july-e 26th-july-m 25th-july-e 25th-july-m 30th-june-m 29th-june-e 29th-june-m 28th-june-e 28th-june-m 27th-june-e 27th-june-m 26th-june-e 26th-june-m 25th-june-e 25th-june-m 24th-june-e 24th-june-m',
  2021: '1st-september-e 31st-august-e 31st-august-m 27th-august-e 27th-august-m 26th-august-e 26th-august-m 27th-july-e 27th-july-m 25th-july-e 25th-july-m 22th-july-e 20th-july-e 20th-july-m 18th-march-e 18th-march-m 17th-march-e 17th-march-m 16th-march-e 16th-march-m 26th-february-e 26th-february-m 25th-february-e 25th-february-m 24th-february-e 24th-february-m',
  2020: '6th-september-e 6th-september-m 5th-september-e 5th-september-m 4th-september-e 4th-september-m 3rd-september-e 3rd-september-m 2nd-september-e 2nd-september-m 9th-january-e 9th-january-m 8th-january-e 8th-january-m 7th-january-e 7th-january-m',
  2019: '12th-april-e 12th-april-m 10th-april-e 10th-april-m 9th-april-e 9th-april-m 8th-april-e 8th-april-m 12th-january-e 12th-january-m 11th-january-e 11th-january-m 10th-january-e 10th-january-m 9th-january-e 9th-january-m',
  2018: '16th-april-m 15th-april-e 15th-april-m offline', 2017: '9th-april-m 8th-april-m offline', 2016: '10th-april-m 9th-april-m offline', 2015: '11th-april-m 10th-april-m offline', 2014: '19th-april-m 12th-april-m 11th-april-m 9th-april-m offline', 2013: '25th-april-m 23th-april-m 22th-april-m 9th-april-m offline'
};
// MHT CET shifts, written the same way. Odd spellings match the source's page names.
const CET = {
  2026: '20th-may-m 19th-may-e 19th-may-m 15th-may-e 15th-may-m 14th-may-e 14th-may-m 13th-may-e 13th-may-m 12th-may-e 12th-may-m 20th-april-e 20th-april-m 19th-april-e 19th-april-m 18th-april-e 18th-april-m 17th-april-e 17th-april-m 16th-april-e 16th-april-m 15th-april-e 15th-april-m 13th-april-e 13th-april-m 11th-april-e 11th-april-m',
  2025: '5th-may-e 27th-april-e 26th-april-e 26th-april-m 25th-april-e 25th-april-m 23rd-april-e 23rd-april-m 22nd-april-e 22nd-april-m 21st-april-e 21st-april-m 20th-april-e 20th-april-m 19th-april-e 19th-april-m',
  2024: '16th-may-e 16th-may-m 15th-may-e 15th-may-m 11th-may-e 11th-may-m 10th-may-e 10th-may-m 9th-may-e 9th-may-m 4th-may-e 4th-may-m 3rd-may-e 3rd-may-m 2nd-may-e 2nd-may-m',
  2023: '14th-may-e 14th-may-m 13th-may-e 13th-may-m 12th-may-e 12th-may-m 11th-may-e 11th-may-m 10th-may-e 10th-may-m 9th-may-e 9th-may-m',
  2022: '11th-august-e 11th-august-m 10th-august-e 10th-august-m 8th-august-e 8th-august-m 7th-august-e 7th-august-m 6th-august-e 6th-august-m 5th-august-e 5th-august-m',
  2021: '24th-september-e 24th-september-m 23rd-september-e 23th-septeber-m 22th-september-e 22th-september-m 21th-september-e 21th-september-m 20th-september-e 20th-september-m',
  2020: '20th-october-e 20th-october-m 19th-october-e 19th-october-m 16th-october-e 16th-october-m 15th-october-e 15th-october-m 14th-october-e 14th-october-m 13th-october-e'
};
const span = (a, b) => Array.from({ length: a - b + 1 }, (_, i) => a - i), one = (a, b, slug) => Object.fromEntries(span(a, b).map(y => [y, [['Full paper', slug(y)]]]));
// Every exam: n = name used in labels, p = path on the source site, y = papers by year as [name, page name]
const EXAMS = {
  jee: { n: 'JEE Main', p: 'jee/jee-main', dated: SHIFTS },
  adv: { n: 'JEE Advanced', p: 'jee/jee-advanced', y: Object.fromEntries(span(2026, 2013).map(y => [y, [2, 1].map(k => ['Paper ' + k, `jee-advanced-${y}-paper-${k}-${y > 2020 ? 'online' : 'offline'}`])])) },
  bitsat: { n: 'BITSAT', p: 'jee/bitsat', y: one(2026, 2020, y => 'bitsat-' + y) },
  neet: { n: 'NEET', p: 'medical/neet', y: { 2026: [['Re-exam', 're-neet-2026'], ['Full paper', 'neet-2026']], 2025: [['Full paper', 'neet-2025']], 2024: [['Re-exam', 'neet-2024-re-examination'], ['Full paper', 'neet-2024']], 2023: [['Manipur paper', 'neet-2023-manipur'], ['Full paper', 'neet-2023']], 2022: [['Phase 2', 'neet-2022-phase-2'], ['Full paper', 'neet-2022']], 2021: [['Full paper', 'neet-2021']], 2020: [['Phase 2', 'neet-2020-phase-2'], ['Phase 1', 'neet-2020-phase-1']], 2019: [['Odisha paper', 'neet-2019-odisha'], ['Full paper', 'neet-2019']], 2018: [['Full paper', 'neet-2018']], 2017: [['Full paper', 'neet-2017']], 2016: [['Phase 2', 'neet-2016-phase-2'], ['Phase 1', 'neet-2016-phase-1']] } },
  cet: { n: 'MHT CET', p: 'jee/mht-cet', dated: CET },
  wb: { n: 'WBJEE', p: 'jee/wb-jee', y: one(2026, 2016, y => 'wb-jee-' + y) },
  kcet: { n: 'KCET', p: 'jee/kcet', y: one(2026, 2017, y => 'kcet-' + y) },
  comedk: { n: 'COMEDK', p: 'jee/comedk', y: { 2026: [['Afternoon shift', 'comedk-2026-afternoon-shift'], ['Morning shift', 'comedk-2026-morning-shift']], 2025: [['Evening shift', 'comedk-2025-evening-shift'], ['Afternoon shift', 'comedk-2025-afternoon-shift'], ['Morning shift', 'comedk-2025-morning-shift']], 2024: [['Evening shift', 'comedk-2024-evening-shift'], ['Afternoon shift', 'comedk-2024-afternoon-shift'], ['Morning shift', 'comedk-2024-morning-shift']], 2023: [['Evening shift', 'comedk-2023-evening-shift'], ['Full paper', 'comedk-2023']], ...one(2022, 2020, y => 'comedk-' + y) } }
};
const yearsOf = ex => Object.keys(EXAMS[ex].dated || EXAMS[ex].y).map(Number).sort((a, b) => b - a);
const exOf = label => Object.keys(EXAMS).find(k => label.startsWith(EXAMS[k].n + ' 2'));
// The data file that a paper's questions are built into
const partOf = (ex, y) => ex === 'jee' ? String(y) : ex === 'cet' ? 'cet-' + y : ex;
const PARTS = [...new Set(Object.keys(EXAMS).flatMap(ex => yearsOf(ex).map(y => partOf(ex, y))))];
// One entry per paper: l = label used in shifts/*.txt, u = source page, f = file name in shifts/, c = code used in question ids
const MON = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, septeber: 9, october: 10 };
function papersOf(ex, y) {
  const X = EXAMS[ex], base = 'https://questions.examside.com/past-years/year-wise/' + X.p + '/', two = x => String(x).padStart(2, '0'), pre = ex === 'jee' ? '' : ex + '-';
  const fin = (name, slug, f) => ({ ex, y, l: `${X.n} ${y} · ${name}`, u: base + slug, f: pre + f, c: (ex === 'jee' ? '' : ex) + f.slice(2).replace(/-/g, '') });
  if (X.y) return X.y[y].map(([name, slug], i, L) => fin(name, slug, `${y}-${L.length - i}`));
  return X.dated[y].split(' ').map(s => {
    if (s === 'offline') return fin('Offline paper', `jee-main-${y}-offline`, `${y}-00-00-1`);
    const [d, m, t] = s.split('-'), n = t === 'e' ? 2 : 1, M = MON[m], mon = Object.keys(MON).find(k => MON[k] === M), slot = ex === 'jee' && (y < 2021 || y == 2021 && M === 2);
    return fin(`${parseInt(d)} ${mon[0].toUpperCase() + mon.slice(1, 3)}, Shift ${n}`, `${ex === 'jee' ? `jee-main-${y}-online` : `mht-cet-${y}`}-${d}-${m}-${n === 2 ? 'evening' : 'morning'}-${slot ? 'slot' : 'shift'}`, `${y}-${two(M)}-${two(parseInt(d))}-${n}`);
  });
}
