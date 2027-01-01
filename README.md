# JEE mock room

Timed JEE Main practice in the browser: past-year questions with worked solutions, a mistakes notebook, time analysis, and your own uploaded papers.

## Files

- `index.html`: page structure and styles
- `shifts/*.txt`: the question bank, one file per shift (format in `CONTRIBUTING.md`)
- `years/*.json`: made from `shifts/` by `node tools/build.js` when Vercel deploys, and loaded by the page (not in git)
- `shifts.js`, `bank.js`: the list of shifts, and the loader
- `app.js`: test engine, results, mistakes and progress
- `import.js`: uploads (PDF, .docx, images, text, HTML, CSV, JSON), page viewer and paper editor

Run `node tools/build.js` first, and again after changing a shift file. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

## Past papers by shift

`shifts.js` lists every shift. A shift shows a Start button once it has a file in `shifts/`.

## Other exams

`EX` in `app.js` holds the 2026 patterns for JEE Main, JEE Advanced Paper 1, BITSAT, NEET, MHT CET, WBJEE, KCET and COMEDK: sections, clock and marking. Add an exam by adding an entry.

## Where data lives

Results and uploaded papers stay in the visitor's own browser. Nothing is sent to a server.

## Questions

The questions come from memory-based papers released by coaching institutes and papers shared online. They are reworded, and some answer options were written for this site. Not affiliated with NTA.
