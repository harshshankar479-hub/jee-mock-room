# JEE mock room

Timed JEE Main practice in the browser: past-year questions with worked solutions, a mistakes notebook, time analysis, and your own uploaded papers.

## Files

- `index.html`: page structure and styles
- `bank.js`: the question bank, in a plain-text format described at the top of the file
- `app.js`: test engine, results, mistakes and progress
- `import.js`: uploads (PDF, .docx, images, text, HTML, CSV, JSON), page viewer and paper editor

There is no build step. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

## Past papers by shift

`SHIFTS` in `app.js` lists the shifts. A shift shows a Start button when questions in `bank.js` carry its source label (see `SRC`).

## Other exams

`EX` in `app.js` holds the 2026 patterns for JEE Main, JEE Advanced Paper 1, BITSAT, NEET, MHT CET, WBJEE, KCET and COMEDK: sections, clock and marking. Add an exam by adding an entry.

## Where data lives

Results and uploaded papers stay in the visitor's own browser. Nothing is sent to a server.

## Questions

The questions come from memory-based papers released by coaching institutes and papers shared online (12 Apr 2019 Shift 1, 6 Sep 2020 Shift 1, 31 Aug 2021 Shift 2, 30 Jul 2022 Shift 2, 15 Apr 2023 Shift 1, 27 Jan 2024 Shift 1, 22 Jan 2025 Shift 1, 22 Jan 2026 Shift 1, 8 Apr 2026 Shift 2). They are reworded, and some answer options were written for this site. Not affiliated with NTA.
